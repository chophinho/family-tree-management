const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const mongoose = require("mongoose");

const authRoute = require("../back-end/routes/auth");
const userRoute = require("../back-end/routes/user");
const memberRoute = require("../back-end/routes/member");

// Initialize dotenv (if using .env for configuration)
dotenv.config();

const app = express();

// Middleware setup
app.use(cors());
app.use(cookieParser());
app.use(express.json()); // To parse JSON bodies

// Database connection inside an async function
async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGODB_Uri);
    console.log("Connected to MongoDB successfully!");
  } catch (err) {
    console.error("Failed to connect to MongoDB:", err);
    process.exit(1); // Exit the process if connection fails
  }
}

// Call the database connection function
connectDB();

//Route
app.use("/v1/auth", authRoute);
app.use("/v1/user", userRoute);
app.use("/v1/member", memberRoute);
const port = 8000;
app.use(express.json({ limit: "2mb" })); // Giới hạn tối đa là 2MB
app.use(express.urlencoded({ limit: "2mb", extended: true }));

// Start the server
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
