
const express = require("express");
const router = express.Router();

const {
  createAccessRequest,
  getPendingRequests,
  getPendingRequestCount,
  reviewAccessRequest,getMyAccessRequests
} = require("../controllers/accessRequestController");

const { protect, authorizePermission } = require("../middleware/authMiddleware");

// Employee submits an access request
router.post(
  "/",
  protect,
  authorizePermission("accessRequests.create"),
  createAccessRequest
);

// Admin gets pending access requests
router.get(
  "/pending",
  protect,
  authorizePermission("accessRequests.review"),
  getPendingRequests
);

// Admin gets notification count
router.get(
  "/count",
  protect,
  authorizePermission("accessRequests.review"),
  getPendingRequestCount
);
// Get logged-in user's access request history
router.get(
  "/my-requests",
  protect,
  getMyAccessRequests
);
// Admin approves or rejects a request
router.patch(
  "/:id/review",
  protect,
  authorizePermission("accessRequests.review"),
  reviewAccessRequest
);

module.exports = router;
