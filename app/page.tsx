import Image from "next/image";
import { Award, CheckCircle2 } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { CounterGrid } from "@/components/CounterGrid";
import { FAQ } from "@/components/FAQ";
import { FeatureCard } from "@/components/FeatureCard";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Motion";
import { SectionHeader } from "@/components/SectionHeader";
import { TestimonialCard } from "@/components/TestimonialCard";
import {
  b2bSegments,
  certifications,
  features,
  testimonials,
  trustBadges
} from "@/data/content";
import { products } from "@/data/products";

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-spice-radial">
        <div className="mx-auto grid min-h-[calc(100vh-80px)] max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_.95fr] lg:px-8">
          <Reveal>
            <p className="inline-flex rounded-full bg-white/80 px-4 py-2 text-sm font-black text-leaf shadow-soft">
              Pure Organic Spices, Delivered Worldwide.
            </p>
            <h1 className="mt-6 max-w-4xl text-balance font-display text-5xl font-black leading-tight text-masala-ink dark:text-white sm:text-6xl lg:text-7xl">
              Experience the Rich Taste of Authentic Organic Spices
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-stone-700 dark:text-stone-300">
              Premium quality organic masale for households, restaurants,
              wholesalers, and exporters. Delivered across the globe.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/products">Explore Products</ButtonLink>
              <ButtonLink href="/bulk-orders" variant="secondary">
                Request Bulk Order
              </ButtonLink>
            </div>
          </Reveal>
          <Reveal delay={0.15} className="relative">
            <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] shadow-soft">
              <Image
                src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1400&q=88"
                alt="Colorful organic Indian spices in bowls"
                fill
                priority
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 left-6 right-6 grid grid-cols-3 gap-3 rounded-[1.5rem] bg-white/92 p-4 shadow-soft backdrop-blur dark:bg-masala-ink/90">
              {["Organic", "Export", "B2B"].map((item) => (
                <div key={item} className="text-center text-sm font-black text-deep-red dark:text-saffron">
                  {item}
                </div>
              ))}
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
            eyebrow="Why Choose Shree Masale"
            title="Organic purity with export-ready consistency"
            text="Every pack is built around clean sourcing, careful processing, and dependable delivery for homes and businesses."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <FeatureCard key={feature.title} {...feature} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 dark:bg-masala-charcoal">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Featured Products"
            title="Premium masale for everyday kitchens and global buyers"
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.slice(0, 8).map((product) => (
              <ProductCard key={product.name} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-deep-red py-20 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[.9fr_1.1fr] lg:px-8">
          <Reveal>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-saffron">
              B2B Wholesale
            </p>
            <h2 className="mt-3 text-4xl font-black">Bulk spice supply for serious food businesses</h2>
            <p className="mt-5 leading-8 text-white/80">
              We support restaurants, hotels, supermarkets, exporters, and food
              industries with reliable organic spice procurement, custom packs,
              and scalable wholesale pricing.
            </p>
            <ButtonLink href="/bulk-orders" variant="secondary" className="mt-8">
              Get Wholesale Pricing
            </ButtonLink>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {b2bSegments.map((segment) => (
              <Reveal key={segment}>
                <div className="flex min-h-24 items-center gap-4 rounded-[1.5rem] border border-white/15 bg-white/10 p-5">
                  <CheckCircle2 className="h-6 w-6 text-saffron" />
                  <span className="text-lg font-black">{segment}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-masala-beige py-20 dark:bg-masala-charcoal">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <Image
              src="/images/world-map.svg"
              alt="World map showing global spice delivery"
              width={760}
              height={450}
              className="h-auto w-full"
            />
          </Reveal>
          <Reveal>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-leaf">
              Global Delivery
            </p>
            <h2 className="mt-3 text-4xl font-black text-masala-ink dark:text-white">
              Delivering premium organic spices worldwide.
            </h2>
            <p className="mt-5 leading-8 text-stone-700 dark:text-stone-300">
              From domestic cartons to export consignments, Shree Masale packs
              spices with care so aroma, color, and purity travel well.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {trustBadges.map(({ label, icon: Icon }) => (
                <div key={label} className="rounded-[1.25rem] bg-white p-5 text-center shadow-soft dark:bg-white/8">
                  <Icon className="mx-auto h-7 w-7 text-deep-red dark:text-saffron" />
                  <p className="mt-3 text-sm font-black text-masala-ink dark:text-white">{label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-20 dark:bg-masala-charcoal">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="Testimonials" title="Trusted by kitchens and buyers around the world" />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.name} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-masala-beige py-20 dark:bg-masala-charcoal">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="Certifications" title="Quality systems buyers can trust" />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {certifications.map((item) => (
              <Reveal key={item}>
                <div className="rounded-[1.5rem] border border-stone-200 bg-white p-8 text-center shadow-soft dark:border-white/10 dark:bg-white/8">
                  <Award className="mx-auto h-10 w-10 text-saffron" />
                  <h3 className="mt-4 text-xl font-black text-masala-ink dark:text-white">{item}</h3>
                  <p className="mt-3 text-sm text-stone-600 dark:text-stone-300">Certification placeholder for production credentials.</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 dark:bg-masala-charcoal">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="FAQ" title="Common questions from retail and wholesale buyers" />
          <div className="mt-10">
            <FAQ />
          </div>
        </div>
      </section>
    </>
  );
}
