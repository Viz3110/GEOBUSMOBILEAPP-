import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Routes
import authRoutes from "./routes/auth.routes";
import busRoutes from "./routes/bus.routes";
import bookingRoutes from "./routes/booking.routes";
import seatRoutes from "./routes/seat.routes";
import paymentRoutes from "./routes/payment.routes";
import adminRoutes from "./routes/admin.routes";


app.use("/auth", authRoutes);
app.use("/bus", busRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/seats", seatRoutes);
app.use("/payment", paymentRoutes);
app.use("/api/admin", adminRoutes);




export default app;
