import { motion } from "motion/react";
import { useMotionSettings } from "../../motion/MotionProvider";
import { easeOutExpo } from "../../motion/config";

export function GridBackdrop({ className = "" }: { className?: string }) {
  const { enabled } = useMotionSettings();
  const lines = Array.from({ length: 13 }, (_, index) => index);

  return (
    <svg
      aria-hidden
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    >
      {lines.map((index) => {
        const x = (index / 12) * 100;
        return (
          <motion.line
            key={`v-${index}`}
            x1={x}
            y1={0}
            x2={x}
            y2={100}
            stroke="currentColor"
            strokeWidth={0.18}
            initial={enabled ? { opacity: 0 } : false}
            animate={{ opacity: 0.16 }}
            transition={{
              duration: 1.1,
              delay: index * 0.045,
              ease: easeOutExpo,
            }}
          />
        );
      })}
      {lines.map((index) => {
        const y = (index / 12) * 100;
        return (
          <motion.line
            key={`h-${index}`}
            x1={0}
            y1={y}
            x2={100}
            y2={y}
            stroke="currentColor"
            strokeWidth={0.18}
            initial={enabled ? { opacity: 0 } : false}
            animate={{ opacity: 0.16 }}
            transition={{
              duration: 1.1,
              delay: index * 0.045,
              ease: easeOutExpo,
            }}
          />
        );
      })}
    </svg>
  );
}
