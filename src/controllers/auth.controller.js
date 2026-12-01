import authService from "../services/auth.service.js";

const login = async (req, res) => {
  try {
    const user = await authService.login(req.body);
  } catch (error) {
    res.status(error.statusCode || 401).json({
      message: "something went wrong ",
      error: error.message,
    });
  }
};
export default { login };
