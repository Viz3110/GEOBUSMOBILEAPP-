// Generates an 8x4 random pattern for seats
export type SeatType = "AVAILABLE" | "SOLD" | "SELECTED";

export interface Seat {
  id: string;
  status: SeatType;
  price?: number;
}

export const generateSeatLayout = () => {
  const rows = 8;
  const cols = 4;
  const seats: Seat[][] = [];

  for (let r = 0; r < rows; r++) {
    const row: Seat[] = [];
    for (let c = 0; c < cols; c++) {
      const isSold = Math.random() < 0.45; // around 45% sold
      row.push({
        id: `R${r + 1}C${c + 1}`,
        status: isSold ? "SOLD" : "AVAILABLE",
        price: isSold ? undefined : 1500,
      });
    }
    seats.push(row);
  }

  return seats;
};
