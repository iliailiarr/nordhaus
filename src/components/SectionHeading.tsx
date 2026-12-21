import type { ReactNode } from "react";

interface SectionHeadingProps {
  number: string;
  label: string;
  title: ReactNode;
  text?: string;
  light?: boolean;
  className?: string;
}

export default function SectionHeading({
  number,
  label,
  title,
  text,
  light = false,
  className = "",
}: SectionHeadingProps) {
  return (
    <div className={className}>
      <p
        className={`flex items-center gap-4 text-sm font-semibold uppercase tracking-[0.18em] ${
          light ? "text-terra-soft" : "text-terra-deep"
        }`}
      >
        <span className="font-display tabular-nums">{number}</span>
        <span className={`h-px w-10 ${light ? "bg-terra-soft" : "bg-terra-deep"}`} aria-hidden="true" />
        <span>{label}</span>
      </p>
      <h2
        className={`mt-6 font-display text-4xl font-extrabold leading-[0.98] tracking-[-0.03em] sm:text-6xl lg:text-7xl ${
          light ? "text-paper" : "text-graphite"
        }`}
      >
        {title}
      </h2>
      {text && (
        <p
          className={`mt-6 max-w-xl text-lg leading-relaxed ${
            light ? "text-graphite-soft" : "text-ink-muted"
          }`}
        >
          {text}
        </p>
      )}
    </div>
  );
}
