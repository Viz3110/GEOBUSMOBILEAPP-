import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AdminLogin from "../pages/AdminLogin";
import AdminDashboard from "../pages/AdminDashboard";
import BusList from "../pages/BusList";
import AddBus from "../pages/AddBus";

const AdminProtected = ({ children }: any) => {
  const token = localStorage.getItem("adminToken");
  if (!token) return <Navigate to="/admin/login" replace />;
  return children;
};

const AdminRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/admin/login" element={<AdminLogin />} />

        <Route
          path="/admin/dashboard"
          element={
            <AdminProtected>
              <AdminDashboard />
            </AdminProtected>
          }
        />

        <Route
          path="/admin/buses"
          element={
            <AdminProtected>
              <BusList />
            </AdminProtected>
          }
        />

        <Route
          path="/admin/buses/add"
          element={
            <AdminProtected>
              <AddBus />
            </AdminProtected>
          }
        />

        <Route
          path="/admin/buses/edit/:id"
          element={
            <AdminProtected>
            </AdminProtected>
          }
        />

        <Route path="*" element={<Navigate to="/admin/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AdminRouter;
