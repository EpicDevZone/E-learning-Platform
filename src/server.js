import express from "express";
import connectDB from "./configs/database.js";
import config from "./configs/config.js";
import logger from "./middlewares/logger.middleware.js";
import authRoutes from "./routes/auth.route.js";
const app = express();

app.use(express.json());

connectDB();

app.use(logger);

app.use("/api/auth", authRoutes);

app.listen(config.port, () => {
  console.log(`server is running on port ${config.port}`);
});

export default app;
