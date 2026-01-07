import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const BusList = () => {
  const [buses, setBuses] = useState([]);

  const fetchBuses = async () => {
    const res = await fetch("http://localhost:5000/api/admin/buses");
    const data = await res.json();
    if (data.success) setBuses(data.buses);
  };

  const deleteBus = async (id: number) => {
    if (!confirm("Delete this bus?")) return;

    await fetch(`http://localhost:5000/api/admin/buses/${id}`, {
      method: "DELETE",
    });

    fetchBuses();
  };

  useEffect(() => {
    fetchBuses();
  }, []);

  return (
    <div className="min-h-screen p-6 bg-gray-100">
      <h1 className="text-2xl font-bold mb-4">Bus List</h1>

      <Link
        to="/admin/buses/add"
        className="bg-green-600 text-white px-4 py-2 rounded"
      >
        + Add Bus
      </Link>

      <div className="mt-4 space-y-3">
        {buses.map((bus: any) => (
          <div key={bus.id} className="bg-white p-4 rounded shadow flex justify-between">
            <div>
              <h3 className="font-bold">{bus.name}</h3>
              <p className="text-sm">
                {bus.from} → {bus.to}
              </p>
            </div>

            <div className="space-x-3">
              <Link
                to={`/admin/buses/edit/${bus.id}`}
                className="text-blue-600"
              >
                Edit
              </Link>

              <button
                className="text-red-600"
                onClick={() => deleteBus(bus.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BusList;
