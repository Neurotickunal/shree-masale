import { Reveal } from "@/components/Motion";
import { cn } from "@/lib/utils";

type Props = {
  eyebrow?: string;
  title: string;
  text?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeader({
  eyebrow,
  title,
  text,
  align = "center",
  className
}: Props) {
  return (
    <Reveal
      className={cn(
        "mx-auto max-w-3xl",
        align === "center" ? "text-center" : "mx-0 text-left",
        className
      )}
    >
      {eyebrow ? (
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-leaf">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="mt-3 text-3xl font-bold text-masala-ink dark:text-white sm:text-4xl">
        {title}
      </h2>
      {text ? (
        <p className="mt-4 text-base leading-8 text-stone-700 dark:text-stone-300">
          {text}
        </p>
      ) : null}
    </Reveal>
  );
}
