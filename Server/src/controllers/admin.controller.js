const AdminService = require("../services/admin.service");
const ApiError = require("../api-error");

class AdminController {
  async fetchAdmin(req, res) {
    try {
      const userId = req.params.id;
      const user = await AdminService.findAdmin(userId);
      res.status(200).send(user);
    } catch (error) {
      console.log(error);
      if (error instanceof ApiError) {
        return res.status(error.statusCode).send(error.message);
      }
      res.status(500).send("Internal Server Error");
    }
  }

  async createAdmin(req, res) {
    try {
      // TODO: Thêm logic tạo admin
      res.status(201).send("Admin created");
    } catch (error) {
      console.error(error);
      res.status(500).send("Internal Server Error");
    }
  }

  async updateAdmin(req, res) {
    try {
      // TODO: Thêm logic cập nhật admin
      res.status(200).send("Admin updated");
    } catch (error) {
      console.error(error);
      res.status(500).send("Internal Server Error");
    }
  }

  async deleteAdmin(req, res) {
    try {
      // TODO: Thêm logic xóa admin
      res.status(200).send("Admin deleted");
    } catch (error) {
      console.error(error);
      res.status(500).send("Internal Server Error");
    }
  }
}

module.exports = new AdminController();
