import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const PaymentPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Data passed from Passenger Page
  const data = location.state || {};

  const {
    from = "Chennai",
    to = "Bangalore",
    date = "20 Nov, 2025",
    seats = ["L1"],
    totalPrice = 1500,
    passengers = [],
    boarding = "",
    dropping = "",
  } = data;

  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [upiId, setUpiId] = useState("");

  // FIXED: async+await
  const handlePay = async () => {
    try {
      if (paymentMethod === "upi" && !upiId) {
        alert("Please enter a valid UPI ID");
        return;
      }

      // CALL BACKEND FAKE PAYMENT API
      const res = await fetch("http://localhost:5000/api/payment/pay", {
        method: "POST",
      });

      const result = await res.json();

      if (!result.success) {
        alert("Payment failed. Try again.");
        return;
      }

      // SUCCESS → MOVE TO CONFIRMATION PAGE
      navigate("/booking-confirmation", {
        state: {
          ...data,
          ticketId: "GEO" + Math.floor(Math.random() * 900000 + 100000),
          bookingRef: "BRX" + Math.floor(Math.random() * 90000 + 10000),
          paymentStatus: "PAID",
        },
      });
    } catch (error) {
      console.error("Payment error:", error);
      alert("Something went wrong.");
    }
  };

  return (
    <div className="min-h-screen bg-[#d6f2d6] px-4 py-6 flex justify-center">
      <div className="w-full max-w-3xl">

        {/* HEADER */}
        <div className="bg-white shadow rounded-xl p-4">
          <h2 className="text-xl font-bold text-gray-800">Payment</h2>
          <p className="text-sm text-gray-600">
            {from} → {to} &nbsp; | &nbsp; {date}
          </p>
        </div>

        {/* FARE SUMMARY */}
        <div className="bg-white shadow rounded-xl p-4 mt-6">
          <h3 className="font-bold text-lg mb-4">Fare Summary</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span>Seat Fare × {seats.length}</span>
              <span>₹{totalPrice}</span>
            </div>

            <div className="flex justify-between">
              <span>Taxes & Charges</span>
              <span>₹0</span>
            </div>

            <div className="border-t pt-2 font-semibold flex justify-between">
              <span>Total Amount</span>
              <span>₹{totalPrice}</span>
            </div>
          </div>
        </div>

        {/* PASSENGER SUMMARY */}
        <div className="bg-white shadow rounded-xl p-4 mt-6">
          <h3 className="font-bold text-lg mb-4">Passenger Details</h3>

          <div className="space-y-3">
            {passengers.map((p: any, index: number) => (
              <div key={index} className="bg-gray-50 rounded-xl p-3 border">
                <div className="font-semibold text-gray-800">{p.name}</div>
                <div className="text-xs text-gray-500">
                  {p.gender}, {p.age} yrs &nbsp; • &nbsp; Seat {seats[index]}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* PAYMENT METHOD */}
        <div className="bg-white shadow rounded-xl p-4 mt-6">
          <h3 className="font-bold text-lg mb-4">Select Payment Method</h3>

          {/* UPI Option */}
          <div
            className={`border rounded-xl p-4 cursor-pointer ${
              paymentMethod === "upi"
                ? "border-green-600 bg-green-50"
                : "border-gray-300"
            }`}
            onClick={() => setPaymentMethod("upi")}
          >
            <div className="flex justify-between items-center">
              <span className="font-semibold">UPI</span>
              <div
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  paymentMethod === "upi"
                    ? "border-green-600 bg-green-600"
                    : "border-gray-400"
                }`}
              >
                {paymentMethod === "upi" && (
                  <div className="w-2.5 h-2.5 bg-white rounded-full" />
                )}
              </div>
            </div>

            {paymentMethod === "upi" && (
              <div className="mt-3">
                <input
                  type="text"
                  placeholder="Enter UPI ID (example@upi)"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2 text-sm outline-none"
                />

                <p className="text-xs text-gray-500 mt-2">
                  You will receive a payment request on your UPI app.
                </p>
              </div>
            )}
          </div>

          {/* CARD */}
          <div
            className={`border rounded-xl p-4 cursor-pointer mt-4 ${
              paymentMethod === "card"
                ? "border-green-600 bg-green-50"
                : "border-gray-300"
            }`}
            onClick={() => setPaymentMethod("card")}
          >
            <div className="flex justify-between items-center">
              <span className="font-semibold">Credit / Debit Card</span>
              <div
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  paymentMethod === "card"
                    ? "border-green-600 bg-green-600"
                    : "border-gray-400"
                }`}
              >
                {paymentMethod === "card" && (
                  <div className="w-2.5 h-2.5 bg-white rounded-full" />
                )}
              </div>
            </div>

            {paymentMethod === "card" && (
              <p className="text-xs text-gray-500 mt-2">
                Card payment UI coming soon.
              </p>
            )}
          </div>

          {/* NETBANKING */}
          <div
            className={`border rounded-xl p-4 cursor-pointer mt-4 ${
              paymentMethod === "netbanking"
                ? "border-green-600 bg-green-50"
                : "border-gray-300"
            }`}
            onClick={() => setPaymentMethod("netbanking")}
          >
            <div className="flex justify-between items-center">
              <span className="font-semibold">Netbanking</span>
              <div
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  paymentMethod === "netbanking"
                    ? "border-green-600 bg-green-600"
                    : "border-gray-400"
                }`}
              >
                {paymentMethod === "netbanking" && (
                  <div className="w-2.5 h-2.5 bg-white rounded-full" />
                )}
              </div>
            </div>
          </div>
        </div>

        {/* FINAL PAY BUTTON */}
        <div className="mt-8 flex justify-end">
          <button
            onClick={handlePay}
            className="px-8 py-3 rounded-xl text-white font-semibold bg-[#1f2547]"
          >
            Pay ₹{totalPrice} →
          </button>
        </div>

      </div>
    </div>
  );
};

export default PaymentPage;
