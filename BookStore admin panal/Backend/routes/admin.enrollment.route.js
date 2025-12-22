import express from "express";
import Enrollment from "../models/Enrollment.js";
import protect from "../middleware/auth.js";

const router = express.Router();

/* =========================
   GET ALL ENROLLMENTS (ADMIN)
========================= */
router.get("/", protect, async (req, res) => {
  try {
    const enrollments = await Enrollment.find()
      .populate("user", "name email")
      .populate("course", "title price")
      .sort({ createdAt: -1 });

    res.json(enrollments);
  } catch (err) {
    res.status(500).json({ message: "Failed to load enrollments" });
  }
});

/* =========================
   DELETE ENROLLMENT
========================= */
router.delete("/:id", protect, async (req, res) => {
  try {
    await Enrollment.findByIdAndDelete(req.params.id);
    res.json({ message: "Enrollment removed" });
  } catch (err) {
    res.status(500).json({ message: "Delete failed" });
  }
});

export default router;
