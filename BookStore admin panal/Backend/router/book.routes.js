import express from "express";
import Book from "../models/book.js";

const router = express.Router();

router.get("/books", async (req, res) => {
  const books = await Book.find();
  res.json(books);
});

export default router;
