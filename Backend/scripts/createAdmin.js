
const dotenv = require("dotenv");
dotenv.config();

const bcrypt = require("bcryptjs");

const connectDB = require("../config/db");
const User = require("../models/user");
const Role = require("../models/Role");

const createAdmin = async () => {
  try {
    await connectDB();

    // Find Admin role
    const adminRole = await Role.findOne({ name: "Admin" });

    if (!adminRole) {
      throw new Error("Admin role not found. Run npm run seed first.");
    }

    // Check if Admin already exists
    const existingAdmin = await User.findOne({
      email: process.env.ADMIN_EMAIL
    });

    if (existingAdmin) {
      console.log("Admin account already exists!");
      process.exit(0);
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(
      process.env.ADMIN_PASSWORD,
      10
    );

    // Create Admin account
    await User.create({
      name: process.env.ADMIN_NAME,
      email: process.env.ADMIN_EMAIL,
      password: hashedPassword,
      role: adminRole._id,
      status: "active"
    });

    console.log("Admin account created successfully!");
    console.log("Admin Email:", process.env.ADMIN_EMAIL);

    process.exit(0);
  } catch (error) {
    console.error("Admin creation failed:", error.message);
    process.exit(1);
  }
};

createAdmin();
