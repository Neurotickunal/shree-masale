import Link from "next/link";
import type { ComponentProps } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = ComponentProps<typeof Link> & {
  variant?: "primary" | "secondary" | "ghost";
};

export function ButtonLink({
  className,
  variant = "primary",
  children,
  ...props
}: Props) {
  return (
    <Link
      className={cn(
        "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-saffron focus:ring-offset-2 dark:focus:ring-offset-masala-charcoal",
        variant === "primary" &&
          "bg-deep-red text-white shadow-glow hover:bg-[#6f0000]",
        variant === "secondary" &&
          "border border-deep-red/20 bg-white text-deep-red shadow-soft hover:border-deep-red/40 dark:border-white/15 dark:bg-white/10 dark:text-white",
        variant === "ghost" &&
          "text-deep-red hover:bg-deep-red/5 dark:text-saffron dark:hover:bg-white/10",
        className
      )}
      {...props}
    >
      {children}
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </Link>
  );
}
