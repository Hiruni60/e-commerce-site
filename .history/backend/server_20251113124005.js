// server.js
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import productRoutes from "./routes/productRoutes.js";

// Load environment variables from .env
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// === Global Middlewares ===
app.use(cors({
  origin: "*", // For development; restrict this in production
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));
app.use(express.json()); // Parse JSON bodies

// === API Routes ===
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);

// === Root Route (for sanity check) ===
app.get("/", (req, res) => {
  res.send("✅ Backend API is running...");
});

// === Global Error Handler (optional but best practice) ===
app.use((err, req, res, next) => {
  console.error("💥 Server Error:", err.stack);
  res.status(500).json({ message: "Something went wrong!" });
});

// === Start Server ===
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
