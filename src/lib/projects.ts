import { collection, getDocs } from "firebase/firestore";
import { db } from "./firebase";
import { log } from "./logger";
import type { Project } from "../types";

/** Shown only when no Firebase config is present, so the UI is demonstrable. */
const DEMO_PROJECTS: Project[] = [
  {
    id: "demo-1",
    repoFullName: "sAlly-19/espresso-ui",
    name: "Espresso UI",
    description:
      "Biblioteca de componentes táteis com sombras duras, rótulos mono e zero border-radius. Feita para produtos editoriais.",
    githubDescription:
      "Biblioteca de componentes táteis com sombras duras, rótulos mono e zero border-radius.",
    topics: ["react", "design-system", "tailwind"],
    language: "TypeScript",
    stars: 1284,
    homepage: "https://example.com/espresso",
    repoUrl: "https://github.com/sAlly-19/espresso-ui",
    defaultBranch: "main",
    images: [
      "https://picsum.photos/seed/espresso1/1200/675",
      "https://picsum.photos/seed/espresso2/1200/675",
      "https://picsum.photos/seed/espresso3/1200/675",
    ],
    featured: true,
    order: 0,
    createdAt: 0,
    updatedAt: 0,
  },
  {
    id: "demo-2",
    repoFullName: "sAlly-19/roaster",
    name: "Roaster",
    description:
      "Motor de assinatura de café renderizado na edge. Stripe billing, inventário e um admin brutalista.",
    githubDescription: "Motor de assinatura de café renderizado na edge.",
    topics: ["nextjs", "stripe", "edge"],
    language: "TypeScript",
    stars: 642,
    homepage: "https://example.com/roaster",
    repoUrl: "https://github.com/sAlly-19/roaster",
    defaultBranch: "main",
    images: [
      "https://picsum.photos/seed/roaster1/1200/675",
      "https://picsum.photos/seed/roaster2/1200/675",
    ],
    featured: false,
    order: 1,
    createdAt: 0,
    updatedAt: 0,
  },
  {
    id: "demo-3",
    repoFullName: "sAlly-19/latte-charts",
    name: "Latte Charts",
    description:
      "Gráficos SVG para dashboards que parecem impressos, não renderizados. Sem dependências, 4kb gzip.",
    githubDescription: "Gráficos SVG para dashboards que parecem impressos.",
    topics: ["svg", "dataviz", "vanilla"],
    language: "JavaScript",
    stars: 318,
    homepage: "",
    repoUrl: "https://github.com/sAlly-19/latte-charts",
    defaultBranch: "main",
    images: ["https://picsum.photos/seed/latte1/1200/675"],
    featured: false,
    order: 2,
    createdAt: 0,
    updatedAt: 0,
  },
];

/**
 * Public, read-only fetch. Featured projects float to the top, then ordered by
 * `order`. Sorting client-side avoids requiring a composite Firestore index.
 */
export async function fetchProjects(): Promise<Project[]> {
  if (!import.meta.env.VITE_FIREBASE_PROJECT_ID) {
    log("INFO", "projects", "fetchProjects", {
      status: "demo",
      message: "No Firebase config — returning demo data",
    });
    return DEMO_PROJECTS;
  }

  try {
    const snap = await getDocs(collection(db, "projects"));
    const list: Project[] = snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<Project, "id">),
    }));
    list.sort(
      (a, b) =>
        Number(b.featured) - Number(a.featured) || a.order - b.order,
    );
    log("INFO", "projects", "fetchProjects", {
      status: "success",
      message: `Loaded ${list.length} projects`,
    });
    return list;
  } catch (err) {
    log("ERROR", "projects", "fetchProjects", {
      status: "failure",
      message: String((err as Error)?.message ?? err),
    });
    throw err;
  }
}
