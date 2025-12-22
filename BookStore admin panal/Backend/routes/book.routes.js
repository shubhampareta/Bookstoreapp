import express from "express";
import Book from "../models/Book.js";
import protect from "../middleware/auth.js";

const router = express.Router();

// GET all books
router.get("/", async (req, res) => {
  const books = await Book.find().sort({ createdAt: -1 });
  res.json(books);
});

// POST add book
router.post("/", protect, async (req, res) => {
  const book = new Book(req.body);
  await book.save();
  res.json(book);
});

// UPDATE Book
router.put("/:id", protect, async (req, res) => {
  const book = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(book);
});

// DELETE Book
router.delete("/:id", protect, async (req, res) => {
  await Book.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

// UPDATE STOCK (increase/decrease or direct set)
router.put("/stock/:id", protect, async (req, res) => {
  try {
    const { action, stock } = req.body;

    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });

    // +1 / -1
    if (action === "increase") book.stock++;
    if (action === "decrease" && book.stock > 0) book.stock--;

    // Direct manual set
    if (stock !== undefined) {
      const parsed = Number(stock);
      if (!isNaN(parsed)) {
        book.stock = parsed;
      }
    }

    const updated = await book.save();

    res.json({ success: true, message: "Stock updated", updated });
  } catch (error) {
    res.status(500).json({ message: "Stock update failed", error });
  }
});

export default router;
