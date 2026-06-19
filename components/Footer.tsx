import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { navLinks, socialLinks } from "@/data/content";
import { NewsletterSection } from "@/components/NewsletterSection";
import { Logo } from "@/components/Logo";

export function Footer() {
  return (
    <footer className="bg-masala-ink text-white">
      <NewsletterSection />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4 lg:px-8">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-5 max-w-md text-sm leading-7 text-stone-300">
            Pure Organic Spices, Delivered Worldwide. Premium masale for homes,
            restaurants, wholesalers, exporters, and food industries.
          </p>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-saffron">
            Company
          </h3>
          <div className="mt-4 grid gap-3">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-sm text-stone-300 hover:text-saffron">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-saffron">
            Contact
          </h3>
          <div className="mt-4 grid gap-3 text-sm text-stone-300">
            <span className="flex gap-2"><MapPin className="h-4 w-4 text-saffron" /> Pune, Maharashtra, India</span>
            <a className="flex gap-2 hover:text-saffron" href="tel:+919999999999"><Phone className="h-4 w-4 text-saffron" /> +91 99999 99999</a>
            <a className="flex gap-2 hover:text-saffron" href="mailto:sales@shreemasale.com"><Mail className="h-4 w-4 text-saffron" /> sales@shreemasale.com</a>
          </div>
          <div className="mt-5 flex gap-3">
            {socialLinks.map((link) => (
              <a key={link.label} href={link.href} className="rounded-full border border-white/15 px-3 py-2 text-xs font-bold text-stone-200 hover:border-saffron hover:text-saffron">
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-stone-400">
        © {new Date().getFullYear()} Shree Masale. All rights reserved.
      </div>
    </footer>
  );
}
