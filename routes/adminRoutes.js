const express = require("express");

const {
  adminLogin,
  getAdminProfile,
  changeAdminPassword,
  getDashboardStats,
  getAllUsers,
  deleteUser,
} = require("../controllers/adminController");

const { adminProtect } = require("../middleware/adminMiddleware");

const router = express.Router();

router.post("/login", adminLogin);

router.get("/profile", adminProtect, getAdminProfile);
router.put("/change-password", adminProtect, changeAdminPassword);

router.get("/dashboard", adminProtect, getDashboardStats);
router.get("/users", adminProtect, getAllUsers);
router.delete("/users/:id", adminProtect, deleteUser);

module.exports = router;