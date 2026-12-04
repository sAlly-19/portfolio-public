import { motion } from "motion/react";
import { useMotionSettings } from "../../motion/MotionProvider";

const wisps = [
  "M18 92 C 4 72, 34 56, 18 36 C 8 24, 26 12, 20 0",
  "M48 96 C 32 74, 64 58, 48 38 C 38 26, 58 14, 50 2",
  "M78 92 C 62 70, 92 54, 78 34 C 68 22, 88 10, 80 0",
];

export function Steam({ className = "" }: { className?: string }) {
  const { enabled } = useMotionSettings();

  return (
    <svg aria-hidden viewBox="0 0 100 100" fill="none" className={className}>
      {wisps.map((d, index) => (
        <motion.path
          key={d}
          d={d}
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="square"
          initial={enabled ? { opacity: 0, y: 8 } : false}
          animate={
            enabled
              ? { opacity: [0, 0.55, 0], y: [8, 0, -12] }
              : { opacity: 0.18, y: 0 }
          }
          transition={
            enabled
              ? {
                  duration: 5.5 + index * 0.9,
                  delay: index * 0.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                  times: [0, 0.45, 1],
                }
              : undefined
          }
        />
      ))}
    </svg>
  );
}
