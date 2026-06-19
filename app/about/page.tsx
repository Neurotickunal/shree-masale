import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { CounterGrid } from "@/components/CounterGrid";
import { Reveal } from "@/components/Motion";
import { SectionHeader } from "@/components/SectionHeader";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "About Us",
  "Learn the story of Shree Masale, an organic Indian spices supplier focused on authenticity, quality, and worldwide delivery.",
  "/about"
);

const values = [
  "Farm-connected sourcing for clean, traceable ingredients",
  "Low-temperature grinding to preserve aroma and natural color",
  "Batch-level checks for purity, texture, freshness, and consistency",
  "Flexible retail, wholesale, export, and private-label packaging"
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-spice-radial py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-leaf">Our Story</p>
            <h1 className="mt-4 font-display text-5xl font-black leading-tight text-masala-ink dark:text-white">
              Authentic Indian masale made with patience, purity, and pride.
            </h1>
            <p className="mt-6 text-lg leading-8 text-stone-700 dark:text-stone-300">
              Shree Masale was built for people who believe spices should taste
              alive. We work with carefully sourced organic ingredients, modern
              hygiene standards, and traditional Indian blending knowledge to
              serve homes, restaurants, wholesalers, and exporters.
            </p>
            <ButtonLink href="/bulk-orders" className="mt-8">Request a Quote</ButtonLink>
          </Reveal>
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-soft">
              <Image
                src="https://images.unsplash.com/photo-1606914469633-bd39206ea739?auto=format&fit=crop&w=1200&q=88"
                alt="Traditional Indian spices and masala ingredients"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>
      <section className="bg-white py-16 dark:bg-masala-charcoal">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CounterGrid />
        </div>
      </section>
      <section className="bg-masala-beige py-20 dark:bg-masala-charcoal">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Quality Promise"
            title="Built for flavor, freshness, and trustworthy supply"
            text="Our process respects both the ingredient and the buyer's standards, from farm selection to final carton."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {values.map((value) => (
              <Reveal key={value}>
                <div className="flex gap-4 rounded-[1.5rem] bg-white p-6 shadow-soft dark:bg-white/8">
                  <CheckCircle2 className="mt-1 h-6 w-6 shrink-0 text-leaf" />
                  <p className="font-semibold leading-7 text-stone-700 dark:text-stone-200">{value}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
