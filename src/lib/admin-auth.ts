import { createHmac, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const COOKIE = "pb_admin";
const maxAgeSeconds = 60 * 60 * 8;

export function adminConfigReady() {
  return Boolean(process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD_HASH && process.env.SESSION_SECRET && process.env.SESSION_SECRET.length >= 32);
}

export function verifyAdminPassword(password: string) {
  const stored = process.env.ADMIN_PASSWORD_HASH;
  if (!stored || !stored.startsWith("scrypt:")) return false;
  const [, salt, expected] = stored.split(":");
  const actual = scryptSync(password, salt, 64).toString("hex");
  const a = Buffer.from(actual, "hex"); const b = Buffer.from(expected, "hex");
  return a.length === b.length && timingSafeEqual(a, b);
}

export function createPasswordHash(password: string, salt: string) {
  return `scrypt:${salt}:${scryptSync(password, salt, 64).toString("hex")}`;
}

function signature(payload: string) {
  return createHmac("sha256", process.env.SESSION_SECRET ?? "").update(payload).digest("hex");
}

export async function setAdminSession(email: string) {
  const expires = Date.now() + maxAgeSeconds * 1000;
  const payload = Buffer.from(JSON.stringify({ email, expires })).toString("base64url");
  const jar = await cookies();
  jar.set(COOKIE, `${payload}.${signature(payload)}`, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: maxAgeSeconds });
}

export async function clearAdminSession() {
  const jar = await cookies(); jar.delete(COOKIE);
}

export async function isAdmin() {
  if (!adminConfigReady()) return false;
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return false;
  const [payload, supplied] = token.split(".");
  if (!payload || !supplied) return false;
  const expected = signature(payload);
  const a = Buffer.from(supplied, "hex"); const b = Buffer.from(expected, "hex");
  if (a.length !== b.length || !timingSafeEqual(a, b)) return false;
  try {
    const session = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as { email: string; expires: number };
    return session.email === process.env.ADMIN_EMAIL && session.expires > Date.now();
  } catch { return false; }
}
