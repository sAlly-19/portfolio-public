import { AnimatePresence, motion } from "motion/react";
import { useState, type KeyboardEvent } from "react";
import { useMotionSettings } from "../motion";
import { springSnap } from "../motion/config";
import { Icon } from "./Icon";

export function ImageCarousel({
  images,
  title,
}: {
  images: string[];
  title: string;
}) {
  const { enabled } = useMotionSettings();
  const [index, setIndex] = useState(0);
  const count = images.length;
  const hasMultiple = count > 1;

  const go = (direction: number) => {
    if (!hasMultiple) return;
    setIndex((current) => (current + direction + count) % count);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      go(1);
    }
  };

  if (!count) {
    return (
      <div className="border-4 border-espresso bg-oat p-10 text-center font-mono text-xs uppercase text-espresso/70">
        Sem capturas disponíveis
      </div>
    );
  }

  const pad = (value: number) => String(value).padStart(2, "0");

  return (
    <div
      role="region"
      aria-roledescription="carrossel"
      aria-label={`Capturas de ${title}`}
      tabIndex={0}
      onKeyDown={onKeyDown}
      className="border-4 border-espresso bg-latte focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-caramel"
    >
      <div className="flex items-center justify-between border-b-4 border-espresso bg-espresso px-4 py-2 text-paper">
        <span className="font-mono text-xs uppercase tracking-widest">{title}</span>
        <span className="sr-only" aria-live="polite">
          Imagem {index + 1} de {count}
        </span>
        <span
          aria-hidden
          className="relative block h-4 w-20 overflow-hidden text-right font-mono text-xs"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={index}
              className="absolute inset-0"
              initial={enabled ? { y: 14, opacity: 0 } : false}
              animate={{ y: 0, opacity: 1 }}
              exit={enabled ? { y: -14, opacity: 0 } : undefined}
              transition={{ duration: 0.2 }}
            >
              {pad(index + 1)} / {pad(count)}
            </motion.span>
          </AnimatePresence>
        </span>
      </div>

      <div className="overflow-hidden">
        <motion.div
          className={`flex ${hasMultiple ? "cursor-grab active:cursor-grabbing" : ""}`}
          drag={enabled && hasMultiple ? "x" : false}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.18}
          animate={{ x: `-${index * 100}%` }}
          transition={springSnap}
          onDragEnd={(_, info) => {
            if (info.offset.x < -80) go(1);
            else if (info.offset.x > 80) go(-1);
          }}
        >
          {images.map((src, imageIndex) => (
            <div key={src + imageIndex} className="aspect-[16/9] w-full shrink-0">
              <img
                src={src}
                alt={`${title} — captura ${imageIndex + 1}`}
                draggable={false}
                className="h-full w-full bg-oat object-contain"
              />
            </div>
          ))}
        </motion.div>
      </div>

      <div className="h-1 bg-espresso/15" aria-hidden>
        <motion.div
          className="h-full origin-left bg-caramel"
          animate={{ scaleX: (index + 1) / count }}
          transition={springSnap}
        />
      </div>

      <div className="flex border-t-4 border-espresso">
        <motion.button
          type="button"
          onClick={() => go(-1)}
          disabled={!hasMultiple}
          whileTap={enabled ? { scale: 0.98 } : undefined}
          className="flex flex-1 items-center justify-center gap-2 border-r-4 border-espresso bg-paper py-3 font-mono text-sm font-bold uppercase hover:bg-caramel hover:text-ink focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-caramel disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Icon name="arrow-left" className="h-4 w-4" />
          Anterior
        </motion.button>
        <motion.button
          type="button"
          onClick={() => go(1)}
          disabled={!hasMultiple}
          whileTap={enabled ? { scale: 0.98 } : undefined}
          className="flex flex-1 items-center justify-center gap-2 bg-paper py-3 font-mono text-sm font-bold uppercase hover:bg-caramel hover:text-ink focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-caramel disabled:cursor-not-allowed disabled:opacity-40"
        >
          Seguinte
          <Icon name="arrow-right" className="h-4 w-4" />
        </motion.button>
      </div>
    </div>
  );
}
