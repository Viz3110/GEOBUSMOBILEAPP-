import React from "react";
import type { Seat } from "../data/seatData";

interface Props {
  seat: Seat;
  onSelect: () => void;
  selected: boolean;
}

const SeatComponent: React.FC<Props> = ({ seat, onSelect, selected }) => {
  // SOLD SEAT
  if (seat.status === "SOLD") {
    return (
      <div className="w-14 h-14 bg-gray-200 text-gray-500 text-xs rounded-lg flex items-center justify-center border border-gray-300">
        Sold Out
      </div>
    );
  }

  // SELECTED SEAT (Green)
  if (selected) {
    return (
      <div
        onClick={onSelect}
        className="w-14 h-14 cursor-pointer bg-green-100 border-2 border-green-600 rounded-lg flex flex-col items-center justify-center text-green-700 font-medium"
      >
        <div className="text-[10px]">{seat.id}</div>
        <div className="text-[10px]">₹{seat.price}</div>
      </div>
    );
  }

  // AVAILABLE SEAT
  return (
    <div
      onClick={onSelect}
      className="w-14 h-14 cursor-pointer bg-white border border-gray-400 rounded-lg flex flex-col items-center justify-center text-[10px]"
    >
      <div className="text-gray-800">{seat.id}</div>
      <div className="text-gray-500">₹{seat.price}</div>
    </div>
  );
};

export default SeatComponent;
