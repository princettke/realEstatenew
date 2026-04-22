import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().trim().email({ message: "Please enter a valid email" }).max(255),
  password: z.string().min(6, { message: "Password must be at least 6 characters" }).max(100),
});

export const registerSchema = z
  .object({
    name: z.string().trim().min(2, { message: "Name must be at least 2 characters" }).max(100),
    email: z.string().trim().email({ message: "Please enter a valid email" }).max(255),
    password: z.string().min(6, { message: "Password must be at least 6 characters" }).max(100),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const otpSchema = z.object({
  email: z.string().trim().email({ message: "Please enter a valid email" }).max(255),
  token: z.string().regex(/^\d{6}$/, { message: "OTP must be a 6-digit code" }).optional(),
});
