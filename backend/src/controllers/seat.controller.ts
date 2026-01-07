import type { Request, Response } from "express";
import prisma from "../utils/prisma";

export const getAvailableSeats = async (req: Request, res: Response) => {
  try {
    const { busId } = req.params;
    const { date } = req.query;

    if (!busId || !date) {
      return res.status(400).json({
        success: false,
        message: "busId and date are required",
      });
    }

    // Fetch bus
    const bus = await prisma.bus.findUnique({
      where: { id: Number(busId) }
    });

    if (!bus) {
      return res.status(404).json({
        success: false,
        message: "Bus not found",
      });
    }

    // Fetch bookings for that bus & date
    const bookings = await prisma.booking.findMany({
      where: {
        date: String(date),
        from: bus.from,
        to: bus.to
      }
    });

    // Collect booked seats
    const bookedSeats = bookings.flatMap(b => b.seats);

    // Generate seat numbers 1 → bus.seats
    const totalSeats = Array.from({ length: bus.seats }, (_, i) => i + 1);

    // Available = not in bookedSeats
    const availableSeats = totalSeats.filter(
      seat => !bookedSeats.includes(String(seat))
    );

    return res.json({
      success: true,
      busId,
      date,
      total: bus.seats,
      bookedSeats,
      availableSeats
    });

  } catch (err) {
    console.error("Seat check error:", err);
    return res.status(500).json({ success: false });
  }
};
