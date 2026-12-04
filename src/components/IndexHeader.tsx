import { motion } from "motion/react";
import { Counter, KineticText, useMotionSettings } from "../motion";
import { easeOutExpo } from "../motion/config";

export function IndexHeader({ count }: { count: number }) {
  const { enabled } = useMotionSettings();

  return (
    <div className="mb-10 border-b-4 border-espresso pb-4">
      <div className="flex items-end justify-between gap-6">
        <KineticText
          as="h2"
          text="INDEX"
          className="font-display text-4xl uppercase md:text-5xl"
        />
        <span className="pb-1 font-mono text-xs uppercase text-espresso/70 sm:text-sm">
          <Counter value={count} /> projetos
        </span>
      </div>
      <motion.div
        aria-hidden
        className="mt-4 h-1 origin-left bg-caramel"
        initial={enabled ? { scaleX: 0 } : false}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: easeOutExpo }}
      />
    </div>
  );
}
