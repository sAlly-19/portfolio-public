import type { CSSProperties } from "react";

export function Marquee({
  items,
  duration = 28,
  className = "",
}: {
  items: string[];
  duration?: number;
  className?: string;
}) {
  const group = (
    <div className="flex shrink-0 items-center">
      {items.map((item, index) => (
        <span
          key={`${item}-${index}`}
          className="flex items-center whitespace-nowrap px-6 font-mono text-xs uppercase tracking-[0.25em]"
        >
          {item}
          <span aria-hidden className="ml-6 inline-block h-2 w-2 bg-caramel" />
        </span>
      ))}
    </div>
  );

  return (
    <div aria-hidden className={`marquee overflow-hidden py-3 ${className}`}>
      <div
        className="marquee-track flex w-max"
        style={{ animationDuration: `${duration}s` } as CSSProperties}
      >
        {group}
        {group}
      </div>
    </div>
  );
}
