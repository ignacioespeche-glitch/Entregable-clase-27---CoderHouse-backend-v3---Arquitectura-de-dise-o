import { Router } from "express";
import { getProducts } from "../controllers/products.controller.js";
import { auth } from "../middlewares/auth.js";

const router = Router();

router.get("/", auth, getProducts);

export default router;
