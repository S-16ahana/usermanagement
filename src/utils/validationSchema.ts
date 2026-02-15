import { z } from "zod";

export const userSchema = z.object({
  firstName: z
    .string()
    .trim()
    .nonempty({ message: "First name is required" })
    .max(50, { message: "First name must be less than 50 characters" }),
  lastName: z
    .string()
    .trim()
    .nonempty({ message: "Last name is required" })
    .max(50, { message: "Last name must be less than 50 characters" }),
  phone: z
    .string()
    .trim()
    .nonempty({ message: "Phone number is required" })
    .regex(/^\d{10}$/, { message: "Phone must be exactly 10 digits" }),
  email: z
    .string()
    .trim()
    .nonempty({ message: "Email is required" })
    .email({ message: "Invalid email address" })
    .max(255, { message: "Email must be less than 255 characters" }),
});

export type UserSchemaType = z.infer<typeof userSchema>;
