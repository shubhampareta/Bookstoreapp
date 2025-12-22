import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";
import {
  FiBook,
  FiEdit,
  FiTrash2,
  FiEye,
  FiLayers,
} from "react-icons/fi";

function AdminCourses() {
  const navigate = useNavigate();

  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  /* ================= FETCH COURSES ================= */
  const fetchCourses = async () => {
    try {
      const res = await api.get("/courses");
      setCourses(res.data || []);
    } catch (err) {
      console.error("Failed to load courses");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  /* ================= DELETE ================= */
  const deleteCourse = async (id) => {
    if (!window.confirm("Delete this course?")) return;
    await api.delete(`/courses/${id}`);
    fetchCourses();
  };

  /* ================= FILTER ================= */
  const filteredCourses = courses.filter((c) => {
    const title = (c.title || "").toLowerCase();
    return title.includes(search.toLowerCase());
  });

  return (
    <div className="p-4">
      {/* ================= HEADER ================= */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold d-flex align-items-center gap-2">
          <FiBook /> Courses
        </h3>

        <button
          className="btn btn-primary"
          onClick={() => navigate("/courses/new")}
        >
          ➕ Add Course
        </button>
      </div>

      {/* ================= SEARCH ================= */}
      <div className="row mb-3">
        <div className="col-md-6">
          <input
            className="form-control"
            placeholder="Search course by title"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* ================= TABLE ================= */}
      <div className="card border-0 shadow-sm">
        <div className="card-body p-0">
          <table className="table table-hover mb-0">
            <thead className="table-light">
              <tr>
                <th>Course</th>
                <th>Level</th>
                <th>Price</th>
                <th>Status</th>
                <th width="200">Action</th>
              </tr>
            </thead>

            <tbody>
              {loading && (
                <tr>
                  <td
                    colSpan="5"
                    className="text-center py-4"
                  >
                    Loading courses...
                  </td>
                </tr>
              )}

              {!loading &&
                filteredCourses.map((c) => (
                  <tr key={c._id}>
                    {/* COURSE */}
                    <td className="d-flex align-items-center gap-2">
                      <div
                        className="rounded bg-primary text-white d-flex align-items-center justify-content-center"
                        style={{
                          width: 36,
                          height: 36,
                          fontSize: 14,
                        }}
                      >
                        <FiLayers />
                      </div>
                      {c.title}
                    </td>

                    {/* LEVEL */}
                    <td>{c.level || "—"}</td>

                    {/* PRICE */}
                    <td>
                      {c.price > 0
                        ? `₹${c.price}`
                        : "Free"}
                    </td>

                    {/* STATUS */}
                    <td>
                      <span
                        className={`badge ${
                          c.status === "published"
                            ? "bg-success"
                            : c.status === "draft"
                            ? "bg-warning text-dark"
                            : "bg-danger"
                        }`}
                      >
                        {c.status}
                      </span>
                    </td>

                    {/* ACTION */}
                    <td className="d-flex gap-2">
                      <button
                        className="btn btn-sm btn-outline-primary"
                        onClick={() =>
                          navigate(
                            `/courses/${c._id}/lessons`
                          )
                        }
                        title="Lessons"
                      >
                        <FiEye />
                      </button>

                      <button
                        className="btn btn-sm btn-outline-warning"
                        onClick={() =>
                          navigate(
                            `/courses/edit/${c._id}`
                          )
                        }
                        title="Edit"
                      >
                        <FiEdit />
                      </button>

                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() =>
                          deleteCourse(c._id)
                        }
                        title="Delete"
                      >
                        <FiTrash2 />
                      </button>
                    </td>
                  </tr>
                ))}

              {!loading &&
                filteredCourses.length === 0 && (
                  <tr>
                    <td
                      colSpan="5"
                      className="text-center py-4 text-muted"
                    >
                      No courses found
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

export default AdminCourses;
