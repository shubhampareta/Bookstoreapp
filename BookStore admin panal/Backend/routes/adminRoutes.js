import express from "express";
import jwt from "jsonwebtoken";
import Admin from "../models/Admin.js";
import Book from "../models/Book.js";
import User from "../models/user.js";
import Order from "../models/order.js";
import protect from "../middleware/auth.js";

const router = express.Router();

/* ========== ADMIN LOGIN ========== */
router.post("/login", async (req, res) => {
  const { username, password } = req.body;

  const admin = await Admin.findOne({ username });
  if (!admin) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const isMatch = await admin.matchPassword(password);
  if (!isMatch) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const token = jwt.sign(
    { role: "admin", sub: admin._id },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

  res.json({ token });
});

/* ========== BOOKS ========== */
router.get("/books", protect, async (req, res) => {
  const books = await Book.find();
  res.json(books);
});

/* ========== INVENTORY + ========== */
router.put("/inventory/increase/:id", protect, async (req, res) => {
  const book = await Book.findById(req.params.id);
  if (!book) return res.status(404).json({ message: "Book not found" });

  book.stock += 1;
  await book.save();

  res.json({ message: "Stock increased", stock: book.stock });
});

/* ========== INVENTORY - ========== */
router.put("/inventory/decrease/:id", protect, async (req, res) => {
  const book = await Book.findById(req.params.id);
  if (!book) return res.status(404).json({ message: "Book not found" });

  if (book.stock > 0) book.stock -= 1;
  await book.save();

  res.json({ message: "Stock decreased", stock: book.stock });
});

/* ========== USERS ========== */
router.get("/users", protect, async (req, res) => {
  const users = await User.find();
  res.json(users);
});

/* ========== ORDERS ========== */
router.get("/orders", protect, async (req, res) => {
  const orders = await Order.find()
    .populate("user", "name email")
    .populate("items.book", "title price");

  res.json(orders);
});

export default router;
