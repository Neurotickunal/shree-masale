"use client";

import type { ReactNode } from "react";

export function FormStatus({
  status,
  successText
}: {
  status: "idle" | "loading" | "success" | "error";
  successText: string;
}) {
  if (status === "idle" || status === "loading") return null;

  return (
    <div
      className={
        status === "success"
          ? "rounded-2xl bg-leaf/10 p-4 text-sm font-semibold text-leaf"
          : "rounded-2xl bg-deep-red/10 p-4 text-sm font-semibold text-deep-red dark:text-red-200"
      }
      role="status"
    >
      {status === "success" ? successText : "Something went wrong. Please check the fields and try again."}
    </div>
  );
}

export function Field({
  label,
  children
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <label className="grid gap-2 text-sm font-bold text-masala-ink dark:text-white">
      {label}
      {children}
    </label>
  );
}

export const inputClass =
  "min-h-12 rounded-2xl border-stone-200 bg-white px-4 text-sm text-masala-ink shadow-sm focus:border-saffron focus:ring-saffron dark:border-white/10 dark:bg-white/10 dark:text-white";

export const textareaClass =
  "min-h-32 rounded-2xl border-stone-200 bg-white px-4 py-3 text-sm text-masala-ink shadow-sm focus:border-saffron focus:ring-saffron dark:border-white/10 dark:bg-white/10 dark:text-white";
