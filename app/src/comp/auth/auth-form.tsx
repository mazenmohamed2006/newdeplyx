"use client";

import Link from "next/link";
import { useActionState } from "react";
import { signIn, signUp } from "../../auth/actions";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { InputOTP } from "../ui/input-otp";

export function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const signup = mode === "signup";
  const [state, submit, pending] = useActionState(signup ? signUp : signIn, {});
  const verify = Boolean(state.challenge);

  return (
    <form action={submit} className="space-y-4 rounded-xl border border-border bg-card p-6 shadow-card sm:p-8">
      {verify ? (
        <div className="space-y-3">
          <h2 className="text-lg font-semibold">Verify your email</h2>
          <p id="verification-hint" className="break-words text-sm text-neutral-600">
            Enter the demo code <strong>000000</strong> for {state.email}.
          </p>
          <label htmlFor="verification-code" className="block text-sm font-medium">Verification code</label>
          <InputOTP
            id="verification-code"
            name="code"
            required
            disabled={pending}
            aria-invalid={Boolean(state.error)}
            aria-describedby={state.error ? "verification-hint auth-error" : "verification-hint"}
          />
        </div>
      ) : (
        <>
          {signup && (
            <label className="block space-y-1.5 text-[13px] font-medium">
              Full name
              <Input name="name" className="h-11" autoComplete="name" placeholder="Your full name" maxLength={100} required />
            </label>
          )}
          <label className="block space-y-1.5 text-[13px] font-medium">
            Email
            <Input name="email" className="h-11" type="email" autoComplete="email" placeholder="name@company.com" defaultValue={state.email} maxLength={254} required />
          </label>
          <label className="block space-y-1.5 text-[13px] font-medium">
            Password
            <Input name="password" className="h-11" type="password" autoComplete={signup ? "new-password" : "current-password"} placeholder={signup ? "At least 8 characters" : "Enter your password"} minLength={signup ? 8 : undefined} maxLength={128} required />
          </label>
          {signup && <p className="text-xs leading-5 text-neutral-500">8+ characters with at least one letter and one number.</p>}
        </>
      )}
      {state.error && <p id="auth-error" role="alert" className="text-sm text-red-700">{state.error}</p>}
      <Button type="submit" disabled={pending} className="h-11 w-full bg-[#216ee4] hover:bg-[#1a5fc7] dark:bg-[#1677ff] dark:hover:bg-[#3388ff]">
        {pending ? "Please wait…" : verify ? "Verify and continue" : signup ? "Create account" : "Sign in"}
      </Button>
      {!verify && (
        <p className="text-center text-sm text-neutral-600">
          {signup ? "Already have an account? " : "New to DeployX? "}
          <Link href={signup ? "/login" : "/signup"} className="font-semibold text-primary hover:underline">
            {signup ? "Sign in" : "Create an account"}
          </Link>
        </p>
      )}
    </form>
  );
}
