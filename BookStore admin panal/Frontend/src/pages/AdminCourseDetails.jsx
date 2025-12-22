import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/api";
import {
  FiBook,
  FiUsers,
  FiTrendingUp,
  FiArrowLeft,
  FiPlayCircle,
} from "react-icons/fi";

function AdminCourseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  /* ================= LOAD COURSE ANALYTICS ================= */
  const loadCourse = async () => {
    try {
      const res = await api.get(
        `/analytics/course/${id}`
      );
      setData(res.data);
    } catch (err) {
      console.error("Failed to load course");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCourse();
  }, [id]);

  if (loading) {
    return (
      <div className="p-4">
        <h4>Loading course details...</h4>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="p-4">
        <h4>Course not found</h4>
      </div>
    );
  }

  const {
    course,
    enrollments,
    completionPercent,
    revenue,
    dropOff,
  } = data;

  return (
    <div className="p-4">
      {/* ================= HEADER ================= */}
      <div className="d-flex align-items-center gap-3 mb-4">
        <button
          className="btn btn-outline-secondary"
          onClick={() => navigate(-1)}
        >
          <FiArrowLeft />
        </button>

        <h3 className="fw-bold mb-0">
          <FiBook className="me-2" />
          {course.title}
        </h3>
      </div>

      {/* ================= STATS ================= */}
      <div className="row g-3 mb-4">
        <div className="col-md-3">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <h6>Enrollments</h6>
              <h3>
                <FiUsers className="me-1" />
                {enrollments}
              </h3>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <h6>Completion</h6>
              <h3>{completionPercent}%</h3>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <h6>Revenue</h6>
              <h3>₹{revenue}</h3>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <h6>Price</h6>
              <h3>
                {course.price > 0
                  ? `₹${course.price}`
                  : "Free"}
              </h3>
            </div>
          </div>
        </div>
      </div>

      {/* ================= DROP OFF ================= */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body">
          <h5 className="mb-3">
            <FiTrendingUp className="me-2" />
            Lesson Drop-off
          </h5>

          {dropOff.length === 0 && (
            <p className="text-muted">
              No lesson data
            </p>
          )}

          <table className="table">
            <thead>
              <tr>
                <th>Step</th>
                <th>Lesson</th>
                <th>Dropped Users</th>
              </tr>
            </thead>

            <tbody>
              {dropOff.map((d) => (
                <tr key={d.step}>
                  <td>{d.step}</td>
                  <td>
                    <FiPlayCircle className="me-1" />
                    {d.lesson}
                  </td>
                  <td>{d.droppedUsers}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ================= ACTION ================= */}
      <div className="d-flex gap-2">
        <button
          className="btn btn-primary"
          onClick={() =>
            navigate(`/courses/${id}/lessons`)
          }
        >
          Manage Lessons
        </button>

        <button
          className="btn btn-outline-secondary"
          onClick={() => navigate("/courses")}
        >
          Back to Courses
        </button>
      </div>
    </div>
  );
}

export default AdminCourseDetails;
