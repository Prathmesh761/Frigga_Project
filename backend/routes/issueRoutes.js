const express = require("express");
const {
  createIssue,
  getAllIssues,
  getMyIssues,
  getDashboardSummary,
  getAdminIssues,
  updateIssueStatus,
} = require("../controllers/issueController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const router = express.Router();

router.get("/dashboard-summary", authMiddleware, getDashboardSummary);
router.get("/my", authMiddleware, getMyIssues);
router.get("/admin/all", authMiddleware, roleMiddleware("admin"), getAdminIssues);
router.patch("/:id/status", authMiddleware, roleMiddleware("admin"), updateIssueStatus);
router.get("/", authMiddleware, getAllIssues);
router.post("/", authMiddleware, roleMiddleware("student"), createIssue);

module.exports = router;
