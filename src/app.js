import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";

import sessionsRouter from "./routes/sessions.router.js";

dotenv.config();

const app = express();
const PORT = 8080;

/* ================= MIDDLEWARES ================= */
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* ================= ROUTES ================= */
app.use("/api/sessions", sessionsRouter);

/* ================= DB ================= */
mongoose
  .connect(process.env.MONGO_URL)
  .then(() => console.log("✅ Conectado a MongoDB"))
  .catch(err => console.log("❌ Error MongoDB:", err));

/* ================= SERVER ================= */
app.listen(PORT, () => {
  console.log(`🚀 Server escuchando en puerto ${PORT}`);
});
