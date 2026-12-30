
const AccessRequest = require("../models/accessRequest");
const Permission = require("../models/permission");
const User = require("../models/user");

// Employee submits an access request
const createAccessRequest = async (req, res) => {
  try {
    const { requestedPermission, reason } = req.body;

    if (!requestedPermission || !reason?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Permission and reason are required"
      });
    }

    // Check whether permission exists
    const permission = await Permission.findOne({
      key: requestedPermission
    });

    if (!permission) {
      return res.status(404).json({
        success: false,
        message: "Permission not found"
      });
    }

    // Check existing permission
    const hasPermission =
      req.user.role.permissions.includes(requestedPermission) ||
      req.user.additionalPermissions.includes(requestedPermission);

    if (hasPermission) {
      return res.status(400).json({
        success: false,
        message: "You already have this permission"
      });
    }

    // Prevent duplicate pending requests
    const existingRequest = await AccessRequest.findOne({
      user: req.user._id,
      requestedPermission,
      status: "pending"
    });

    if (existingRequest) {
      return res.status(400).json({
        success: false,
        message: "You already have a pending request"
      });
    }

    const request = await AccessRequest.create({
      user: req.user._id,
      requestedPermission,
      reason
    });

    return res.status(201).json({
      success: true,
      message: "Access request submitted successfully",
      request
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to submit request",
      error: error.message
    });
  }
};

// Admin gets pending requests
const getPendingRequests = async (req, res) => {
  try {
    const requests = await AccessRequest.find({
      status: "pending"
    })
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: requests.length,
      requests
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch requests",
      error: error.message
    });
  }
};

// Admin notification count
const getPendingRequestCount = async (req, res) => {
  try {
    const count = await AccessRequest.countDocuments({
      status: "pending"
    });

    return res.status(200).json({
      success: true,
      count
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch notification count"
    });
  }
};

// Admin approves or rejects request
const reviewAccessRequest = async (req, res) => {
  try {
    const { status, reviewComment } = req.body;

    if (!["approved", "rejected"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Status must be approved or rejected"
      });
    }

    const request = await AccessRequest.findById(req.params.id);

    if (!request) {
      return res.status(404).json({
        success: false,
        message: "Access request not found"
      });
    }

    if (request.status !== "pending") {
      return res.status(400).json({
        success: false,
        message: "This request has already been reviewed"
      });
    }

    if (status === "approved") {
      const user = await User.findById(request.user);

      if (!user || user.status !== "active") {
        return res.status(404).json({
          success: false,
          message: "Requested user not found or inactive"
        });
      }

      // Add permission only to this employee
      await User.findByIdAndUpdate(user._id, {
        $addToSet: {
          additionalPermissions: request.requestedPermission
        }
      });
    }

    request.status = status;
    request.reviewedBy = req.user._id;
    request.reviewComment = reviewComment || "";

    await request.save();

    return res.status(200).json({
      success: true,
      message: `Access request ${status} successfully`,
      request
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to review request",
      error: error.message
    });
  }
};

// Get logged-in user's access request history
const getMyAccessRequests = async (req, res) => {
  try {
    const requests = await AccessRequest.find({
      user: req.user._id
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: requests.length,
      requests
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch access request history",
      error: error.message
    });
  }
};

module.exports = {
  createAccessRequest,
  getPendingRequests,
  getPendingRequestCount,
  reviewAccessRequest,
  getMyAccessRequests
};
