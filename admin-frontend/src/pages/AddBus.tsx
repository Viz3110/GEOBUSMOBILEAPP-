import { useState } from "react";
import { useNavigate } from "react-router-dom";

const AddBus = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    from: "",
    to: "",
    departure: "",
    arrival: "",
    rating: 0,
    price: 0,
    seats: 0,
  });

  const update = (e: any) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async () => {
    await fetch("http://localhost:5000/api/admin/buses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    navigate("/admin/buses");
  };

  return (
    <div className="p-6 min-h-screen bg-gray-100">
      <h1 className="text-xl font-bold mb-4">Add Bus</h1>

      <div className="space-y-3">
        {Object.keys(form).map((key) => (
          <input
            key={key}
            name={key}
            placeholder={key}
            className="p-2 border rounded w-full"
            onChange={update}
          />
        ))}

        <button className="bg-green-600 text-white px-4 py-2" onClick={submit}>
          Save
        </button>
      </div>
    </div>
  );
};

export default AddBus;
