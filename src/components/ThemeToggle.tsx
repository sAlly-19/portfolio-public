import { AnimatePresence, motion } from "motion/react";
import { useMotionSettings } from "../motion";
import { useTheme } from "../lib/theme";
import { Icon } from "./Icon";

export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const { enabled } = useMotionSettings();
  const isDark = theme === "dark";

  return (
    <motion.button
      type="button"
      onClick={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        toggle({
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height / 2,
        });
      }}
      aria-label={isDark ? "Ativar tema claro" : "Ativar tema escuro"}
      whileTap={{ scale: 0.96 }}
      className="flex items-center gap-2 border-2 border-espresso bg-paper px-2 py-1 font-mono text-[10px] font-bold uppercase hover:bg-caramel hover:text-ink"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          className="block"
          initial={enabled ? { rotate: -90, opacity: 0, scale: 0.6 } : false}
          animate={{ rotate: 0, opacity: 1, scale: 1 }}
          exit={enabled ? { rotate: 90, opacity: 0, scale: 0.6 } : undefined}
          transition={{ duration: 0.2 }}
        >
          <Icon name={isDark ? "sun" : "moon"} className="h-3.5 w-3.5" />
        </motion.span>
      </AnimatePresence>
      <span className="hidden md:inline">{isDark ? "Claro" : "Escuro"}</span>
    </motion.button>
  );
}
