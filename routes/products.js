// import express from "express";
// import mongoose from "mongoose";
// import BrandProduct from "../models/BrandProduct.js";
// import CreatorProduct from "../models/CreatorProducts.js";

// const router = express.Router();

// // GET /api/products/brand - Get all brand products
// router.get("/brand", async (req, res) => {
//   try {
//     const products = await BrandProduct.find();
//     res.json(products);
//   } catch (err) {
//     res.status(500).json({ message: "Error fetching brand products", error: err.message });
//   }
// });

// // GET /api/products/creator - Get all creator products
// router.get("/creator", async (req, res) => {
//   try {
//     const products = await CreatorProduct.find();
//     res.json(products);
//   } catch (err) {
//     res.status(500).json({ message: "Error fetching creator products", error: err.message });
//   }
// });

// // GET /api/products/brand/:id - Get brand product by ID
// router.get("/brand/:id", async (req, res) => {
//   try {
//     const { id } = req.params;
//     if (!mongoose.Types.ObjectId.isValid(id)) {
//       return res.status(400).json({ message: "Invalid product ID" });
//     }
//     const product = await BrandProduct.findById(id);
//     if (!product) {
//       return res.status(404).json({ message: "Product not found" });
//     }
//     res.json(product);
//   } catch (err) {
//     res.status(500).json({ message: "Error fetching product", error: err.message });
//   }
// });

// // GET /api/products/creator/:id - Get creator product by ID
// router.get("/creator/:id", async (req, res) => {
//   try {
//     const { id } = req.params;
//     if (!mongoose.Types.ObjectId.isValid(id)) {
//       return res.status(400).json({ message: "Invalid product ID" });
//     }
//     const product = await CreatorProduct.findById(id);
//     if (!product) {
//       return res.status(404).json({ message: "Product not found" });
//     }
//     res.json(product);
//   } catch (err) {
//     res.status(500).json({ message: "Error fetching product", error: err.message });
//   }
// });

// // POST /api/products/brand - Create a new brand product
// router.post("/brand", async (req, res) => {
//   try {
//     const newProduct = new BrandProduct(req.body);
//     await newProduct.save();
//     res.status(201).json(newProduct);
//   } catch (err) {
//     res.status(500).json({ message: "Error creating brand product", error: err.message });
//   }
// });

// // POST /api/products/creator - Create a new creator product
// router.post("/creator", async (req, res) => {
//   try {
//     const newProduct = new CreatorProduct(req.body);
//     await newProduct.save();
//     res.status(201).json(newProduct);
//   } catch (err) {
//     res.status(500).json({ message: "Error creating creator product", error: err.message });
//   }
// });

// // PUT /api/products/brand/:id - Update brand product by ID
// router.put("/brand/:id", async (req, res) => {
//   try {
//     const { id } = req.params;
//     if (!mongoose.Types.ObjectId.isValid(id)) {
//       return res.status(400).json({ message: "Invalid product ID" });
//     }
//     const updatedProduct = await BrandProduct.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
//     if (!updatedProduct) {
//       return res.status(404).json({ message: "Product not found" });
//     }
//     res.json(updatedProduct);
//   } catch (err) {
//     res.status(500).json({ message: "Error updating product", error: err.message });
//   }
// });

// // PUT /api/products/creator/:id - Update creator product by ID
// router.put("/creator/:id", async (req, res) => {
//   try {
//     const { id } = req.params;
//     if (!mongoose.Types.ObjectId.isValid(id)) {
//       return res.status(400).json({ message: "Invalid product ID" });
//     }
//     const updatedProduct = await CreatorProduct.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
//     if (!updatedProduct) {
//       return res.status(404).json({ message: "Product not found" });
//     }
//     res.json(updatedProduct);
//   } catch (err) {
//     res.status(500).json({ message: "Error updating product", error: err.message });
//   }
// });

// // DELETE /api/products/brand/:id - Delete brand product by ID
// router.delete("/brand/:id", async (req, res) => {
//   try {
//     const { id } = req.params;
//     if (!mongoose.Types.ObjectId.isValid(id)) {
//       return res.status(400).json({ message: "Invalid product ID" });
//     }
//     const deletedProduct = await BrandProduct.findByIdAndDelete(id);
//     if (!deletedProduct) {
//       return res.status(404).json({ message: "Product not found" });
//     }
//     res.json({ message: "Product deleted successfully" });
//   } catch (err) {
//     res.status(500).json({ message: "Error deleting product", error: err.message });
//   }
// });

// // DELETE /api/products/creator/:id - Delete creator product by ID
// router.delete("/creator/:id", async (req, res) => {
//   try {
//     const { id } = req.params;
//     if (!mongoose.Types.ObjectId.isValid(id)) {
//       return res.status(400).json({ message: "Invalid product ID" });
//     }
//     const deletedProduct = await CreatorProduct.findByIdAndDelete(id);
//     if (!deletedProduct) {
//       return res.status(404).json({ message: "Product not found" });
//     }
//     res.json({ message: "Product deleted successfully" });
//   } catch (err) {
//     res.status(500).json({ message: "Error deleting product", error: err.message });
//   }
// });

// export default router;
