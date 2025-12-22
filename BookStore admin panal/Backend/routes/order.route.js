import express from "express";
import Order from "../models/order.js";

const router = express.Router();

/* ======================================================
   📍 CREATE ORDER  (MOST IMPORTANT FIX)
====================================================== */
router.post("/", async (req, res) => {
  try {
    const { user, items, totalAmount } = req.body;

    // totalAmount must be sent from frontend
    if (!totalAmount) {
      return res.status(400).json({
        message: "totalAmount is required",
      });
    }

    const newOrder = new Order({
      user,
      items,
      totalAmount,
      status: "Pending",
    });

    await newOrder.save();

    res.json(newOrder);
  } catch (error) {
    console.log("🔥 ORDER CREATE ERROR:", error.message);
    res.status(500).json({ message: "Order creation failed", error });
  }
});

/* ======================================================
   📍 GET ALL ORDERS (ADMIN)
====================================================== */
router.get("/", async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .populate("items.book", "title price image")
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    console.log("🔥 ORDER FETCH ERROR:", error.message);
    res.status(500).json({ message: "Order fetch failed", error });
  }
});

/* ======================================================
   📍 UPDATE ORDER STATUS
====================================================== */
router.put("/status/:id", async (req, res) => {
  try {
    const { status } = req.body;

    const updatedOrder = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    )
      .populate("user", "name email")
      .populate("items.book", "title price image");

    res.json(updatedOrder);
  } catch (error) {
    res.status(500).json({ message: "Status update failed" });
  }
});

/* ======================================================
   📍 DELETE ORDER
====================================================== */
router.delete("/:id", async (req, res) => {
  try {
    await Order.findByIdAndDelete(req.params.id);
    res.json({ message: "Order deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Delete failed" });
  }
});

export default router;
