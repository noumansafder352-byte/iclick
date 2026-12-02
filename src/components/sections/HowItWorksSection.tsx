import { Phone, PhoneCall, Send, Truck, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { DrawLine, Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Wave } from "@/components/ui/Wave";
import { BUSINESS, STEPS } from "@/lib/constants";
import { REGISTER_ANCHOR } from "@/lib/navigation";

const STEP_ICONS: readonly LucideIcon[] = [Send, PhoneCall, Truck];
const CROSS = "M35,0 H65 V35 H100 V65 H65 V100 H35 V65 H0 V35 H35 Z";

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-title"
      className="relative isolate bg-green-900 pb-24 pt-20 text-white sm:pb-28 sm:pt-24 lg:pb-32 lg:pt-28"
    >
      <Wave fill="var(--color-green-900)" />

      {/* Soft gold glow and a faint cross, so the deep green has depth. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,rgba(208,177,106,0.14)_0%,rgba(208,177,106,0)_65%)]" />
        <div className="absolute -bottom-48 -right-32 h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle,rgba(7,81,60,0.9)_0%,rgba(7,81,60,0)_70%)]" />
        <svg viewBox="0 0 100 100" className="absolute right-[6%] top-16 hidden h-40 w-40 text-white/[0.035] lg:block">
          <path d={CROSS} fill="currentColor" />
        </svg>
      </div>

      <Container>
        <Reveal className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            id="how-title"
            eyebrow="How it works"
            title="Getting Your Prescriptions"
            accent="Is Simple."
            tone="light"
            className="lg:col-span-7"
          />
          <p className="max-w-[30rem] text-pretty text-[1.0625rem] leading-[1.75] text-white/75 lg:col-span-4 lg:col-start-9">
            We&apos;ve made joining our pharmacy delivery service straightforward, so you can spend less time worrying
            about collecting medication.
          </p>
        </Reveal>

        {/* A quiet timeline: one gold line, three numbered markers. */}
        <div className="relative mt-14 lg:mt-20">
          <DrawLine className="absolute left-6 right-0 top-[1.375rem] hidden h-px bg-[linear-gradient(90deg,rgba(208,177,106,0.5),rgba(208,177,106,0.15))] lg:block" />

          <Stagger as="ol" step={0.18} className="relative grid gap-11 lg:grid-cols-3 lg:gap-12">
            {STEPS.map((step, index) => {
              const Icon = STEP_ICONS[index];
              return (
                <StaggerItem as="li" key={step.number} className="relative pl-[4.5rem] lg:pl-0 lg:pt-[4.25rem]">
                  {/* Small screens: a line segment down to the next marker. */}
                  {index < STEPS.length - 1 ? (
                    <span aria-hidden="true" className="absolute -bottom-11 left-[1.375rem] top-11 w-px bg-gold-light/35 lg:hidden" />
                  ) : null}
                  <span className="absolute left-0 top-0 grid h-11 w-11 place-items-center rounded-full border border-gold-light/60 bg-green-900 text-gold-light">
                    <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <h3 className="pt-2 font-serif text-[1.3rem] font-bold leading-[1.3] text-white lg:pt-0">
                    <span className="sr-only">Step {Number(step.number)}: </span>
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-[22rem] text-pretty text-[0.96875rem] leading-[1.7] text-white/70">{step.description}</p>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>

        {/* Call to action */}
        <Reveal className="mt-14 lg:mt-20">
          <div className="relative flex flex-col gap-8 overflow-hidden rounded-[26px] border border-gold-light/35 bg-green-950/50 px-7 py-9 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:px-14 lg:py-11">
            <div>
              <p className="font-serif text-[1.5rem] leading-[1.3] text-white sm:text-[1.8rem]">
                <span className="font-bold">Ready to join?</span>{" "}
                <span className="italic text-gold-light">We&apos;ll take it from there.</span>
              </p>
              <p className="mt-2 text-[0.96875rem] leading-[1.65] text-white/70">
                Send us your basic details, or call us and our team will help you get set up.
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <Button href={`#${REGISTER_ANCHOR}`} variant="gold" arrow block>
                Get Started Today
              </Button>
              <Button
                href={BUSINESS.phoneHref}
                variant="outline-light"
                icon={<Phone className="h-4 w-4" strokeWidth={1.75} />}
                block
              >
                {BUSINESS.phoneDisplay}
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
