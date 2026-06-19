import type { LucideIcon } from "lucide-react";
import { HoverLift } from "@/components/Motion";

type Props = {
  title: string;
  text: string;
  icon: LucideIcon;
};

export function FeatureCard({ title, text, icon: Icon }: Props) {
  return (
    <HoverLift>
      <article className="h-full rounded-[1.5rem] border border-stone-200 bg-white p-6 shadow-soft dark:border-white/10 dark:bg-white/8">
        <div className="grid h-12 w-12 place-items-center rounded-2xl bg-saffron/15 text-deep-red dark:text-saffron">
          <Icon className="h-6 w-6" aria-hidden="true" />
        </div>
        <h3 className="mt-5 text-lg font-black text-masala-ink dark:text-white">
          {title}
        </h3>
        <p className="mt-3 text-sm leading-7 text-stone-700 dark:text-stone-300">
          {text}
        </p>
      </article>
    </HoverLift>
  );
}
