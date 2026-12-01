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





export default { login };
