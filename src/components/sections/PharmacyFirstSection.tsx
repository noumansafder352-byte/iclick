import { Check, Info, Phone, Stethoscope } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { FramedImage } from "@/components/ui/FramedImage";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BUSINESS, PHARMACY_FIRST_CONDITIONS } from "@/lib/constants";

export function PharmacyFirstSection() {
  return (
    <section id="pharmacy-first" aria-labelledby="pf-title" className="bg-[#f5f6f2] py-24 sm:py-28 lg:py-32">
      <Container className="grid gap-14 lg:grid-cols-12 lg:items-stretch lg:gap-x-10">
        {/* On large screens the photograph stretches to the height of the text column. */}
        <Reveal className="lg:col-span-5 lg:pt-3">
          <FramedImage
            src="/images/pharmacist-consultation.jpg"
            alt="A clinician in a white coat checks a smiling patient's breathing with a stethoscope during a consultation"
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[32rem]"
            position="58% 50%"
          />
        </Reveal>

        <div className="lg:col-span-6 lg:col-start-7">
          <Reveal>
            <SectionHeading
              id="pf-title"
              size="md"
              eyebrow="Pharmacy First"
              title="Need Help With a"
              accent="Common Health Concern?"
              description="You may not always need to visit your GP for support with common health conditions. Our pharmacy team can advise you on available pharmacy services and appropriate next steps."
            />
          </Reveal>

          <Reveal className="mt-9">
            <h3 className="flex items-center gap-3 font-serif text-[1.15rem] font-bold leading-[1.3] text-green-900 sm:text-[1.2rem]">
              <Stethoscope className="h-5 w-5 shrink-0 text-gold" strokeWidth={1.6} aria-hidden="true" />
              Common conditions you can ask us about
            </h3>
          </Reveal>

          <Stagger as="ul" className="mt-5 flex flex-wrap gap-2.5 sm:grid sm:grid-cols-2">
            {PHARMACY_FIRST_CONDITIONS.map((condition) => (
              <StaggerItem
                as="li"
                key={condition}
                className="flex items-center gap-3 rounded-full border border-[#dfe3d8] bg-white/70 py-2 pl-2 pr-4 text-[0.9375rem] font-medium text-green-900"
              >
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-green-800 text-white">
                  <Check className="h-3 w-3" strokeWidth={2.75} aria-hidden="true" />
                </span>
                {condition}
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal className="mt-6 flex gap-3 text-[0.875rem] leading-relaxed text-muted">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-ink" strokeWidth={1.75} aria-hidden="true" />
            <p>
              Not every condition can be treated at the pharmacy. What&apos;s suitable depends on your symptoms and
              circumstances, and our team will tell you if you should see your GP or another service instead.{" "}
              <strong className="font-semibold text-green-900">In an emergency, call 999.</strong>
            </p>
          </Reveal>

          <Reveal className="mt-9 flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-start xl:flex-row">
            <Button href={BUSINESS.phoneHref} icon={<Phone className="h-4 w-4" strokeWidth={1.75} />} arrow block>
              Speak to Our Pharmacy Team
            </Button>
            <Button href="#contact" variant="outline" block>
              Send Us a Question
            </Button>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
