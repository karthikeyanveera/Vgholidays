"use client";

import React, { useState } from "react";
import { Eye, EyeOff, Lock, Check } from "lucide-react";

interface PasswordFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  autoComplete?: "current-password" | "new-password";
  placeholder?: string;
  error?: string;
  showStrengthMeter?: boolean;
  disabled?: boolean;
  required?: boolean;
}

export function getPasswordStrength(password: string): {
  score: number;
  label: string;
  color: string;
  hasMinLen: boolean;
  hasLetter: boolean;
  hasNumber: boolean;
} {
  const hasMinLen = password.length >= 8;
  const hasLetter = /[a-zA-Z]/.test(password);
  const hasNumber = /\d/.test(password);
  const hasBonus = password.length >= 12 || /[^a-zA-Z0-9]/.test(password);

  let score = 0;
  if (hasMinLen) score++;
  if (hasLetter) score++;
  if (hasNumber) score++;
  if (hasMinLen && hasLetter && hasNumber && hasBonus) score++;

  if (!password) {
    return {
      score: 0,
      label: "",
      color: "bg-[#EADFC7]",
      hasMinLen,
      hasLetter,
      hasNumber,
    };
  }
  if (score <= 2) {
    return {
      score,
      label: "Weak",
      color: "bg-rose-500",
      hasMinLen,
      hasLetter,
      hasNumber,
    };
  }
  if (score === 3) {
    return {
      score,
      label: "Good",
      color: "bg-[#F5B700]",
      hasMinLen,
      hasLetter,
      hasNumber,
    };
  }
  return {
    score,
    label: "Strong",
    color: "bg-emerald-600",
    hasMinLen,
    hasLetter,
    hasNumber,
  };
}

export default function PasswordField({
  id,
  label,
  value,
  onChange,
  autoComplete = "current-password",
  placeholder = "Enter password",
  error,
  showStrengthMeter = false,
  disabled = false,
  required = true,
}: PasswordFieldProps) {
  const [visible, setVisible] = useState(false);
  const strength = showStrengthMeter ? getPasswordStrength(value) : null;

  return (
    <div className="space-y-1.5">
      <label
        htmlFor={id}
        className="block text-xs font-bold uppercase tracking-wider text-[#2B2410]/80"
      >
        {label}
      </label>

      <div className="relative">
        <Lock className="w-4 h-4 text-[#F5B700] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          id={id}
          type={visible ? "text" : "password"}
          autoComplete={autoComplete}
          required={required}
          disabled={disabled}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          className={`w-full min-h-[46px] pl-10 pr-12 py-2.5 rounded-2xl bg-[#FFFDF5] border text-base text-[#2B2410] placeholder:text-[#6E6243]/60 focus:outline-none focus:ring-2 focus:ring-[#F5B700] disabled:opacity-60 ${
            error ? "border-rose-500" : "border-[#EADFC7]"
          }`}
        />

        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          className="absolute right-1.5 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center rounded-xl text-[#6E6243] hover:text-[#2B2410] transition-colors"
          aria-label={visible ? "Hide password" : "Show password"}
        >
          {visible ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
        </button>
      </div>

      {showStrengthMeter && strength && value.length > 0 && (
        <div className="pt-1 space-y-1.5">
          <div className="flex items-center gap-1.5">
            {[1, 2, 3, 4].map((bar) => (
              <div
                key={bar}
                className={`h-1.5 flex-1 rounded-full transition-colors ${
                  strength.score >= bar ? strength.color : "bg-[#EADFC7]"
                }`}
              />
            ))}
            <span className="text-[11px] font-bold text-[#2B2410] ml-1">
              {strength.label}
            </span>
          </div>
          <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-[#6E6243]">
            <span
              className={`inline-flex items-center gap-1 ${
                strength.hasMinLen ? "text-emerald-700 font-semibold" : ""
              }`}
            >
              <Check className="w-3 h-3" /> 8+ characters
            </span>
            <span
              className={`inline-flex items-center gap-1 ${
                strength.hasLetter ? "text-emerald-700 font-semibold" : ""
              }`}
            >
              <Check className="w-3 h-3" /> 1 letter
            </span>
            <span
              className={`inline-flex items-center gap-1 ${
                strength.hasNumber ? "text-emerald-700 font-semibold" : ""
              }`}
            >
              <Check className="w-3 h-3" /> 1 number
            </span>
          </div>
        </div>
      )}

      {error && (
        <p role="alert" className="text-xs text-rose-600 font-medium">
          {error}
        </p>
      )}
    </div>
  );
}
