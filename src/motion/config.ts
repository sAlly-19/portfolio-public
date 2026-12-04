import type { Transition, Variants } from "motion/react";

export const springSnapOptions = {
  stiffness: 500,
  damping: 32,
  mass: 0.7,
} as const;

export const springHeavyOptions = {
  stiffness: 320,
  damping: 28,
  mass: 0.9,
} as const;

export const springSnap: Transition = { type: "spring", ...springSnapOptions };
export const springHeavy: Transition = { type: "spring", ...springHeavyOptions };

export const easeOutExpo: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const viewportOnce = { once: true, margin: "-80px" } as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: springSnap },
};

export const staggerContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.06 } },
};

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: springSnap },
};
