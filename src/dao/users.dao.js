import UserModel from "../models/user.model.js";

class UsersDAO {
  async getByEmail(email) {
    return await UserModel.findOne({ email });
  }

  async create(userData) {
    return await UserModel.create(userData);
  }
}

export default new UsersDAO();
