"use client";

import { OTPInput, OTPInputContext, REGEXP_ONLY_DIGITS } from "input-otp";
import { useContext, type ComponentProps } from "react";

function InputOTPSlot({ index, invalid }: { index: number; invalid: boolean }) {
  const { slots } = useContext(OTPInputContext);
  const slot = slots[index];

  return (
    <span
      data-slot="input-otp-slot"
      data-active={slot?.isActive}
      aria-hidden="true"
      className={`relative grid h-11 min-w-0 flex-1 place-items-center border-y border-r bg-white font-mono text-lg first:rounded-l-lg first:border-l last:rounded-r-lg data-[active=true]:z-10 data-[active=true]:ring-2 data-[active=true]:ring-indigo-600 ${invalid ? "border-red-500" : "border-neutral-300"}`}
    >
      {slot?.char}
      {slot?.hasFakeCaret && <span className="pointer-events-none absolute h-5 w-px animate-pulse bg-neutral-900 motion-reduce:animate-none" />}
    </span>
  );
}

export function InputOTP(props: Omit<ComponentProps<typeof OTPInput>, "maxLength" | "pattern" | "render" | "children">) {
  const invalid = props["aria-invalid"] === true || props["aria-invalid"] === "true";

  return (
    <OTPInput
      {...props}
      data-slot="input-otp"
      maxLength={6}
      pattern={REGEXP_ONLY_DIGITS}
      inputMode="numeric"
      autoComplete="one-time-code"
      pasteTransformer={(text) => text.replace(/[^0-9]/g, "")}
      containerClassName="flex w-full max-w-72 items-center gap-3 has-disabled:opacity-60"
    >
      <span data-slot="input-otp-group" className="flex min-w-0 flex-1">
        {[0, 1, 2].map((index) => <InputOTPSlot key={index} index={index} invalid={invalid} />)}
      </span>
      <span aria-hidden="true" className="text-neutral-500">−</span>
      <span data-slot="input-otp-group" className="flex min-w-0 flex-1">
        {[3, 4, 5].map((index) => <InputOTPSlot key={index} index={index} invalid={invalid} />)}
      </span>
    </OTPInput>
  );
}
