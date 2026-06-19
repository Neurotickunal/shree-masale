import Image from "next/image";
import { Star } from "lucide-react";
import { HoverLift } from "@/components/Motion";

type Props = {
  testimonial: {
    name: string;
    role: string;
    quote: string;
    image: string;
    rating: number;
  };
};

export function TestimonialCard({ testimonial }: Props) {
  return (
    <HoverLift>
      <article className="h-full rounded-[1.5rem] border border-stone-200 bg-white p-6 shadow-soft dark:border-white/10 dark:bg-white/8">
        <div className="flex gap-1 text-saffron" aria-label={`${testimonial.rating} stars`}>
          {Array.from({ length: testimonial.rating }).map((_, index) => (
            <Star key={index} className="h-4 w-4 fill-current" />
          ))}
        </div>
        <p className="mt-5 text-sm leading-7 text-stone-700 dark:text-stone-300">
          “{testimonial.quote}”
        </p>
        <div className="mt-6 flex items-center gap-3">
          <Image
            src={testimonial.image}
            alt={testimonial.name}
            width={48}
            height={48}
            className="h-12 w-12 rounded-full object-cover"
          />
          <div>
            <h3 className="font-black text-masala-ink dark:text-white">
              {testimonial.name}
            </h3>
            <p className="text-xs font-semibold text-stone-500 dark:text-stone-400">
              {testimonial.role}
            </p>
          </div>
        </div>
      </article>
    </HoverLift>
  );
}
