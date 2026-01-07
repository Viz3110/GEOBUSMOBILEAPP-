import { useState } from "react";
import { useNavigate } from "react-router-dom";

const SearchPage = () => {
  const navigate = useNavigate();

  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");

  const handleSearch = async () => {
    if (!from || !to || !date) {
      alert("Please fill all fields");
      return;
    }

    try {
      const res = await fetch(
        `http://localhost:5000/api/bus/search?from=${from}&to=${to}&date=${date}`
      );

      const data = await res.json();

      if (!data.success) {
        alert("No buses found");
        return;
      }

      // Navigate to results page with the response + search data
      navigate("/results", {
        state: {
          buses: data.buses,
          from,
          to,
          date
        }
      });

    } catch (err) {
      console.error("Search error:", err);
      alert("Error searching buses");
    }
  };

  return (
    <div className="min-h-screen bg-[#d6f2d6] p-6 flex justify-center">
      <div className="w-full max-w-xl bg-white p-6 rounded-xl shadow">

        <h1 className="text-2xl font-bold mb-4 text-gray-800">Search Buses</h1>

        {/* From */}
        <label className="text-sm font-medium">From</label>
        <input
          type="text"
          className="w-full border rounded-lg px-3 py-2 mb-3"
          placeholder="Enter starting location"
          value={from}
          onChange={(e) => setFrom(e.target.value)}
        />

        {/* To */}
        <label className="text-sm font-medium">To</label>
        <input
          type="text"
          className="w-full border rounded-lg px-3 py-2 mb-3"
          placeholder="Enter destination"
          value={to}
          onChange={(e) => setTo(e.target.value)}
        />

        {/* Date */}
        <label className="text-sm font-medium">Travel Date</label>
        <input
          type="date"
          className="w-full border rounded-lg px-3 py-2 mb-5"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        {/* Search Button */}
        <button
          onClick={handleSearch}
          className="w-full py-3 bg-[#1f2547] text-white font-semibold rounded-lg"
        >
          Search Buses →
        </button>
      </div>
    </div>
  );
};

export default SearchPage;
