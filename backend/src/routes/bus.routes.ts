import { Router } from "express";
import { searchBuses } from "../controllers/bus.controller.js";

const router = Router();

router.get("/search", searchBuses);

export default router;
