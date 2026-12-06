import { useCallback, useEffect, useRef, useState } from "react";
import type { Project } from "../types";
import { fetchProjects } from "../lib/projects";
import { friendlyFirestoreError } from "../lib/errors";

export function useProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const requestId = useRef(0);

  const load = useCallback(async () => {
    const current = ++requestId.current;
    setLoading(true);
    setError(null);
    try {
      const next = await fetchProjects();
      if (current === requestId.current) setProjects(next);
    } catch (cause) {
      if (current === requestId.current) {
        setError(friendlyFirestoreError(cause));
      }
    } finally {
      if (current === requestId.current) setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  return { projects, loading, error, reload: load };
}
