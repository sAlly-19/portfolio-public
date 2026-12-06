// Centralized, non-blocking structured logger.
// Per the Café standard: logs never contain secrets, tokens or PII.

export type LogLevel = "DEBUG" | "INFO" | "WARNING" | "ERROR" | "CRITICAL";

export interface LogEntry {
  ts: string;
  level: LogLevel;
  app: string;
  appVersion: string;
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
const APP_VERSION = "0.1.0";
let appName = "app";

const EMAIL_RE = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi;
const BEARER_RE = /\b(bearer)\s+[A-Z0-9._~+/=-]+/gi;
const SECRET_PAIR_RE =
  /\b(api[_-]?key|access[_-]?token|refresh[_-]?token|token|secret|password)=([^\s&]+)/gi;

export function redactText(value: string): string {
  return value
    .replace(EMAIL_RE, "[EMAIL]")
    .replace(BEARER_RE, "$1 [REDACTED]")
    .replace(SECRET_PAIR_RE, "$1=[REDACTED]");
}

export function setAppName(name: string): void {
  appName = name;
}

const sanitizeKey = /token|secret|password|key|credential|authorization|email/i;

function sanitize(value: unknown): unknown {
  if (typeof value === "string") return redactText(value);
  if (value === null || typeof value !== "object") return value;
  if (Array.isArray(value)) return value.map(sanitize);
  const out: Record<string, unknown> = {};
  for (const [key, item] of Object.entries(value)) {
    out[key] = sanitizeKey.test(key) ? "[REDACTED]" : sanitize(item);
  }
  return out;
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
  const safeOpts = sanitize(opts) as typeof opts;
  const entry: LogEntry = {
    ts: new Date().toISOString(),
    level,
    app: appName,
    appVersion: APP_VERSION,
    module,
    operation,
    ...safeOpts,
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
    entry.message ?? "",
    entry.meta ?? "",
  );
}

function summarize(entries: LogEntry[]) {
  const errors = entries.filter(
    (entry) => entry.level === "ERROR" || entry.level === "CRITICAL",
  );
  const byModule: Record<string, number> = {};
  for (const entry of errors) {
    byModule[entry.module] = (byModule[entry.module] ?? 0) + 1;
  }
  return {
    total: entries.length,
    errors: errors.length,
    byModule,
    firstError: errors[0]?.ts ?? null,
    lastError: errors[errors.length - 1]?.ts ?? null,
  };
}

export function generateDiagnosticReport(): { filename: string } {
  const report = {
    generatedAt: new Date().toISOString(),
    app: appName,
    appVersion: APP_VERSION,
    mode: import.meta.env.MODE,
    userAgent:
      typeof navigator !== "undefined" ? navigator.userAgent : "unknown",
    language:
      typeof navigator !== "undefined" ? navigator.language : "unknown",
    theme:
      typeof localStorage !== "undefined"
        ? localStorage.getItem("cafe-theme") ?? "system"
        : "unknown",
    config: {
      hasFirebaseProject: Boolean(import.meta.env.VITE_FIREBASE_PROJECT_ID),
    },
    errorSummary: summarize(buffer),
    logs: buffer.map((entry) => sanitize(entry) as LogEntry),
  };
  const filename = `diagnostic-${appName}-${Date.now()}.json`;
  const blob = new Blob([JSON.stringify(report, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  log("INFO", "diagnostics", "generateReport", {
    status: "success",
    message: filename,
  });
  return { filename };
}

export function getLogs(): LogEntry[] {
  return buffer;
}
