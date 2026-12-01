import mongoose from "mongoose";
import { ROLE_ADMIN, ROLE_STUDENT, ROLE_TUTOR } from "../constants/roles.js";
import { email, lowercase, minLength } from "zod";

const addressSchema = new mongoose.Schema(
  {
    city: {
      type: String,
      required: [true, "City is required"],
      trim: true,
    },

    province: {
      type: String,
      required: [true, "Province is required"],
      trim: true,
    },
    street: {
      type: String,
      required: [true, "Street is required"],
      trim: true,
    },
    country: {
      type: String,
      required: [true, "Country is required"],
      trim: true,
    },
  },
  { _id: false },
);

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required "],
      trim: true,
    },
    email: {
      type: String,
      unique: true,
      required: [true, "Email is required"],
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, "Password is required "],
      minLength: [8, "Password must be at least 8 characters"],
    },
    roles: {
      type: [String],
      enum: [ROLE_ADMIN, ROLE_STUDENT, ROLE_TUTOR],
      default: [ROLE_STUDENT],
    },
    phone: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
    },
    address: {
      type: addressSchema,
      required: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    profileImageUrl: {
      type: String,
    },
  },
  {
    timestamps: true,
  },
);

const userModel = mongoose.model("User", userSchema);

export default userModel;
