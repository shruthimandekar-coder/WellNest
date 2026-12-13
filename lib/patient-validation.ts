import { z } from "zod";

const emailSchema = z.string().trim().email("Enter a valid email address.").max(100)
  .transform((email) => email.toLowerCase());
const passwordSchema = z.string().min(8, "Password must be at least 8 characters.").max(72);

export const patientLoginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1).max(256),
});

export const patientEmailSchema = z.object({ email: emailSchema });

export const patientConfirmationSchema = z.object({
  accessToken: z.string().min(20).max(8192),
});

export const patientSignupSchema = z.object({
  fullName: z.string().trim().min(3).max(60).regex(/^[\p{L} ]+$/u),
  email: emailSchema,
  password: passwordSchema,
});

export const patientProfileSchema = z.object({
  fullName: z.string().trim().min(3).max(60).regex(/^[\p{L} ]+$/u),
  phone: z.union([z.literal(""), z.string().regex(/^[6-9]\d{9}$/)]),
});

export const patientPasswordSchema = z.object({
  currentPassword: z.string().min(1).max(256),
  newPassword: passwordSchema,
});

export const patientRegistrationClaimSchema = z.object({
  accessToken: z.string().uuid(),
});
