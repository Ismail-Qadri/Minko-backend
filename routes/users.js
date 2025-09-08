
import express from "express";
import mongoose from "mongoose";
import User from "../models/User.js";
import multer from "multer";
import path from "path";

// Set up multer for avatar upload
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/avatars/");
  },
  filename: function (req, file, cb) {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});
const upload = multer({ storage });

const router = express.Router();

// GET /api/users - Get all users (optionally filter by type)
router.get("/", async (req, res) => {
  try {
    const { type } = req.query;
    const filter = type ? { type } : {};
    const users = await User.find(filter).select("-password");
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: "Error fetching users", error: err.message });
  }
});

// GET /api/users/:id - Get user by ID
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid user ID" });
    }
    const user = await User.findById(id).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: "Error fetching user", error: err.message });
  }
});

// PUT /api/users/:id - Update user by ID
router.put("/:id", upload.single("avatar"), async (req, res) => {
  console.log("[Profile Update] req.body:", req.body);
  console.log("[Profile Update] req.file:", req.file);
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid user ID" });
    }

    // Build update object from form fields
    const updateFields = { ...req.body };

    // If avatar uploaded, set image field
    if (req.file) {
      updateFields.image = `/uploads/avatars/${req.file.filename}`;
    }

    // Remove empty string fields (optional)
    Object.keys(updateFields).forEach(key => {
      if (updateFields[key] === "") delete updateFields[key];
    });

    const updatedUser = await User.findByIdAndUpdate(id, updateFields, { new: true, runValidators: true }).select("-password");
    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json(updatedUser);
  } catch (err) {
    res.status(500).json({ message: "Error updating user", error: err.message });
  }
});

// DELETE /api/users/:id - Delete user by ID
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid user ID" });
    }
    const deletedUser = await User.findByIdAndDelete(id);
    if (!deletedUser) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json({ message: "User deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting user", error: err.message });
  }
});

export default router;
