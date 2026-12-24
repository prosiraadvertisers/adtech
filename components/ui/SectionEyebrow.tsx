interface SectionEyebrowProps {
  label: string;
  inverted?: boolean;
  className?: string;
}

export function SectionEyebrow({
  label,
  inverted = false,
  className = "",
}: SectionEyebrowProps) {
  return (
    <div
      className={`inline-flex items-center gap-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.2em] sm:text-[11px] ${
        inverted ? "text-white/70" : "text-ink-muted"
      } ${className}`}
    >
      <span className="h-1.5 w-1.5 bg-amberx" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}
