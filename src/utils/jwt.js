import jwt from "jsonwebtoken";
import config from "../configs/config.js";

//!Generate Token
const generateToken = (user) => {
  const token = jwt.sign(
    {
      id: user._id,
      email: user.email,
      phone: user.phone,
      roles: user.roles,
    },
    config.jwtSecret,
  );
  return token;
};

//! Verify token

const verifyToken = (token) => {
  const decoded = jwt.verify(token, config.jwtSecret);
  return decoded;
  try {
  } catch (error) {
    throw {
      message: "Invalid Token ",
      error,
    };
  }
};

export default {generateToken, verifyToken};
