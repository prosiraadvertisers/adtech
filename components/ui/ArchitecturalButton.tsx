import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface ArchitecturalButtonProps {
  href: string;
  label: string;
  variant?: "primary" | "secondary" | "light" | "ghostLight";
  className?: string;
}

export function ArchitecturalButton({
  href,
  label,
  variant = "primary",
  className = "",
}: ArchitecturalButtonProps) {
  const styles = {
    primary:
      "bg-ink text-white border border-ink hover:bg-amberx hover:text-ink hover:border-amberx",
    secondary:
      "bg-transparent text-ink border border-ink/25 hover:border-ink hover:bg-ink/[0.04]",
    light:
      "bg-amberx text-ink border border-amberx hover:bg-white hover:border-white",
    ghostLight:
      "bg-transparent text-white border border-white/25 hover:border-amberx hover:text-amberx",
  }[variant];

  return (
    <Link
      href={href}
      className={`group inline-flex max-w-full items-center justify-center gap-2 rounded-[2px] px-4 py-2.5 text-center font-mono text-[10px] font-medium uppercase tracking-[0.13em] transition-all duration-300 sm:gap-2.5 sm:px-6 sm:py-3.5 sm:text-[11px] sm:tracking-[0.14em] ${styles} ${className}`}
    >
      <span className="min-w-0 break-words">{label}</span>
      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </Link>
  );
}
