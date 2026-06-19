"use client";

import { ArrowUp, MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { whatsappNumber } from "@/lib/utils";

export function FloatingActions() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-50 grid gap-3">
      {visible ? (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="grid h-12 w-12 place-items-center rounded-full bg-white text-deep-red shadow-soft transition hover:-translate-y-1 dark:bg-masala-ink dark:text-saffron"
          aria-label="Back to top"
          title="Back to top"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      ) : null}
      <a
        href={`https://wa.me/${whatsappNumber}?text=Hello%20Shree%20Masale%2C%20I%20would%20like%20to%20request%20a%20quote.`}
        className="grid h-14 w-14 place-items-center rounded-full bg-leaf text-white shadow-glow transition hover:-translate-y-1"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
    </div>
  );
}
