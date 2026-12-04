import { motion } from "motion/react";
import type { ReactNode } from "react";
import { useMotionSettings } from "./MotionProvider";
import { springSnap } from "./config";

export function Reveal({
  children,
  className,
  delay = 0,
  y = 24,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const { enabled } = useMotionSettings();

  if (!enabled) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ ...springSnap, delay }}
    >
      {children}
    </motion.div>
  );
}
