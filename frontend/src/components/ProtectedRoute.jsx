import React from "react";
import { useAuth } from "../context/AuthContext";
import { Navigate, Outlet } from "react-router-dom";

function ProtectedRoute() {
  const { currentUser, loading } = useAuth();

  if (loading) {
    return (
      <div
        className="page-shell flex min-h-[calc(100vh-4.5rem)] items-center justify-center gap-3 text-sm text-[#68766d]"
        role="status"
      >
        <span className="h-5 w-5 animate-spin rounded-full border-2 border-[#dbe7db] border-t-[#4d8060]" />
        Checking your account...
      </div>
    );
  }
  return currentUser ? <Outlet /> : <Navigate to="/login" replace />;
}

export default ProtectedRoute;
