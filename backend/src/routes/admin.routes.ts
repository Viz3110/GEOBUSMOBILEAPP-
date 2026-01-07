import { Router } from "express";
import { adminLogin } from "../controllers/admin.auth.controller";
import {
  getAllBuses,
  getBus,
  createBus,
  updateBus,
  deleteBus,
  getAllBookings   // ✅ IMPORT THIS
} from "../controllers/admin.controller";
import adminAuth from "../middlewares/adminAuth";

const router = Router();

// Admin Login
router.post("/login", adminLogin);

// Admin Protected Routes
router.get("/buses", adminAuth, getAllBuses);
router.get("/buses/:id", adminAuth, getBus);
router.post("/buses", adminAuth, createBus);
router.put("/buses/:id", adminAuth, updateBus);
router.delete("/buses/:id", adminAuth, deleteBus);

// Bookings
router.get("/bookings", adminAuth, getAllBookings); // 🔐 Protected

export default router;
