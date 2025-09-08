import express from "express";
import mongoose from "mongoose";
import BrandProduct from "../models/brandProducts.js";

const router = express.Router();
// PUT /api/brand-products/:id - Update a brand product
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid product ID' });
    }
    const updatedProduct = await BrandProduct.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
    if (!updatedProduct) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(updatedProduct);
  } catch (err) {
    res.status(500).json({ message: 'Error updating product', error: err.message });
  }
});

// DELETE /api/brand-products/:id - Delete a brand product
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid product ID' });
    }
    const deletedProduct = await BrandProduct.findByIdAndDelete(id);
    if (!deletedProduct) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json({ message: 'Product deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Error deleting product', error: err.message });
  }
});
// GET /api/brand-products - Get all brand products (for creator dashboard)
router.get("/", async (req, res) => {
  try {
    const products = await BrandProduct.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: "Error fetching brand products", error: err.message });
  }
});


// GET /api/brand-products/:brandId - Get all products for a brand
router.get("/:brandId", async (req, res) => {
  try {
    const { brandId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(brandId)) {
      return res.status(400).json({ message: "Invalid brand ID" });
    }
    const products = await BrandProduct.find({ brand: brandId });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: "Error fetching brand products", error: err.message });
  }
});

// POST /api/brand-products - Create a new brand product
router.post("/", async (req, res) => {
  try {
    const newProduct = new BrandProduct(req.body);
    await newProduct.save();
    res.status(201).json(newProduct);
  } catch (err) {
    res.status(500).json({ message: "Error creating brand product", error: err.message });
  }
});

export default router;
