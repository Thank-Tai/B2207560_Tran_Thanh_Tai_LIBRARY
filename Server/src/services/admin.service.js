const models = require("../models/index");
const mongoose = require("mongoose");
const ApiError = require("../api-error");

class AdminService {
  async findAdmin(userId) {
    console.log("userId: ", userId);

    if (!userId) {
      throw new ApiError(400, "The user's ID is required");
    }

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      throw new ApiError(400, "Invalid user ID format");
    }

    const userObjId = new mongoose.Types.ObjectId(userId);
    const user = await models.Admin.findOne({ user: userObjId }).populate("user");

    if (!user) {
      throw new ApiError(404, "Admin not found for the given user ID");
    }

    return user;
  }
}

module.exports = new AdminService();
