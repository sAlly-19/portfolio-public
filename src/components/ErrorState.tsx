import { motion } from "motion/react";
import { useMotionSettings } from "../motion";
import { springSnap } from "../motion/config";
import { Icon } from "./Icon";

export function ErrorState({ message }: { message: string }) {
  const { enabled } = useMotionSettings();

  return (
    <motion.div
      role="alert"
      initial={enabled ? { opacity: 0, x: -16 } : false}
      animate={{ opacity: 1, x: 0 }}
      transition={springSnap}
      className="border-4 border-espresso bg-latte p-6 shadow-hard"
    >
      <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-espresso">
        <Icon name="close" className="h-4 w-4 text-terracotta" />
        Falha ao carregar
      </p>
      <p className="mt-3 font-grotesk text-sm text-espresso/80">{message}</p>
    </motion.div>
  );
}
