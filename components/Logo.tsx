import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label="Shree Masale home">
      <span className="grid h-11 w-11 place-items-center rounded-full bg-deep-red text-lg font-black text-saffron shadow-glow">
        SM
      </span>
      <span className="leading-tight">
        <span className="block text-lg font-black text-masala-ink dark:text-white">
          Shree Masale
        </span>
        <span className="block text-xs font-semibold text-leaf">
          Pure Organic Spices
        </span>
      </span>
    </Link>
  );
}
