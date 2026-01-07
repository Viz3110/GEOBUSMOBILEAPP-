import React, { useState, useEffect } from "react";
import { generateSeatLayout } from "../data/seatData";
import type { Seat } from "../data/seatData";
import SeatGrid from "../components/SeatGrid";
import StepIndicator from "../components/StepIndicator";
import BusPreview from "../components/BusPreview";
import { useLocation, useNavigate } from "react-router-dom";

const SeatSelectionPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Get route details from query params
  const query = new URLSearchParams(location.search);
  const from: string = query.get("from") || "Chennai";
  const to: string = query.get("to") || "Bangalore";
  const date: string = query.get("date") || "20 Nov, 2025";

  // ---------------------------
  // FIXED: Correctly typed state
  // ---------------------------

  const [lowerDeck, setLowerDeck] = useState<Seat[][]>([]);
  const [upperDeck, setUpperDeck] = useState<Seat[][]>([]);
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);

  // Generate random layout on load
  useEffect(() => {
    setLowerDeck(generateSeatLayout());
    setUpperDeck(generateSeatLayout());
  }, []);

  // Toggle seat selection
  const toggleSeat = (id: string) => {
    setSelectedSeats((prev) => {
      if (prev.includes(id)) return prev.filter((s) => s !== id);
      if (prev.length >= 6) return prev; // max 6
      return [...prev, id];
    });
  };

  const totalAmount = selectedSeats.length * 1500;

  return (
    <div className="min-h-screen px-4 py-6 bg-[#d6f2d6]">

      {/* STEP INDICATOR */}
      <StepIndicator />

      {/* HEADER CARD */}
      <div className="mt-6 bg-white rounded-xl shadow p-4">
        <div className="text-xl font-bold text-gray-800">
          {from} → {to}
        </div>
        <div className="text-xs text-gray-500">{date}</div>

        <div className="mt-2 text-xs text-green-700 bg-green-100 px-2 py-1 rounded-full inline-block">
          Try New 10% Discount
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* LEFT: SEAT DECKS */}
        <div className="col-span-2 space-y-6">
          <SeatGrid
            deckName="Lower Deck"
            seats={lowerDeck}
            selectedSeats={selectedSeats}
            onToggleSeat={toggleSeat}
          />

          <SeatGrid
            deckName="Upper Deck"
            seats={upperDeck}
            selectedSeats={selectedSeats}
            onToggleSeat={toggleSeat}
          />
        </div>

        {/* RIGHT: BUS PREVIEW */}
        <BusPreview from={from} to={to} date={date} />
      </div>

      {/* PRICE BAR */}
      {selectedSeats.length > 0 && (
        <div className="fixed bottom-0 left-0 w-full bg-white shadow-xl p-4 flex items-center justify-between">
          <div>
            <div className="text-sm font-medium">
              Selected: {selectedSeats.join(", ")}
            </div>
            <div className="font-bold text-lg">₹{totalAmount}</div>
          </div>

          <button
            onClick={() => navigate(`/boarding?from=${from}&to=${to}&date=${date}&seats=${selectedSeats.join(",")}`)}
            className="bg-[#1f2547] text-white px-6 py-3 rounded-lg"
          >
            Proceed →
          </button>
        </div>
      )}
    </div>
  );
};

export default SeatSelectionPage;
