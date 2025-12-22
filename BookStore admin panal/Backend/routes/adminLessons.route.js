import express from "express";
import Course from "../models/Course.js";
import protect from "../middleware/auth.js";

const router = express.Router();

/**
 * ADD LESSON TO COURSE (ADMIN)
 */
router.post("/:courseId", protect, async (req, res) => {
  try {
    const { courseId } = req.params;
    const { title, videoUrl, duration } = req.body;

    if (!title || !videoUrl || !duration) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const course = await Course.findById(courseId);

    if (!course) {
      return res.status(404).json({
        message: "Course not found",
      });
    }

    course.lessons.push({
      title,
      videoUrl,
      duration,
    });

    await course.save();

    res.json({
      message: "Lesson added successfully",
      course,
    });
  } catch (error) {
    console.error("ADD LESSON ERROR:", error);
    res.status(500).json({
      message: "Failed to add lesson",
    });
  }
});

export default router;
