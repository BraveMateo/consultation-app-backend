// =====================
// 1. IMPORT PACKAGES
// =====================
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

// =====================
// 2. LOAD ENV VARIABLES
// =====================
dotenv.config();

// =====================
// 3. IMPORT ROUTES
// =====================
const authRoutes = require("./routes/auth");
const messageRoutes = require("./routes/message");
const webhookRoutes = require("./routes/webhook");

// =====================
// 4. INIT EXPRESS APP
// =====================
const app = express();

// =====================
// 5. MIDDLEWARES
// =====================
app.use(cors());
app.use(express.json());

// =====================
// 6. ROUTES
// =====================
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

app.use("/api/auth", authRoutes);
app.use("/api/message", messageRoutes);
app.use("/api/webhook", webhookRoutes);

// =====================
// 7. CONNECT TO MONGODB
// =====================
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err.message);
    process.exit(1);
  });

// =====================
// 8. START SERVER
// =====================
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
