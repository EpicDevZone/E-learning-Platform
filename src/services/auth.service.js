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
    addrress: user.address,
    phone: user.phone,
    email: user.email,
    roles: user.roles,
    isActive: user.isActive,
    profileImageUrl: user?.profileImageUrl,
  };
};
export default { login };
