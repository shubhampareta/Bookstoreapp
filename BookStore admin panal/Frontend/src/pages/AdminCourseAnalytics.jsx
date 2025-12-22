import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/api";

/* ===== CHART ===== */
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function AdminCourseAnalytics() {
  const { courseId } = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  /* ================= LOAD ANALYTICS ================= */
  const loadAnalytics = async () => {
    try {
      const res = await api.get(
        `/analytics/course/${courseId}`
      );
      setData(res.data);
    } catch (err) {
      console.error("Analytics load failed");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAnalytics();
  }, [courseId]);

  if (loading) {
    return <div className="p-4">Loading analytics...</div>;
  }

  if (!data) {
    return <div className="p-4">No analytics found</div>;
  }

  return (
    <div className="p-4">
      {/* BACK */}
      <button
        className="btn btn-sm btn-secondary mb-3"
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>

      <h3 className="mb-4">
        📊 Course Analytics – {data.course.title}
      </h3>

      {/* ================= STATS ================= */}
      <div className="row g-3 mb-4">
        <StatCard
          title="Enrollments"
          value={data.enrollments}
        />
        <StatCard
          title="Completion %"
          value={`${data.completionPercent}%`}
        />
        <StatCard
          title="Revenue"
          value={`₹${data.revenue}`}
        />
      </div>

      {/* ================= DROP-OFF CHART ================= */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body">
          <h5 className="mb-3">
            📉 Lesson Drop-off Analysis
          </h5>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data.dropOff}>
              <XAxis dataKey="lesson" />
              <YAxis />
              <Tooltip />
              <Bar
                dataKey="droppedUsers"
                fill="#ef4444"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ================= TABLE ================= */}
      <div className="card border-0 shadow-sm">
        <div className="card-body">
          <h5 className="mb-3">
            📘 Lesson-wise Details
          </h5>

          <table className="table table-bordered">
            <thead>
              <tr>
                <th>#</th>
                <th>Lesson</th>
                <th>Dropped Users</th>
              </tr>
            </thead>

            <tbody>
              {data.dropOff.map((l, i) => (
                <tr key={i}>
                  <td>{l.step}</td>
                  <td>{l.lesson}</td>
                  <td>{l.droppedUsers}</td>
                </tr>
              ))}

              {data.dropOff.length === 0 && (
                <tr>
                  <td colSpan="3" className="text-center">
                    No lessons data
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

/* ================= STAT CARD ================= */
function StatCard({ title, value }) {
  return (
    <div className="col-md-4">
      <div className="card border-0 shadow-sm h-100 text-center">
        <div className="card-body">
          <h6 className="text-muted">{title}</h6>
          <h3 className="fw-bold">{value}</h3>
        </div>
      </div>
    </div>
  );
}

export default AdminCourseAnalytics;
