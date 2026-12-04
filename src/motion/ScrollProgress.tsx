import { motion, useScroll, useSpring } from "motion/react";
import { useMotionSettings } from "./MotionProvider";

export function ScrollProgress() {
  const { enabled } = useMotionSettings();
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden
      style={{ scaleX: enabled ? smooth : scrollYProgress }}
      className="fixed inset-x-0 top-0 z-[70] h-1 origin-left bg-caramel"
    />
  );
}
