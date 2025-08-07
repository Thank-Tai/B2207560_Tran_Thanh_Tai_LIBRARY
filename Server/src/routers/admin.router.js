const express = require("express");
const AdminController = require("../controllers/admin.controller");
const { authenticate } = require("../midleware/authenticate");
const { authorize } = require("../midleware/authorize");

const adminRouter = express.Router();

// Xem thông tin admin - không cần phân quyền
adminRouter.get("/:id", authenticate, AdminController.fetchAdmin);

// Thêm admin - chỉ nhân viên hoặc admin mới được phép
adminRouter.post("/", authenticate, authorize(["staff", "admin"]), AdminController.createAdmin);

// Sửa admin
adminRouter.put("/:id", authenticate, authorize(["staff", "admin"]), AdminController.updateAdmin);

// Xóa admin
adminRouter.delete("/:id", authenticate, authorize(["staff", "admin"]), AdminController.deleteAdmin);

module.exports = adminRouter;
