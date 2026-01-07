import { Router } from "express";
import { fakePayment } from "../controllers/payment.controller";

const router = Router();

// ROUTE TO SIMULATE PAYMENT SUCCESS
router.post("/pay", fakePayment);

export default router;
