import Image from "next/image";
import { ShoppingBag } from "lucide-react";
import type { Product } from "@/data/products";
import { ButtonLink } from "@/components/ButtonLink";
import { HoverLift } from "@/components/Motion";

export function ProductCard({ product }: { product: Product }) {
  return (
    <HoverLift>
      <article className="flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-stone-200 bg-white shadow-soft dark:border-white/10 dark:bg-white/8">
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition duration-500 hover:scale-105"
          />
          <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-black text-deep-red shadow-soft">
            {product.badge}
          </span>
        </div>
        <div className="flex flex-1 flex-col p-6">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-leaf">
            <ShoppingBag className="h-4 w-4" />
            {product.category}
          </div>
          <h3 className="mt-3 text-xl font-black text-masala-ink dark:text-white">
            {product.name}
          </h3>
          <p className="mt-3 flex-1 text-sm leading-7 text-stone-700 dark:text-stone-300">
            {product.description}
          </p>
          <ButtonLink href="/products" variant="ghost" className="mt-5 justify-start px-0">
            Learn More
          </ButtonLink>
        </div>
      </article>
    </HoverLift>
  );
}
