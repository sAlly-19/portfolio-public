import type { ReactNode } from "react";

export type IconName =
  | "arrow-up"
  | "arrow-down"
  | "arrow-left"
  | "arrow-right"
  | "close"
  | "star"
  | "sun"
  | "moon"
  | "motion"
  | "external"
  | "refresh";

const paths: Record<IconName, ReactNode> = {
  "arrow-up": <path d="M12 20V4M5 11l7-7 7 7" />,
  "arrow-down": <path d="M12 4v16M5 13l7 7 7-7" />,
  "arrow-left": <path d="M20 12H4M11 5l-7 7 7 7" />,
  "arrow-right": <path d="M4 12h16M13 5l7 7-7 7" />,
  close: <path d="M5 5l14 14M19 5L5 19" />,
  star: (
    <path
      d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9L12 3z"
      fill="currentColor"
      stroke="none"
    />
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1" />
    </>
  ),
  moon: <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 7 7 0 1 0 20 14.5z" />,
  motion: <path d="M2 12h4l3-7 4 14 3-7h6" />,
  external: <path d="M14 4h6v6M20 4l-9 9M19 13v6H5V5h6" />,
  refresh: <path d="M20 6v5h-5M4 18v-5h5M5.5 9a7 7 0 0111.9-3L20 9M18.5 15a7 7 0 01-11.9 3L4 15" />,
};

export function Icon({
  name,
  className = "h-4 w-4",
}: {
  name: IconName;
  className?: string;
}) {
  return (
    <svg
      aria-hidden
      focusable="false"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="square"
      strokeLinejoin="miter"
      className={className}
    >
      {paths[name]}
    </svg>
  );
}
