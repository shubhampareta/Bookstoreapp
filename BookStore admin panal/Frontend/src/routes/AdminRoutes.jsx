import { Routes, Route } from "react-router-dom";
import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
import AdminLayout from "../layout/AdminLayout";
import ProtectedRoute from "../pages/ProtectedRoute";
import AdminEnrollments from "../pages/AdminEnrollments";

export default function AdminRoutes() {
  return (
    <Routes>
      {/* ADMIN LOGIN */}
      <Route path="login" element={<Login />} />

      {/* PROTECTED ADMIN AREA */}
      <Route element={<ProtectedRoute />}>
        <Route element={<AdminLayout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="enrollments" element={<AdminEnrollments />} />
        </Route>
      </Route>
    </Routes>
  );
}
