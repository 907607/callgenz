import express from "express";
import prisma from "./config/db.js";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./config/swagger.js";
import authRoutes from "./modules/auth/auth.route.js";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();
const app = express();
cors({ origin: "*" });

app.use(express.json());

app.use(
  (req, res, next) => (
    console.log(`${new Date().toISOString()} : ${req.method} ${req.url}`),
    next()
  ),
);

app.get("/health", async (req, res) => {
  const r = await prisma.user.findMany();
  res.json(r);
});

app.use("/api/auth", authRoutes);

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
