import React, { useState } from "react";
import StepIndicator from "../components/StepIndicator";
import BoardingCard from "../components/BoardingCard";
import {
  boardingPoints,
  droppingPoints,
  type BoardingPoint,
} from "../data/boardingData";
import { useNavigate, useLocation } from "react-router-dom";

const BoardingPointPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Read route from previous page
  const query = new URLSearchParams(location.search);
  const from = query.get("from") || "Chennai";
  const to = query.get("to") || "Bangalore";
  const date = query.get("date") || "20 Nov, 2025";
  const seats = query.get("seats") || "";

  const [selectedBoarding, setSelectedBoarding] = useState<string>("");
  const [selectedDropping, setSelectedDropping] = useState<string>("");

  const handleContinue = () => {
    if (!selectedBoarding || !selectedDropping) return;

    navigate(
      `/passenger?from=${from}&to=${to}&date=${date}&seats=${seats}&boarding=${selectedBoarding}&dropping=${selectedDropping}`
    );
  };

  return (
    <div className="min-h-screen bg-[#d6f2d6] px-4 py-6">

      {/* Step Indicator */}
      <StepIndicator />

      {/* HEADER */}
      <div className="mt-6 bg-white rounded-xl shadow p-4">
        <div className="text-xl font-bold">{from} → {to}</div>
        <div className="text-xs text-gray-600">{date}</div>
      </div>

      {/* PAGE GRID */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* MAP (LEFT 50% Desktop) */}
        <div className="w-full h-[350px] lg:h-full rounded-xl overflow-hidden shadow">
          <img
            src="/map-sample.png" 
            alt="Map"
            className="w-full h-full object-cover"
          />
        </div>

        {/* RIGHT SIDE — Lists */}
        <div className="space-y-6">

          {/* Boarding List */}
          <div className="bg-white p-5 rounded-xl shadow">
            <h3 className="font-bold text-lg mb-4">Select Boarding Point</h3>

            <div className="space-y-3">
              {boardingPoints.map((point) => (
                <BoardingCard
                  key={point.id}
                  point={point}
                  selected={selectedBoarding === point.id}
                  onSelect={() => setSelectedBoarding(point.id)}
                />
              ))}
            </div>
          </div>

          {/* Dropping List */}
          <div className="bg-white p-5 rounded-xl shadow">
            <h3 className="font-bold text-lg mb-4">Select Dropping Point</h3>

            <div className="space-y-3">
              {droppingPoints.map((point) => (
                <BoardingCard
                  key={point.id}
                  point={point}
                  selected={selectedDropping === point.id}
                  onSelect={() => setSelectedDropping(point.id)}
                />
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* CONTINUE BUTTON */}
      <div className="mt-8 flex justify-end">
        <button
          disabled={!selectedBoarding || !selectedDropping}
          onClick={handleContinue}
          className={`
            px-8 py-3 rounded-xl text-white font-semibold 
            ${selectedBoarding && selectedDropping
              ? "bg-[#1f2547]"
              : "bg-gray-400 cursor-not-allowed"}
          `}
        >
          Continue →
        </button>
      </div>
    </div>
  );
};

export default BoardingPointPage;
