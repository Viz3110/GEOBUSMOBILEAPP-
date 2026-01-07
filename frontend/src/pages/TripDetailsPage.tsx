import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

type Passenger = {
  id?: string;
  name: string;
  gender: string;
  age: number;
};

type Booking = {
  id: string;
  ticketId: string;
  from: string;
  to: string;
  date: string;
  seats: string[];
  boarding?: string;
  dropping?: string;
  totalPrice: number;
  passengers: Passenger[];
};

const TripDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [booking, setBooking] = useState<Booking | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      setError("Invalid booking id");
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    const fetchBooking = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch(`http://localhost:5000/api/booking/${id}`, {
          signal: controller.signal,
        });

        if (!res.ok) {
          throw new Error(`Server returned ${res.status}`);
        }

        const data = await res.json();

        if (!data.success) {
          throw new Error(data.message || "Failed to load booking");
        }

        setBooking(data.booking);
      } catch (err: any) {
        if (err.name === "AbortError") return;
        console.error("Fetch booking error:", err);
        setError(err.message || "Failed to fetch booking");
      } finally {
        setLoading(false);
      }
    };

    fetchBooking();

    return () => {
      controller.abort();
    };
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600">
        Loading booking details...
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-600">
        Error: {error}
      </div>
    );
  }

  if (!booking) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600">
        No booking found.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#d6f2d6] p-4">
      <h1 className="text-xl font-bold mb-4">Trip Details</h1>

      <div className="bg-white p-4 shadow rounded-xl">
        <p className="text-sm text-gray-600">Ticket ID: {booking.ticketId}</p>

        <h2 className="text-lg font-bold mt-2">
          {booking.from} → {booking.to}
        </h2>

        <p className="text-sm text-gray-600">{booking.date}</p>

        <div className="mt-4">
          <h3 className="font-bold text-md">Passengers</h3>
          {(booking.passengers?.length ?? 0) === 0 && (
            <div className="text-sm text-gray-500 mt-2">No passengers listed.</div>
          )}
          {booking.passengers?.map((p, i) => (
            <div key={p.id ?? i} className="p-2 bg-gray-50 rounded-md mt-2 border">
              {p.name} — {p.gender}, {p.age} yrs
            </div>
          ))}
        </div>

        <div className="mt-4">
          <h3 className="font-bold text-md">Seats</h3>
          <p>{booking.seats?.join(", ") ?? "N/A"}</p>
        </div>

        <div className="mt-4">
          <h3 className="font-bold text-md">Boarding & Dropping</h3>
          <p>Boarding: {booking.boarding ?? "N/A"}</p>
          <p>Dropping: {booking.dropping ?? "N/A"}</p>
        </div>

        <div className="mt-4 font-bold text-md">Total Paid: ₹{booking.totalPrice}</div>
      </div>
    </div>
  );
};

export default TripDetailsPage;
