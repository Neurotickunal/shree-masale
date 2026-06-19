import type { Metadata } from "next";
import { Building2, FileCheck2, Globe2, PackageCheck } from "lucide-react";
import { BulkOrderForm } from "@/components/forms/BulkOrderForm";
import { Reveal } from "@/components/Motion";
import { SectionHeader } from "@/components/SectionHeader";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "Bulk Orders",
  "Request wholesale pricing for organic Indian spices, export packs, custom packaging, and B2B masala supply from Shree Masale.",
  "/bulk-orders"
);

const services = [
  { title: "Wholesale Pricing", text: "Competitive pricing for recurring buyers and high-volume purchase plans.", icon: Building2 },
  { title: "Export Support", text: "International packaging guidance for distributors and overseas spice buyers.", icon: Globe2 },
  { title: "Custom Packaging", text: "Retail pouches, food-service packs, cartons, and private-label formats.", icon: PackageCheck },
  { title: "Quality Documents", text: "Batch details and certification placeholders for procurement teams.", icon: FileCheck2 }
];

export default function BulkOrdersPage() {
  return (
    <section className="bg-spice-radial py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[.9fr_1.1fr] lg:px-8">
        <div>
          <SectionHeader
            align="left"
            eyebrow="Bulk Orders"
            title="B2B organic spice supply for growing food businesses"
            text="Share your product needs, destination, and quantity. Our wholesale team will prepare pricing and packaging recommendations."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {services.map(({ title, text, icon: Icon }) => (
              <Reveal key={title}>
                <div className="rounded-[1.5rem] bg-white p-6 shadow-soft dark:bg-white/8">
                  <Icon className="h-7 w-7 text-deep-red dark:text-saffron" />
                  <h2 className="mt-4 text-lg font-black text-masala-ink dark:text-white">{title}</h2>
                  <p className="mt-2 text-sm leading-7 text-stone-700 dark:text-stone-300">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal>
          <BulkOrderForm />
        </Reveal>
      </div>
    </section>
  );
}
