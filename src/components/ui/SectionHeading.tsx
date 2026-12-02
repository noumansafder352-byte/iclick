import type { ReactNode } from "react";
import { Eyebrow } from "./Eyebrow";

interface SectionHeadingProps {
  id?: string;
  eyebrow?: string;
  /** First line, set in bold serif. */
  title: string;
  /** Optional second line, set in italic serif (the hero's headline pattern). */
  accent?: string;
  description?: ReactNode;
  tone?: "dark" | "light";
  align?: "left" | "center";
  className?: string;
  /** Visual size; the element is always an h2. */
  size?: "lg" | "md";
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  accent,
  description,
  tone = "dark",
  align = "left",
  className = "",
  size = "lg",
}: SectionHeadingProps) {
  const dark = tone === "dark";
  const titleSize =
    size === "lg"
      ? "text-[1.95rem] sm:text-[2.4rem] lg:text-[2.6rem] xl:text-[2.85rem]"
      : "text-[1.8rem] sm:text-[2.15rem] lg:text-[2.35rem]";
  const centred = align === "center";

  return (
    <div className={`${centred ? "text-center" : ""} ${className}`}>
      {eyebrow ? (
        <Eyebrow tone={tone} className={`mb-6 ${centred ? "justify-center" : ""}`}>
          {eyebrow}
        </Eyebrow>
      ) : null}
      <h2 id={id} className={`font-serif leading-[1.16] tracking-[-0.015em] ${titleSize}`}>
        <span className={`block text-balance font-bold ${dark ? "text-green-900" : "text-white"}`}>{title}</span>
        {accent ? (
          <span className={`mt-1 block text-balance font-normal italic ${dark ? "text-green-800" : "text-gold-light"}`}>
            {accent}
          </span>
        ) : null}
      </h2>
      {description ? (
        <p
          className={`mt-6 max-w-[34rem] text-pretty text-[1.0625rem] leading-[1.7] ${dark ? "text-muted" : "text-white/75"} ${
            centred ? "mx-auto" : ""
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
