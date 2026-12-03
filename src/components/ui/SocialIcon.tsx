import type { SocialNetwork } from "@/lib/constants";

/** Simple brand glyphs (Lucide no longer ships brand icons), drawn on a 24 × 24 grid. */
export function SocialIcon({ network, className = "h-5 w-5" }: { network: SocialNetwork; className?: string }) {
  switch (network) {
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
          <path d="M13.5 21v-7.5H16l.5-3.25h-3V8.2c0-.94.3-1.6 1.65-1.6h1.75V3.7c-.3-.04-1.35-.13-2.55-.13-2.5 0-4.2 1.53-4.2 4.33v2.35H7.4v3.25h2.75V21z" />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
          <circle cx="5.6" cy="5.6" r="1.95" />
          <rect x="4" y="9" width="3.2" height="11" rx="0.4" />
          <path d="M10 9h3.05v1.55c.55-.95 1.75-1.85 3.55-1.85 3.05 0 3.9 1.95 3.9 4.75V20h-3.2v-5.55c0-1.45-.35-2.6-1.8-2.6-1.5 0-2.3 1.1-2.3 2.6V20H10z" />
        </svg>
      );
    case "tiktok":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
          <path d="M16.6 5.8A4.3 4.3 0 0 1 15.55 3h-3.1v12.35a2.6 2.6 0 1 1-2.6-2.6c.28 0 .55.04.8.12V9.7a5.75 5.75 0 1 0 4.95 5.68V9.1a7.35 7.35 0 0 0 4.3 1.38V7.4a4.3 4.3 0 0 1-3.3-1.6z" />
        </svg>
      );
  }
}
