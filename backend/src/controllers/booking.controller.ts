import type { Request, Response } from "express";
import prisma from "../utils/prisma";

// -----------------------------------------------------
// Create Booking
// -----------------------------------------------------
export const createBooking = async (req: Request, res: Response) => {
  try {
    const {
      userId,
      busId,
      from,
      to,
      date,
      boarding,
      dropping,
      seats,
      passengers,
      totalPrice
    } = req.body;

    // Validate
    if (!userId || !busId || !from || !to || !date || !seats?.length) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields",
      });
    }

    // Check bus
    const bus = await prisma.bus.findUnique({
      where: { id: Number(busId) }
    });

    if (!bus) {
      return res.status(404).json({
        success: false,
        message: "Bus not found",
      });
    }

    // -----------------------------------------------------
    // DOUBLE BOOKING CHECK
    // -----------------------------------------------------
    const existingBookings = await prisma.booking.findMany({
      where: {
        date,
        from,
        to
      }
    });

    const alreadyBookedSeats = existingBookings.flatMap(b => b.seats);

    for (const seat of seats) {
      if (alreadyBookedSeats.includes(seat)) {
        return res.status(400).json({
          success: false,
          message: `Seat ${seat} is already booked`,
        });
      }
    }

    // -----------------------------------------------------
    // Generate ticket ID
    // -----------------------------------------------------
    const ticketId =
      "TKT-" + Math.random().toString(36).substr(2, 9).toUpperCase();

    // -----------------------------------------------------
    // Create main booking
    // -----------------------------------------------------
    const booking = await prisma.booking.create({
      data: {
        ticketId,
        from,
        to,
        date,
        boarding,
        dropping,
        seats,
        totalPrice,
        user: { connect: { id: userId } },
      },
    });

    // -----------------------------------------------------
    // Add passengers
    // -----------------------------------------------------
    for (const p of passengers) {
      await prisma.passenger.create({
        data: {
          name: p.name,
          gender: p.gender,
          age: p.age,
          bookingId: booking.id,
        },
      });
    }

    // Success response
    return res.json({
      success: true,
      message: "Booking created successfully",
      bookingId: booking.id,
      ticketId,
    });

  } catch (error) {
    console.error("Booking error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error while creating booking",
    });
  }
};

// -----------------------------------------------------
// Get Booking by ID
// -----------------------------------------------------
export const getBookingById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const booking = await prisma.booking.findUnique({
      where: { id },
      include: {
        passengers: true,
        user: true,
      }
    });

    if (!booking) {
      return res.status(404).json({ success: false, message: "Not found" });
    }

    return res.json({ success: true, booking });

  } catch (error) {
    console.error("Get booking error:", error);
    return res.status(500).json({ success: false });
  }
};

// -----------------------------------------------------
// Get bookings for a user
// -----------------------------------------------------
export const getBookingsForUser = async (req: Request, res: Response) => {
  try {
    const { userId } = req.params;

    const bookings = await prisma.booking.findMany({
      where: { userId },
      include: { passengers: true },
      orderBy: { createdAt: "desc" },
    });

    return res.json({ success: true, bookings });

  } catch (error) {
    console.error("User booking error:", error);
    return res.status(500).json({ success: false });
  }
};
