import { Building2, HeartHandshake, Truck, type LucideIcon } from "lucide-react";
import Image from "next/image";
import type { ComponentType, SVGProps } from "react";
import { BlisterPackIcon } from "@/components/ui/BlisterPackIcon";
import { Container } from "@/components/ui/Container";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BENEFITS, type Benefit } from "@/lib/constants";

type IconComponent = LucideIcon | ComponentType<SVGProps<SVGSVGElement> & { strokeWidth?: number }>;

const ICONS: Record<Benefit["icon"], IconComponent> = {
  truck: Truck,
  building: Building2,
  heart: HeartHandshake,
  pack: BlisterPackIcon,
};

/*
  Gold wave along the top of the photograph, in the image's own 600 × 418
  coordinate space (the photo asset is cut along this same line).
*/
const PHOTO_CURVE =
  "M-10,68 C-8.3,68.7 -8.3,68.3 0,72 C8.3,75.7 25,83 40,90 C55,97 73.3,107 90,114 C106.7,121 125.8,127.8 140,132 C154.2,136.2 163.3,138.2 175,139 C186.7,139.8 195.8,139 210,137 C224.2,135 243.3,129.5 260,127 C276.7,124.5 293.3,122.2 310,122 C326.7,121.8 343.3,122.2 360,126 C376.7,129.8 395,136.8 410,145 C425,153.2 438.3,164.2 450,175 C461.7,185.8 470,195.8 480,210 C490,224.2 500,241.7 510,260 C520,278.3 530.8,300 540,320 C549.2,340 557.5,362 565,380 C572.5,398 580.8,418 585,428";

export function WhyIClickSection() {
  return (
    <section
      id="why-iclick"
      aria-labelledby="why-title"
      className="relative overflow-hidden bg-[#f6f6f1] lg:min-h-[50rem] xl:min-h-[52rem]"
    >
      <LeafDecoration />

      <Container className="relative grid gap-14 pt-24 sm:pt-28 lg:grid-cols-12 lg:gap-x-10 lg:pb-28 lg:pt-28">
        <Reveal className="lg:col-span-5">
          <SectionHeading
            id="why-title"
            eyebrow="Why IClick"
            title="Pharmacy Care"
            accent="Made Simple."
            description="Whether you need regular medication or support managing a loved one's prescriptions, we're here to help."
          />
        </Reveal>

        <Stagger as="ul" className="grid sm:grid-cols-2 lg:col-span-7 lg:pl-4 xl:pl-10">
          {BENEFITS.map((benefit, index) => {
            const Icon = ICONS[benefit.icon];
            const rightColumn = index % 2 === 1;
            const secondRow = index >= 2;
            return (
              <StaggerItem
                as="li"
                key={benefit.title}
                className={[
                  "group relative py-8 sm:py-10",
                  rightColumn ? "sm:pl-10" : "sm:pr-10",
                  // Thin dividers that stop short of each other, as in the design.
                  rightColumn ? "sm:before:absolute sm:before:inset-y-8 sm:before:left-0 sm:before:w-px sm:before:bg-[#e3e5dc]" : "",
                  index > 0 ? "border-t border-[#e3e5dc] sm:border-t-0" : "",
                  secondRow
                    ? `sm:after:absolute sm:after:top-0 sm:after:h-px sm:after:bg-[#e3e5dc] ${
                        rightColumn ? "sm:after:left-10 sm:after:right-0" : "sm:after:left-0 sm:after:right-10"
                      }`
                    : "",
                ].join(" ")}
              >
                <span className="grid h-16 w-16 place-items-center rounded-2xl border border-[#e3e6d6] bg-[#eef0e3] shadow-[0_8px_20px_-14px_rgba(6,61,46,0.35)] transition-transform duration-500 ease-out-soft group-hover:-translate-y-0.5">
                  <Icon className="h-8 w-8 text-green-800" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <h3 className="mt-6 text-balance font-serif text-[1.3rem] font-bold leading-[1.18] text-green-900 xl:text-[1.4rem]">
                  {benefit.title}
                </h3>
                <p className="mt-3 max-w-[17rem] text-[0.96875rem] leading-[1.6] text-muted">{benefit.description}</p>
              </StaggerItem>
            );
          })}
        </Stagger>
      </Container>

      {/* Photograph under a gold wave: after the benefits on small screens, anchored bottom-left on large screens. */}
      <div className="relative mt-6 aspect-[600/418] w-full max-w-xl lg:absolute lg:bottom-0 lg:left-0 lg:mt-0 lg:w-[45vw] lg:max-w-[48rem] xl:w-[46vw]">
        <Reveal className="absolute inset-0" y={24}>
          <Image
            src="/images/why-iclick-mortar.webp"
            alt="A white mortar and pestle with a green cross beside amber medicine bottles and a potted plant on a marble pharmacy counter"
            fill
            sizes="(min-width: 1024px) 46vw, 100vw"
            className="object-cover"
          />
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
            viewBox="0 0 600 418"
            preserveAspectRatio="none"
            overflow="visible"
          >
            <defs>
              <linearGradient id="why-gold" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#c9a35a" />
                <stop offset="0.5" stopColor="#dcbc77" />
                <stop offset="1" stopColor="#b18b43" />
              </linearGradient>
            </defs>
            <path d={PHOTO_CURVE} fill="none" stroke="url(#why-gold)" strokeWidth="7" strokeLinecap="round" />
          </svg>
        </Reveal>
      </div>
    </section>
  );
}

/* Two pale leaves in the top-right corner, echoing the leaf in the logo. */
function LeafDecoration() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 260 180"
      className="pointer-events-none absolute -right-6 -top-4 hidden w-[17rem] text-[#e7eadc] md:block lg:w-[20rem]"
    >
      <path d="M40 170 C40 90 100 20 210 6 C214 90 150 160 40 170 Z" fill="currentColor" opacity="0.75" />
      <path d="M40 170 C95 120 150 70 210 6" fill="none" stroke="#f6f6f1" strokeWidth="2" opacity="0.8" />
      <path d="M150 178 C160 120 205 70 262 58 C262 120 220 170 150 178 Z" fill="currentColor" opacity="0.55" />
    </svg>
  );
}
