import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

// 🔍 Debug check to verify .env loading
import fs from "fs";
console.log("Current directory:", process.cwd());
console.log("Files in current dir:", fs.readdirSync("."));
console.log("Loaded MONGO_URI:", process.env.MONGO_URI);

import bookRoutes from "./routes/bookRoutes.js";




const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ DB Connection Error:", err.message));

// Routes
app.use("/api/books", bookRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
