// src/controllers/admin.controller.ts

import type { Request, Response } from "express";
import prisma from "../utils/prisma";

//
// GET ALL BUSES
//
export const getAllBuses = async (req: Request, res: Response) => {
  try {
    const buses = await prisma.bus.findMany({
      orderBy: { id: "asc" }
    });

    return res.json({ success: true, buses });
  } catch (err) {
    console.error("getAllBuses error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

//
// GET ONE BUS BY ID
//
export const getBus = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const bus = await prisma.bus.findUnique({
      where: { id: Number(id) }
    });

    if (!bus) {
      return res.status(404).json({ success: false, message: "Bus not found" });
    }

    return res.json({ success: true, bus });
  } catch (err) {
    console.error("getBus error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

//
// CREATE A NEW BUS
//
export const createBus = async (req: Request, res: Response) => {
  try {
    const { name, from, to, departure, arrival, rating, price, seats } = req.body;

    if (!name || !from || !to || !departure || !arrival || price == null || seats == null) {
      return res.status(400).json({ success: false, message: "Missing required fields" });
    }

    const bus = await prisma.bus.create({
      data: {
        name,
        from,
        to,
        departure,
        arrival,
        rating: Number(rating) || 0,
        price: Number(price),
        seats: Number(seats)
      }
    });

    return res.status(201).json({ success: true, bus });
  } catch (err) {
    console.error("createBus error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

//
// UPDATE BUS
//
export const updateBus = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const updatedBus = await prisma.bus.update({
      where: { id: Number(id) },
      data: req.body
    });

    return res.json({ success: true, bus: updatedBus });
  } catch (err: any) {
    console.error("updateBus error:", err);

    if (err.code === "P2025") {
      return res.status(404).json({ success: false, message: "Bus not found" });
    }

    return res.status(500).json({ success: false, message: "Server error" });
  }
};

//
// DELETE BUS
//
export const deleteBus = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    await prisma.bus.delete({
      where: { id: Number(id) }
    });

    return res.json({ success: true, message: "Bus deleted successfully" });
  } catch (err: any) {
    console.error("deleteBus error:", err);

    if (err.code === "P2025") {
      return res.status(404).json({ success: false, message: "Bus not found" });
    }

    return res.status(500).json({ success: false, message: "Server error" });
  }
};

export const getAllBookings = async (req: Request, res: Response) => {
  try {
    const bookings = await prisma.booking.findMany({
      orderBy: { id: "asc" },
      include: {
        user: true,
        bus: true,
        passengers: true,
      },
    });

    return res.json({ success: true, bookings });
  } catch (err) {
    console.error("getAllBookings error:", err);
    return res.status(500).json({ success: false });
  }
};

