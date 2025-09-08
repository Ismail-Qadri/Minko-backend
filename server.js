import path from "path";
import express, { json } from "express";
import { connect } from "mongoose";
import cors from "cors";
// import { config } from "dotenv";
import cookieParser from "cookie-parser";
import userRoutes from "./routes/users.js";
import authRoutes from "./routes/auth.js";
import creatorRoutes from "./routes/creatorRoutes.js";
import User from "./models/User.js";
import authenticate from "./middleware/auth.js";
import storeRoutes from "./routes/storeRoutes.js";
import brandRequestRoutes from "./routes/brandRequest.js";
import brandProductsRoutes from "./routes/brandProducts.js";
import creatorProductsRoutes from "./routes/creatorProducts.js";

import dotenv from "dotenv";
// import avatarUploadRoutes from "./routes/avatarUpload.js";

// Load environment variables
dotenv.config();

const app = express();

// Middlewares
app.use(cors());
app.use(json());
app.use(cookieParser());

// Connect to MongoDB
connect(process.env.MONGO_URI, {
  // useNewUrlParser: true,
  // useUnifiedTopology: true,
})

.then(() => console.log("✅ MongoDB connected"))
.catch((err) => console.error("❌ MongoDB connection error:", err));

// Routes


import brandsRoutes from "./routes/brands.js";

app.use("/api", authRoutes);
app.use("/api/users", userRoutes); 
app.use("/api/creator", creatorRoutes);
app.use("/api", storeRoutes);
app.use("/api/brand-requests", brandRequestRoutes);
app.use("/api/brands", brandsRoutes);
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));
app.use("/api/brand-products", brandProductsRoutes);
app.use("/api/creator-products", creatorProductsRoutes);

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});

