import express from "express";
import protectAdmin from "../middleware/auth.js";
import User from "../models/user.js";
import Enrollment from "../models/Enrollment.js";
import CourseProgress from "../models/CourseProgress.js";
import Order from "../models/order.js";
import UserActivity from "../models/UserActivity.js";

const router = express.Router();

/* ===============================
   GET ALL USERS
   GET /api/admin/manage-users
================================ */
router.get("/", protectAdmin, async (req, res) => {
  const users = await User.find().select(
    "name email status createdAt"
  );
  res.json(users);
});

/* ===============================
   TOGGLE USER STATUS
   PATCH /api/admin/manage-users/:userId/status
================================ */
router.patch("/:userId/status", protectAdmin, async (req, res) => {
  const user = await User.findById(req.params.userId);
  if (!user) {
    return res
      .status(404)
      .json({ message: "User not found" });
  }

  user.status =
    user.status === "active" ? "blocked" : "active";
  await user.save();

  await UserActivity.create({
    user: user._id,
    action: "Status changed",
    meta: `New status: ${user.status}`,
  });

  res.json({
    message: "User status updated",
    status: user.status,
  });
});

/* ===============================
   USER DETAILS
   GET /api/admin/manage-users/:userId
================================ */
router.get("/:userId", protectAdmin, async (req, res) => {
  const user = await User.findById(req.params.userId).select(
    "name email status createdAt adminNotes"
  );

  if (!user) {
    return res
      .status(404)
      .json({ message: "User not found" });
  }

  const enrollments = await Enrollment.find({
    user: user._id,
  }).populate("course", "title price");

  const progress = await CourseProgress.find({
    user: user._id,
  });

  const courses = enrollments
    .filter((e) => e.course)
    .map((e) => {
      const p = progress.find(
        (pr) =>
          pr.course &&
          pr.course.toString() === e.course._id.toString()
      );

      return {
        title: e.course.title,
        price: e.course.price || 0,
        progress: p ? p.progress : 0,
        completed: p ? p.completed : false,
      };
    });

  const orders = await Order.find({ user: user._id });
  const totalSpent = orders.reduce(
    (sum, o) => sum + (o.totalAmount || 0),
    0
  );

  res.json({
    user,
    courses,
    totalOrders: orders.length,
    totalSpent,
  });
});

/* ===============================
   USER ACTIVITY
================================ */
router.get("/:userId/activity", protectAdmin, async (req, res) => {
  const activity = await UserActivity.find({
    user: req.params.userId,
  }).sort({ createdAt: -1 });

  res.json(activity);
});

/* ===============================
   UPDATE ADMIN NOTES
================================ */
router.put("/:userId/notes", protectAdmin, async (req, res) => {
  const { notes } = req.body;

  const user = await User.findById(req.params.userId);
  if (!user) {
    return res
      .status(404)
      .json({ message: "User not found" });
  }

  user.adminNotes = notes;
  await user.save();

  res.json({
    message: "Notes updated",
    notes: user.adminNotes,
  });
});

/* 🔥 MOST IMPORTANT LINE */
export default router;
