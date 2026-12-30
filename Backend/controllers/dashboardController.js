const User = require("../models/user");
const Role = require("../models/Role");

// Get dashboard statistics
const getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();

    const activeUsers = await User.countDocuments({
      status: "active"
    });

    const inactiveUsers = await User.countDocuments({
      status: "inactive"
    });

    const adminRole = await Role.findOne({ name: "Admin" });
    const managerRole = await Role.findOne({ name: "Manager" });
    const employeeRole = await Role.findOne({ name: "Employee" });

    const adminCount = adminRole
      ? await User.countDocuments({ role: adminRole._id })
      : 0;

    const managerCount = managerRole
      ? await User.countDocuments({ role: managerRole._id })
      : 0;

    const employeeCount = employeeRole
      ? await User.countDocuments({ role: employeeRole._id })
      : 0;

    return res.status(200).json({
      success: true,
      stats: {
        totalUsers,
        adminCount,
        managerCount,
        employeeCount,
        activeUsers,
        inactiveUsers
      }
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch dashboard statistics",
      error: error.message
    });
  }
};

module.exports = { getDashboardStats };