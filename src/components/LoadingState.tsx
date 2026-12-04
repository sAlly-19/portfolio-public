import { motion } from "motion/react";
import { useMotionSettings } from "../motion";

export function LoadingState() {
  const { enabled } = useMotionSettings();

  return (
    <div
      role="status"
      aria-live="polite"
      className="flex items-center gap-4 border-4 border-espresso bg-latte p-6 font-mono text-xs uppercase tracking-widest"
    >
      <div className="flex items-end gap-1" aria-hidden>
        {[0, 1, 2, 3, 4].map((index) => (
          <motion.span
            key={index}
            className="block h-6 w-2 origin-bottom bg-caramel"
            initial={enabled ? { scaleY: 0.3 } : false}
            animate={
              enabled
                ? { scaleY: [0.3, 1, 0.5, 0.85, 0.3] }
                : { scaleY: 1 }
            }
            transition={
              enabled
                ? {
                    duration: 1.1,
                    repeat: Infinity,
                    delay: index * 0.08,
                    ease: "easeInOut",
                  }
                : undefined
            }
          />
        ))}
      </div>
      <span>A preparar o café…</span>
    </div>
  );
}
