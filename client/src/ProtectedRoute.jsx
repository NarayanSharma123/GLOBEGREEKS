import React from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";

const ProtectedRoute = () => {
  const token = localStorage.getItem("jwt");
  const location = useLocation();

  if (!token) {
    return <Navigate to="/user/login" replace state={{ from: location }} />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
