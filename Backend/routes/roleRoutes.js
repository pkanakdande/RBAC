const express = require("express");
const router = express.Router();

const {
  getAllRoles,
  getRoleById,
  updateRole
} = require("../controllers/roleController");

const {
  protect,
  authorizePermission
} = require("../middleware/authMiddleware");

// Admin gets all roles
router.get(
  "/",
  protect,
  authorizePermission("roles.manage"),
  getAllRoles
);

// Admin gets a single role
router.get(
  "/:id",
  protect,
  authorizePermission("roles.manage"),
  getRoleById
);

// Admin updates role permissions
router.patch(
  "/:id",
  protect,
  authorizePermission("roles.manage"),
  updateRole
);

module.exports = router;