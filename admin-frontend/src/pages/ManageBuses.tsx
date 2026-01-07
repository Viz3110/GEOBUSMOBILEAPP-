import { useEffect, useState } from "react";

const API_URL = "http://localhost:5000/admin";

interface Bus {
  id: number;
  name: string;
  from: string;
  to: string;
  departure: string;
  arrival: string;
  price: number;
  seats: number;
  rating: number;
}

const ManageBuses = () => {
  const [buses, setBuses] = useState<Bus[]>([]);
  const [loading, setLoading] = useState(true);

  // Form State (Add + Edit)
  const [form, setForm] = useState({
    name: "",
    from: "",
    to: "",
    departure: "",
    arrival: "",
    price: "",
    seats: "",
  });

  const [editingId, setEditingId] = useState<number | null>(null);

  // Fetch all buses
  const loadBuses = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API_URL}/buses`);
      const data = await res.json();
      if (data.success) setBuses(data.buses);
    } catch (err) {
      console.error("Failed to fetch buses:", err);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadBuses();
  }, []);

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Create Bus
  const handleCreate = async () => {
    try {
      const res = await fetch(`${API_URL}/buses`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (data.success) {
        alert("Bus Added!");
        loadBuses();
        setForm({
          name: "",
          from: "",
          to: "",
          departure: "",
          arrival: "",
          price: "",
          seats: "",
        });
      }
    } catch (err) {
      console.error("Error creating bus", err);
    }
  };

  // Delete Bus
  const handleDelete = async (id: number) => {
    if (!confirm("Delete this bus?")) return;

    try {
      const res = await fetch(`${API_URL}/buses/${id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (data.success) {
        loadBuses();
      }
    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  // Populate form for editing
  const handleEdit = (bus: Bus) => {
    setEditingId(bus.id);
    setForm({
      name: bus.name,
      from: bus.from,
      to: bus.to,
      departure: bus.departure,
      arrival: bus.arrival,
      price: String(bus.price),
      seats: String(bus.seats),
    });
  };

  // Update Bus
  const handleUpdate = async () => {
    try {
      const res = await fetch(`${API_URL}/buses/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (data.success) {
        alert("Updated Successfully!");
        setEditingId(null);
        loadBuses();
        setForm({
          name: "",
          from: "",
          to: "",
          departure: "",
          arrival: "",
          price: "",
          seats: "",
        });
      }
    } catch (err) {
      console.error("Error updating bus:", err);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Manage Buses</h1>

      {/* Form Section */}
      <div className="bg-white p-6 shadow rounded-xl mb-8">
        <h2 className="text-lg font-semibold mb-4">
          {editingId ? "Edit Bus" : "Add New Bus"}
        </h2>

        <div className="grid grid-cols-2 gap-4">
          <input name="name" value={form.name} onChange={handleInput} placeholder="Bus Name" className="border p-2 rounded" />
          <input name="from" value={form.from} onChange={handleInput} placeholder="From" className="border p-2 rounded" />
          <input name="to" value={form.to} onChange={handleInput} placeholder="To" className="border p-2 rounded" />
          <input name="departure" value={form.departure} onChange={handleInput} placeholder="Departure Time" className="border p-2 rounded" />
          <input name="arrival" value={form.arrival} onChange={handleInput} placeholder="Arrival Time" className="border p-2 rounded" />
          <input name="price" value={form.price} onChange={handleInput} placeholder="Price" className="border p-2 rounded" />
          <input name="seats" value={form.seats} onChange={handleInput} placeholder="Seats" className="border p-2 rounded" />
        </div>

        <button
          onClick={editingId ? handleUpdate : handleCreate}
          className="mt-4 bg-green-600 text-white px-4 py-2 rounded"
        >
          {editingId ? "Update Bus" : "Add Bus"}
        </button>
      </div>

      {/* Table Section */}
      <div className="bg-white p-6 shadow rounded-xl">
        <h2 className="text-lg font-semibold mb-4">All Buses</h2>

        {loading ? (
          <p>Loading...</p>
        ) : (
          <table className="w-full border">
            <thead>
              <tr className="bg-gray-200">
                <th className="p-2 border">Name</th>
                <th className="p-2 border">Route</th>
                <th className="p-2 border">Time</th>
                <th className="p-2 border">Price</th>
                <th className="p-2 border">Seats</th>
                <th className="p-2 border">Actions</th>
              </tr>
            </thead>
            <tbody>
              {buses.map((bus) => (
                <tr key={bus.id}>
                  <td className="border p-2">{bus.name}</td>
                  <td className="border p-2">{bus.from} → {bus.to}</td>
                  <td className="border p-2">
                    {bus.departure} - {bus.arrival}
                  </td>
                  <td className="border p-2">₹{bus.price}</td>
                  <td className="border p-2">{bus.seats}</td>
                  <td className="border p-2 flex gap-2">
                    <button
                      className="bg-blue-500 text-white px-3 py-1 rounded"
                      onClick={() => handleEdit(bus)}
                    >Edit</button>

                    <button
                      className="bg-red-600 text-white px-3 py-1 rounded"
                      onClick={() => handleDelete(bus.id)}
                    >Delete</button>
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

export default ManageBuses;
