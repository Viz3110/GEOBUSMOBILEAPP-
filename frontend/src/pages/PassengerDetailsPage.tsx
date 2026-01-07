import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import PassengerForm from "../components/PassengerForm";
import StepIndicator from "../components/StepIndicator";

const PassengerDetailsPage = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const query = new URLSearchParams(location.search);

  const from = query.get("from") || "";
  const to = query.get("to") || "";
  const date = query.get("date") || "";
  const seats = (query.get("seats") || "").split(",").filter(Boolean);
  const boarding = query.get("boarding") || "";
  const dropping = query.get("dropping") || "";

  // Passenger forms state
  const [passengers, setPassengers] = useState(
    seats.map(() => ({
      name: "",
      gender: "",
      age: "",
    }))
  );

  const updatePassenger = (index: number, field: string, value: string) => {
    setPassengers((prev) => {
      const newArr = [...prev];
      newArr[index] = { ...newArr[index], [field]: value };
      return newArr;
    });
  };

  const valid =
    passengers.every((p) => p.name && p.gender && p.age) &&
    boarding &&
    dropping;

  const seatPrice = 1500;
  const totalPrice = seatPrice * seats.length;

  const handleProceed = () => {
    if (!valid) return;

    navigate("/payment", {
      state: {
        from,
        to,
        date,
        seats,
        boarding,
        dropping,
        passengers,
        totalPrice,
      },
    });
  };

  return (
    <div className="min-h-screen bg-[#d6f2d6] px-4 py-6">

      <StepIndicator />

      {/* Trip Summary */}
      <div className="mt-6 bg-white shadow rounded-xl p-4">
        <h2 className="font-bold text-lg">{from} → {to}</h2>
        <p className="text-sm text-gray-500">{date}</p>

        <div className="mt-2 text-sm">
          <span className="font-semibold">Boarding:</span> {boarding}
        </div>
        <div className="text-sm">
          <span className="font-semibold">Dropping:</span> {dropping}
        </div>

        <div className="text-sm mt-1">
          <span className="font-semibold">Seats:</span> {seats.join(", ")}
        </div>
      </div>

      <div className="mt-6 space-y-4">
        {seats.map((seatId, index) => (
          <PassengerForm
            key={seatId}
            seatId={seatId}
            index={index}
            passenger={passengers[index]}
            updatePassenger={(field, value) =>
              updatePassenger(index, field, value)
            }
          />
        ))}
      </div>

      {/* Fare Summary */}
      <div className="mt-6 bg-white rounded-xl shadow p-4">
        <h3 className="font-bold text-lg mb-3">Fare Summary</h3>

        <div className="flex justify-between text-sm">
          <span>Seat Fare × {seats.length}</span>
          <span>₹{totalPrice}</span>
        </div>

        <div className="flex justify-between text-sm mt-2 border-t pt-2 font-semibold">
          <span>Total</span>
          <span>₹{totalPrice}</span>
        </div>
      </div>

      {/* Continue Button */}
      <div className="mt-8 flex justify-end">
        <button
          disabled={!valid}
          onClick={handleProceed}
          className={`
            px-8 py-3 rounded-xl text-white font-semibold
            ${valid ? "bg-[#1f2547]" : "bg-gray-400 cursor-not-allowed"}
          `}
        >
          Proceed to Payment →
        </button>
      </div>
    </div>
  );
};

export default PassengerDetailsPage;
