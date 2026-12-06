import { useCallback, useMemo, useState } from "react";
import { LayoutGroup } from "motion/react";
import { Hero } from "./components/Hero";
import { Navbar } from "./components/Navbar";
import { ProjectGrid } from "./components/ProjectGrid";
import { ProjectModal } from "./components/ProjectModal";
import { Footer } from "./components/Footer";
import { IndexHeader } from "./components/IndexHeader";
import { LoadingState } from "./components/LoadingState";
import { ErrorState } from "./components/ErrorState";
import { useProjects } from "./hooks/useProjects";
import {
  Cursor,
  IntroCurtain,
  Marquee,
  MotionProvider,
  ScrollProgress,
} from "./motion";
import { ThemeProvider } from "./lib/theme";
import type { Project } from "./types";

const BASE_TICKER = [
  "Portfolio 2026",
  "Brewed Code",
  "React",
  "TypeScript",
  "Motion",
];

export default function App() {
  const { projects, loading, error, reload } = useProjects();
  const [selected, setSelected] = useState<Project | null>(null);
  const closeModal = useCallback(() => setSelected(null), []);

  const tickerItems = useMemo(() => {
    const dynamic = projects.flatMap((project) => [
      project.language,
      ...project.topics,
    ]);
    return Array.from(
      new Set([...BASE_TICKER, ...dynamic.filter(Boolean)]),
    ).slice(0, 10);
  }, [projects]);

  return (
    <MotionProvider>
      <ThemeProvider>
        <LayoutGroup>
          <div className="min-h-screen bg-paper">
            <ScrollProgress />
            <Cursor />
            <IntroCurtain />
            <Navbar />
            <Hero />
            <Marquee
              items={tickerItems}
              duration={32}
              className="border-b-4 border-espresso bg-espresso text-paper"
            />
            <main id="index" className="mx-auto max-w-6xl px-6 py-16">
              <IndexHeader count={projects.length} />

              {loading && <LoadingState />}
              {error && <ErrorState message={error} onRetry={reload} />}
              {!loading && !error && projects.length === 0 && (
                <p className="border-4 border-espresso bg-latte p-6 font-mono text-sm uppercase">
                  Sem projetos para servir por agora.
                </p>
              )}
              {!loading && !error && projects.length > 0 && (
                <ProjectGrid projects={projects} onOpen={setSelected} />
              )}
            </main>
            <Footer />
            <ProjectModal project={selected} onClose={closeModal} />
          </div>
        </LayoutGroup>
      </ThemeProvider>
    </MotionProvider>
  );
}
