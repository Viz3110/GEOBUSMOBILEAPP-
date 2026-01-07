// src/pages/BusResultsPage.tsx
import React, { useEffect, useState, useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../utils/api"; // your axios instance
import type { Schedule, SearchResponse } from "../types";
import BusCard from "../components/BusCard";
import FilterSidebar from "../components/FilterSidebar";

const parseQuery = (search: string) => {
  const qp = new URLSearchParams(search);
  return {
    from: qp.get("from") || "",
    to: qp.get("to") || "",
    date: qp.get("date") || "",
  };
};

const BusResultsPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { from, to, date } = parseQuery(location.search);

  const [loading, setLoading] = useState(false);
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [count, setCount] = useState<number>(0);
  const [filters, setFilters] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<"ratings"|"departure"|"price">("ratings");
  const [page, setPage] = useState(1);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        // call your backend endpoint - change params to match backend
        const res = await api.get<SearchResponse>("/buses/search", {
          params: { from, to, date }
        });
        setSchedules(res.data.schedules);
        setCount(res.data.count ?? res.data.schedules.length);
      } catch (err) {
        console.error("Search API failed, falling back to mock data", err);
        // fallback mock data - useful when backend not available
        const mock: Schedule[] = Array.from({length: 6}).map((_, i) => ({
          id: 3000 + i,
          busId: 100 + i,
          routeId: 10,
          departAt: new Date(Date.now() + (i+1)*3600*1000).toISOString(),
          price: 1123 + i*50,
          bus: { id: 100 + i, name: "VJ Holidays", totalSeats: 40, type: "AC Sleeper" }
        }));
        setSchedules(mock);
        setCount(mock.length);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [from, to, date]);

  const toggleFilter = (key: string) => {
    setFilters(prev => prev.includes(key) ? prev.filter(k=>k!==key) : [...prev, key]);
  };

  const clearFilters = () => setFilters([]);

  const filtered = useMemo(() => {
    // For now, filter is a placeholder. Extend as per your schema.
    if (!filters.length) return schedules;
    return schedules.filter(s => {
      // example: if filter VOLVO, match bus.type includes 'Volvo'
      return filters.every(f => {
        if (f === "VOLVO") return (s.bus?.type ?? "").toLowerCase().includes("volvo");
        if (f === "AC") return (s.bus?.type ?? "").toLowerCase().includes("ac");
        return true;
      });
    });
  }, [schedules, filters]);

  const sorted = useMemo(() => {
    const arr = [...filtered];
    if (sortBy === "price") arr.sort((a,b)=> (a.price||0) - (b.price||0));
    if (sortBy === "departure") arr.sort((a,b)=> (new Date(a.departAt).getTime()) - (new Date(b.departAt).getTime()));
    // ratings not present in schedule - keep as is
    return arr;
  }, [filtered, sortBy]);

  const handleViewSeats = (schedule: Schedule) => {
    // navigate to seat selection - pass schedule id
    navigate(`/seats/${schedule.id}`, { state: { schedule } });
  };

  return (
    <div className="w-full min-h-screen bg-gradient-to-b from-[#d6f2d6] to-[#c7ead8] p-6">
      <div className="max-w-7xl mx-auto">
        {/* Search summary + top filters */}
        <div className="bg-white rounded-lg p-4 mb-6 shadow flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-sm text-gray-700 font-medium"> {count} Buses Found</div>
          <div className="flex items-center gap-3">
            <div className="text-sm text-gray-600">Sort by:</div>
            <select value={sortBy} onChange={e=>setSortBy(e.target.value as any)} className="border rounded px-3 py-1">
              <option value="ratings">Ratings</option>
              <option value="departure">Departure Time</option>
              <option value="price">Price</option>
            </select>
          </div>
        </div>

        <div className="flex gap-6">
          {/* Sidebar */}
          <FilterSidebar selected={filters} onToggle={toggleFilter} onClear={clearFilters} />

          {/* Results list */}
          <div className="flex-1 space-y-4">
            {loading ? (
              <div className="text-center py-20">Loading...</div>
            ) : sorted.length === 0 ? (
              <div className="text-center py-12">No buses found.</div>
            ) : (
              sorted.map(s => (
                <BusCard key={s.id} schedule={s} onViewSeats={handleViewSeats} />
              ))
            )}

            {/* Pagination (simple) */}
            <div className="flex justify-center mt-6">
              <button className="px-4 py-2 border rounded-l" onClick={()=>setPage(p=>Math.max(1,p-1))}>Prev</button>
              <div className="px-4 py-2 border-t border-b">Page {page}</div>
              <button className="px-4 py-2 border rounded-r" onClick={()=>setPage(p=>p+1)}>Next</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusResultsPage;
