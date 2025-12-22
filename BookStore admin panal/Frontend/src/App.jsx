import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import ProtectedRoute from "./pages/ProtectedRoute";

/* ===== PAGES ===== */
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Books from "./pages/Books";
import Orders from "./pages/Orders";
import Users from "./pages/Users";
import AdminUserDetails from "./pages/AdminUserDetails";
import AdminCourses from "./pages/AdminCourses";
import AdminLessons from "./pages/AdminLessons";
import AdminCourseAnalytics from "./pages/AdminCourseAnalytics";

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          {/* ========== PUBLIC ========== */}
          <Route path="/" element={<Login />} />

          {/* ========== PROTECTED ========== */}
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<Dashboard />} />

            {/* BOOKS */}
            <Route path="/books" element={<Books />} />

            {/* USERS */}
            <Route path="/users" element={<Navigate to="/manage-users" />} />
            <Route path="/manage-users" element={<Users />} />
            <Route
              path="/manage-users/:userId"
              element={<AdminUserDetails />}
            />

            {/* ORDERS */}
            <Route path="/orders" element={<Orders />} />

            {/* COURSES */}
            <Route path="/courses" element={<AdminCourses />} />
            <Route
              path="/courses/:id/lessons"
              element={<AdminLessons />}
            />
            <Route
              path="/courses/:courseId/analytics"
              element={<AdminCourseAnalytics />}
            />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
