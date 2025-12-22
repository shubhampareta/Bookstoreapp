import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/api";

function AdminUserDetails() {
  const { userId } = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState(null);
  const [activities, setActivities] = useState([]);
  const [notes, setNotes] = useState("");

  /* ================= LOAD ================= */
  const loadData = async () => {
    const userRes = await api.get(`/manage-users/${userId}`);
    const actRes = await api.get(
      `/manage-users/${userId}/activity`
    );

    setData(userRes.data);
    setNotes(userRes.data.user.adminNotes || "");
    setActivities(actRes.data || []);
  };

  useEffect(() => {
    loadData();
  }, [userId]);

  if (!data) return <div className="p-4">Loading…</div>;

  /* ================= SAVE NOTES ================= */
  const saveNotes = async () => {
    await api.put(`/manage-users/${userId}/notes`, {
      notes,
    });
    alert("Notes saved");
  };

  return (
    <div className="p-4">
      <button
        className="btn btn-sm btn-secondary mb-3"
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>

      <h3 className="mb-3">👤 User Details</h3>

      {/* USER INFO */}
      <div className="card p-3 mb-4">
        <p>
          <strong>Name:</strong> {data.user.name}
        </p>
        <p>
          <strong>Email:</strong> {data.user.email}
        </p>
        <p>
          <strong>Status:</strong> {data.user.status}
        </p>
      </div>

      {/* ADMIN NOTES */}
      <div className="card p-3 mb-4">
        <h5>📝 Admin Notes</h5>
        <textarea
          className="form-control mb-2"
          rows="4"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />
        <button className="btn btn-primary" onClick={saveNotes}>
          Save Notes
        </button>
      </div>

      {/* ACTIVITY */}
      <div className="card p-3">
        <h5>🕒 Activity Timeline</h5>

        <ul className="mt-3">
          {activities.map((a) => (
            <li key={a._id} className="mb-2 text-muted">
              {new Date(a.createdAt).toLocaleString()} –{" "}
              {a.action}
              {a.meta && ` (${a.meta})`}
            </li>
          ))}

          {activities.length === 0 && (
            <p className="text-muted">No activity found</p>
          )}
        </ul>
      </div>
    </div>
  );
}

export default AdminUserDetails;
