import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";

/* ===== MODELS ===== */
import "./models/Book.js";
import "./models/user.js";
import "./models/order.js";
import "./models/Admin.js";
import "./models/Course.js";
import "./models/Enrollment.js";
import "./models/CourseProgress.js";

/* ===== ROUTES ===== */
import adminRoutes from "./routes/adminRoutes.js";
import adminCoursesRoutes from "./routes/adminCourses.route.js";
import adminUsersRoutes from "./routes/adminUsers.route.js";
import analyticsRoutes from "./routes/admin.analytics.route.js";
import courseProgressRoutes from "./routes/courseProgress.route.js";

const app = express();

/* ===== MIDDLEWARE ===== */
app.use(cors());
app.use(express.json({ limit: "10mb" }));

/* ===== DATABASE ===== */
connectDB();

/* ===== ROUTE REGISTRATION (ORDER MATTERS) ===== */
app.use("/api/admin/manage-users", adminUsersRoutes); // 🔥 USERS
app.use("/api/admin/courses", adminCoursesRoutes);
app.use("/api/admin/analytics", analyticsRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/progress", courseProgressRoutes);

/* ===== STATIC ===== */
app.use("/uploads", express.static("uploads"));

/* ===== ROOT ===== */
app.get("/", (req, res) => {
  res.send("Admin API Running 🚀");
});

/* ===== START SERVER ===== */
const PORT = process.env.ADMIN_PORT || 4001;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
