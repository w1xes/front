import { Navigate, Outlet, useLocation } from "react-router";
import { useAuth } from "../auth/useAuth";

// Керує лише клієнтським сценарієм: це не серверна авторизація.
function RequireAuth() {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return <Outlet />;
}

export default RequireAuth;
