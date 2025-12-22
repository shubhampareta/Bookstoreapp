import { useEffect, useState } from "react";
import api from "../api/api";

function AdminEnrollments() {
  const [enrollments, setEnrollments] = useState([]);
  const [search, setSearch] = useState("");
  const [stats, setStats] = useState(null);

  /* ================= LOAD ================= */
  const fetchEnrollments = async () => {
    const res = await api.get("/enrollments");
    setEnrollments(res.data || []);
  };

  const loadAnalytics = async () => {
    const res = await api.get("/enrollments/analytics");
    setStats(res.data);
  };

  useEffect(() => {
    fetchEnrollments();
    loadAnalytics();
  }, []);

  /* ================= DELETE ================= */
  const removeEnrollment = async (id) => {
    if (!window.confirm("Remove enrollment?")) return;
    await api.delete(`/enrollments/${id}`);
    fetchEnrollments();
    loadAnalytics();
  };

  /* ================= FILTER ================= */
  const filtered = enrollments.filter((e) => {
    const user =
      e.user?.name?.toLowerCase() || "";
    const course =
      e.course?.title?.toLowerCase() || "";

    return (
      user.includes(search.toLowerCase()) ||
      course.includes(search.toLowerCase())
    );
  });

  return (
    <div className="p-4">
      <h3 className="mb-3">📘 Enrollments</h3>

      {/* ===== ANALYTICS ===== */}
      {stats && (
        <div className="row mb-4">
          <div className="col-md-4">
            <div className="card p-3">
              <h6>Total Enrollments</h6>
              <h3>{stats.totalEnrollments}</h3>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card p-3">
              <h6>Total Revenue</h6>
              <h3>₹{stats.revenue}</h3>
            </div>
          </div>
        </div>
      )}

      {/* ===== CONTROLS ===== */}
      <div className="d-flex gap-2 mb-3">
        <input
          className="form-control"
          placeholder="Search user / course"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button
          className="btn btn-success"
          onClick={() =>
            window.open(
              "http://localhost:4001/api/admin/enrollments/export/csv",
              "_blank"
            )
          }
        >
          Export CSV
        </button>

        <button
          className="btn btn-danger"
          onClick={() =>
            window.open(
              "http://localhost:4001/api/admin/enrollments/export/pdf",
              "_blank"
            )
          }
        >
          Export PDF
        </button>
      </div>

      {/* ===== TABLE ===== */}
      <table className="table table-bordered bg-white">
        <thead>
          <tr>
            <th>User</th>
            <th>Email</th>
            <th>Course</th>
            <th>Price</th>
            <th>Date</th>
            <th width="120">Action</th>
          </tr>
        </thead>

        <tbody>
          {filtered.map((e) => (
            <tr key={e._id}>
              <td>{e.user?.name}</td>
              <td>{e.user?.email}</td>
              <td>{e.course?.title}</td>
              <td>₹{e.course?.price}</td>
              <td>
                {new Date(e.createdAt).toLocaleDateString()}
              </td>
              <td>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() =>
                    removeEnrollment(e._id)
                  }
                >
                  Remove
                </button>
              </td>
            </tr>
          ))}

          {filtered.length === 0 && (
            <tr>
              <td colSpan="6" className="text-center">
                No enrollments found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default AdminEnrollments;
