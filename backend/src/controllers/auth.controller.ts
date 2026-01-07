import type { Request, Response } from "express";
import prisma from "../utils/prisma";
import jwt from "jsonwebtoken";

// Temporary in-memory store for OTPs
const otpStore: Record<string, string> = {};

export const sendOtp = async (req: Request, res: Response) => {
  const { phone } = req.body;

  if (!phone) {
    return res.status(400).json({ message: "Phone number required" });
  }

  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  otpStore[phone] = otp;

  console.log("Generated OTP:", otp);

  return res.json({ success: true, message: "OTP sent successfully", otp });
};

export const verifyOtp = async (req: Request, res: Response) => {
  const { phone, otp } = req.body;

  if (!phone || !otp) {
    return res.status(400).json({ message: "Phone + OTP required" });
  }

  if (otpStore[phone] !== otp) {
    return res.status(401).json({ message: "Invalid OTP" });
  }

  // Check if user exists
  let user = await prisma.user.findUnique({ where: { phone } });

  if (!user) {
    user = await prisma.user.create({
      data: { phone }
    });
  }

  // Generate JWT token
  const token = jwt.sign(
    { userId: user.id },
    process.env.JWT_SECRET || "secret",
    { expiresIn: "7d" }
  );

  delete otpStore[phone];

  res.json({
    success: true,
    message: "Login successful",
    user,
    token
  });
};
