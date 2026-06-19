"use client";

import { useState } from "react";
import { Send } from "lucide-react";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [startedAt] = useState(Date.now());

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    const response = await fetch("/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, website: "", startedAt })
    });
    setStatus(response.ok ? "success" : "error");
    if (response.ok) setEmail("");
  }

  return (
    <div className="border-b border-white/10 bg-deep-red">
      <div className="mx-auto grid max-w-7xl gap-5 px-4 py-8 sm:px-6 md:grid-cols-[1fr_auto] md:items-center lg:px-8">
        <div>
          <h2 className="text-2xl font-black text-white">Get spice sourcing updates</h2>
          <p className="mt-2 text-sm text-white/80">
            New blends, export packs, wholesale offers, and seasonal harvest notes.
          </p>
        </div>
        <form onSubmit={submit} className="flex w-full max-w-md gap-2">
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Email address"
            className="min-h-12 flex-1 rounded-full border-0 px-5 text-sm text-masala-ink focus:ring-2 focus:ring-saffron"
            required
          />
          <button
            type="submit"
            className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-saffron text-masala-ink transition hover:bg-white"
            aria-label="Subscribe"
            disabled={status === "loading"}
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
        {status === "success" ? <p className="text-sm font-semibold text-white">Thank you for subscribing.</p> : null}
        {status === "error" ? <p className="text-sm font-semibold text-white">Please try again with a valid email.</p> : null}
      </div>
    </div>
  );
}
