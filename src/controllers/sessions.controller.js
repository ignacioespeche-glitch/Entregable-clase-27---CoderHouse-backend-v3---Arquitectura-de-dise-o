import UserModel from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

/* ================= REGISTER ================= */
export const register = async (req, res) => {
  try {
    const { first_name, last_name, email, password } = req.body;

    if (!email || !password) {
      return res.status(400).send({
        status: "error",
        message: "Faltan datos"
      });
    }

    const userExists = await UserModel.findOne({ email });
    if (userExists) {
      return res.status(400).send({
        status: "error",
        message: "El usuario ya existe"
      });
    }

    const hashedPassword = bcrypt.hashSync(password, 10);

    const newUser = await UserModel.create({
      first_name,
      last_name,
      email,
      password: hashedPassword
    });

    res.send({
      status: "success",
      message: "Usuario registrado",
      user: newUser
    });
  } catch (error) {
    res.status(500).send({
      status: "error",
      message: error.message
    });
  }
};

/* ================= LOGIN ================= */
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).send({
        status: "error",
        message: "Email y password obligatorios"
      });
    }

    const user = await UserModel.findOne({ email });

    if (!user) {
      return res.status(401).send({
        status: "error",
        message: "Usuario no encontrado"
      });
    }

    const isValidPassword = bcrypt.compareSync(password, user.password);

    if (!isValidPassword) {
      return res.status(401).send({
        status: "error",
        message: "Credenciales incorrectas"
      });
    }

    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      "coderSecret",
      { expiresIn: "1h" }
    );

    res.send({
      status: "success",
      token
    });
  } catch (error) {
    res.status(500).send({
      status: "error",
      message: error.message
    });
  }
};

