import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { MotionConfig } from "motion/react";
import { MOTION_STORAGE_KEY, resolveMotionPreference } from "./preference";

interface MotionSettings {
  enabled: boolean;
  systemReduced: boolean;
  toggle: () => void;
  setEnabled: (value: boolean) => void;
}

const MotionContext = createContext<MotionSettings | null>(null);

function getSystemReduced(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getStoredPreference(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(MOTION_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function MotionProvider({ children }: { children: ReactNode }) {
  const [systemReduced, setSystemReduced] = useState(getSystemReduced);
  const [stored, setStored] = useState<string | null>(getStoredPreference);
  const enabled = resolveMotionPreference(stored, systemReduced);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setSystemReduced(media.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("motion-off", !enabled);
  }, [enabled]);

  const setEnabled = useCallback((value: boolean) => {
    const next = value ? "on" : "off";
    try {
      window.localStorage.setItem(MOTION_STORAGE_KEY, next);
    } catch {
      /* storage can be unavailable; keep the session preference */
    }
    setStored(next);
  }, []);

  const toggle = useCallback(() => setEnabled(!enabled), [enabled, setEnabled]);

  const value = useMemo(
    () => ({ enabled, systemReduced, toggle, setEnabled }),
    [enabled, systemReduced, toggle, setEnabled],
  );

  return (
    <MotionContext.Provider value={value}>
      <MotionConfig reducedMotion={enabled ? "never" : "always"}>
        {children}
      </MotionConfig>
    </MotionContext.Provider>
  );
}

export function useMotionSettings(): MotionSettings {
  const ctx = useContext(MotionContext);
  if (!ctx) {
    throw new Error("useMotionSettings must be used within MotionProvider");
  }
  return ctx;
}
