import React from "react";
import { Metadata } from "next";
import ResetPasswordForm from "@/components/auth/ResetPasswordForm";

export const metadata: Metadata = {
  title: "Reset Password | VG Holidays",
  description: "Set a new password using your single-use VG Holidays password reset link.",
};

export default function ResetPasswordPage() {
  return <ResetPasswordForm />;
}
