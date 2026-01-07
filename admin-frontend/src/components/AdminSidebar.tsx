import { Link } from "react-router-dom";

const AdminSidebar = () => {
  return (
    <div className="w-64 bg-[#1f2547] text-white min-h-screen p-5">
      <h2 className="text-2xl font-bold mb-8">Admin Panel</h2>

      <nav className="flex flex-col gap-4">
        <Link to="/admin" className="hover:text-green-400">Dashboard</Link>
        <Link to="/admin/buses" className="hover:text-green-400">Manage Buses</Link>
        <Link to="/admin/bookings" className="hover:text-green-400">Manage Bookings</Link>
      </nav>
    </div>
  );
};

export default AdminSidebar;
