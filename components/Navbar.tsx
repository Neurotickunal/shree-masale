"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navLinks } from "@/data/content";
import { cn } from "@/lib/utils";
import { ButtonLink } from "@/components/ButtonLink";
import { Logo } from "@/components/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/70 bg-white/86 backdrop-blur-xl dark:border-white/10 dark:bg-masala-charcoal/86">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Logo />
        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-semibold text-stone-700 transition hover:bg-saffron/10 hover:text-deep-red dark:text-stone-200 dark:hover:text-saffron",
                pathname === link.href && "bg-saffron/15 text-deep-red dark:text-saffron"
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>
        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          <ButtonLink href="/bulk-orders">Request a Quote</ButtonLink>
        </div>
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="grid h-10 w-10 place-items-center rounded-full border border-stone-200 bg-white text-masala-ink dark:border-white/15 dark:bg-white/10 dark:text-white"
            aria-label="Toggle navigation"
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>
      {open ? (
        <div className="border-t border-stone-200 bg-white px-4 py-4 dark:border-white/10 dark:bg-masala-charcoal lg:hidden">
          <div className="mx-auto grid max-w-7xl gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "rounded-2xl px-4 py-3 text-sm font-semibold text-stone-700 dark:text-stone-200",
                  pathname === link.href && "bg-saffron/15 text-deep-red dark:text-saffron"
                )}
              >
                {link.label}
              </Link>
            ))}
            <ButtonLink href="/bulk-orders" className="mt-2 w-full" onClick={() => setOpen(false)}>
              Request a Quote
            </ButtonLink>
          </div>
        </div>
      ) : null}
    </header>
  );
}
