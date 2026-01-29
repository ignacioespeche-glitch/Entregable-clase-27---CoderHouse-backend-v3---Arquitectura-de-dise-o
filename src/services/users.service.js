import usersDAO from "../dao/users.dao.js";
import bcrypt from "bcryptjs";

class UsersService {
  async registerUser(userData) {
    const { email, password } = userData;

    const existingUser = await usersDAO.getByEmail(email);
    if (existingUser) {
      throw new Error("El usuario ya existe");
    }

    const hashedPassword = bcrypt.hashSync(password, 10);

    return await usersDAO.create({
      ...userData,
      password: hashedPassword,
      role: "user"
    });
  }

  async getUserByEmail(email) {
    return await usersDAO.getByEmail(email);
  }
}

export default new UsersService();
