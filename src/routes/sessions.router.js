import { Router } from "express";
import { login, register } from "../controllers/sessions.controller.js";

const router = Router();

router.post("/register", register);
router.post("/login", login);

router.get("/current", (req, res) => {
  res.send({
    status: "success",
    message: "Ruta current OK"
  });
});

export default router;
