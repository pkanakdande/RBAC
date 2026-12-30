const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const { protect,authorizePermission } = require("./middleware/authMiddleware");
const accessRequestRoutes = require("./routes/accessRequestRoutes");
const userRoutes = require("./routes/userRoutes");
const roleRoutes = require("./routes/roleRoutes");
const permissionRoutes = require("./routes/permissionroutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
dotenv.config();

const app = express();

// Middleware
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/access-requests", accessRequestRoutes);
app.use("/api/users", userRoutes);
app.use("/api/roles", roleRoutes);
app.use("/api/permissions", permissionRoutes);
app.use("/api/dashboard", dashboardRoutes);

// Admin-only API
app.get(
  "/api/test/admin",
  protect,
  authorizePermission("roles.manage"),
  (req, res) => {
    res.json({
      success: true,
      message: "Welcome Admin! You have access."
    });
  }
);

// Employee profile API
app.get(
  "/api/test/profile",
  protect,
  authorizePermission("profile.view"),
  (req, res) => {
    res.json({
      success: true,
      message: "You can view your profile."
    });
  }
);
app.get("/api/auth/profile", protect, (req, res) => {
  res.status(200).json({
    success: true,
    message: "Authentication successful",
    user: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      role: req.user.role.name
    }
  });
});

// Test API
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Employee RBAC API is running"
  });
});

// Health check API
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Server is healthy"
  });
});

// Start server after database connection
const startServer = async () => {
  try {
    await connectDB();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();