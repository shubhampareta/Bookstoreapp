import express from "express";
import CourseProgress from "../models/CourseProgress.js";
import protect from "../middleware/auth.js";

const router = express.Router();

/* ===============================
   📘 UPDATE COURSE PROGRESS
================================ */
router.post("/:courseId", protect, async (req, res) => {
  try {
    const { progress, completed } = req.body;

    const data = await CourseProgress.findOneAndUpdate(
      {
        user: req.user._id,
        course: req.params.courseId,
      },
      {
        progress,
        completed,
      },
      {
        new: true,
        upsert: true, // agar record nahi hai to create karega
      }
    );

    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* ===============================
   📘 GET USER COURSE PROGRESS
================================ */
router.get("/:courseId", protect, async (req, res) => {
  try {
    const data = await CourseProgress.findOne({
      user: req.user._id,
      course: req.params.courseId,
    });

    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router; // 🔥 MOST IMPORTANT
