import crypto from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const COOKIE = "admin_session";
const secret = () =>
  process.env.ADMIN_SESSION_SECRET?.trim() ||
  crypto.createHash("sha256").update((process.env.ADMIN_PASSWORD ?? "dev-only-secret").trim()).digest("hex");

const sign = (payload: string) =>
  crypto.createHmac("sha256", secret()).update(payload).digest("hex");

function timingSafeEqual(a: string, b: string) {
  const ha = crypto.createHash("sha256").update(a).digest();
  const hb = crypto.createHash("sha256").update(b).digest();
  return crypto.timingSafeEqual(ha, hb);
}

export function checkCredentials(email: string, password: string) {
  // Trim env values: providers/tools sometimes store trailing whitespace/CRLF, which must not break login.
  const expectedEmail = (process.env.ADMIN_EMAIL ?? "").trim();
  const expectedPassword = (process.env.ADMIN_PASSWORD ?? "").trim();
  if (!expectedEmail || !expectedPassword) return false;
  return timingSafeEqual(email.trim().toLowerCase(), expectedEmail.trim().toLowerCase())
    && timingSafeEqual(password, expectedPassword);
}

export async function createSession(email: string) {
  const payload = Buffer.from(JSON.stringify({ email, exp: Date.now() + 8 * 3600_000 })).toString("base64url");
  const token = `${payload}.${sign(payload)}`;
  (await cookies()).set(COOKIE, token, {
    httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production",
    path: "/", maxAge: 8 * 3600,
  });
}

export async function destroySession() {
  (await cookies()).delete(COOKIE);
}

export async function isAdmin() {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return false;
  const [payload, sig] = token.split(".");
  if (!payload || !sig || !timingSafeEqual(sig, sign(payload))) return false;
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString());
    return data.exp > Date.now() && typeof data.email === "string";
  } catch { return false; }
}

export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}

/** Session actor email (for audit trails — never log client data). */
export async function getSessionEmail(): Promise<string> {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return "unknown";
  try {
    const data = JSON.parse(Buffer.from(token.split(".")[0], "base64url").toString());
    return typeof data.email === "string" ? data.email : "unknown";
  } catch { return "unknown"; }
}
