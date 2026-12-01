import express from "express";
import authController from "../controllers/auth.controller.js";
import validate from "../middlewares/validator.middleware.js";
import { loginSchema } from "../libs/schema/auth.schema.js";

const router = express.Router();

router.post("/register", authController.register);
router.post("/login", validate(loginSchema), authController.login);
router.post("/logout", authController.logout);

export default router;
