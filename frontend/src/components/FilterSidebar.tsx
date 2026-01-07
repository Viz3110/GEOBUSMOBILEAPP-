// src/components/FilterSidebar.tsx
import React from "react";

type Props = {
  selected: string[];
  onToggle: (key: string) => void;
  onClear?: () => void;
};

const FILTERS = [
  { key: "SLEEPER", label: "SLEEPER (34)" },
  { key: "AC", label: "AC (45)" },
  { key: "SINGLE", label: "SINGLE SEATS (20)" },
  { key: "NON_AC", label: "NON AC (18)" },
  { key: "VOLVO", label: "VOLVO BUSES (25)" },
  { key: "FREE_CANCEL", label: "FREE CANCELLATION (15)" },
  { key: "HIGH_RATED", label: "HIGH RATED BUSES (38)" },
  { key: "LIVE_TRACK", label: "LIVE TRACKING (49)" },
];

const FilterSidebar: React.FC<Props> = ({ selected, onToggle, onClear }) => {
  return (
    <div className="hidden lg:block w-64">
      <div className="bg-white p-4 rounded-lg shadow">
        <div className="flex justify-between items-center mb-3">
          <h3 className="font-semibold text-sm">FILTER BUSES</h3>
          <button className="text-sm text-blue-500" onClick={onClear}>Clear all</button>
        </div>
        <div className="flex flex-col gap-3">
          {FILTERS.map(f => {
            const active = selected.includes(f.key);
            return (
              <button
                key={f.key}
                onClick={() => onToggle(f.key)}
                className={`text-sm px-3 py-2 rounded-full text-left ${active ? "bg-green-100 border border-green-300 text-green-800" : "bg-gray-50 border border-gray-200 text-gray-700"}`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default FilterSidebar;
