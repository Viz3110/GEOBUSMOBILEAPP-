// src/components/BusCard.tsx
import React from "react";
import type { Schedule } from "../types";
import dayjs from "dayjs";

type Props = {
  schedule: Schedule;
  onViewSeats: (schedule: Schedule) => void;
};

const BusCard: React.FC<Props> = ({ schedule, onViewSeats }) => {
  const depart = dayjs(schedule.departAt);
  const departTime = depart.format("HH:mm");
  const arriveTime = depart.add(6, "hour").format("HH:mm"); // placeholder
  const price = schedule.price ?? 0;

  return (
    <div className="w-full bg-white rounded-xl shadow-sm border-l-4 border-green-300 p-4 flex flex-col md:flex-row items-center gap-4">
      {/* Left: brand & meta */}
      <div className="flex-1">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm text-gray-500">Primo⭐</div>
            <div className="font-semibold text-lg"> {schedule.bus?.name ?? "VJ Holidays"} </div>
            <div className="text-xs text-gray-500 mt-1">
              {schedule.bus?.type ?? "Bharat Benz A/C Sleeper (2+1)"}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="bg-[#1f2547] text-white px-2 py-1 rounded-md text-sm">⭐ 4.9</div>
            <div className="text-xs text-gray-500">3007</div>
          </div>
        </div>

        {/* tags */}
        <div className="flex flex-wrap gap-2 mt-3">
          <span className="text-xs bg-green-50 text-green-700 px-2 py-1 rounded-full">NEW BUS</span>
          <span className="text-xs bg-indigo-50 text-indigo-700 px-2 py-1 rounded-full">FREE DATE CHANGE</span>
          <span className="text-xs bg-pink-50 text-pink-700 px-2 py-1 rounded-full">MINIMUM 10% OFF RETURN</span>
        </div>
      </div>

      {/* Middle: timing & seats */}
      <div className="flex-1 text-center md:text-left">
        <div className="text-xl font-semibold">{departTime} <span className="text-sm text-gray-400"> - {arriveTime}</span></div>
        <div className="text-sm text-gray-500 mt-1">6h 50m · 23 Seats (7 Single)</div>
      </div>

      {/* Right: price & action */}
      <div className="flex flex-col items-end gap-3">
        <div className="text-sm text-green-700 line-through text-gray-400">₹1,233</div>
        <div className="text-2xl font-bold text-gray-900">₹{price}</div>
        <button
          onClick={() => onViewSeats(schedule)}
          className="bg-[#1f2547] text-white px-4 py-2 rounded-full text-sm shadow"
        >
          View Seats
        </button>
      </div>
    </div>
  );
};

export default BusCard;
