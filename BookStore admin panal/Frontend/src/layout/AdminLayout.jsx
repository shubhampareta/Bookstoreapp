import { NavLink } from "react-router-dom";
import {
  FiHome,
  FiBook,
  FiUsers,
  FiShoppingCart,
  FiLogOut,
} from "react-icons/fi";

function Sidebar() {
  return (
    <div className="sidebar p-3 text-white" style={{ width: 240 }}>
      <h5 className="mb-4">🌙 Admin Panel</h5>

      <NavLink to="/dashboard" className="d-block p-2 mb-2">
        <FiHome className="me-2" />
        Dashboard
      </NavLink>

      <NavLink to="/books" className="d-block p-2 mb-2">
        <FiBook className="me-2" />
        Books
        <span className="sidebar-badge ms-2">1</span>
      </NavLink>

      <NavLink to="/courses" className="d-block p-2 mb-2">
        📚 Courses
        <span className="sidebar-badge ms-2">draft</span>
      </NavLink>

      <NavLink to="/orders" className="d-block p-2 mb-2">
        <FiShoppingCart className="me-2" />
        Orders
      </NavLink>

      <NavLink to="/manage-users" className="d-block p-2 mb-4">
        <FiUsers className="me-2" />
        Users
      </NavLink>

      <hr />

      <button className="btn btn-danger w-100 mt-3">
        <FiLogOut className="me-2" />
        Logout
      </button>
    </div>
  );
}

export default Sidebar;
