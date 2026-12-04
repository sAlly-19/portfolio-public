import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Magnetic, useMotionSettings } from "../motion";
import { easeOutExpo, springSnap } from "../motion/config";
import { Icon } from "./Icon";
import { GridBackdrop } from "./effects/GridBackdrop";
import { Stamp } from "./effects/Stamp";
import { Steam } from "./effects/Steam";

const charVariants = {
  hidden: { y: "115%", rotate: 5, opacity: 0 },
  show: { y: 0, rotate: 0, opacity: 1, transition: springSnap },
};

function HeroLine({
  text,
  accent = false,
  delay = 0,
}: {
  text: string;
  accent?: boolean;
  delay?: number;
}) {
  const { enabled } = useMotionSettings();

  return (
    <span className="block overflow-hidden pb-[0.06em]">
      <motion.span
        aria-hidden
        className={`block ${accent ? "text-caramel" : ""}`}
        initial={enabled ? "hidden" : false}
        animate="show"
        transition={{ delayChildren: delay, staggerChildren: 0.045 }}
      >
        {Array.from(text).map((char, index) => (
          <motion.span
            key={`${char}-${index}`}
            variants={charVariants}
            className="inline-block"
          >
            {char}
          </motion.span>
        ))}
      </motion.span>
    </span>
  );
}

export function Hero() {
  const { enabled } = useMotionSettings();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, enabled ? 160 : 0]);
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.9],
    [1, enabled ? 0 : 1],
  );
  const decoY = useTransform(scrollYProgress, [0, 1], [0, enabled ? -70 : 0]);
  const year = new Date().getFullYear();

  return (
    <header
      ref={ref}
      className="relative overflow-hidden border-b-4 border-espresso bg-paper"
    >
      <GridBackdrop className="text-espresso" />

      <motion.div
        aria-hidden
        style={{ y: decoY }}
        className="pointer-events-none absolute -right-8 top-8 hidden text-espresso/25 md:block"
      >
        <Stamp className="h-52 w-52" />
      </motion.div>

      <Steam className="pointer-events-none absolute -left-6 bottom-0 h-72 w-40 text-espresso/25 md:left-8" />

      <motion.div
        style={{ y, opacity }}
        className="relative mx-auto max-w-6xl px-6 pb-14 pt-20 md:pb-20 md:pt-28"
      >
        <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
          <div>
            <h1
              aria-label="Brewed Code"
              className="font-display text-[clamp(3.5rem,12vw,8rem)] uppercase leading-[0.82] tracking-[-0.03em]"
            >
              <HeroLine text="BREWED" delay={0.15} />
              <HeroLine text="CODE" accent delay={0.3} />
            </h1>

            <motion.p
              initial={enabled ? { opacity: 0, y: 18 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.7, ease: easeOutExpo }}
              className="mt-7 max-w-xl font-grotesk text-lg text-espresso/80"
            >
              O portfólio de <span className="font-bold">sAlly-19</span> —
              repositórios selecionados, extraídos do GitHub e servidos numa
              tábua brutalista.
            </motion.p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Magnetic>
                <motion.a
                  href="#index"
                  initial={enabled ? { opacity: 0, y: 12 } : false}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7, ...springSnap }}
                  className="group inline-flex items-center gap-3 border-4 border-espresso bg-espresso px-7 py-4 font-mono text-sm font-bold uppercase text-paper shadow-hard-caramel transition-[box-shadow,transform] hover:translate-x-1 hover:translate-y-1 hover:shadow-none focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-caramel"
                >
                  <span>Ver o índice</span>
                  <Icon
                    name="arrow-down"
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-1"
                  />
                </motion.a>
              </Magnetic>

              <motion.span
                initial={enabled ? { opacity: 0 } : false}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
                className="font-mono text-[10px] uppercase tracking-[0.3em] text-espresso/70"
              >
                Portfolio · {year}
              </motion.span>
            </div>
          </div>

          <motion.div
            aria-hidden
            initial={enabled ? { opacity: 0, x: 20 } : false}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, ...springSnap }}
            className="hidden border-4 border-espresso bg-latte p-5 font-mono text-[10px] uppercase tracking-[0.25em] text-espresso/70 shadow-hard md:block"
          >
            <p className="flex items-center gap-2 text-espresso">
              <span aria-hidden className="h-2 w-2 bg-caramel" />
              Menu do dia
            </p>
            <p className="mt-3">01 · Interface</p>
            <p className="mt-1">02 · Sistemas</p>
            <p className="mt-1">03 · Movimento</p>
          </motion.div>
        </div>

        <motion.div
          initial={enabled ? { scaleX: 0 } : false}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.9, duration: 1, ease: easeOutExpo }}
          className="mt-14 flex origin-left items-center gap-4 border-t-4 border-espresso pt-4 font-mono text-[10px] uppercase tracking-[0.3em] text-espresso/70"
        >
          <span className="flex items-center gap-2 text-espresso">
            <span aria-hidden className="h-2 w-2 bg-caramel" />
            Café
          </span>
          <span aria-hidden className="h-px flex-1 bg-espresso/25" />
          <span>Sistemas &amp; Softwares</span>
        </motion.div>
      </motion.div>
    </header>
  );
}
