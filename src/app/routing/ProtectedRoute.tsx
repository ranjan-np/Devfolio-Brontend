import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoute = () => {
  const isAuthenticated = !!localStorage.getItem("jwt_token");
  const isAuthenticatedOAuth = !!localStorage.getItem("token");

  if (!isAuthenticated && !isAuthenticatedOAuth) {
    return <Navigate to="/" />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
