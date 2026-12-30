
const dotenv = require("dotenv");
dotenv.config();

const connectDB = require("../config/db");

const Role = require("../models/Role");
const Permission = require("../models/permission");

const permissions = [
  { key: "dashboard.view", description: "View dashboard" },
  { key: "users.view", description: "View employees" },
  { key: "users.create", description: "Create employees" },
  { key: "users.edit", description: "Edit employees" },
  { key: "users.delete", description: "Delete employees" },
  { key: "roles.manage", description: "Manage user roles" },
  { key: "profile.view", description: "View own profile" },
  { key: "profile.edit", description: "Edit own profile" },
  { key: "accessRequests.create", description: "Request additional access" },
  { key: "accessRequests.review", description: "Approve or reject access requests" }
];

const roles = [
  {
    name: "Admin",
    permissions: permissions.map((permission) => permission.key)
  },
  {
    name: "Manager",
    permissions: [
      "dashboard.view",
      "users.view",
      "users.edit",
      "profile.view",
      "profile.edit"
    ]
  },
  {
    name: "Employee",
    permissions: [
      "dashboard.view",
      "profile.view",
      "profile.edit",
      "accessRequests.create"
    ]
  }
];

const seedData = async () => {
  try {
    await connectDB();

    // Insert or update permissions
    for (const permission of permissions) {
      await Permission.updateOne(
        { key: permission.key },
        { $set: permission },
        { upsert: true }
      );
    }

    console.log("Permissions seeded successfully");

    // Insert or update roles
    for (const role of roles) {
      await Role.updateOne(
        { name: role.name },
        { $set: { permissions: role.permissions } },
        { upsert: true }
      );
    }

    console.log("Roles seeded successfully");
    console.log("Database seeding completed!");

    process.exit(0);
  } catch (error) {
    console.error("Seeding failed:", error.message);
    process.exit(1);
  }
};

seedData();
