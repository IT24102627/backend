import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";
import itemRoutes from "./routes/itemRoutes.js"; // 

import dns from "dns";

dotenv.config(); // 
dns.setDefaultResultOrder("ipv4first"); // Force IPv4 to fix DNS SRV lookup issues

const app = express();

// Middleware
app.use(cors()); // 
app.use(express.json()); // 

// Basic Route
app.get("/", (req, res) => {
  res.json({ message: "Item Manager API is running..." }); // 
});

// API Routes
app.use("/api/items", itemRoutes); // 

const PORT = process.env.PORT || 5000; // 

// Improved Database Connection Logic
const connectDB = async () => {
  try {
    // Added options to handle DNS and connection timeouts better
    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 15000, // Timeout after 15s to allow for network latency
    });
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("Database connection error:", error.message);
    // We don't exit the process here so the server can still run for testing
  }
};

// Start the server first
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  // Attempt to connect to the DB after the server starts
  connectDB();
});