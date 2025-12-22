import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";
import {
  FiUsers,
  FiEye,
  FiLock,
  FiUnlock,
  FiDownload,
} from "react-icons/fi";

function Users() {
  const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);

  /* ================= FETCH USERS ================= */
  const fetchUsers = async () => {
    try {
      const res = await api.get("/manage-users");
      setUsers(res.data || []);
    } catch (err) {
      console.error("Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  /* ================= TOGGLE STATUS ================= */
  const toggleStatus = async (id) => {
    await api.patch(`/manage-users/${id}/status`);
    fetchUsers();
  };

  /* ================= FILTER ================= */
  const filteredUsers = users.filter((u) => {
    const name = (u.name || "").toLowerCase();
    const email = (u.email || "").toLowerCase();
    const query = search.toLowerCase();

    const matchSearch =
      name.includes(query) || email.includes(query);

    const matchStatus =
      filter === "all" ? true : u.status === filter;

    return matchSearch && matchStatus;
  });

  return (
    <div className="p-4">
      {/* ================= HEADER ================= */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold d-flex align-items-center gap-2">
          <FiUsers /> Users
        </h3>

        <button
          className="btn btn-success"
          onClick={() =>
            window.open(
              "http://localhost:4001/api/admin/manage-users/export/csv",
              "_blank"
            )
          }
        >
          <FiDownload className="me-1" />
          Export CSV
        </button>
      </div>

      {/* ================= CONTROLS ================= */}
      <div className="row g-2 mb-3">
        <div className="col-md-6">
          <input
            className="form-control"
            placeholder="Search by name or email"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="col-md-3">
          <select
            className="form-select"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="all">All Users</option>
            <option value="active">Active</option>
            <option value="blocked">Blocked</option>
          </select>
        </div>
      </div>

      {/* ================= TABLE ================= */}
      <div className="card border-0 shadow-sm">
        <div className="card-body p-0">
          <table className="table table-hover mb-0">
            <thead className="table-light">
              <tr>
                <th>User</th>
                <th>Email</th>
                <th>Status</th>
                <th>Role</th>
                <th>Joined</th>
                <th width="180">Action</th>
              </tr>
            </thead>

            <tbody>
              {loading && (
                <tr>
                  <td
                    colSpan="6"
                    className="text-center py-4"
                  >
                    Loading users...
                  </td>
                </tr>
              )}

              {!loading &&
                filteredUsers.map((u) => (
                  <tr key={u._id}>
                    {/* USER */}
                    <td className="d-flex align-items-center gap-2">
                      <div
                        className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center"
                        style={{
                          width: 36,
                          height: 36,
                          fontSize: 14,
                        }}
                      >
                        {(u.name || "U")[0]}
                      </div>
                      {u.name || "—"}
                    </td>

                    {/* EMAIL */}
                    <td>{u.email || "—"}</td>

                    {/* STATUS */}
                    <td>
                      <span
                        className={`badge ${
                          u.status === "active"
                            ? "bg-success"
                            : "bg-danger"
                        }`}
                      >
                        {u.status}
                      </span>
                    </td>

                    {/* ROLE */}
                    <td>
                      <span className="badge bg-secondary">
                        User
                      </span>
                    </td>

                    {/* DATE */}
                    <td>
                      {u.createdAt
                        ? new Date(
                            u.createdAt
                          ).toLocaleDateString()
                        : "—"}
                    </td>

                    {/* ACTION */}
                    <td className="d-flex gap-2">
                      <button
                        className="btn btn-sm btn-outline-primary"
                        onClick={() =>
                          navigate(`/users/${u._id}`)
                        }
                      >
                        <FiEye />
                      </button>

                      <button
                        className={`btn btn-sm ${
                          u.status === "active"
                            ? "btn-outline-danger"
                            : "btn-outline-success"
                        }`}
                        onClick={() =>
                          toggleStatus(u._id)
                        }
                      >
                        {u.status === "active" ? (
                          <FiLock />
                        ) : (
                          <FiUnlock />
                        )}
                      </button>
                    </td>
                  </tr>
                ))}

              {!loading &&
                filteredUsers.length === 0 && (
                  <tr>
                    <td
                      colSpan="6"
                      className="text-center py-4 text-muted"
                    >
                      No users found
                    </td>
                  </tr>
                )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Users;
