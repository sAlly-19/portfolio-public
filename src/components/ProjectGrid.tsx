import { motion } from "motion/react";
import type { Project } from "../types";
import { useMotionSettings } from "../motion";
import { springSnap, viewportOnce } from "../motion/config";
import { ProjectCard } from "./ProjectCard";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.06 } },
};

const item = {
  hidden: { opacity: 0, y: 36 },
  show: { opacity: 1, y: 0, transition: springSnap },
};

export function ProjectGrid({
  projects,
  onOpen,
}: {
  projects: Project[];
  onOpen: (p: Project) => void;
}) {
  const { enabled } = useMotionSettings();

  return (
    <motion.div
      variants={container}
      initial={enabled ? "hidden" : false}
      whileInView="show"
      viewport={viewportOnce}
      className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
    >
      {projects.map((project) => (
        <motion.div key={project.id} variants={item}>
          <ProjectCard project={project} onOpen={() => onOpen(project)} />
        </motion.div>
      ))}
    </motion.div>
  );
}
