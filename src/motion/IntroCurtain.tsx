import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { useMotionSettings } from "./MotionProvider";
import { easeOutExpo } from "./config";

const SESSION_KEY = "cafe-intro-seen";

export function IntroCurtain() {
  const { enabled } = useMotionSettings();
  const [visible, setVisible] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (!enabled) {
      setVisible(false);
      setLeaving(false);
      return;
    }
    try {
      if (sessionStorage.getItem(SESSION_KEY)) return;
    } catch {
      /* sessionStorage can be unavailable */
    }
    setVisible(true);
    const timer = window.setTimeout(() => setLeaving(true), 1300);
    return () => window.clearTimeout(timer);
  }, [enabled]);

  useEffect(() => {
    if (!visible) return;
    const dismiss = () => setLeaving(true);
    window.addEventListener("keydown", dismiss);
    window.addEventListener("pointerdown", dismiss);
    return () => {
      window.removeEventListener("keydown", dismiss);
      window.removeEventListener("pointerdown", dismiss);
    };
  }, [visible]);

  useEffect(() => {
    if (!leaving) return;
    const timer = window.setTimeout(() => {
      try {
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        /* ignore */
      }
      setVisible(false);
    }, 900);
    return () => window.clearTimeout(timer);
  }, [leaving]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] overflow-hidden"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-y-0 left-0 w-1/2 border-r-4 border-espresso bg-paper"
            animate={leaving ? { x: "-101%" } : { x: 0 }}
            transition={{ duration: 0.75, ease: easeOutExpo }}
          />
          <motion.div
            className="absolute inset-y-0 right-0 w-1/2 border-l-4 border-espresso bg-paper"
            animate={leaving ? { x: "101%" } : { x: 0 }}
            transition={{ duration: 0.75, ease: easeOutExpo }}
          />
          <motion.div
            className="absolute inset-0 flex items-center justify-center px-6"
            animate={leaving ? { opacity: 0, scale: 1.12 } : { opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, ease: easeOutExpo }}
          >
            <div className="border-4 border-espresso bg-latte px-8 py-7 text-center shadow-hard">
              <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-espresso/70">
                Café
              </p>
              <p className="mt-2 font-display text-2xl uppercase leading-none md:text-3xl">
                Sistemas &amp; Softwares
              </p>
              <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.35em] text-espresso/60">
                Portfolio · 2026
              </p>
              <p className="mt-6 font-mono text-[9px] uppercase tracking-[0.3em] text-espresso/70">
                Clique ou prima uma tecla para entrar
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
