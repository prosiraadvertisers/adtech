"use client";

interface ProsiraLogoProps {
  inverted?: boolean;
  /** Rendered height in pixels; width scales automatically to preserve the 4.06:1 wordmark ratio. */
  size?: number;
  className?: string;
}

export function ProsiraLogo({
  inverted = false,
  size = 34,
  className = "",
}: ProsiraLogoProps) {
  return (
    <img
      src="/plogo/logo.png"
      alt="Prosira Adtech Pvt. Ltd."
      style={{
        height: `${size}px`,
        width: "auto",
        filter: inverted ? "invert(1)" : "none",
      }}
      className={`block shrink-0 select-none object-contain ${className}`}
      draggable={false}
    />
  );
}
