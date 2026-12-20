const bcrypt = require("bcryptjs");
const User = require("../models/user");
const generateToken = require("../utils/generateToken");

const safeUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
});

const validateEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || "").trim());

const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!String(name || "").trim() || !String(email || "").trim() || !password) {
      return res.status(400).json({ success: false, message: "Name, email and password are required" });
    }
    if (!validateEmail(email)) {
      return res.status(400).json({ success: false, message: "Please enter a valid email address" });
    }
    if (String(password).length < 6) {
      return res.status(400).json({ success: false, message: "Password must be at least 6 characters" });
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    const existingUser = await User.findOne({ email: normalizedEmail });
    console.error("Registration step: duplicate check complete");
    if (existingUser) {
      return res.status(409).json({ success: false, message: "An account with this email already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    console.error("Registration step: password hashed");
    const user = await User.create({
      name: String(name).trim(),
      email: normalizedEmail,
      password: hashedPassword,
      role: "student",
    });
    console.error("Registration step: user created");

    return res.status(201).json({
      success: true,
      token: generateToken(user._id),
      user: safeUser(user),
    });
  } catch (error) {
    console.error("Registration error:", error);
    if (error.code === 11000) {
      return res.status(409).json({ success: false, message: "An account with this email already exists" });
    }
    return res.status(500).json({ success: false, message: "Unable to register account" });
  }
};

const loginForRole = (requiredRole) => async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!String(email || "").trim() || !password) {
      return res.status(400).json({ success: false, message: "Email and password are required" });
    }

    const user = await User.findOne({
      email: String(email).trim().toLowerCase(),
      role: requiredRole,
    }).select("+password");

    if (!user) {
      return res.status(401).json({ success: false, message: "Invalid email or password" });
    }

    const passwordMatches = await bcrypt.compare(password, user.password);
    if (!passwordMatches) {
      return res.status(401).json({ success: false, message: "Invalid email or password" });
    }

    return res.status(200).json({
      success: true,
      token: generateToken(user._id),
      user: safeUser(user),
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Unable to login" });
  }
};

const loginStudent = loginForRole("student");
const loginAdmin = loginForRole("admin");

const getMe = async (req, res) =>
  res.status(200).json({
    success: true,
    user: safeUser(req.user),
  });

module.exports = {
  register,
  loginStudent,
  loginAdmin,
  getMe,
};
