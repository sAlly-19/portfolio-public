import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef } from "react";
import type { Project } from "../types";
import { useMotionSettings } from "../motion";
import { springSnap } from "../motion/config";
import { Badge } from "./Badge";
import { Icon } from "./Icon";
import { ImageCarousel } from "./ImageCarousel";

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

const contentVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.16 } },
};

const contentItem = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: springSnap },
};

export function ProjectModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const { enabled } = useMotionSettings();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!project) return;

    previouslyFocused.current = document.activeElement as HTMLElement | null;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => closeRef.current?.focus(), 80);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;

      const focusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE),
      ).filter((element) => element.getClientRects().length > 0);

      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = originalOverflow;
      previouslyFocused.current?.focus?.();
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="scrim"
          className="scrim fixed inset-0 z-50 flex items-start justify-center overflow-y-auto p-4 md:p-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
        >
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            layoutId={`card-${project.id}`}
            onClick={(event) => event.stopPropagation()}
            transition={{ type: "spring", stiffness: 360, damping: 34 }}
            className="relative my-4 w-full max-w-4xl border-4 border-espresso bg-latte shadow-hard-lg"
          >
            <motion.button
              ref={closeRef}
              type="button"
              onClick={onClose}
              whileHover={enabled ? { x: 2, y: -2 } : undefined}
              whileTap={enabled ? { scale: 0.97 } : undefined}
              className="absolute right-0 top-0 z-20 flex items-center gap-2 border-b-4 border-l-4 border-espresso bg-caramel px-4 py-2 font-mono text-sm font-bold uppercase text-ink hover:bg-terracotta focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-espresso"
            >
              <Icon name="close" className="h-4 w-4" />
              Fechar
            </motion.button>

            <motion.div
              layoutId={`media-${project.id}`}
              className="relative aspect-[16/9] overflow-hidden border-b-4 border-espresso bg-oat"
            >
              {project.images[0] ? (
                <img
                  src={project.images[0]}
                  alt={project.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center font-mono text-xs uppercase text-espresso/70">
                  Sem imagem
                </div>
              )}
              <span className="absolute bottom-0 left-0 bg-paper px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.25em] text-espresso">
                {project.repoFullName}
              </span>
            </motion.div>

            <motion.div
              variants={contentVariants}
              initial={enabled ? "hidden" : false}
              animate="show"
              className="p-6 md:p-8"
            >
              <motion.h2
                id="project-modal-title"
                layoutId={`title-${project.id}`}
                className="font-display text-4xl uppercase leading-none md:text-6xl"
              >
                {project.name}
              </motion.h2>

              <motion.p
                variants={contentItem}
                className="mt-4 max-w-2xl font-grotesk text-espresso/80"
              >
                {project.description || project.githubDescription}
              </motion.p>

              <motion.div
                variants={contentItem}
                className="mt-5 flex flex-wrap gap-2"
              >
                {project.language && <Badge>{project.language}</Badge>}
                <Badge variant="caramel">
                  <Icon name="star" className="mr-1 inline h-3 w-3" />
                  {project.stars.toLocaleString("pt-PT")} stars
                </Badge>
                {project.topics.map((topic) => (
                  <Badge key={topic} variant="outline">
                    {topic}
                  </Badge>
                ))}
              </motion.div>

              <motion.div variants={contentItem} className="mt-8">
                <ImageCarousel images={project.images} title={project.name} />
              </motion.div>

              <motion.div
                variants={contentItem}
                className="mt-8 flex flex-wrap gap-4"
              >
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border-4 border-espresso bg-espresso px-6 py-3 font-mono text-sm font-bold uppercase text-paper transition-colors hover:bg-caramel hover:text-ink focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-caramel"
                >
                  Ver código
                  <Icon name="external" className="h-4 w-4" />
                </a>
                {project.homepage && (
                  <a
                    href={project.homepage}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 border-4 border-espresso bg-caramel px-6 py-3 font-mono text-sm font-bold uppercase text-ink transition-colors hover:bg-terracotta focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-espresso"
                  >
                    Live demo
                    <Icon name="arrow-right" className="h-4 w-4" />
                  </a>
                )}
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
