import * as z from "zod";
import { ROLE_ADMIN, ROLE_STUDENT, ROLE_TUTOR } from "../../constants/roles.js";

import { emailRegex, passwordRegex } from "../../constants/regex.js";

const addressSchema = z.object({
  city: z.string().min(3, "City is required"),
  province: z.string().min(3, "Province is required"),
  street: z.string().min(3, "street is required"),
  country: z.string().min(3, "country is required"),
});

export { addressSchema };

const userSchema = z.object({
  name: z.string().min(3, "Name is required"),
  email: z
    .string()
    .email("Please provide valid email")
    .check(z.regex(emailRegex, { error: "The email must be formatted" })),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")

    .check(
      z.minLength(8, {
        error: "Password length must be greater than 8 characters ",
      }),
      z.maxLength(100),
      z.regex(passwordRegex, {
        error:
          "password must contain uppercase , lowercase , number and special characters",
      }),
    ),
  roles: z
    .array(z.enum([ROLE_ADMIN, ROLE_STUDENT, ROLE_TUTOR]))
    .default([ROLE_STUDENT]),

  phone: z.string().min(10, "phone number is required "),

  address: addressSchema,
});

export default { userSchema };
