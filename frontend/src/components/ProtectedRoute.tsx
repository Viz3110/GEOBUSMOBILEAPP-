import { Navigate } from "react-router-dom";
import type { ReactNode } from "react";

interface ProtectedRouteProps {
  children: ReactNode;
}

const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const userId = localStorage.getItem("userId");

  // If no user is logged in → redirect to login
  if (!userId) {
    return <Navigate to="/login" replace />;
  }

  // Else render the protected component
  return <>{children}</>;
};

export default ProtectedRoute;
