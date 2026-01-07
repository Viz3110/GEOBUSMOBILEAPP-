import React from "react";

interface BusPreviewProps {
  from: string;
  to: string;
  date: string;
}

const BusPreview: React.FC<BusPreviewProps> = ({ from, to, date }) => {

  return (
    <div className="bg-white p-4 rounded-xl shadow w-full">
      <h3 className="font-bold text-lg mb-2">VJ Holidays</h3>

      <div className="flex items-center gap-3">
        <div className="bg-green-600 text-white text-xs px-3 py-1 rounded">4.9 ★</div>
        <div className="text-gray-600 text-xs">3007 ratings</div>
      </div>

      <div className="mt-4 text-sm text-gray-700">
        {from} → {to}
      </div>
      <div className="text-xs text-gray-500">{date}</div>

      <div className="mt-4 text-sm">
        <div>AC Sleeper (2+1)</div>
        <div className="text-gray-500">6hr 50m</div>
      </div>

      <div className="mt-4 flex gap-2">
        <img src="/bus1.png" className="w-24 h-16 rounded-lg object-cover" />
        <img src="/bus2.png" className="w-24 h-16 rounded-lg object-cover" />
      </div>
    </div>
  );
};

export default BusPreview;
