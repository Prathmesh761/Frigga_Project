const express = require("express");
const {
  register,
  loginStudent,
  loginAdmin,
  getMe,
} = require("../controllers/authController");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/register", register);
router.post("/login/student", loginStudent);
router.post("/login/admin", loginAdmin);
router.get("/me", authMiddleware, getMe);

module.exports = router;
