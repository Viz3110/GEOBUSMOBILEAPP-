import { Router } from "express";
import {
  createBooking,
  getBookingById,
  getBookingsForUser
} from "../controllers/booking.controller";

const router = Router();

// Create new booking
router.post("/", createBooking);

// Get booking by ID
router.get("/:id", getBookingById);

// Get all bookings for a user
router.get("/user/:userId", getBookingsForUser);

export default router;
