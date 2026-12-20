const Issue = require("../models/Issue");
const mongoose = require("mongoose");

const getAdminIssues = async (req, res) => {
  try {
    const issues = await Issue.find()
      .sort({ createdAt: -1 })
      .populate("reportedBy", "name email");

    return res.status(200).json({
      success: true,
      message: "Issues retrieved successfully",
      issues,
    });
  } catch (error) {
    console.error("Admin issue listing failed:", error.message);
    return res.status(500).json({ success: false, message: "Unable to retrieve issues" });
  }
};

const updateIssueStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const validStatuses = ["Pending", "In Progress", "Resolved"];

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ success: false, message: "Invalid issue ID" });
  }
  if (!validStatuses.includes(status)) {
    return res.status(400).json({ success: false, message: "Invalid issue status" });
  }

  try {
    const issue = await Issue.findById(id);
    if (!issue) {
      return res.status(404).json({ success: false, message: "Issue not found" });
    }

    issue.status = status;
    await issue.save();
    await issue.populate("reportedBy", "name email");

    return res.status(200).json({
      success: true,
      message: "Issue status updated successfully",
      issue,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({ success: false, message: error.message });
    }
    console.error("Issue status update failed:", error.message);
    return res.status(500).json({ success: false, message: "Unable to update issue status" });
  }
};

const getDashboardSummary = async (req, res) => {
  try {
    const [
      totalIssues,
      pendingIssues,
      inProgressIssues,
      resolvedIssues,
      recentIssues,
    ] = await Promise.all([
      Issue.countDocuments(),
      Issue.countDocuments({ status: "Pending" }),
      Issue.countDocuments({ status: "In Progress" }),
      Issue.countDocuments({ status: "Resolved" }),
      Issue.find()
        .sort({ createdAt: -1 })
        .limit(5)
        .populate("reportedBy", "name"),
    ]);

    return res.status(200).json({
      success: true,
      message: "Dashboard summary fetched successfully",
      stats: {
        totalIssues,
        pendingIssues,
        inProgressIssues,
        resolvedIssues,
      },
      recentIssues,
    });
  } catch (error) {
    console.error("Dashboard summary failed:", error.message);
    return res.status(500).json({
      success: false,
      message: "Unable to fetch dashboard summary",
    });
  }
};

const getAllIssues = async (req, res) => {
  try {
    const issues = await Issue.find()
      .sort({ createdAt: -1 })
      .populate("reportedBy", "name email");

    return res.status(200).json({
      success: true,
      message: "Issues retrieved successfully",
      issues,
    });
  } catch (error) {
    console.error("Issue listing failed:", error.message);
    return res.status(500).json({ success: false, message: "Unable to retrieve issues" });
  }
};

const getMyIssues = async (req, res) => {
  try {
    const issues = await Issue.find({ reportedBy: req.user._id })
      .sort({ createdAt: -1 })
      .populate("reportedBy", "name email");

    return res.status(200).json({
      success: true,
      message: "Your reports retrieved successfully",
      issues,
    });
  } catch (error) {
    console.error("Personal issue listing failed:", error.message);
    return res.status(500).json({ success: false, message: "Unable to retrieve your reports" });
  }
};

const categories = [
  "Infrastructure",
  "Electricity",
  "Wi-Fi",
  "Cleanliness",
  "Water",
  "Classroom",
  "Laboratory",
  "Other",
];
const severities = ["Low", "Medium", "High", "Critical"];

const createIssue = async (req, res) => {
  const { title, description, category, location, severity, image } = req.body;

  if (
    !String(title || "").trim() ||
    !String(description || "").trim() ||
    !String(location || "").trim() ||
    !category ||
    !severity
  ) {
    return res.status(400).json({
      success: false,
      message: "Title, description, category, location and severity are required",
    });
  }
  if (!categories.includes(category)) {
    return res.status(400).json({ success: false, message: "Invalid issue category" });
  }
  if (!severities.includes(severity)) {
    return res.status(400).json({ success: false, message: "Invalid issue severity" });
  }
  if (image !== undefined && typeof image !== "string") {
    return res.status(400).json({ success: false, message: "Image must be a URL or reference string" });
  }

  try {
    const issue = await Issue.create({
      title: title.trim(),
      description: description.trim(),
      category,
      location: location.trim(),
      severity,
      ...(image ? { image: image.trim() } : {}),
      reportedBy: req.user._id,
      status: "Pending",
      upvotes: 0,
    });

    await issue.populate("reportedBy", "name email");
    return res.status(201).json({
      success: true,
      message: "Issue reported successfully",
      issue: {
        ...issue.toObject(),
        reportedBy: {
          id: issue.reportedBy._id,
          name: issue.reportedBy.name,
          email: issue.reportedBy.email,
        },
      },
    });
  } catch (error) {
    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({ success: false, message: error.message });
    }
    console.error("Issue creation failed:", error.message);
    return res.status(500).json({ success: false, message: "Unable to create issue" });
  }
};

module.exports = {
  createIssue,
  getAllIssues,
  getMyIssues,
  getDashboardSummary,
  getAdminIssues,
  updateIssueStatus,
};
