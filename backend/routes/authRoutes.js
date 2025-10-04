// P:/Gamify/backend/routes/authRoutes.js

const express = require("express");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const router = express.Router();

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'fallback_secret_key', { expiresIn: "30d" });
};

// ========================
// REGISTER (SIGN UP)
// ========================
router.post("/register", async (req, res) => {
  try {
    // CORRECT: This part already expected 'name', which is good.
    const { name, classLevel, password } = req.body;

    if (!name || !classLevel || !password) {
      return res.status(400).json({ success: false, message: "Please provide all fields" });
    }
    if (password.length < 6) {
        return res.status(400).json({ success: false, message: "Password must be at least 6 characters" });
    }

    // UPDATED: A better check to see if a user with the same name and class already exists.
    const userExists = await User.findOne({ name: new RegExp("^" + name + "$", "i"), classLevel });
    if (userExists) {
      return res.status(400).json({ success: false, message: "This name is already registered for this class" });
    }

    const newUser = new User({ name, classLevel, password });
    await newUser.save();

    res.status(201).json({
      success: true,
      message: "User registered successfully!",
      user: { _id: newUser._id, name: newUser.name, classLevel: newUser.classLevel },
      token: generateToken(newUser._id),
    });
  } catch (error) {
    console.error("Registration Error:", error);
    res.status(500).json({ success: false, message: "Server Error during registration" });
  }
});

// ========================
// LOGIN
// ========================
router.post("/login", async (req, res) => {
  try {
    // CORRECT: This part already expected 'name', which is good.
    const { name, classLevel, password } = req.body;

    if (!name || !classLevel || !password) {
      return res.status(400).json({ success: false, message: "Please provide all credentials" });
    }
    
    const user = await User.findOne({
      name: new RegExp("^" + name + "$", "i"),
      classLevel,
    }).select('+password');

    if (!user || user.password !== password) {
       return res.status(401).json({ success: false, message: "Invalid credentials" });
    }

    res.json({
      success: true,
      message: "Login successful",
      user: { _id: user._id, name: user.name, classLevel: user.classLevel },
      token: generateToken(user._id),
    });
  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
});

module.exports = router;