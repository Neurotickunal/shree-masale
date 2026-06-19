"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { faqs } from "@/data/content";
import { cn } from "@/lib/utils";

export function FAQ() {
  const [active, setActive] = useState(0);

  return (
    <div className="mx-auto max-w-3xl divide-y divide-stone-200 rounded-[1.5rem] border border-stone-200 bg-white shadow-soft dark:divide-white/10 dark:border-white/10 dark:bg-white/8">
      {faqs.map((item, index) => (
        <div key={item.question}>
          <button
            type="button"
            onClick={() => setActive(active === index ? -1 : index)}
            className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-black text-masala-ink dark:text-white"
            aria-expanded={active === index}
          >
            {item.question}
            <ChevronDown
              className={cn("h-5 w-5 shrink-0 transition", active === index && "rotate-180")}
            />
          </button>
          {active === index ? (
            <p className="px-6 pb-5 text-sm leading-7 text-stone-700 dark:text-stone-300">
              {item.answer}
            </p>
          ) : null}
        </div>
      ))}
    </div>
  );
}
