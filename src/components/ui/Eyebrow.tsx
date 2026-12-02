import type { ReactNode } from "react";

interface EyebrowProps {
  children: ReactNode;
  tone?: "dark" | "light";
  className?: string;
}

/** Small gold label used above headings: text, then a diamond and fading rule. */
export function Eyebrow({ children, tone = "dark", className = "" }: EyebrowProps) {
  const text = tone === "dark" ? "text-gold-ink" : "text-gold-light";
  return (
    <p className={`flex items-center gap-3 text-[0.8125rem] font-semibold uppercase tracking-[0.16em] ${text} ${className}`}>
      {children}
      <span aria-hidden="true" className="flex items-center">
        <span className="h-1.5 w-1.5 rotate-45 border border-gold" />
        <span className="h-px w-16 bg-gradient-to-r from-gold/70 to-transparent sm:w-24" />
      </span>
    </p>
  );
}
