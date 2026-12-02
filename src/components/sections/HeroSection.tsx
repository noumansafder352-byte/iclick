import { UserRound } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Enter } from "@/components/ui/Reveal";
import { REGISTER_ANCHOR } from "@/lib/navigation";

const PHOTO_ALT =
  "Three smiling pharmacists in IClick Pharmacy white coats stand behind a marble counter in a bright pharmacy, with shelves of medicines and a green cross sign behind them";

export function HeroSection() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#ffffff_14%,#f5f6f2_100%)]"
    >
      <Container className="relative z-10 pb-14 pt-[7rem] sm:pb-16 sm:pt-[8rem] lg:flex lg:min-h-[clamp(40rem,100svh,54rem)] lg:items-center lg:pb-[9.5rem] lg:pt-[7.5rem]">
        <div className="lg:w-[55%] xl:w-[52%]">
          <Enter>
            <Eyebrow>Your health, our priority</Eyebrow>
          </Enter>

          <Enter delay={0.08}>
            <h1
              id="hero-title"
              className="mt-6 font-serif text-[2.15rem] leading-[1.14] tracking-[-0.015em] text-green-900 sm:text-[2.75rem] lg:text-[2.3rem] xl:text-[2.85rem] 2xl:text-[3.1rem]"
            >
              <span className="block text-balance font-bold lg:whitespace-nowrap">Your Health Comes First.</span>
              <span className="mt-1 block text-balance font-normal italic text-green-800 lg:whitespace-nowrap">
                Your Pharmacy Comes Closer.
              </span>
            </h1>
          </Enter>

          <Enter delay={0.18}>
            <div className="mt-7 max-w-[35rem] space-y-4">
              <p className="text-pretty text-[0.96875rem] leading-[1.7] text-muted">
                Get your NHS prescriptions delivered directly to your door, with professional pharmacy care and
                private clinic services you can trust.
              </p>
              <p className="text-pretty text-[0.96875rem] leading-[1.7] text-muted">
                At IClick Pharmacy, we make managing your health easier through convenient prescription services,
                personalised support and accessible private healthcare.
              </p>
            </div>
          </Enter>

          <Enter delay={0.28}>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:flex-wrap lg:gap-3 xl:gap-4">
              <Button
                href={`#${REGISTER_ANCHOR}`}
                variant="deep"
                shape="soft"
                icon={<UserRound className="h-5 w-5" strokeWidth={1.75} />}
                arrow
                block
                className="lg:px-5 xl:px-6"
              >
                Connect Now
              </Button>
              <Button href="#services" variant="outline-strong" shape="soft" arrow block className="lg:px-5 xl:px-6">
                Explore Our Services
              </Button>
            </div>
          </Enter>

        </div>
      </Container>

      <FullBackground />

      <HeroWaves />
    </section>
  );
}

/* Full-background variant: the photograph behind everything, veiled on the left so the text stays legible. */
function FullBackground() {
  return (
    <div className="absolute inset-0 -z-10">
      {/* On large screens the photograph starts a third of the way across, so the team stands clear of the text. */}
      <div className="absolute inset-0 lg:left-[45%] xl:left-[36%] 2xl:left-[30%]">
        <Image src="/images/hero-pharmacy.jpg" alt={PHOTO_ALT} fill preload sizes="(min-width: 1024px) 70vw, 100vw" className="object-cover object-[78%_50%] lg:object-[85%_40%]" />
      </div>
      {/* Small screens: an even veil. Large screens: white on the left fading out across the photo's edge. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-white/85 lg:bg-transparent lg:bg-[linear-gradient(90deg,#fff_0%,#fff_45%,rgba(255,255,255,0.6)_50%,rgba(255,255,255,0)_56%)] xl:bg-[linear-gradient(90deg,#fff_0%,#fff_40%,rgba(255,255,255,0.8)_46%,rgba(255,255,255,0.25)_53%,rgba(255,255,255,0)_60%)] 2xl:bg-[linear-gradient(90deg,#fff_0%,#fff_34%,rgba(255,255,255,0.88)_43%,rgba(255,255,255,0.3)_52%,rgba(255,255,255,0)_60%)]"
      />
      {/* Light band behind the header so the logo and links stay crisp. */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-white/90 to-transparent" />
    </div>
  );
}

/*
  Bottom edge. The next section's background (#f6f6f1, see WhyIClickSection) rises into
  the hero as one smooth wave across the full width, so the two sections join seamlessly.
  A brand-green ribbon, trimmed with gold, grows out of that wave and sweeps up to the right.
*/
const GROUND = "M0,92 C220,64 470,70 720,100 C960,128 1210,122 1440,84";
const RIBBON_TOP = "M720,100 C960,94 1210,58 1440,8";

function HeroWaves() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -bottom-px z-20 h-[4.5rem] sm:h-[6rem] lg:h-[8.5rem]">
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1440 140" preserveAspectRatio="none">
        {/* Green ribbon: its top sweeps up to the right; its bottom follows the ground wave back. */}
        <path d={`${RIBBON_TOP} L1440,84 C1210,122 960,128 720,100 Z`} fill="var(--color-green-800)" />
        <path d={RIBBON_TOP} fill="none" stroke="var(--color-gold)" strokeWidth="3" vectorEffect="non-scaling-stroke" />
        {/* Ground: the next section's colour, closing the hero with a smooth curve. */}
        <path d={`${GROUND} L1440,141 L0,141 Z`} fill="#f6f6f1" />
      </svg>
      {/* Faint cross watermark set into the widest part of the ribbon. */}
      <svg className="absolute bottom-[42%] right-[2.5%] hidden h-[38%] lg:block" viewBox="0 0 100 100">
        <path d="M35,0 H65 V35 H100 V65 H65 V100 H35 V65 H0 V35 H35 Z" fill="white" fillOpacity="0.07" />
      </svg>
    </div>
  );
}
