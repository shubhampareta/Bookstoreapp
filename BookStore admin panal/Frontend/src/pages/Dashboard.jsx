import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";
import {
  FiBook,
  FiUsers,
  FiShoppingCart,
  FiAlertTriangle,
  FiTrendingUp,
  FiClock,
} from "react-icons/fi";

/* ===== CHART ===== */
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

/* ================= STAT CARD ================= */
function StatCard({ title, value, icon, color, onClick }) {
  return (
    <div className="col-md-3">
      <div
        className="card border-0 shadow-sm h-100"
        onClick={onClick}
        style={{ cursor: "pointer" }}
      >
        <div className="card-body d-flex justify-content-between align-items-center">
          <div>
            <div className="text-muted small">{title}</div>
            <div className="fw-bold fs-3">{value}</div>
          </div>

          <div
            className={`rounded-circle bg-${color} bg-opacity-10 text-${color}`}
            style={{
              width: 48,
              height: 48,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 20,
            }}
          >
            {icon}
          </div>
        </div>
      </div>
    </div>
  );
}

function Dashboard() {
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    books: 0,
    users: 0,
    orders: 0,
    enrollments: 0,
  });

  const [alerts, setAlerts] = useState({
    lowStock: 0,
    pendingOrders: 0,
    draftCourses: 0,
  });

  const [orderChart, setOrderChart] = useState([]);
  const [activities, setActivities] = useState([]);

  /* ================= LOAD DASHBOARD ================= */
  const loadDashboard = async () => {
    try {
      const res = await api.get("/analytics/dashboard");

      setStats({
        books: res.data.books || 0,
        users: res.data.users || 0,
        orders: res.data.orders || 0,
        enrollments: res.data.enrollments || 0,
      });

      setAlerts({
        lowStock: res.data.lowStock || 0,
        pendingOrders: res.data.pendingOrders || 0,
        draftCourses: res.data.draftCourses || 0,
      });

      /* DEMO DATA (safe) */
      setOrderChart([
        { date: "10 Dec", orders: 2 },
        { date: "11 Dec", orders: 4 },
        { date: "12 Dec", orders: 3 },
        { date: "13 Dec", orders: 1 },
        { date: "14 Dec", orders: 1 },
        { date: "15 Dec", orders: 2 },
      ]);

      setActivities([
        "User Rahul enrolled in React Course",
        "Order #1023 completed",
        "Book 'Python Basics' stock updated",
        "New user Ankit registered",
      ]);
    } catch (err) {
      console.error("Dashboard load failed");
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  return (
    <div className="p-4">
      {/* ================= HEADER ================= */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold">📊 Admin Dashboard</h3>

        <div className="d-flex gap-2">
          <button
            className="btn btn-primary"
            onClick={() => navigate("/books")}
          >
            ➕ Add Book
          </button>

          <button
            className="btn btn-success"
            onClick={() => navigate("/orders")}
          >
            📤 Export Orders
          </button>
        </div>
      </div>

      {/* ================= STATS ================= */}
      <div className="row g-3 mb-4">
        <StatCard
          title="Total Books"
          value={stats.books}
          icon={<FiBook />}
          color="primary"
          onClick={() => navigate("/books")}
        />

        <StatCard
          title="Total Users"
          value={stats.users}
          icon={<FiUsers />}
          color="success"
          onClick={() => navigate("/users")}
        />

        <StatCard
          title="Total Orders"
          value={stats.orders}
          icon={<FiShoppingCart />}
          color="warning"
          onClick={() => navigate("/orders")}
        />

        <StatCard
          title="Enrollments"
          value={stats.enrollments}
          icon={<FiTrendingUp />}
          color="info"
          onClick={() => navigate("/courses")}
        />
      </div>

      {/* ================= ALERTS ================= */}
      <div className="card mb-4 border-0 shadow-sm">
        <div className="card-body">
          <h5 className="mb-3">
            <FiAlertTriangle className="me-2 text-danger" />
            Alerts
          </h5>

          <ul className="mb-0">
            {alerts.lowStock > 0 && (
              <li className="text-danger">
                ⚠️ {alerts.lowStock} book low in stock
              </li>
            )}

            {alerts.pendingOrders > 0 && (
              <li className="text-warning">
                🕒 {alerts.pendingOrders} orders pending
              </li>
            )}

            {alerts.draftCourses > 0 && (
              <li className="text-info">
                📚 {alerts.draftCourses} draft courses
              </li>
            )}

            {alerts.lowStock === 0 &&
              alerts.pendingOrders === 0 &&
              alerts.draftCourses === 0 && (
                <li className="text-success">
                  ✅ No critical alerts
                </li>
              )}
          </ul>
        </div>
      </div>

      {/* ================= CHART + ACTIVITY ================= */}
      <div className="row g-3">
        {/* ORDERS CHART */}
        <div className="col-md-8">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body">
              <h5 className="mb-3">
                📈 Orders (Last 6 Days)
              </h5>

              <ResponsiveContainer width="100%" height={260}>
                <LineChart data={orderChart}>
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="orders"
                    stroke="#2563eb"
                    strokeWidth={3}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* ACTIVITY */}
        <div className="col-md-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body">
              <h5 className="mb-3">
                <FiClock className="me-2" />
                Recent Activity
              </h5>

              <ul className="list-unstyled">
                {activities.map((a, i) => (
                  <li key={i} className="mb-2 text-muted">
                    • {a}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
