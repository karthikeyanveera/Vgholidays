import crypto from "node:crypto";
import nodemailer from "nodemailer";

export function getPublicAppUrl(req?: Request): string {
  const configured =
    process.env.APP_URL?.trim() || process.env.NEXT_PUBLIC_APP_URL?.trim();
  if (configured) {
    return configured.replace(/\/$/, "");
  }
  if (req) {
    const proto = req.headers.get("x-forwarded-proto") || "http";
    const host = req.headers.get("x-forwarded-host") || req.headers.get("host");
    if (host) return `${proto}://${host}`;
  }
  return "http://localhost:3000";
}

export function generateResetToken(): string {
  return crypto.randomBytes(32).toString("hex");
}

function getHmacSecret(): string {
  const secret = process.env.AUTH_SECRET?.trim();
  if (secret && secret.length >= 16) return secret;
  if (process.env.NODE_ENV === "production") {
    throw new Error("AUTH_SECRET is required in production");
  }
  return "vg-holidays-local-dev-fallback-secret-2026";
}

export function hashResetToken(rawToken: string): string {
  return crypto
    .createHmac("sha256", getHmacSecret())
    .update(`reset:${rawToken}`)
    .digest("hex");
}

export interface EmailStatusInfo {
  provider: "smtp" | "dev";
  configured: boolean;
  smtpHost: string;
  smtpPort: number;
  smtpEmailMasked: string;
}

export function getEmailServiceStatus(): EmailStatusInfo {
  const mode = (process.env.EMAIL_PROVIDER || "").trim().toLowerCase();
  const host = process.env.SMTP_HOST?.trim() || "smtp.gmail.com";
  const port = Number(process.env.SMTP_PORT?.trim() || "465");
  const smtpEmail = process.env.SMTP_EMAIL?.trim() || "";
  const pass = process.env.SMTP_APP_PASSWORD?.trim() || "";
  const hasCreds = Boolean(host && smtpEmail && pass);

  const effectiveMode: "smtp" | "dev" =
    mode === "dev" || (!hasCreds && process.env.NODE_ENV !== "production")
      ? "dev"
      : "smtp";

  const masked = smtpEmail
    ? smtpEmail.replace(/(^.).*(@.*$)/, "$1***$2")
    : "Not configured";

  return {
    provider: effectiveMode,
    configured: hasCreds,
    smtpHost: host,
    smtpPort: port,
    smtpEmailMasked: masked,
  };
}

export async function sendMail(params: {
  to: string;
  subject: string;
  text: string;
  html: string;
}): Promise<void> {
  const status = getEmailServiceStatus();
  const host = process.env.SMTP_HOST?.trim() || "smtp.gmail.com";
  const port = Number(process.env.SMTP_PORT?.trim() || "465");
  const user = process.env.SMTP_EMAIL?.trim() || "";
  const pass = process.env.SMTP_APP_PASSWORD?.trim() || "";

  if (status.provider === "dev") {
    console.info(
      `\n================ [VG HOLIDAYS EMAIL DEV MODE] ================\nTo: ${params.to}\nSubject: ${params.subject}\n${params.text}\n==============================================================\n`
    );
    return;
  }

  if (!user || !pass) {
    throw new Error(
      "SMTP_EMAIL and SMTP_APP_PASSWORD are required when EMAIL_PROVIDER=smtp. Configure Gmail App Password in environment variables."
    );
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  await transporter.sendMail({
    from: `"VG Holidays" <${user}>`,
    to: params.to,
    subject: params.subject,
    text: params.text,
    html: params.html,
  });
}

export async function sendPasswordResetEmail(
  toEmail: string,
  resetUrl: string,
  isAdmin = false
): Promise<void> {
  const subject = isAdmin
    ? "VG Holidays Admin Account Password Reset Link (Valid 15 min)"
    : "VG Holidays Account Password Reset Link (Valid 15 min)";
  const text = `Click the single-use link below to reset your VG Holidays password (valid for 15 minutes):\n\n${resetUrl}\n\nIf you did not request a password reset, you can safely ignore this email.`;
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 520px; margin: 0 auto; padding: 24px; background: #FAF7F0; border: 1px solid #EADFC7; border-radius: 16px; color: #2B2410;">
      <div style="font-size: 18px; font-weight: 800; margin-bottom: 12px;">VG Holidays • Password Reset</div>
      <p style="font-size: 14px; line-height: 1.5; margin: 0 0 18px;">We received a request to reset your password. Use the button below within <strong>15 minutes</strong>:</p>
      <div style="text-align: center; margin-bottom: 18px;">
        <a href="${resetUrl}" style="display: inline-block; padding: 12px 24px; background: #F5B700; color: #2B2410; font-weight: 800; text-decoration: none; border-radius: 999px;">
          Reset Password
        </a>
      </div>
      <p style="font-size: 12px; color: #5C5238; word-break: break-all;">Or open this link: ${resetUrl}</p>
      <p style="font-size: 11px; color: #7A6E50; margin-top: 12px;">This link works once and expires after 15 minutes.</p>
    </div>
  `;
  await sendMail({ to: toEmail, subject, text, html });
}
