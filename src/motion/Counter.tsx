import { animate, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useMotionSettings } from "./MotionProvider";
import { easeOutExpo } from "./config";

export function Counter({
  value,
  className,
}: {
  value: number;
  className?: string;
}) {
  const { enabled } = useMotionSettings();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState(() => (enabled ? 0 : value));

  useEffect(() => {
    if (!enabled) {
      setDisplay(value);
      return;
    }
    if (!inView) return;

    const controls = animate(0, value, {
      duration: 1.1,
      ease: easeOutExpo,
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });

    return () => controls.stop();
  }, [enabled, inView, value]);

  return (
    <span ref={ref} className={className}>
      {display.toLocaleString("pt-PT")}
    </span>
  );
}
