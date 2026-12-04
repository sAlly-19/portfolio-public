import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { flushSync } from "react-dom";
import { useMotionSettings } from "../motion/MotionProvider";

export type Theme = "light" | "dark";

export interface ThemeOrigin {
  x: number;
  y: number;
}

interface ThemeContextValue {
  theme: Theme;
  toggle: (origin?: ThemeOrigin) => void;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);
const STORAGE_KEY = "cafe-theme";

function getInitialTheme(): Theme {
  if (typeof localStorage !== "undefined") {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "light" || saved === "dark") return saved;
  }
  if (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
  ) {
    return "dark";
  }
  return "light";
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(getInitialTheme);
  const { enabled } = useMotionSettings();

  const applyTheme = useCallback((next: Theme) => {
    document.documentElement.classList.toggle("dark", next === "dark");
    setThemeState(next);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      /* storage can be unavailable */
    }
  }, [theme]);

  const toggle = useCallback(
    (origin?: ThemeOrigin) => {
      const next = theme === "dark" ? "light" : "dark";

      if (!enabled || typeof document.startViewTransition !== "function") {
        applyTheme(next);
        return;
      }

      const x = origin?.x ?? window.innerWidth / 2;
      const y = origin?.y ?? window.innerHeight / 2;
      document.documentElement.style.setProperty("--wipe-x", `${x}px`);
      document.documentElement.style.setProperty("--wipe-y", `${y}px`);

      document.startViewTransition(() => {
        flushSync(() => applyTheme(next));
      });
    },
    [applyTheme, enabled, theme],
  );

  const value = useMemo(
    () => ({ theme, toggle, setTheme: applyTheme }),
    [applyTheme, theme, toggle],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
