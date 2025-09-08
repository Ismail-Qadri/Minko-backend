
import express from "express";
import mongoose from "mongoose";
import CreatorProduct from "../models/CreatorProducts.js";

const router = express.Router();

// GET /api/creator-products/:creatorId - Get all products for a creator
router.get("/:creatorId", async (req, res) => {
  try {
    const { creatorId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(creatorId)) {
      return res.status(400).json({ message: "Invalid creator ID" });
    }
    const products = await CreatorProduct.find({ creator: creatorId });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: "Error fetching creator products", error: err.message });
  }
});

// POST /api/creator-products - Create a new creator product
router.post("/", async (req, res) => {
  try {
    const newProduct = new CreatorProduct(req.body);
    await newProduct.save();
    res.status(201).json(newProduct);
  } catch (err) {
    res.status(500).json({ message: "Error creating creator product", error: err.message });
  }
});

// PUT /api/creator-products/:id - Update a creator product
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid product ID' });
    }
    const updatedProduct = await CreatorProduct.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
    if (!updatedProduct) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(updatedProduct);
  } catch (err) {
    res.status(500).json({ message: 'Error updating product', error: err.message });
  }
});

// DELETE /api/creator-products/:id - Delete a creator product
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid product ID' });
    }
    const deletedProduct = await CreatorProduct.findByIdAndDelete(id);
    if (!deletedProduct) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json({ message: 'Product deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Error deleting product', error: err.message });
  }
});

export default router;
