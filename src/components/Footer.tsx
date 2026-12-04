import { motion } from "motion/react";
import { KineticText, Magnetic, Marquee, useMotionSettings } from "../motion";
import { springSnap } from "../motion/config";
import { Icon } from "./Icon";

export function Footer() {
  const { enabled } = useMotionSettings();
  const year = new Date().getFullYear();

  const backToTop = () => {
    window.scrollTo({ top: 0, behavior: enabled ? "smooth" : "auto" });
  };

  return (
    <footer id="contact" className="border-t-4 border-espresso bg-espresso text-paper">
      <Marquee
        items={[
          "Café",
          "Sistemas & Softwares",
          "Portfolio 2026",
          "Brewed Code",
          "GitHub · sAlly-19",
        ]}
        duration={36}
        className="border-b-4 border-paper/20 bg-transparent py-3 text-paper"
      />

      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <KineticText
              as="h2"
              text="Vamos criar algo"
              className="max-w-xl font-display text-4xl uppercase leading-[0.9] md:text-6xl"
            />
            <motion.p
              initial={enabled ? { opacity: 0, y: 14 } : false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: 0.15, ...springSnap }}
              className="mt-5 max-w-md font-grotesk text-sm text-paper/70"
            >
              Interfaces com temperatura, sistemas que aguentam o serviço e
              movimento com intenção.
            </motion.p>
          </div>

          <Magnetic strength={0.18}>
            <motion.a
              href="https://github.com/sAlly-19"
              target="_blank"
              rel="noreferrer"
              whileHover={enabled ? { x: 4, y: 4 } : undefined}
              whileTap={enabled ? { scale: 0.98 } : undefined}
              transition={springSnap}
              className="inline-flex items-center gap-3 border-4 border-paper bg-transparent px-6 py-3 font-mono text-sm font-bold uppercase text-paper hover:bg-caramel hover:text-ink focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-caramel"
            >
              GitHub · sAlly-19
              <Icon name="external" className="h-4 w-4" />
            </motion.a>
          </Magnetic>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t-4 border-paper/20 pt-5 font-mono text-[10px] uppercase tracking-[0.25em] text-paper/60">
          <span>Café - Sistemas &amp; Softwares</span>
          <span>© {year}</span>
          <motion.button
            type="button"
            onClick={backToTop}
            whileHover={enabled ? { y: -3 } : undefined}
            whileTap={enabled ? { scale: 0.97 } : undefined}
            transition={springSnap}
            className="inline-flex items-center gap-2 border-2 border-paper/30 px-3 py-1.5 text-paper hover:border-caramel hover:bg-caramel hover:text-ink focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-caramel"
          >
            Voltar ao topo
            <Icon name="arrow-up" className="h-3.5 w-3.5" />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
