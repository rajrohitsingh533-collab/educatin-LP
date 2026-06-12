import { z } from "zod";

export const inquirySchema = z.object({
  name: z
    .string()
    .min(2, "Please enter your full name")
    .max(60, "Name is too long"),
  phone: z
    .string()
    .regex(/^[+\d][\d\s-]{8,15}$/, "Enter a valid mobile number"),
  email: z.string().email("Enter a valid email").max(120),
  course: z.string().min(1, "Please select a course"),
  mode: z.enum(["online", "offline", "hybrid"], {
    errorMap: () => ({ message: "Choose a learning mode" }),
  }),
  message: z.string().max(500, "Keep it under 500 characters").optional(),
});

export type InquiryValues = z.infer<typeof inquirySchema>;

export const newsletterSchema = z.object({
  email: z.string().email("Enter a valid email"),
});

export type NewsletterValues = z.infer<typeof newsletterSchema>;

export const loginSchema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(8, "At least 8 characters"),
  remember: z.boolean().optional(),
});

export type LoginValues = z.infer<typeof loginSchema>;

export const signupSchema = z
  .object({
    name: z.string().min(2, "Please enter your full name").max(60),
    email: z.string().email("Enter a valid email"),
    phone: z
      .string()
      .regex(/^[+\d][\d\s-]{8,15}$/, "Enter a valid mobile number"),
    password: z
      .string()
      .min(8, "At least 8 characters")
      .regex(/[A-Z]/, "Add an uppercase letter")
      .regex(/[0-9]/, "Add a number"),
    confirm: z.string().min(1, "Confirm your password"),
    terms: z.literal(true, {
      errorMap: () => ({ message: "Please accept the terms" }),
    }),
  })
  .refine((d) => d.password === d.confirm, {
    path: ["confirm"],
    message: "Passwords don't match",
  });

export type SignupValues = z.infer<typeof signupSchema>;
