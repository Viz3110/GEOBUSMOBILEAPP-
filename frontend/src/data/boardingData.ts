export interface BoardingPoint {
  id: string;
  location: string;
  time: string;
}

export const boardingPoints: BoardingPoint[] = [
  { id: "b1", location: "Egmore Bus Stand", time: "5:45 PM" },
  { id: "b2", location: "Guindy Metro Station", time: "6:10 PM" },
  { id: "b3", location: "Perungudi Toll Plaza", time: "6:45 PM" },
  { id: "b4", location: "Sholinganallur Signal", time: "7:15 PM" },
];

export const droppingPoints: BoardingPoint[] = [
  { id: "d1", location: "Madiwala Police Station", time: "11:30 PM" },
  { id: "d2", location: "Silk Board Junction", time: "11:45 PM" },
  { id: "d3", location: "Electronic City Phase 1", time: "12:05 AM" },
];
