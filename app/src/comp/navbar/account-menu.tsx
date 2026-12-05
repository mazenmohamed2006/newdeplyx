"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { signOut } from "../../auth/actions";

export function AccountMenu({ name }: { name: string }) {
  const menu = useRef<HTMLDetailsElement>(null);
  const trigger = useRef<HTMLElement>(null);
  const initials = name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();

  useEffect(() => {
    function closeOnOutsideClick(event: PointerEvent) {
      const details = menu.current;
      if (details?.open && event.target instanceof Node && !details.contains(event.target)) {
        details.open = false;
      }
    }
    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => document.removeEventListener("pointerdown", closeOnOutsideClick);
  }, []);

  return (
    <details ref={menu} className="relative shrink-0"
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && menu.current?.open) {
          event.stopPropagation();
          menu.current.open = false;
          trigger.current?.focus();
        }
      }}>
      <summary ref={trigger} aria-label="Account options"
        className="grid size-10 cursor-pointer list-none place-items-center rounded-full border border-violet-200 bg-violet-100 text-sm font-semibold text-violet-800 hover:bg-violet-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 [&::-webkit-details-marker]:hidden">
        <span aria-hidden="true">{initials}</span>
      </summary>
      <div className="absolute top-full right-0 z-30 mt-2 w-48 rounded-lg border border-neutral-200 bg-white p-1 text-sm shadow-md">
        <p className="truncate border-b border-neutral-100 px-2.5 py-2 font-medium" title={name}>{name}</p>
        <form action={signOut}>
          <button type="submit"
            className="mt-1 flex w-full cursor-pointer items-center gap-2 rounded-md px-2.5 py-2 text-left hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-indigo-600">
            <Image src="/workspace-sidebar/log-out.svg" alt="" width={16} height={16} />
            Sign out
          </button>
        </form>
      </div>
    </details>
  );
}
