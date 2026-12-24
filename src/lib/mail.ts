import nodemailer from "nodemailer";

/**
 * Email delivery for the email-only buyer / rental-seeker registrations (Launch Brief 03B/03D)
 * and best-effort notifications for ordinary leads.
 *
 * Configure via server-only env vars:
 *   SMTP_HOST, SMTP_PORT (default 587), SMTP_USER, SMTP_PASS, MAIL_FROM
 *   REGISTRATION_EMAIL (fixed recipient, default hello@assuredproperties.com.na — see site.ts)
 *
 * Registrations are processed transiently in memory and never stored in the
 * website database. If mail is not configured, sendRegistrationEmail throws —
 * callers must surface an honest failure, never fake success.
 */
export function mailConfigured() {
  return Boolean(process.env.SMTP_HOST && (process.env.MAIL_FROM || process.env.SMTP_USER));
}

function transporter() {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: Number(process.env.SMTP_PORT) === 465,
    auth: process.env.SMTP_USER
      ? { user: process.env.SMTP_USER, pass: (process.env.SMTP_PASS ?? "").trim() }
      : undefined,
  });
}

export interface RegistrationEmail {
  subject: string;
  text: string;
  attachment?: { filename: string; content: Buffer; contentType: string };
}

export async function sendRegistrationEmail({ subject, text, attachment }: RegistrationEmail, recipient: string) {
  if (!mailConfigured()) throw new Error("mail-not-configured");
  await transporter().sendMail({
    from: (process.env.MAIL_FROM ?? process.env.SMTP_USER ?? "").trim(),
    to: recipient,
    replyTo: undefined,
    subject,
    text,
    attachments: attachment ? [attachment] : undefined,
  }); // resolves only when the mail service accepts the message
}

/** Best-effort notification for ordinary (stored) leads. Never blocks or fails the lead save. */
export async function notifyOrdinaryLead(subject: string, text: string, recipient: string) {
  if (!mailConfigured()) return;
  try {
    await transporter().sendMail({
      from: (process.env.MAIL_FROM ?? process.env.SMTP_USER ?? "").trim(),
      to: recipient, subject, text,
    });
  } catch { /* notification is best-effort; the lead itself is already saved */ }
}

/** Simple in-memory rate limit for the public registration endpoints (per IP). */
const hits = new Map<string, number[]>();
export function registrationRateLimited(ip: string, max = 5, windowMs = 60 * 60 * 1000) {
  const now = Date.now();
  const arr = (hits.get(ip) ?? []).filter(t => now - t < windowMs);
  arr.push(now);
  hits.set(ip, arr);
  return arr.length > max;
}
