import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import passport from "passport";

// Routers
import sessionsRouter from "./routes/sessions.router.js";
import productsRouter from "./routes/products.router.js";

// Passport config
import "./config/passport.config.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8080;

/* ================= MIDDLEWARES ================= */
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(passport.initialize());

/* ================= ROUTES ================= */
app.use("/api/sessions", sessionsRouter);
app.use("/api/products", productsRouter);

/* ================= DB ================= */
mongoose
  .connect(process.env.MONGO_URL)
  .then(() => console.log("✅ Conectado a MongoDB"))
  .catch(err => console.log("❌ Error MongoDB:", err));

/* ================= SERVER ================= */
app.listen(PORT, () => {
  console.log(`🚀 Server escuchando en puerto ${PORT}`);
});
