import authService from "../services/auth.service.js";
import jwt from "../utils/jwt.js";
const isProd = !!process.env.VERCEL;

//! login controller
const login = async (req, res) => {
  try {
    const user = await authService.login(req.body);
    const token = jwt.generateToken(user);

    //? set to the cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: isProd,
      sameSite: isProd ? "none" : "lax",
      maxAge: 1000 * 60 * 60 * 24,
    });

    res.status(200).json({
      message: "The user logged In successfully",
      user,
      token,
    });
  } catch (error) {
    res.status(error.statusCode || 401).json({
      message: "something went wrong ",
      error: error.message,
    });
  }
};

//!register controller
const register = async (req, res) => {
    console.log("Hello");
  try {
    const user = await authService.register(req.body);
    res.status(201).json({ message: "User registerd successfully", user });
  } catch (error) {
    res.status(error.status || 400).json({
      error: error.message,
    });
  }
};

export default { login, register };
