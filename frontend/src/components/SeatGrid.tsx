import React from "react";
import SeatComponent from "./Seat";
import type { Seat } from "../data/seatData";

interface Props {
  deckName: string;
  seats: Seat[][];
  selectedSeats: string[];
  onToggleSeat: (id: string) => void;
}

const SeatGrid: React.FC<Props> = ({ deckName, seats, selectedSeats, onToggleSeat }) => {
  return (
    <div className="w-full">
      <h3 className="font-semibold text-lg mb-3">{deckName}</h3>

      <div className="grid grid-cols-4 gap-3 bg-[#1f2547] text-white text-center py-1 rounded-t-md text-sm">
        <div>1</div><div>2</div><div>3</div><div>4</div>
      </div>

      <div className="grid grid-cols-4 gap-3 bg-white p-4 rounded-b-lg rounded-tr-lg shadow">
        {seats.flat().map((seat) => (
          <SeatComponent
            key={seat.id}
            seat={seat}
            selected={selectedSeats.includes(seat.id)}
            onSelect={() => onToggleSeat(seat.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default SeatGrid;
