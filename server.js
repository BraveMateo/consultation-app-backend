// 1️⃣ Import packages
const express = require("express");
const dotenv = require("dotenv");
const mongoose = require("mongoose");

// 2️⃣ Import routes
const authRoutes = require("./routes/auth");
const messageRoutes = require("./routes/message");
const webhookRoutes = require("./routes/webhook");

// 3️⃣ Initialize dotenv
dotenv.config();

// 4️⃣ Initialize app
const app = express();

// 5️⃣ Middlewares
app.use(express.json()); // for parsing JSON

// 6️⃣ Routes
app.use("/api/auth", authRoutes);
app.use("/api/message", messageRoutes);
app.use("/api/webhook", webhookRoutes);

// 7️⃣ Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("MongoDB connection error:", err));

// 8️⃣ Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
