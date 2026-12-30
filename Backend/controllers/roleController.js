const Role = require("../models/Role");
const Permission = require("../models/permission");
// Get all roles
const getAllRoles = async (req, res) => {
  try {
    const roles = await Role.find().sort({ name: 1 });

    return res.status(200).json({
      success: true,
      count: roles.length,
      roles
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch roles",
      error: error.message
    });
  }
};

// Get role by ID
const getRoleById = async (req, res) => {
  try {
    const role = await Role.findById(req.params.id);

    if (!role) {
      return res.status(404).json({
        success: false,
        message: "Role not found"
      });
    }

    return res.status(200).json({
      success: true,
      role
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch role",
      error: error.message
    });
  }
};

// Update role permissions
const updateRole = async (req, res) => {
  try {
    const { permissions } = req.body;

    if (!Array.isArray(permissions)) {
      return res.status(400).json({
        success: false,
        message: "Permissions must be an array"
      });
    }

    const role = await Role.findById(req.params.id);

    if (!role) {
      return res.status(404).json({
        success: false,
        message: "Role not found"
      });
    }

    // Check whether all permissions exist
    const validPermissions = await Permission.find({
      key: { $in: permissions }
    });

    if (validPermissions.length !== new Set(permissions).size) {
      return res.status(400).json({
        success: false,
        message: "One or more permissions are invalid"
      });
    }

    role.permissions = permissions;

    await role.save();

    return res.status(200).json({
      success: true,
      message: "Role permissions updated successfully",
      role
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to update role permissions",
      error: error.message
    });
  }
};

module.exports = {
  getAllRoles,
  getRoleById,
  updateRole
};