import { motion, useMotionValue, useSpring } from "motion/react";
import { useRef, type PointerEvent as ReactPointerEvent } from "react";
import type { Project } from "../types";
import { useMotionSettings } from "../motion";
import { springHeavyOptions, springSnap } from "../motion/config";
import { Badge } from "./Badge";
import { Icon } from "./Icon";

const innerVariants = {
  rest: { x: 0, y: 0 },
  hover: { x: 6, y: 6, transition: springSnap },
};

export function ProjectCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: () => void;
}) {
  const { enabled } = useMotionSettings();
  const ref = useRef<HTMLButtonElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rotateX = useSpring(rawX, springHeavyOptions);
  const rotateY = useSpring(rawY, springHeavyOptions);

  const resetTilt = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLButtonElement>) => {
    if (!enabled || event.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    rawX.set(-py * 8);
    rawY.set(px * 8);
  };

  const handleOpen = () => {
    resetTilt();
    onOpen();
  };

  return (
    <motion.button
      ref={ref}
      layoutId={`card-${project.id}`}
      type="button"
      onClick={handleOpen}
      onPointerMove={onPointerMove}
      onPointerLeave={resetTilt}
      initial="rest"
      animate="rest"
      whileHover={enabled ? "hover" : undefined}
      whileTap={enabled ? { scale: 0.99 } : undefined}
      style={{ rotateX, rotateY, transformPerspective: 1100 }}
      className={`group block w-full overflow-hidden border-4 border-espresso bg-latte text-left shadow-hard focus:outline-none focus-visible:ring-4 focus-visible:ring-caramel ${
        enabled ? "transition-shadow duration-300 hover:shadow-none" : ""
      }`}
    >
      <motion.div variants={innerVariants} className="h-full">
        <motion.div
          layoutId={`media-${project.id}`}
          className="relative aspect-[16/10] overflow-hidden border-b-4 border-espresso bg-oat"
        >
          {project.images[0] ? (
            <img
              src={project.images[0]}
              alt={project.name}
              loading="lazy"
              className={`h-full w-full object-cover transition-transform duration-700 ${
                enabled ? "group-hover:scale-105" : ""
              }`}
            />
          ) : (
            <div className="flex h-full items-center justify-center font-mono text-xs uppercase text-espresso/70">
              Sem imagem
            </div>
          )}

          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/30 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />

          {project.featured && (
            <span className="absolute left-0 top-0 flex items-center gap-1.5 bg-terracotta px-3 py-1 font-mono text-xs font-bold uppercase text-ink">
              <Icon name="star" className="h-3 w-3" />
              Destaque
            </span>
          )}

          <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center border-2 border-espresso bg-paper text-espresso opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <Icon name="arrow-right" className="h-4 w-4" />
          </span>
        </motion.div>

        <div className="p-5">
          <motion.h3
            layoutId={`title-${project.id}`}
            className="font-display text-2xl uppercase leading-none"
          >
            {project.name}
          </motion.h3>
          <p className="mt-3 line-clamp-3 font-grotesk text-sm text-espresso/80">
            {project.description || project.githubDescription}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {project.language && <Badge>{project.language}</Badge>}
            <Badge variant="caramel">
              <Icon name="star" className="mr-1 inline h-3 w-3" />
              {project.stars.toLocaleString("pt-PT")}
            </Badge>
            {project.topics.slice(0, 3).map((topic) => (
              <Badge key={topic} variant="outline">
                {topic}
              </Badge>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.button>
  );
}
