/**
 * Client-side presentation rules for the standalone auth UI.
 *
 * These mirror the verified V1 authentication validation policy
 * (`DeployX.V1/src/lib/auth/validation.ts`) so the UI can later submit to the
 * real V1 flow without changing its messages. No server rule is invented here.
 */

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEmail(value: string): string | null {
  const email = value.trim();
  if (!email) return "Enter your email address.";
  if (email.length > 254) return "Email address is too long.";
  if (!EMAIL_PATTERN.test(email)) return "Enter a valid email address.";
  return null;
}

export function validateLoginPassword(value: string): string | null {
  if (!value) return "Enter your password.";
  if (value.length > 128) return "Password is too long.";
  return null;
}

export function validateNewPassword(value: string): string | null {
  if (!value) return "Create a password.";
  if (value.length < 8) return "Password must be at least 8 characters.";
  if (value.length > 128) return "Password must be 128 characters or fewer.";
  if (!/[A-Za-z]/.test(value)) return "Password must include at least one letter.";
  if (!/[0-9]/.test(value)) return "Password must include at least one number.";
  return null;
}

export function validateFullName(value: string): string | null {
  const name = value.trim();
  if (!name) return "Enter your full name.";
  if (name.length < 2) return "Enter your full name.";
  if (name.length > 100) return "Name must be 100 characters or fewer.";
  return null;
}
