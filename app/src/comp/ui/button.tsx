import type { ComponentProps } from "react";

type ButtonProps = ComponentProps<"button"> & {
  variant?: "default" | "outline";
};

const variants = {
  default: "bg-indigo-900 text-white shadow-sm hover:bg-indigo-800",
  outline: "border border-neutral-400 bg-transparent shadow-sm hover:bg-neutral-500/10",
};

export function Button({ className = "", type = "button", variant = "default", ...props }: ButtonProps) {
  return (
    <button
      data-slot="button"
      type={type}
      className={`inline-flex h-10 cursor-pointer items-center justify-center rounded-lg px-4 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${className}`}
      {...props}
    />
  );
}
