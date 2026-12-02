import { z } from "zod";
import { normalizeIndianPhone } from "./phone";

export const phoneSchema = z
  .string()
  .trim()
  .min(10, "Enter a valid 10-digit Indian mobile number")
  .max(20, "Mobile number is too long")
  .transform((val, ctx) => {
    const normalized = normalizeIndianPhone(val);
    if (!normalized) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Enter a valid 10-digit Indian mobile number starting with 6-9",
      });
      return z.NEVER;
    }
    return normalized;
  });

export const emailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .email("Enter a valid email address")
  .max(160, "Email address is too long");

export const passwordRuleSchema = z
  .string()
  .min(8, "Password must be at least 8 characters")
  .max(128, "Password is too long")
  .refine((val) => /[a-zA-Z]/.test(val), {
    message: "Password must include at least one letter",
  })
  .refine((val) => /\d/.test(val), {
    message: "Password must include at least one number",
  });

export const adminPasswordRuleSchema = z
  .string()
  .min(12, "Admin password must be at least 12 characters")
  .max(128, "Admin password is too long")
  .refine((val) => /[a-zA-Z]/.test(val), {
    message: "Admin password must include at least one letter",
  })
  .refine((val) => /\d/.test(val), {
    message: "Admin password must include at least one number",
  });

// Customer Registration: Full Name, Mobile Number, Email ID, Password, Confirm Password
export const signupSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Full name must be at least 2 characters")
      .max(80, "Name is too long"),
    phone: phoneSchema,
    email: emailSchema,
    password: passwordRuleSchema,
    confirmPassword: z.string().max(128, "Password confirmation is too long"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const loginSchema = z.object({
  phone: phoneSchema,
  password: z.string().min(1, "Password is required").max(128, "Password is too long"),
});

export const emailForgotSchema = z.object({
  email: emailSchema,
});

export const resetPasswordByTokenSchema = z
  .object({
    token: z.string().trim().min(32, "Invalid reset token").max(256, "Invalid reset token"),
    newPassword: passwordRuleSchema,
    confirmPassword: z.string().max(128, "Password confirmation is too long"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const changePasswordSchema = z
  .object({
    currentPassword: z
      .string()
      .min(1, "Current password is required")
      .max(128, "Current password is too long"),
    newPassword: passwordRuleSchema,
    confirmPassword: z.string().max(128, "Password confirmation is too long"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const recoveryResetSchema = z
  .object({
    phone: phoneSchema,
    recoveryCode: z
      .string()
      .trim()
      .min(8, "Enter your one-time recovery code (e.g. VG-XXXX-XXXX)")
      .max(32, "Recovery code is too long"),
    newPassword: passwordRuleSchema,
    confirmPassword: z.string().max(128, "Password confirmation is too long"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export function sanitizeNextUrl(rawNext: string | null | undefined): string {
  if (!rawNext) return "/packages";
  const trimmed = rawNext.trim();
  if (!trimmed.startsWith("/") || trimmed.startsWith("//")) {
    return "/packages";
  }
  return trimmed;
}
