const express = require("express");
const router = express.Router();

const {
  getDashboardStats
} = require("../controllers/dashboardController");

const {
  protect,
  authorizePermission
} = require("../middleware/authMiddleware");

// Get dashboard statistics
router.get(
  "/stats",
  protect,
  authorizePermission("dashboard.view"),
  getDashboardStats
);

module.exports = router;