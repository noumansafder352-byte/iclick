import Image from "next/image";

interface FramedImageProps {
  src: string;
  alt: string;
  /** Responsive sizes hint for the browser. */
  sizes: string;
  /** Sizing and aspect classes for the frame, e.g. "aspect-[4/5]". */
  className?: string;
  /** Which top corner carries the sweeping curve and gold arc. */
  curve?: "left" | "right";
  /** CSS object-position for cropping, e.g. "60% 40%". */
  position?: string;
  /** Preload above-the-fold images; everything else lazy-loads. */
  preload?: boolean;
}

/**
 * Photograph framed in the hero's language: one sweeping curved corner,
 * traced just outside by a gold arc that fades along the edges.
 */
export function FramedImage({ src, alt, sizes, className = "", curve = "left", position = "50% 50%", preload = false }: FramedImageProps) {
  const left = curve === "left";
  const radius = left ? "rounded-tl-[46%_24%]" : "rounded-tr-[46%_24%]";

  return (
    <div className={`group relative ${className}`}>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -top-3 h-full w-full border-t-[1.5px] border-gold ${
          left
            ? `-left-3 border-l-[1.5px] ${radius} [mask-image:linear-gradient(135deg,#000_22%,transparent_58%)]`
            : `-right-3 border-r-[1.5px] ${radius} [mask-image:linear-gradient(225deg,#000_22%,transparent_58%)]`
        }`}
      />
      <div className={`absolute inset-0 overflow-hidden bg-green-100 ${radius}`}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          preload={preload}
          className="object-cover transition-transform duration-[1200ms] ease-out-soft group-hover:scale-[1.03]"
          style={{ objectPosition: position }}
        />
      </div>
    </div>
  );
}
