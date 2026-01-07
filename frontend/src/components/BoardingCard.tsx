import React from "react";
import type { BoardingPoint } from "../data/boardingData";

interface Props {
  point: BoardingPoint;
  selected: boolean;
  onSelect: () => void;
}

const BoardingCard: React.FC<Props> = ({ point, selected, onSelect }) => {
  return (
    <div
      onClick={onSelect}
      className={`border rounded-xl p-4 flex justify-between items-center cursor-pointer transition
        ${selected ? "border-green-600 bg-green-50" : "border-gray-300 bg-white"}
      `}
    >
      <div>
        <div className="font-semibold text-gray-900">{point.location}</div>
        <div className="text-sm text-gray-500">{point.time}</div>
      </div>

      {/* Radio Button */}
      <div
        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center 
          ${selected ? "border-green-600 bg-green-600" : "border-gray-400"}
        `}
      >
        {selected && <div className="w-2.5 h-2.5 bg-white rounded-full" />}
      </div>
    </div>
  );
};

export default BoardingCard;
