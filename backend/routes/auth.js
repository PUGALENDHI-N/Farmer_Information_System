import express from "express";
import User from "../models/user.js";

const router = express.Router();

// Regex for validation
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex = /^\d{10}$/; // 10-digit phone number

// Register
router.post("/register", async (req, res) => {
  const { name, email, phoneNumber } = req.body;

  // Basic validation
  if (!name || !email || !phoneNumber) {
    return res.status(400).json({ message: "All fields are required" });
  }
  if (!emailRegex.test(email)) {
    return res.status(400).json({ message: "Invalid email format" });
  }
  if (!phoneRegex.test(phoneNumber)) {
    return res
      .status(400)
      .json({ message: "Phone number must be 10 digits" });
  }

  try {
    const existingPhone = await User.findOne({ phoneNumber });
    if (existingPhone) {
      return res.status(400).json({ message: "Phone number already registered" });
    }

    const existingEmail = await User.findOne({ email });
    if (existingEmail) {
      return res.status(400).json({ message: "Email already registered" });
    }

    const user = new User({ name, email, phoneNumber });
    await user.save();
    res.status(201).json({ message: "User registered successfully", user });
  } catch (err) {
    console.error("Error in /register:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// Login
router.post("/login", async (req, res) => {
  const { phoneNumber } = req.body;

  if (!phoneNumber) {
    return res.status(400).json({ message: "Phone number is required" });
  }
  if (!phoneRegex.test(phoneNumber)) {
    return res
      .status(400)
      .json({ message: "Phone number must be 10 digits" });
  }

  try {
    const user = await User.findOne({ phoneNumber });
    if (!user) {
      return res.status(400).json({ message: "Invalid phone number" });
    }

    res.status(200).json({ message: "Login successful", user });
  } catch (err) {
    console.error("Error in /login:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

export default router;
