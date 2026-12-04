// Centralized, non-blocking structured logger.
// Per the Café standard: logs never contain secrets/tokens/credentials.

export type LogLevel = "DEBUG" | "INFO" | "WARNING" | "ERROR" | "CRITICAL";

export interface LogEntry {
  ts: string;
  level: LogLevel;
  app: string;
  module: string;
  operation: string;
  status?: string;
  durationMs?: number;
  message?: string;
  correlationId?: string;
  meta?: Record<string, unknown>;
}

const buffer: LogEntry[] = [];
const MAX_ENTRIES = 500;
let appName = "app";

export function setAppName(name: string): void {
  appName = name;
}

export function log(
  level: LogLevel,
  module: string,
  operation: string,
  opts: {
    status?: string;
    durationMs?: number;
    message?: string;
    correlationId?: string;
    meta?: Record<string, unknown>;
  } = {},
): void {
  const entry: LogEntry = {
    ts: new Date().toISOString(),
    level,
    app: appName,
    module,
    operation,
    ...opts,
  };
  buffer.push(entry);
  if (buffer.length > MAX_ENTRIES) buffer.shift();

  const fn =
    level === "ERROR" || level === "CRITICAL"
      ? console.error
      : level === "WARNING"
        ? console.warn
        : console.log;
  fn(
    `[${level}] ${appName}.${module}.${operation}`,
    opts.message ?? "",
    opts.meta ?? "",
  );
}

function sanitize(value: unknown): unknown {
  if (value === null || typeof value !== "object") return value;
  if (Array.isArray(value)) return value.map(sanitize);
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(value)) {
    if (/token|secret|password|key|credential|authorization/i.test(k)) {
      out[k] = "[REDACTED]";
    } else {
      out[k] = sanitize(v);
    }
  }
  return out;
}

function summarize(entries: LogEntry[]) {
  const errors = entries.filter(
    (e) => e.level === "ERROR" || e.level === "CRITICAL",
  );
  const byModule: Record<string, number> = {};
  for (const e of errors) byModule[e.module] = (byModule[e.module] ?? 0) + 1;
  return { total: entries.length, errors: errors.length, byModule };
}

export function generateDiagnosticReport(): void {
  const report = {
    generatedAt: new Date().toISOString(),
    app: appName,
    userAgent:
      typeof navigator !== "undefined" ? navigator.userAgent : "unknown",
    theme:
      typeof localStorage !== "undefined"
        ? localStorage.getItem("cafe-theme") ?? "system"
        : "unknown",
    config: {
      hasFirebaseProject: Boolean(import.meta.env.VITE_FIREBASE_PROJECT_ID),
      hasAdminEmail: Boolean(import.meta.env.VITE_ALLOWED_ADMIN_EMAIL),
    },
    errorSummary: summarize(buffer),
    logs: buffer.map((e) => sanitize(e) as LogEntry),
  };
  const blob = new Blob([JSON.stringify(report, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `diagnostic-${appName}-${Date.now()}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export function getLogs(): LogEntry[] {
  return buffer;
}
