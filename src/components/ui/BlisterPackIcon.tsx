import type { SVGProps } from "react";

/** Line icon of a medication blister pack (2 × 3 pockets), drawn to match Lucide's style. */
export function BlisterPackIcon({ strokeWidth = 1.5, ...props }: SVGProps<SVGSVGElement> & { strokeWidth?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect x="5" y="2.5" width="14" height="19" rx="2.5" />
      <rect x="7.75" y="5.5" width="3" height="3" rx="1.5" />
      <rect x="13.25" y="5.5" width="3" height="3" rx="1.5" />
      <rect x="7.75" y="10.5" width="3" height="3" rx="1.5" />
      <rect x="13.25" y="10.5" width="3" height="3" rx="1.5" />
      <rect x="7.75" y="15.5" width="3" height="3" rx="1.5" />
      <rect x="13.25" y="15.5" width="3" height="3" rx="1.5" />
    </svg>
  );
}
