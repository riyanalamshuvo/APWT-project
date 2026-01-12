// src/app/register/schema.ts
import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[0-9]/, "Password must contain at least one number"),
  age: z.number().min(13, "Must be at least 13 years old").max(120, "Invalid age").optional(),
  role: z.enum(["user", "admin"]).optional(),
});

export type RegisterFormData = z.infer<typeof registerSchema>;

