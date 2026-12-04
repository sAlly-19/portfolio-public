import { motion } from "motion/react";
import { useMotionSettings } from "../motion";
import { Icon } from "./Icon";
import { springSnap } from "../motion/config";

export function MotionToggle() {
  const { enabled, toggle } = useMotionSettings();

  return (
    <motion.button
      type="button"
      onClick={toggle}
      aria-pressed={enabled}
      aria-label={
        enabled
          ? "Motion on — desativar animações"
          : "Motion off — ativar animações"
      }
      whileTap={{ scale: 0.96 }}
      className="flex items-center gap-2 border-2 border-espresso bg-paper px-2 py-1 font-mono text-[10px] font-bold uppercase hover:bg-caramel hover:text-ink"
    >
      <span
        aria-hidden
        className="relative block h-4 w-8 border-2 border-espresso bg-paper"
      >
        <motion.span
          className={`absolute left-0 top-0 block h-full w-1/2 transition-colors ${
            enabled ? "bg-caramel" : "bg-espresso"
          }`}
          animate={{ x: enabled ? "100%" : "0%" }}
          transition={springSnap}
        />
      </span>
      <span className="hidden md:inline">Motion {enabled ? "on" : "off"}</span>
      <Icon name="motion" className="h-3 w-3 md:hidden" />
    </motion.button>
  );
}
