import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const ProfileMenu = () => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const phone = localStorage.getItem("phone");
  const userId = localStorage.getItem("userId");

  const logout = () => {
    localStorage.removeItem("userId");
    localStorage.removeItem("phone");

    navigate("/login", { replace: true });
  };

  if (!userId) return null; // hide the profile menu on login pages

  return (
    <div className="fixed top-4 right-4 z-50">
      <button
        onClick={() => setOpen(!open)}
        className="w-10 h-10 rounded-full bg-[#1f2547] text-white flex items-center justify-center shadow"
      >
        {phone ? phone.charAt(0).toUpperCase() : "U"}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-40 bg-white rounded-lg shadow-lg border p-2 text-sm">
          <p className="text-gray-700 px-2 py-1">
            {phone || "User"}
          </p>

          <button
            className="w-full text-left px-2 py-1 text-red-500 hover:bg-gray-100 rounded"
            onClick={logout}
          >
            Logout
          </button>
        </div>
      )}
    </div>
  );
};

export default ProfileMenu;
