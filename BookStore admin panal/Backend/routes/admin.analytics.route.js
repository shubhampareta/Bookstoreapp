import express from "express";
import protectAdmin from "../middleware/auth.js";
import User from "../models/user.js";
import Book from "../models/Book.js";
import Order from "../models/order.js";
import Course from "../models/Course.js";
import Enrollment from "../models/Enrollment.js";

const router = express.Router();

/*
 GET /api/admin/analytics/dashboard
*/
router.get("/dashboard", protectAdmin, async (req, res) => {
  try {
    const books = await Book.countDocuments();
    const users = await User.countDocuments();
    const orders = await Order.countDocuments();
    const enrollments = await Enrollment.countDocuments();

    const lowStock = await Book.countDocuments({
      stock: { $lte: 5 },
    });

    const draftCourses = await Course.countDocuments({
      status: "draft",
    });

    res.json({
      books,
      users,
      orders,
      enrollments,
      lowStock,
      pendingOrders: 0,
      draftCourses,
    });
  } catch (err) {
    console.error("DASHBOARD ERROR:", err.message);
    res.status(500).json({
      message: "Dashboard analytics failed",
    });
  }
});

export default router;
