import { isDemoMode } from "./config";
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
      "https://picsum.photos/id/0/1200/675",
      "https://picsum.photos/id/180/1200/675",
      "https://picsum.photos/id/2/1200/675",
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
      "https://picsum.photos/id/431/1200/675",
      "https://picsum.photos/id/60/1200/675",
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
    images: ["https://picsum.photos/id/201/1200/675"],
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
  if (isDemoMode) {
    log("INFO", "projects", "fetchProjects", {
      status: "demo",
      message: "Demo mode — returning sample data",
    });
    return DEMO_PROJECTS;
  }

  const started = performance.now();
  try {
    const { collection, getDocs } = await import("firebase/firestore");
    const { getDb } = await import("./firebase");
    const snap = await getDocs(collection(getDb(), "projects"));
    const list = snap.docs.map((document) =>
      normalizeProject(
        document.id,
        document.data() as Record<string, unknown>,
      ),
    );
    list.sort(
      (a, b) =>
        Number(b.featured) - Number(a.featured) || a.order - b.order,
    );
    log("INFO", "projects", "fetchProjects", {
      status: "success",
      durationMs: Math.round(performance.now() - started),
      message: `Loaded ${list.length} projects`,
    });
    return list;
  } catch (err) {
    log("ERROR", "projects", "fetchProjects", {
      status: "failure",
      durationMs: Math.round(performance.now() - started),
      message: String((err as Error)?.message ?? err),
    });
    throw err;
  }
}

function asString(value: unknown, fallback = ""): string {
  return typeof value === "string" ? value : fallback;
}

function asNumber(value: unknown, fallback = 0): number {
  return typeof value === "number" && Number.isFinite(value)
    ? value
    : fallback;
}

function asStringArray(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === "string")
    : [];
}

/** Tolerate missing or malformed Firestore fields without crashing the page. */
function normalizeProject(
  id: string,
  raw: Record<string, unknown>,
): Project {
  const repoFullName = asString(raw.repoFullName);
  const description = asString(raw.description);
  return {
    id,
    repoFullName,
    name: asString(raw.name, repoFullName || "Sem título"),
    description,
    githubDescription: asString(raw.githubDescription, description),
    topics: asStringArray(raw.topics),
    language: asString(raw.language),
    stars: asNumber(raw.stars),
    homepage: asString(raw.homepage),
    repoUrl: asString(raw.repoUrl),
    defaultBranch: asString(raw.defaultBranch, "main"),
    images: asStringArray(raw.images),
    featured: raw.featured === true,
    order: asNumber(raw.order),
    createdAt: asNumber(raw.createdAt),
    updatedAt: asNumber(raw.updatedAt),
  };
}
