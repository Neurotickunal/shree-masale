"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { ProductCard } from "@/components/ProductCard";
import { categories, products, type ProductCategory } from "@/data/products";
import { cn } from "@/lib/utils";

export function ProductFilters() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<ProductCategory | "All">("All");

  const filtered = useMemo(() => {
    const lowered = query.toLowerCase();
    return products.filter((product) => {
      const matchesCategory = category === "All" || product.category === category;
      const matchesQuery =
        product.name.toLowerCase().includes(lowered) ||
        product.description.toLowerCase().includes(lowered);
      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  return (
    <div>
      <div className="grid gap-4 rounded-[1.5rem] border border-stone-200 bg-white p-4 shadow-soft dark:border-white/10 dark:bg-white/8 lg:grid-cols-[1fr_auto]">
        <label className="relative block">
          <span className="sr-only">Search products</span>
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-stone-400" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="min-h-12 w-full rounded-full border-stone-200 bg-masala-beige pl-12 text-sm focus:border-saffron focus:ring-saffron dark:border-white/10 dark:bg-white/10 dark:text-white"
            placeholder="Search organic spices..."
          />
        </label>
        <div className="flex flex-wrap gap-2">
          {(["All", ...categories] as const).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              className={cn(
                "rounded-full px-4 py-2 text-xs font-black transition",
                category === item
                  ? "bg-deep-red text-white"
                  : "bg-masala-beige text-masala-ink hover:bg-saffron/30 dark:bg-white/10 dark:text-white"
              )}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((product) => (
          <ProductCard key={product.name} product={product} />
        ))}
      </div>
      {filtered.length === 0 ? (
        <p className="mt-10 rounded-2xl bg-white p-6 text-center font-semibold text-stone-700 shadow-soft dark:bg-white/8 dark:text-stone-200">
          No products found. Try a different search or category.
        </p>
      ) : null}
    </div>
  );
}
