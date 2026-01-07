import React, { useEffect, useState } from "react";

interface Passenger {
  name: string;
  gender: string;
  age: number;
}

interface Booking {
  id: string;
  ticketId: string;
  from: string;
  to: string;
  date: string;
  totalPrice: number;
  seats: string[];
  passengers: Passenger[];
}

const MyTripsPage: React.FC = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    if (!userId) return;

    const fetchBookings = async () => {
      try {
        const res = await fetch(
          `http://localhost:5000/api/booking/user/${userId}`
        );
        const data = await res.json();
        if (data.success) {
          setBookings(data.bookings);
        }
      } catch (err) {
        console.error(err);
      }
    };

    fetchBookings();
  }, [userId]);

  if (!bookings.length) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600">
        No bookings found.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#d6f2d6] p-4">
      <h1 className="text-xl font-bold mb-4">My Trips</h1>

      <div className="space-y-4">
        {bookings.map((b, idx) => (
          <div key={idx} className="bg-white rounded-xl p-4 shadow">
            <div className="flex justify-between">
              <div>
                <div className="text-lg font-bold">
                  {b.from} → {b.to}
                </div>
                <div className="text-sm text-gray-600">{b.date}</div>
              </div>
              <div className="text-sm font-semibold">₹{b.totalPrice}</div>
            </div>

            <div className="mt-3 text-sm text-gray-700">
              <p>Ticket ID: {b.ticketId}</p>
              <p>Seats: {b.seats.join(", ")}</p>
              <p>
                Passengers:{" "}
                {(b.passengers ?? []).map((p) => p.name).join(", ")}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyTripsPage;
