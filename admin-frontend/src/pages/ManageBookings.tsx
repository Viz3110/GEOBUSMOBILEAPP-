import { useEffect, useState } from "react";

const API_URL = "http://localhost:5000/admin";

interface Booking {
  id: number;
  user: { name: string; phone: string };
  bus: { name: string; from: string; to: string };
  totalPrice: number;
  createdAt: string;
  passengers: { name: string; age: number; gender: string }[];
}

const ManageBookings = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  const loadBookings = async () => {
    try {
      const res = await fetch(`${API_URL}/bookings`);
      const data = await res.json();

      if (data.success) setBookings(data.bookings);
    } catch (err) {
      console.error("Failed to fetch bookings:", err);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadBookings();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Manage Bookings</h1>

      <div className="bg-white p-6 shadow rounded-xl">
        {loading ? (
          <p>Loading...</p>
        ) : bookings.length === 0 ? (
          <p>No bookings found.</p>
        ) : (
          <table className="w-full border">
            <thead>
              <tr className="bg-gray-200">
                <th className="p-2 border">Booking ID</th>
                <th className="p-2 border">User</th>
                <th className="p-2 border">Bus</th>
                <th className="p-2 border">Passengers</th>
                <th className="p-2 border">Amount</th>
                <th className="p-2 border">Date</th>
              </tr>
            </thead>

            <tbody>
              {bookings.map((b) => (
                <tr key={b.id}>
                  <td className="border p-2">{b.id}</td>
                  <td className="border p-2">
                    {b.user.name}
                    <br />
                    <small className="text-gray-600">{b.user.phone}</small>
                  </td>

                  <td className="border p-2">
                    {b.bus.name}
                    <br />
                    <small>
                      {b.bus.from} → {b.bus.to}
                    </small>
                  </td>

                  <td className="border p-2">
                    {b.passengers.map((p, i) => (
                      <div key={i}>
                        {p.name} ({p.age}, {p.gender})
                      </div>
                    ))}
                  </td>

                  <td className="border p-2">₹{b.totalPrice}</td>

                  <td className="border p-2">
                    {new Date(b.createdAt).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default ManageBookings;
