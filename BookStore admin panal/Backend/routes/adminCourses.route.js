import express from "express";
import Course from "../models/Course.js";
import protectAdmin from "../middleware/auth.js";
import upload from "../middleware/upload.js";

const router = express.Router();

/* =========================
   GET COURSES
========================= */
router.get("/", protectAdmin, async (req, res) => {
  const courses = await Course.find().sort({ createdAt: -1 });
  res.json(courses);
});

/* =========================
   CREATE COURSE
========================= */
router.post("/", protectAdmin, async (req, res) => {
  const course = await Course.create({
    ...req.body,
    status: "draft",
    lessons: [],
  });
  res.json(course);
});
/* =========================
   UPDATE COURSE STATUS
   PATCH /api/admin/courses/:id/status
========================= */
router.patch("/:id/status", protectAdmin, async (req, res) => {
  try {
    const { status } = req.body;

    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    course.status = status;
    await course.save();

    res.json({
      message: "Status updated",
      status: course.status,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* =========================
   STATUS TOGGLE
========================= */
router.patch("/:id/status", protectAdmin, async (req, res) => {
  const course = await Course.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true }
  );
  res.json(course);
});

/* =========================
   UPLOAD COURSE THUMBNAIL
   POST /api/admin/courses/:id/thumbnail
========================= */
router.post(
  "/:id/thumbnail",
  protectAdmin,
  upload.single("thumbnail"),
  async (req, res) => {
    try {
      const course = await Course.findById(req.params.id);
      if (!course) {
        return res
          .status(404)
          .json({ message: "Course not found" });
      }

      course.thumbnail = `/uploads/${req.file.filename}`;
      await course.save();

      res.json({
        message: "Thumbnail uploaded",
        thumbnail: course.thumbnail,
      });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  }
);

// GET LESSONS
router.get("/:courseId/lessons", protectAdmin, async (req, res) => {
  const course = await Course.findById(req.params.courseId);
  if (!course) return res.status(404).json([]);
  res.json(course.lessons.sort((a, b) => a.order - b.order));
});


/* =========================
   ADD LESSON
========================= */
router.post("/:courseId/lessons", protectAdmin, async (req, res) => {
  const { title, videoUrl, duration, isFree, isPreview } = req.body;

  const course = await Course.findById(req.params.courseId);

  const order = course.lessons.length;

  course.lessons.push({
    title,
    videoUrl,
    duration,
    isFree,
    isPreview,
    order,
  });

  await course.save();
  res.json(course.lessons);
});

/* =========================
   UPDATE LESSON (BY ID)
========================= */
router.put(
  "/:courseId/lessons/:lessonId",
  protectAdmin,
  async (req, res) => {
    const course = await Course.findById(req.params.courseId);
    const lesson = course.lessons.id(req.params.lessonId);

    Object.assign(lesson, req.body);
    await course.save();

    res.json(course.lessons);
  }
);

/* =========================
   DELETE LESSON (BY ID)
========================= */
router.delete(
  "/:courseId/lessons/:lessonId",
  protectAdmin,
  async (req, res) => {
    const course = await Course.findById(req.params.courseId);
    course.lessons.id(req.params.lessonId).deleteOne();
    await course.save();

    res.json(course.lessons);
  }
);

/* =========================
   REORDER LESSONS 🔥
========================= */
router.patch(
  "/:courseId/lessons/reorder",
  protectAdmin,
  async (req, res) => {
    const { order } = req.body; // [{id, order}]
    const course = await Course.findById(req.params.courseId);

    order.forEach((o) => {
      const lesson = course.lessons.id(o.id);
      if (lesson) lesson.order = o.order;
    });

    await course.save();
    res.json(course.lessons);
  }
);

export default router;
