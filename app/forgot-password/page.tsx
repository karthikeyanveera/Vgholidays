import React from "react";
import { Metadata } from "next";
import ForgotPasswordFlow from "@/components/auth/ForgotPasswordFlow";

export const metadata: Metadata = {
  title: "Forgot Password | VG Holidays",
  description: "Reset your VG Holidays password securely using an expiring email reset link.",
};

export default function ForgotPasswordPage() {
  return <ForgotPasswordFlow />;
}
