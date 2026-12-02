interface WaveProps {
  /** Fill colour of the section the wave leads into. */
  fill: string;
  /** Mirror the curve so it rises to the left instead of the right. */
  flip?: boolean;
  className?: string;
}

/**
 * Curved top edge in the hero's style: the section colour rises in a sweep,
 * trimmed with a gold line. Place inside a `relative` section; it sits
 * directly above the section's top edge.
 */
export function Wave({ fill, flip = false, className = "" }: WaveProps) {
  const curve = "M0,120 C320,118 640,104 940,72 C1140,50 1300,28 1440,8";
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute inset-x-0 bottom-[calc(100%-1px)] h-[3rem] w-full sm:h-[4.5rem] lg:h-[6.5rem] ${
        flip ? "-scale-x-100" : ""
      } ${className}`}
    >
      <path d={`${curve} L1440,120 L0,120 Z`} fill={fill} />
      <path d={curve} fill="none" stroke="var(--color-gold)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
