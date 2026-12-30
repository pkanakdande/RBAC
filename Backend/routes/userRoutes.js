
const express = require("express");
const router = express.Router();

const {
  createUser,
  getAllUsers,
  updateUser,
  deleteUser,
  getMyProfile,
  updateMyProfile,
  changePassword,
  getMyPermissions
} = require("../controllers/userController");

const {
  protect,
  authorizePermission
} = require("../middleware/authMiddleware");

// Create user
router.post(
  "/",
  protect,
  authorizePermission("users.create"),
  createUser
);

// Get all users
router.get(
  "/",
  protect,
  authorizePermission("users.view"),
  getAllUsers
);

// Update user
router.patch(
  "/:id",
  protect,
  authorizePermission("users.edit"),
  updateUser
);

// Delete user
router.delete(
  "/:id",
  protect,
  authorizePermission("users.delete"),
  deleteUser
);

// Get logged-in user's profile
router.get(
  "/me",
  protect,
  getMyProfile
);

// Update logged-in user's profile
router.patch(
  "/me",
  protect,
  updateMyProfile
);
// Get logged-in user's permissions
router.get(
  "/my-permissions",
  protect,
  getMyPermissions
);

// Change password
router.patch(
  "/change-password",
  protect,
  changePassword
);

module.exports = router;
