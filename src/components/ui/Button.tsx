import { ArrowRight } from "lucide-react";
import type { AnchorHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "deep" | "gold" | "outline" | "outline-strong" | "outline-light";

interface ButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  variant?: Variant;
  icon?: ReactNode;
  /** Stretch to full width on small screens. */
  block?: boolean;
  /** Corner style: soft (default, as in the hero), crisp or pill. */
  shape?: "crisp" | "soft" | "pill";
  /** Trailing arrow that nudges forward on hover. */
  arrow?: boolean;
  children: ReactNode;
}

const shapes = { crisp: "rounded-[3px]", soft: "rounded-[10px]", pill: "rounded-full" } as const;

const base =
  "group/btn inline-flex min-h-12 items-center whitespace-nowrap justify-center gap-2.5 px-6 py-3 text-[0.9375rem] font-semibold tracking-[-0.005em] transition-[background-color,color,border-color,box-shadow] duration-300 ease-out-soft";

const variants: Record<Variant, string> = {
  primary: "bg-green-900 text-white hover:bg-green-800 shadow-[0_14px_30px_-16px_rgba(6,61,46,0.7)]",
  deep: "bg-green-900 text-white hover:bg-green-800 shadow-[0_14px_30px_-16px_rgba(6,61,46,0.7)]",
  gold: "bg-gold-light text-green-950 hover:bg-[#dcc183] shadow-[0_14px_30px_-18px_rgba(0,0,0,0.6)]",
  "outline-strong": "border border-green-800/70 bg-white/60 text-green-800 hover:border-green-800 hover:bg-white",
  outline: "border border-green-800/70 bg-white/60 text-green-800 hover:border-green-800 hover:bg-white",
  "outline-light": "border border-white/35 text-white hover:border-white hover:bg-white/[0.06]",
};

/** All buttons on this one-page site navigate (anchors, tel: links), so they render as links. */
export function Button({
  href,
  variant = "primary",
  icon,
  block = false,
  shape = "soft",
  arrow = false,
  className = "",
  children,
  ...rest
}: ButtonProps) {
  return (
    <a
      href={href}
      className={`${base} ${shapes[shape]} ${variants[variant]} ${block ? "w-full sm:w-auto" : ""} ${className}`}
      {...rest}
    >
      {icon ? (
        <span aria-hidden="true" className="transition-transform duration-300 ease-out-soft group-hover/btn:-rotate-6">
          {icon}
        </span>
      ) : null}
      {children}
      {arrow ? (
        <ArrowRight
          aria-hidden="true"
          className="h-4 w-4 transition-transform duration-300 ease-out-soft group-hover/btn:translate-x-1"
          strokeWidth={2}
        />
      ) : null}
    </a>
  );
}
