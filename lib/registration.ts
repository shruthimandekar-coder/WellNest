import { z } from "zod";
import { campNames } from "@/lib/camps";

export { campNames };

export const registrationSchema = z.object({
  full_name: z
    .string()
    .trim()
    .min(3, "Enter at least 3 characters.")
    .max(60, "Name must be 60 characters or fewer.")
    .regex(/^[\p{L} ]+$/u, "Use letters and spaces only."),
  email: z.string().trim().email("Enter a valid email address.").max(100),
  phone: z.string().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number."),
  age: z.coerce.number().int().min(1).max(120),
  gender: z.enum(["Male", "Female", "Other"]),
  camp_name: z.enum(campNames),
});

export type RegistrationInput = z.infer<typeof registrationSchema>;

export type Registration = RegistrationInput & {
  id: number;
  status: "Pending" | "Approved" | "Rejected";
  access_token: string;
};

export const registrationStatuses = ["Pending", "Approved", "Rejected"] as const;
const registrationStatusSet = new Set<string>(registrationStatuses);

export function isRegistrationStatus(value: unknown): value is Registration["status"] {
  return typeof value === "string" && registrationStatusSet.has(value);
}
