import { motion } from "motion/react";
import { useId } from "react";
import { useMotionSettings } from "../../motion/MotionProvider";

export function Stamp({ className = "" }: { className?: string }) {
  const { enabled } = useMotionSettings();
  const rawId = useId().replace(/:/g, "");
  const pathId = `stamp-path-${rawId}`;

  return (
    <motion.div
      aria-hidden
      className={`relative ${className}`}
      animate={enabled ? { rotate: 360 } : undefined}
      transition={
        enabled
          ? { duration: 28, repeat: Infinity, ease: "linear" }
          : undefined
      }
    >
      <svg viewBox="0 0 200 200" className="h-full w-full">
        <defs>
          <path
            id={pathId}
            d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0"
          />
        </defs>
        <circle
          cx="100"
          cy="100"
          r="90"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
        />
        <circle
          cx="100"
          cy="100"
          r="58"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="3 5"
        />
        <text className="fill-current font-mono text-[12px] uppercase tracking-[0.28em]">
          <textPath href={`#${pathId}`} startOffset="0">
            CAFÉ · SISTEMAS &amp; SOFTWARES · PORTFOLIO · 2026 ·
          </textPath>
        </text>
        <text
          x="100"
          y="92"
          textAnchor="middle"
          className="fill-current font-display text-[30px]"
        >
          C
        </text>
        <text
          x="100"
          y="118"
          textAnchor="middle"
          className="fill-current font-mono text-[9px] uppercase tracking-[0.32em]"
        >
          BREWED
        </text>
      </svg>
    </motion.div>
  );
}
