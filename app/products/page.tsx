import type { Metadata } from "next";
import { ProductFilters } from "@/components/ProductFilters";
import { SectionHeader } from "@/components/SectionHeader";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "Products",
  "Explore Shree Masale organic whole spices, powdered spices, blended masalas, export products, and bulk packaging options.",
  "/products"
);

export default function ProductsPage() {
  return (
    <section className="bg-spice-radial py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Products"
          title="Organic spices for homes, trade, and export"
          text="Search our sample range by category. Bulk buyers can request custom blends, carton sizes, and private-label packaging."
        />
        <div className="mt-12">
          <ProductFilters />
        </div>
      </div>
    </section>
  );
}
