import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Enter Valid Email"),
  password: z.string().min(8, "Password Must Be At least 8 characters"),
});

export const registerSchema = z
  .object({
    name: z.string().min(3, "Name Is Too Short"),
    email: z.string().email("Enter Valid Email"),
    password: z.string().min(8, "Password Must Be At least 8 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Password do not match",
    path: ["confirmPassword"],
  });
