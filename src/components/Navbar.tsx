import { motion } from "motion/react";
import { useMotionSettings } from "../motion";
import { springSnap } from "../motion/config";
import { MotionToggle } from "./MotionToggle";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const { enabled } = useMotionSettings();

  return (
    <motion.nav
      initial={enabled ? { y: -24, opacity: 0 } : false}
      animate={{ y: 0, opacity: 1 }}
      transition={springSnap}
      className="sticky top-0 z-40 border-b-4 border-espresso bg-paper/90 backdrop-blur"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-4 sm:px-6">
        <motion.a
          href="#"
          aria-label="Café - Sistemas & Softwares"
          initial="rest"
          animate="rest"
          whileHover={enabled ? "hover" : undefined}
          className="font-display text-xl uppercase tracking-tight"
        >
          <span className="inline-flex">
            {"CAFÉ".split("").map((char, index) => (
              <motion.span
                key={`${char}-${index}`}
                className="inline-block"
                variants={{
                  rest: { y: 0, rotate: 0 },
                  hover: {
                    y: -3,
                    rotate: index % 2 === 0 ? -4 : 4,
                    transition: springSnap,
                  },
                }}
              >
                {char}
              </motion.span>
            ))}
          </span>
        </motion.a>

        <div className="flex items-center gap-2 font-mono text-[11px] uppercase sm:gap-4">
          <NavLink href="#index" label="Index" />
          <NavLink href="#contact" label="Contact" />
          <MotionToggle />
          <ThemeToggle />
        </div>
      </div>
    </motion.nav>
  );
}

function NavLink({ href, label }: { href: string; label: string }) {
  const { enabled } = useMotionSettings();

  return (
    <motion.a
      href={href}
      initial="rest"
      animate="rest"
      whileHover={enabled ? "hover" : undefined}
      className="group relative hidden py-1 sm:inline-block"
    >
      {label}
      <motion.span
        aria-hidden
        className="absolute inset-x-0 -bottom-0.5 h-0.5 origin-left bg-caramel"
        variants={{ rest: { scaleX: 0 }, hover: { scaleX: 1 } }}
        transition={{ duration: 0.2, ease: "easeOut" }}
      />
    </motion.a>
  );
}
