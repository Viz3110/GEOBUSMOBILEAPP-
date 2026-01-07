import { Router } from "express";
import { getAvailableSeats } from "../controllers/seat.controller";

const router = Router();

router.get("/:busId", getAvailableSeats);

export default router;
