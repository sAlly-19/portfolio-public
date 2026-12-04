import { motion, type Variants } from "motion/react";
import { useMemo, type ElementType } from "react";
import { useMotionSettings } from "./MotionProvider";
import { springSnap } from "./config";

type Tag = "h1" | "h2" | "h3" | "p" | "span" | "div";

const charVariants: Variants = {
  hidden: { y: "115%", rotate: 4, opacity: 0 },
  show: { y: 0, rotate: 0, opacity: 1, transition: springSnap },
};

export function KineticText({
  text,
  as = "span",
  className,
  delay = 0,
  stagger = 0.035,
  once = true,
}: {
  text: string;
  as?: Tag;
  className?: string;
  delay?: number;
  stagger?: number;
  once?: boolean;
}) {
  const { enabled } = useMotionSettings();
  const words = useMemo(() => text.split(" "), [text]);
  const Component = as as ElementType;

  if (!enabled) {
    return <Component className={className}>{text}</Component>;
  }

  const container: Variants = {
    hidden: {},
    show: {
      transition: { staggerChildren: stagger, delayChildren: delay },
    },
  };

  let charIndex = 0;

  return (
    <Component className={className} aria-label={text}>
      <motion.span
        aria-hidden
        className="inline"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once }}
      >
        {words.map((word, wordIndex) => (
          <span
            key={`${word}-${wordIndex}`}
            className="inline-block overflow-hidden align-bottom"
          >
            {Array.from(word).map((char) => {
              charIndex += 1;
              return (
                <motion.span
                  key={`${char}-${charIndex}`}
                  variants={charVariants}
                  className="inline-block"
                >
                  {char}
                </motion.span>
              );
            })}
            {wordIndex < words.length - 1 ? (
              <span className="inline-block">&nbsp;</span>
            ) : null}
          </span>
        ))}
      </motion.span>
    </Component>
  );
}
