import { motion } from "motion/react";
import type { ReactNode } from "react";
import { useMotionSettings } from "../motion";
import { springSnap } from "../motion/config";

type Variant = "solid" | "caramel" | "outline";

export function Badge({
  children,
  variant = "solid",
}: {
  children: ReactNode;
  variant?: Variant;
}) {
  const { enabled } = useMotionSettings();
  const styles: Record<Variant, string> = {
    solid: "bg-espresso text-paper border-espresso",
    caramel: "bg-caramel text-ink border-espresso",
    outline: "bg-transparent text-espresso border-espresso",
  };

  return (
    <motion.span
      whileHover={enabled ? { y: -2, rotate: -1 } : undefined}
      transition={springSnap}
      className={`inline-flex items-center border-2 px-2 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wide ${styles[variant]}`}
    >
      {children}
    </motion.span>
  );
}
