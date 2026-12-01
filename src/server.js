import express from "express";
import connectDB from "./configs/database.js";
import config from "./configs/config.js";
const app = express();

app.use(express.json());

connectDB();


app.listen(config.port, () => {
  console.log(`server is running on port ${config.port}`);
});

export default app;
