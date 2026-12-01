import bcrypt from "bcryptjs";
import userModel from "../models/User.model.js";

const login = async (data) => {
  const user = await userModel.findOne({
    $or: [{ email: data?.email }, { phone: data?.phone }],
  });

  if (!user) {
    throw {
      message: "User Not Found",
    };
  }

  if (!user.isActive) {
    throw {
      statusCode: 403,
      message: "User Disabled",
    };
  }

  const isPasswordvalid = await bcrypt.compare(data.password, user.password);

  if (!isPasswordvalid) {
    throw {
      message: "Invalide Credentials",
    };
  }
  return {
    _id: user._id,
    name: user.name,
    address: user.address,
    phone: user.phone,
    email: user.email,
    roles: user.roles,
    isActive: user.isActive,
    profileImageUrl: user?.profileImageUrl,
  };
};

const register = async (data) => {
  const hashedPassword = await bcrypt.hash(data.password, 12);
  const user = await userModel.create({
    name: data.name,
    email: data.email,
    phone: data.phone,
    password: hashedPassword,
    address: data.address,
  });

  return {
    _id: user._id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    roles: user.roles,
    profileImageUrl: user?.profileImageUrl,
  };
};

 
export default { login, register };
