import { Routes, Route } from "react-router-dom";
import ManageBuses from "./pages/ManageBuses";
import ManageBookings from "./pages/ManageBookings";

function App() {
  return (
    <Routes>
      <Route path="/buses" element={<ManageBuses />} />
      <Route path="/bookings" element={<ManageBookings />} />
    </Routes>
  );
}

export default App;
