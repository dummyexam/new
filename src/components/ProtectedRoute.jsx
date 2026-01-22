import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// Role-Based Access Control
// User Roles
// Role	Permissions
// Manager	Full access to all endpoints within their restaurant
// Waiter	View tables/orders, create orders and order items, cannot edit/delete orders
// Chef	View tables/orders, update order status to preparing or served
// Cashier	View tables/orders, update order status to paid, update table status to free

const ProtectedRoute = ({ children, allowedRoles = ["manager", "waiter", "chef", "cashier"] }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(user.UserRole)) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

export default ProtectedRoute;