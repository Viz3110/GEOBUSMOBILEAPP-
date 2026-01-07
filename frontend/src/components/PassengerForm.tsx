import React from "react";

interface Props {
  seatId: string;
  index: number;
  passenger: {
    name: string;
    gender: string;
    age: string;
  };
  updatePassenger: (field: string, value: string) => void;
}

const PassengerForm: React.FC<Props> = ({
  seatId,
  index,
  passenger,
  updatePassenger,
}) => {
  return (
    <div className="bg-white shadow p-4 rounded-xl space-y-3">
      <h3 className="font-semibold text-gray-800 text-sm">
        Passenger {index + 1} — Seat {seatId}
      </h3>

      {/* NAME */}
      <input
        type="text"
        placeholder="Full Name"
        value={passenger.name}
        onChange={(e) => updatePassenger("name", e.target.value)}
        className="w-full border rounded-lg px-3 py-2 text-sm outline-none"
      />

      {/* GENDER */}
      <select
        value={passenger.gender}
        onChange={(e) => updatePassenger("gender", e.target.value)}
        className="w-full border rounded-lg px-3 py-2 text-sm outline-none"
      >
        <option value="">Select Gender</option>
        <option value="Male">Male</option>
        <option value="Female">Female</option>
        <option value="Other">Other</option>
      </select>

      {/* AGE */}
      <input
        type="number"
        placeholder="Age"
        value={passenger.age}
        onChange={(e) => updatePassenger("age", e.target.value)}
        className="w-full border rounded-lg px-3 py-2 text-sm outline-none"
      />
    </div>
  );
};

export default PassengerForm;
