import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { connection } from "next/server";
import { cache } from "react";

const cookieName = "deployx_demo_session";
const lifetime = 60 * 60 * 8;
export type DemoUser = { name: string; email: string };

export function demoSecret() {
  const secret = process.env.DEPLOYX_DEMO_SESSION_SECRET;
  return secret && secret.length >= 32 ? secret : null;
}

export function equalText(left: string, right: string) {
  const a = Buffer.from(left);
  const b = Buffer.from(right);
  return a.length === b.length && timingSafeEqual(a, b);
}

function sign(payload: string, secret: string) {
  return createHmac("sha256", secret).update(payload).digest("base64url");
}

export const getDemoUser = cache(async (): Promise<DemoUser | null> => {
  await connection();
  const secret = demoSecret();
  if (!secret) return null;
  const token = (await cookies()).get(cookieName)?.value;
  const [payload, signature, extra] = token?.split(".") ?? [];
  if (!payload || !signature || extra !== undefined || !equalText(signature, sign(payload, secret))) return null;

  try {
    const claims = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    if (typeof claims.name !== "string" || typeof claims.email !== "string" ||
        typeof claims.expiresAt !== "number" || claims.expiresAt <= Date.now()) return null;
    return { name: claims.name, email: claims.email };
  } catch {
    return null;
  }
});

export async function startDemoSession(user: DemoUser, secret: string) {
  const payload = Buffer.from(JSON.stringify({ ...user, expiresAt: Date.now() + lifetime * 1000 })).toString("base64url");
  (await cookies()).set(cookieName, `${payload}.${sign(payload, secret)}`, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: lifetime,
  });
}

export async function clearDemoSession() {
  (await cookies()).delete(cookieName);
}
