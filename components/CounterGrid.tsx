"use client";

import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { counters } from "@/data/content";

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { duration: 1200, bounce: 0 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (inView) motionValue.set(value);
  }, [inView, motionValue, value]);

  useEffect(() => spring.on("change", (latest) => setDisplay(Math.round(latest))), [spring]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

export function CounterGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {counters.map((item) => (
        <motion.div
          key={item.label}
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="rounded-[1.5rem] border border-white/45 bg-white/70 p-6 text-center shadow-soft backdrop-blur dark:border-white/10 dark:bg-white/8"
        >
          <div className="text-4xl font-black text-deep-red dark:text-saffron">
            <Counter value={item.value} suffix={item.suffix} />
          </div>
          <p className="mt-2 text-sm font-bold uppercase tracking-[0.14em] text-stone-600 dark:text-stone-300">
            {item.label}
          </p>
        </motion.div>
      ))}
    </div>
  );
}
