import * as zod from "zod";

export const schema = zod
  .object({
    name: zod
      .string()
      .min(3, "Name must be at least 3 characters long")
      .max(20, "Name must be at most 20 characters long")
      .nonempty("Name is required"),
    email: zod
      .string()
      .nonempty("Email is required")
      .regex(
        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        "Invalid email address"
      ),
    password: zod
      .string()
      .regex(
        /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,
        "Password must contain at least one letter and one number"
      )
      .min(6)
      .nonempty("Password is required"),
    rePassword: zod.string().nonempty("Please confirm your password").min(6),
    dateOfBirth: zod.coerce.date().refine(
      (date) => {
        const birthDate = date.getFullYear();
        const today = new Date().getFullYear();
        const age = today - birthDate;
        return age > 18;
      },
      { message: "You must be at least 18 years old" }
    ),
    gender: zod
      .string()
      .regex(/^(male|female)$/, "Gender must be either male or female"),
  })
  .refine((data) => data.password === data.rePassword, {
    message: "Passwords do not match",
    path: ["rePassword"],
  });
