"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { Field, FormStatus, inputClass, textareaClass } from "@/components/forms/FormShell";

const initial = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: ""
};

export function ContactForm() {
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [startedAt] = useState(Date.now());

  function update(field: keyof typeof initial, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, website: "", startedAt })
    });
    if (response.ok) {
      setStatus("success");
      setForm(initial);
    } else {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={submit} className="grid gap-5 rounded-[1.75rem] border border-stone-200 bg-white p-6 shadow-soft dark:border-white/10 dark:bg-white/8">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name">
          <input className={inputClass} value={form.name} onChange={(event) => update("name", event.target.value)} required />
        </Field>
        <Field label="Email">
          <input className={inputClass} type="email" value={form.email} onChange={(event) => update("email", event.target.value)} required />
        </Field>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Phone">
          <input className={inputClass} value={form.phone} onChange={(event) => update("phone", event.target.value)} required />
        </Field>
        <Field label="Subject">
          <input className={inputClass} value={form.subject} onChange={(event) => update("subject", event.target.value)} required />
        </Field>
      </div>
      <Field label="Message">
        <textarea className={textareaClass} value={form.message} onChange={(event) => update("message", event.target.value)} required />
      </Field>
      <input className="hidden" tabIndex={-1} autoComplete="off" name="website" aria-hidden="true" />
      <FormStatus status={status} successText="Thank you. Our team will contact you shortly." />
      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-deep-red px-6 py-3 text-sm font-black text-white shadow-glow transition hover:bg-[#6f0000] disabled:cursor-wait disabled:opacity-70"
      >
        <Send className="h-4 w-4" />
        {status === "loading" ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
