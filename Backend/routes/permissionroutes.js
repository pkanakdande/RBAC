const express = require("express");
const router = express.Router();

const {
  getAllPermissions
} = require("../controllers/permissionController");

const {
  protect,
  authorizePermission
} = require("../middleware/authMiddleware");

// Admin gets all permissions
router.get(
  "/",
  protect,
  getAllPermissions
);

module.exports = router;