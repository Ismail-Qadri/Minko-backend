import { Router } from "express";
import mongoose from "mongoose";

import User from "../models/User.js";
import CreatorProducts from "../models/CreatorProducts.js";

const router = Router();

/**
 * @route   GET /api/store/:id
 * @desc    Fetch creator profile + products
 * @access  Public
 */
router.get("/store/:id", async (req, res) => {
  try {
    const creatorId = req.params.id;

    // ✅ Validate ObjectId format
    if (!mongoose.Types.ObjectId.isValid(creatorId)) {
      return res.status(400).json({ message: "Invalid creator ID" });
    }

    // ✅ Fetch creator
    const creator = await User.findById(creatorId).select("-password"); // exclude password
    if (!creator) {
      return res.status(404).json({ message: "Creator not found" });
    }

    // ✅ Fetch products created by this creator
    const products = await CreatorProducts.find({ creatorId }).sort({ createdAt: -1 });

    return res.json({
      creator,
      products,
    });
  } catch (error) {
    console.error("Error in /store/:id:", error.message);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
