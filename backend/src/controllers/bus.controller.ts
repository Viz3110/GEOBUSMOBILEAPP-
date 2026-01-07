import type { Request, Response } from "express";
import prisma from "../utils/prisma.js";

export const searchBuses = async (req: Request, res: Response) => {
  try {
    const { from, to, date } = req.query;

    if (!from || !to || !date) {
      return res.status(400).json({
        success: false,
        message: "from, to, and date are required",
      });
    }

    const buses = await prisma.bus.findMany({
      where: {
        from: String(from),
        to: String(to),
      },
    });

    return res.json({
      success: true,
      count: buses.length,
      buses,
    });
  } catch (error) {
    console.error("Search error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error while searching buses",
    });
  }
};
