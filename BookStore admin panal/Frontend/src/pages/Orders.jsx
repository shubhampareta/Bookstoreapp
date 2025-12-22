import { useEffect, useMemo, useState } from "react";
import api from "../api/api";
import Sidebar from "../components/Sidebar";
import { exportToCSV } from "../utils/exportCSV";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [loading, setLoading] = useState(true);

  /* ======================
     FETCH ALL ORDERS (ADMIN)
  ====================== */
  const fetchOrders = async () => {
    try {
      const res = await api.get("/orders"); // 👉 /api/admin/orders
      setOrders(res.data);
    } catch (err) {
      console.log("Orders fetch error", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  /* ======================
     UPDATE ORDER STATUS
  ====================== */
  const updateStatus = async (id, status) => {
    try {
      await api.put(`/orders/${id}/status`, { status });
      fetchOrders();
    } catch (err) {
      console.log("Status update failed", err);
    }
  };

  /* ======================
     STATUS BADGE COLOR
  ====================== */
  const getBadgeClass = (status = "Placed") => {
    switch (status) {
      case "Delivered":
        return "bg-success";
      case "Shipped":
        return "bg-primary";
      case "Confirmed":
        return "bg-info";
      case "Cancelled":
        return "bg-danger";
      default:
        return "bg-secondary";
    }
  };

  /* ======================
     SEARCH + FILTER
  ====================== */
  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const email = order.user?.email?.toLowerCase() || "";
      const booksText =
        order.items
          ?.map((i) => i.book?.title)
          .join(" ")
          .toLowerCase() || "";

      const matchesSearch =
        email.includes(search.toLowerCase()) ||
        booksText.includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" ||
        (order.status || "Placed") === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [orders, search, statusFilter]);

  /* ======================
     CSV EXPORT DATA
  ====================== */
  const csvData = filteredOrders.map((o) => ({
    OrderID: o._id,
    User: o.user?.name || "",
    Email: o.user?.email || "",
    TotalAmount: o.totalAmount ?? 0,
    Status: o.status || "Placed",
    Books: o.items
      ?.map((i) => `${i.book?.title} x${i.quantity}`)
      .join(" | "),
  }));

  /* ======================
     UI
  ====================== */
  return (
    <div className="d-flex admin-wrapper">
      <Sidebar />

      <div className="flex-grow-1 p-4 bg-light">
        {/* HEADER */}
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h4>Orders</h4>
          <button
            className="btn btn-success"
            onClick={() => exportToCSV("orders.csv", csvData)}
          >
            ⬇ Export CSV
          </button>
        </div>

        {/* SEARCH + FILTER */}
        <div className="row g-2 mb-3">
          <div className="col-md-6">
            <input
              className="form-control"
              placeholder="Search by email or book name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="col-md-3">
            <select
              className="form-select"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Status</option>
              <option value="Placed">Placed</option>
              <option value="Confirmed">Confirmed</option>
              <option value="Shipped">Shipped</option>
              <option value="Delivered">Delivered</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>
        </div>

        {/* TABLE */}
        <div className="table-responsive">
          <table className="table table-bordered bg-white align-middle">
            <thead className="table-dark">
              <tr>
                <th>User</th>
                <th>Email</th>
                <th>Books</th>
                <th>Total</th>
                <th>Status</th>
                <th>Update</th>
              </tr>
            </thead>

            <tbody>
              {loading && (
                <tr>
                  <td colSpan="6" className="text-center">
                    Loading orders...
                  </td>
                </tr>
              )}

              {!loading && filteredOrders.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center">
                    No orders found
                  </td>
                </tr>
              )}

              {filteredOrders.map((order) => (
                <tr key={order._id}>
                  <td>{order.user?.name || "N/A"}</td>
                  <td>{order.user?.email || "—"}</td>

                  <td>
                    {order.items?.map((i, idx) => (
                      <div key={idx}>
                        {i.book?.title} × {i.quantity}
                      </div>
                    ))}
                  </td>

                  <td>₹{order.totalAmount ?? 0}</td>

                  <td>
                    <span className={`badge ${getBadgeClass(order.status)}`}>
                      {order.status || "Placed"}
                    </span>
                  </td>

                  <td>
                    <select
                      className="form-select form-select-sm"
                      value={order.status || "Placed"}
                      onChange={(e) =>
                        updateStatus(order._id, e.target.value)
                      }
                    >
                      <option>Placed</option>
                      <option>Confirmed</option>
                      <option>Shipped</option>
                      <option>Delivered</option>
                      <option>Cancelled</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
