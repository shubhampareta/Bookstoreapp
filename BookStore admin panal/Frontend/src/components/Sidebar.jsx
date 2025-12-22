import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  FaBars,
  FaTimes,
  FaHome,
  FaBook,
  FaShoppingCart,
  FaUsers,
  FaSignOutAlt,
  FaMoon,
  FaGraduationCap, // ✅ NEW ICON
} from "react-icons/fa";

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);

  const isActive = (path) =>
    location.pathname === path ? "active" : "";

  const logout = () => {
    localStorage.removeItem("adminToken");
    navigate("/");
  };

  const toggleTheme = () => {
    const root = document.documentElement;
    const theme = root.getAttribute("data-theme");
    root.setAttribute(
      "data-theme",
      theme === "dark" ? "light" : "dark"
    );
  };

  return (
    <>
      {/* ===== MOBILE TOP BAR ===== */}
      <div className="mobile-topbar">
        <button className="menu-btn" onClick={() => setOpen(true)}>
          <FaBars />
        </button>
        <span className="topbar-title">Admin Panel</span>
      </div>

      {/* ===== OVERLAY ===== */}
      {open && <div className="overlay" onClick={() => setOpen(false)} />}

      {/* ===== SIDEBAR ===== */}
      <aside className={`sidebar ${open ? "open" : ""}`}>
        <div className="sidebar-header">
          <h5>Admin</h5>
          <button className="close-btn" onClick={() => setOpen(false)}>
            <FaTimes />
          </button>
        </div>

        <button className="theme-btn" onClick={toggleTheme}>
          <FaMoon /> Theme
        </button>

        {/* ===== DASHBOARD ===== */}
        <button
          className={isActive("/dashboard")}
          onClick={() => {
            navigate("/dashboard");
            setOpen(false);
          }}
        >
          <FaHome /> Dashboard
        </button>

        {/* ===== BOOKS ===== */}
        <button
          className={isActive("/books")}
          onClick={() => {
            navigate("/books");
            setOpen(false);
          }}
        >
          <FaBook /> Books
        </button>

        {/* ===== COURSES (NEW) ===== */}
        <button
          className={isActive("/courses")}
          onClick={() => {
            navigate("/courses");
            setOpen(false);
          }}
        >
          <FaGraduationCap /> Courses
        </button>

        {/* ===== ORDERS ===== */}
        <button
          className={isActive("/orders")}
          onClick={() => {
            navigate("/orders");
            setOpen(false);
          }}
        >
          <FaShoppingCart /> Orders
        </button>

        {/* ===== USERS ===== */}
        <button
          className={isActive("/users")}
          onClick={() => {
            navigate("/users");
            setOpen(false);
          }}
        >
          <FaUsers /> Users
        </button>

        {/* ===== LOGOUT ===== */}
        <button className="logout-btn" onClick={logout}>
          <FaSignOutAlt /> Logout
        </button>
      </aside>
    </>
  );
}
 