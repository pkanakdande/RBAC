
const jwt = require("jsonwebtoken");
const User = require("../models/user");

const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Not authorized. Please login."
      });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.userId)
      .populate("role");

    if (!user || user.status !== "active") {
      return res.status(401).json({
        success: false,
        message: "User not found or account inactive."
      });
    }

    req.user = user;

    next();

  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token."
    });
  }
};


const authorizePermission = (requiredPermission) => {
  return (req, res, next) => {
    try {
      const rolePermissions = req.user.role.permissions || [];
      const additionalPermissions = req.user.additionalPermissions || [];

      const userPermissions = [
        ...rolePermissions,
        ...additionalPermissions
      ];

      if (!userPermissions.includes(requiredPermission)) {
        return res.status(403).json({
          success: false,
          message: "Access denied. You don't have permission."
        });
      }

      next();
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Permission verification failed."
      });
    }
  };
};

module.exports = {
  protect,
  authorizePermission
};



