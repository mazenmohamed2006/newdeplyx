"use server";

import { randomBytes, randomUUID, scryptSync } from "node:crypto";
import { redirect, RedirectType } from "next/navigation";
import { clearDemoSession, demoSecret, equalText, startDemoSession, type DemoUser } from "./session";
import { validateEmail, validateFullName, validateLoginPassword, validateNewPassword } from "./validation";

type Mode = "login" | "signup";
type Account = DemoUser & { salt: string; passwordHash: string };
type Challenge = {
  mode: Mode;
  user: DemoUser;
  registration?: Account;
  expiresAt: number;
  attempts: number;
};
type AuthState = { challenge?: string; email?: string; error?: string };
const mockOtp = "000000";
const host = globalThis as typeof globalThis & {
  deployxDemoAuth?: { accounts: Map<string, Account>; challenges: Map<string, Challenge> };
};
const { accounts, challenges } = (host.deployxDemoAuth ??= {
  accounts: new Map(),
  challenges: new Map(),
});

function field(data: FormData, name: string) {
  const value = data.get(name);
  return typeof value === "string" ? value : "";
}

function hash(password: string, salt: string) {
  return scryptSync(password, salt, 32).toString("hex");
}

async function authenticate(mode: Mode, previous: AuthState, data: FormData): Promise<AuthState> {
  const secret = demoSecret();
  const demoEmail = process.env.DEPLOYX_DEMO_EMAIL?.trim().toLowerCase();
  const demoPassword = process.env.DEPLOYX_DEMO_PASSWORD;
  if (!secret || !demoEmail || !demoPassword) return { error: "Demo authentication is unavailable." };

  if (previous.challenge) {
    const pending = challenges.get(previous.challenge);
    if (!pending || pending.mode !== mode || pending.expiresAt <= Date.now()) {
      challenges.delete(previous.challenge);
      return { error: "The code expired. Start again to get a new code." };
    }
    if (field(data, "code").trim() !== mockOtp) {
      pending.attempts += 1;
      if (pending.attempts < 5) return { ...previous, error: "Enter the correct verification code." };
      challenges.delete(previous.challenge);
      return { error: "Too many attempts. Start again to get a new code." };
    }
    challenges.delete(previous.challenge);
    if (pending.registration) {
      if (accounts.has(pending.user.email)) return { error: "This demo account already exists. Sign in instead." };
      if (accounts.size >= 100) return { error: "The demo registration limit has been reached." };
      accounts.set(pending.user.email, pending.registration);
    }
    await startDemoSession(pending.user, secret);
    redirect("/", RedirectType.replace);
  }

  const email = field(data, "email").trim().toLowerCase();
  const password = field(data, "password");
  const name = field(data, "name").trim();
  const error = validateEmail(email) ?? (mode === "signup"
    ? validateFullName(name) ?? validateNewPassword(password)
    : validateLoginPassword(password));
  if (error) return { email, error };

  const account = accounts.get(email);
  let user: DemoUser;
  let registration: Account | undefined;
  if (mode === "signup") {
    if (email === demoEmail || account) return { email, error: "This demo account already exists. Sign in instead." };
    const salt = randomBytes(16).toString("hex");
    user = { email, name };
    registration = { ...user, salt, passwordHash: hash(password, salt) };
  } else if (email === demoEmail && equalText(password, demoPassword)) {
    user = { email, name: "DeployX Demo" };
  } else if (account && equalText(hash(password, account.salt), account.passwordHash)) {
    user = { email, name: account.name };
  } else {
    return { email, error: "The email or password is incorrect." };
  }

  const now = Date.now();
  for (const [id, pending] of challenges) {
    if (pending.expiresAt <= now) challenges.delete(id);
  }
  if (challenges.size >= 256) return { email, error: "Demo authentication is busy. Try again shortly." };
  const challenge = randomUUID();
  challenges.set(challenge, { mode, user, registration, expiresAt: now + 5 * 60_000, attempts: 0 });
  return { challenge, email };
}

export async function signIn(previous: AuthState, data: FormData) {
  return authenticate("login", previous, data);
}

export async function signUp(previous: AuthState, data: FormData) {
  return authenticate("signup", previous, data);
}

export async function signOut() {
  await clearDemoSession();
  redirect("/", RedirectType.replace);
}
