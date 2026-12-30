const Permission = require("../models/permission");

// Get all permissions
const getAllPermissions = async (req, res) => {
  try {
    const permissions = await Permission.find().sort({ key: 1 });

    return res.status(200).json({
      success: true,
      count: permissions.length,
      permissions
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch permissions",
      error: error.message
    });
  }
};

module.exports = { getAllPermissions };