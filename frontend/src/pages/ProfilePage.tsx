import React from "react";
import { useNavigate } from "react-router-dom";

const ProfilePage: React.FC = () => {
  const navigate = useNavigate();

  const phone = localStorage.getItem("userPhone") || "";
  const userId = localStorage.getItem("userId") || "";

  const handleLogout = () => {
    localStorage.removeItem("userId");
    localStorage.removeItem("userPhone");

    navigate("/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-[#d6f2d6] p-4">
      <h1 className="text-xl font-bold mb-6">My Profile</h1>

      <div className="bg-white p-4 rounded-xl shadow space-y-4">
        {/* Phone */}
        <div>
          <h3 className="font-semibold text-gray-700">Phone Number</h3>
          <p className="text-gray-900">{phone || "Not available"}</p>
        </div>

        {/* User ID */}
        <div>
          <h3 className="font-semibold text-gray-700">User ID</h3>
          <p className="text-gray-900 text-sm break-all">
            {userId || "Not available"}
          </p>
        </div>

        {/* My Trips */}
        <button
          onClick={() => navigate("/my-trips")}
          className="w-full bg-[#1f2547] text-white py-3 rounded-xl font-semibold"
        >
          View My Trips
        </button>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="w-full bg-red-600 text-white py-3 rounded-xl font-semibold"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default ProfilePage;
