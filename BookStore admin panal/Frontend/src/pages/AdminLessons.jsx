import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/api";

function AdminLessons() {
  const { id: courseId } = useParams();

  const [lessons, setLessons] = useState([]);
  const [form, setForm] = useState({
    title: "",
    videoUrl: "",
    isFree: false,
    isPreview: false,
  });

  /* ================= FETCH ================= */
  const fetchLessons = async () => {
    const res = await api.get(`/courses/${courseId}/lessons`);
    setLessons(res.data || []);
  };

  useEffect(() => {
    fetchLessons();
  }, [courseId]);

  /* ================= ADD ================= */
  const addLesson = async () => {
    await api.post(`/courses/${courseId}/lessons`, {
      ...form,
      order: lessons.length + 1,
    });

    setForm({
      title: "",
      videoUrl: "",
      isFree: false,
      isPreview: false,
    });

    fetchLessons();
  };

  /* ================= REORDER ================= */
  const moveLesson = (index, direction) => {
    const updated = [...lessons];
    const target = index + direction;

    if (target < 0 || target >= lessons.length) return;

    [updated[index], updated[target]] = [
      updated[target],
      updated[index],
    ];

    updated.forEach((l, i) => (l.order = i + 1));
    setLessons(updated);
  };

  const saveOrder = async () => {
    await api.put(
      `/courses/${courseId}/lessons/reorder`,
      { lessons }
    );
    alert("Lesson order saved");
  };

  return (
    <div className="p-4">
      <h3 className="mb-3">🎬 Manage Lessons (PRO)</h3>

      {/* ADD */}
      <div className="card p-3 mb-4">
        <input
          className="form-control mb-2"
          placeholder="Lesson Title"
          value={form.title}
          onChange={(e) =>
            setForm({ ...form, title: e.target.value })
          }
        />

        <input
          className="form-control mb-2"
          placeholder="Video URL"
          value={form.videoUrl}
          onChange={(e) =>
            setForm({ ...form, videoUrl: e.target.value })
          }
        />

        <div className="form-check">
          <input
            type="checkbox"
            className="form-check-input"
            checked={form.isFree}
            onChange={(e) =>
              setForm({ ...form, isFree: e.target.checked })
            }
          />
          <label className="form-check-label">
            Free Lesson
          </label>
        </div>

        <div className="form-check mb-3">
          <input
            type="checkbox"
            className="form-check-input"
            checked={form.isPreview}
            onChange={(e) =>
              setForm({
                ...form,
                isPreview: e.target.checked,
              })
            }
          />
          <label className="form-check-label">
            Preview Lesson
          </label>
        </div>

        <button className="btn btn-primary" onClick={addLesson}>
          Add Lesson
        </button>
      </div>

      {/* LIST */}
      <table className="table table-bordered bg-white">
        <thead>
          <tr>
            <th>#</th>
            <th>Title</th>
            <th>Free</th>
            <th>Preview</th>
            <th>Order</th>
          </tr>
        </thead>

        <tbody>
          {lessons.map((l, i) => (
            <tr key={i}>
              <td>{l.order}</td>
              <td>{l.title}</td>
              <td>{l.isFree ? "✅" : "❌"}</td>
              <td>{l.isPreview ? "👁️" : "—"}</td>
              <td>
                <button
                  className="btn btn-sm btn-secondary me-2"
                  onClick={() => moveLesson(i, -1)}
                >
                  ↑
                </button>
                <button
                  className="btn btn-sm btn-secondary"
                  onClick={() => moveLesson(i, 1)}
                >
                  ↓
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <button className="btn btn-success mt-3" onClick={saveOrder}>
        Save Lesson Order
      </button>
    </div>
  );
}

export default AdminLessons;
