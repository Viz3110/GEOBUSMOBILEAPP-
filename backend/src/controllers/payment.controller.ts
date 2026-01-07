import type { Request, Response } from "express";

export const fakePayment = async (req: Request, res: Response) => {
  try {
    // In future, you will create a Razorpay order here
    // But for now, we simulate a successful payment

    return res.json({
      success: true,
      message: "Payment simulated successfully",
      paymentStatus: "PAID",  // will change to VERIFIED later
    });

  } catch (error) {
    console.error("Fake payment error:", error);
    return res.status(500).json({ success: false });
  }
};
