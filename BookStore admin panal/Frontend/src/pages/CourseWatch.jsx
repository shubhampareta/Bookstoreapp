import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/api";
import VideoPlayer from "../components/VideoPlayer";

function CourseWatch() {
  const { courseId } = useParams();

  const [lessons, setLessons] = useState([]);
  const [activeLesson, setActiveLesson] = useState(null);

  useEffect(() => {
    loadLessons();
  }, [courseId]);

  const loadLessons = async () => {
    const res = await api.get(`/lessons/${courseId}`);
    setLessons(res.data);
    setActiveLesson(res.data[0]);
  };

  if (!activeLesson) {
    return <div className="text-center text-white mt-20">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white pt-20 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-6">

        {/* LESSON LIST */}
        <div className="md:col-span-1 bg-slate-800 rounded-lg p-4">
          <h3 className="font-semibold mb-3">Lessons</h3>

          {lessons.map((lesson) => (
            <div
              key={lesson._id}
              onClick={() => setActiveLesson(lesson)}
              className={`cursor-pointer px-3 py-2 rounded mb-2 text-sm
                ${
                  activeLesson._id === lesson._id
                    ? "bg-indigo-600"
                    : "bg-slate-700 hover:bg-slate-600"
                }`}
            >
              {lesson.title}
            </div>
          ))}
        </div>

        {/* VIDEO PLAYER */}
        <div className="md:col-span-3">
          <h2 className="text-xl font-semibold mb-3">
            {activeLesson.title}
          </h2>

          <VideoPlayer url={activeLesson.videoUrl} />
        </div>

      </div>
    </div>
  );
}

export default CourseWatch;
