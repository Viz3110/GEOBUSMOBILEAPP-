// src/types.ts
export type SeatType = "SLEEPER" | "SEATER" | "AC" | "NON_AC" | "VOLVO";

export interface Bus {
  id: number;
  name: string;
  numberPlate?: string;
  type?: string;
  totalSeats: number;
  seatLayout?: any;
}

export interface Route {
  id: number;
  from: string;
  to: string;
  distance?: number;
}

export interface Schedule {
  id: number;
  busId: number;
  routeId: number;
  departAt: string; // ISO
  price: number;
  bus?: Bus;
  route?: Route;
  bookingsCount?: number;
}

export interface SearchResponse {
  count: number;
  schedules: Schedule[];
}
