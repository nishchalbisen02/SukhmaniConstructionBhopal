import { cookies } from "next/headers";
import { createHash, timingSafeEqual } from "node:crypto";

/**
 * Only the owner's admin panel has a password (set ADMIN_PASSWORD in Vercel).
 * Website visitors never log in.
 */
export const ADMIN_COOKIE = "sk_admin";

export const adminConfigured = () => Boolean(process.env.ADMIN_PASSWORD);

const sha = (s: string) => createHash("sha256").update(s).digest("hex");

function sessionToken() {
  return sha(`sukhmani-admin-v1:${process.env.ADMIN_PASSWORD ?? ""}:${process.env.ADMIN_SECRET ?? ""}`);
}

function safeEqual(a: string, b: string) {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

export function passwordMatches(input: string) {
  const real = process.env.ADMIN_PASSWORD;
  if (!real) return false;
  return safeEqual(sha(input), sha(real));
}

export async function isAdmin() {
  if (!adminConfigured()) return false;
  const value = (await cookies()).get(ADMIN_COOKIE)?.value;
  return Boolean(value) && safeEqual(value as string, sessionToken());
}

export async function startAdminSession() {
  (await cookies()).set(ADMIN_COOKIE, sessionToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
}

export async function endAdminSession() {
  (await cookies()).delete(ADMIN_COOKIE);
}
