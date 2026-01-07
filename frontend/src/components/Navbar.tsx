// import React from "react";
// import { useNavigate } from "react-router-dom";

// const NavBar = () => {
//   const navigate = useNavigate();

//   const userPhone = localStorage.getItem("phone"); // optional
//   const isLoggedIn = !!localStorage.getItem("userId");

//   const handleLogout = () => {
//     localStorage.clear();
//     navigate("/login");
//   };

//   return (
//     <nav className="w-full bg-white shadow-md px-6 py-3 flex items-center justify-between sticky top-0 z-50">

//       {/* LOGO */}
//       <div
//         className="text-xl font-bold text-[#1f2547] cursor-pointer"
//         onClick={() => navigate("/search")}
//       >
//         GeoBus
//       </div>

//       {/* MENU ITEMS */}
//       <div className="flex items-center gap-6">

//         {/* SEARCH */}
//         <button
//           onClick={() => navigate("/search")}
//           className="text-sm font-medium text-gray-700 hover:text-black"
//         >
//           Search
//         </button>

//         {/* MY TRIPS */}
//         {isLoggedIn && (
//           <button
//             onClick={() => navigate("/my-trips")}
//             className="text-sm font-medium text-gray-700 hover:text-black"
//           >
//             My Trips
//           </button>
//         )}

//         {/* PROFILE / LOGOUT */}
//         {isLoggedIn ? (
//           <button
//             onClick={handleLogout}
//             className="bg-red-500 text-white px-4 py-1.5 rounded-lg text-sm"
//           >
//             Logout
//           </button>
//         ) : (
//           <button
//             onClick={() => navigate("/login")}
//             className="bg-[#1f2547] text-white px-4 py-1.5 rounded-lg text-sm"
//           >
//             Login
//           </button>
//         )}
//       </div>
//     </nav>
//   );
// };

// export default NavBar;
