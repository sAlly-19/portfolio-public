import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useState } from "react";
import { useMotionSettings } from "./MotionProvider";
import { springSnapOptions } from "./config";

export function Cursor() {
  const { enabled } = useMotionSettings();
  const [finePointer, setFinePointer] = useState(false);
  const [active, setActive] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const smoothX = useSpring(x, { stiffness: 520, damping: 42, mass: 0.6 });
  const smoothY = useSpring(y, { stiffness: 520, damping: 42, mass: 0.6 });

  useEffect(() => {
    const media = window.matchMedia("(pointer: fine)");
    const update = () => setFinePointer(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!enabled || !finePointer) return;

    const onMove = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
    };
    const onOver = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      setActive(
        Boolean(
          target?.closest(
            "a,button,[role='button'],input,textarea,select,label",
          ),
        ),
      );
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
    };
  }, [enabled, finePointer, x, y]);

  if (!enabled || !finePointer) return null;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[90] hidden md:block"
      style={{ x: smoothX, y: smoothY }}
    >
      <div className="pointer-events-none -translate-x-1/2 -translate-y-1/2">
        <motion.span
          className="pointer-events-none block h-4 w-4 border-2 border-caramel"
          animate={{
            scale: active ? 2.6 : 1,
            rotate: active ? 45 : 0,
            opacity: active ? 0.95 : 0.55,
          }}
          transition={{ type: "spring", ...springSnapOptions }}
        />
      </div>
    </motion.div>
  );
}
