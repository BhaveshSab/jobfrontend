import "server-only";
import { createHmac, scryptSync } from "node:crypto";
import { cookies } from "next/headers";
import { serverConfig } from "@/config/server";
import { safeEqual, sha256 } from "@/lib/security";

export const ADMIN_COOKIE = "jobautomation_admin";
const SESSION_TTL_MS = 8 * 60 * 60 * 1000;

export function isAdminConfigured() {
  return Boolean(serverConfig.adminPasswordHash && serverConfig.adminSessionSecret);
}

export function verifyAdminPassword(password: string) {
  const expected = serverConfig.adminPasswordHash;
  if (!expected) return false;
  if (/^[a-f0-9]{64}$/i.test(expected)) return safeEqual(sha256(password), expected.toLowerCase());
  const parts = expected.split("$");
  if (parts.length === 3 && parts[0] === "scrypt") {
    const actual = scryptSync(password, parts[1], 64).toString("hex");
    return safeEqual(actual, parts[2]);
  }
  return false;
}

function sign(value: string) {
  return createHmac("sha256", serverConfig.adminSessionSecret).update(value).digest("hex");
}

export function createAdminSession() {
  const expires = Date.now() + SESSION_TTL_MS;
  const value = `${expires}.${sign(String(expires))}`;
  return { value, maxAge: Math.floor(SESSION_TTL_MS / 1000) };
}

export function verifyAdminSession(value?: string) {
  if (!value || !isAdminConfigured()) return false;
  const [expires, signature] = value.split(".");
  if (!expires || !signature || !/^\d+$/.test(expires)) return false;
  if (Number(expires) < Date.now()) return false;
  return safeEqual(signature, sign(expires));
}

export async function hasAdminSession() {
  const store = await cookies();
  return verifyAdminSession(store.get(ADMIN_COOKIE)?.value);
}

export function hasAdminRequestSession(req: Request) {
  const cookie = req.headers.get("cookie") || "";
  const pair = cookie.split(";").map((part) => part.trim()).find((part) => part.startsWith(`${ADMIN_COOKIE}=`));
  if (!pair) return false;
  try {
    return verifyAdminSession(decodeURIComponent(pair.slice(ADMIN_COOKIE.length + 1)));
  } catch {
    return false;
  }
}

export function adminCookie(value: string, maxAge: number) {
  return `${ADMIN_COOKIE}=${encodeURIComponent(value)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${process.env.NODE_ENV === "production" ? "; Secure" : ""}`;
}

export function clearAdminCookie() {
  return `${ADMIN_COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`;
}
