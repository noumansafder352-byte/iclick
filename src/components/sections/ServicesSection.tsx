import {
  ArrowUpRight,
  Check,
  Ear,
  Mars,
  Phone,
  Plane,
  Scale,
  Sparkles,
  Stethoscope,
  Syringe,
  Venus,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BUSINESS, CLINIC_SERVICES, NHS_SERVICES, type ClinicService } from "@/lib/constants";

const CLINIC_ICONS: Record<ClinicService["icon"], LucideIcon> = {
  scale: Scale,
  mars: Mars,
  venus: Venus,
  plane: Plane,
  ear: Ear,
  sparkles: Sparkles,
  syringe: Syringe,
  stethoscope: Stethoscope,
};

const CROSS = "M35,0 H65 V35 H100 V65 H65 V100 H35 V65 H0 V35 H35 Z";

export function ServicesSection() {
  return (
    <section id="services" aria-labelledby="services-title" className="bg-white">
      {/* Introduction */}
      <Container className="pb-14 pt-24 sm:pb-16 sm:pt-28 lg:pb-20 lg:pt-32">
        <Reveal className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            id="services-title"
            eyebrow="Our services"
            title="Healthcare Services"
            accent="for Every Stage of Life."
            className="lg:col-span-7"
          />
          <p className="max-w-[30rem] text-pretty text-[1.0625rem] leading-[1.75] text-muted lg:col-span-4 lg:col-start-9">
            From everyday pharmacy needs to specialised private clinic treatments, we&apos;re here to support your
            health and wellbeing.
          </p>
        </Reveal>
      </Container>

      {/* The NHS panel straddles the change from white to the clinic's paper background. */}
      <div className="bg-[linear-gradient(180deg,#ffffff_0%,#ffffff_50%,var(--color-paper)_50%)]">
        <Container>
          <NhsServices />
        </Container>
      </div>

      <PrivateClinic />
    </section>
  );
}

/* A. NHS pharmacy services: one deep-green panel, photograph cut along a gold wave. */
function NhsServices() {
  return (
    <Reveal>
      <div className="relative isolate grid overflow-hidden rounded-[28px] bg-green-800 text-white shadow-[0_40px_80px_-48px_rgba(4,42,32,0.75)] lg:grid-cols-12 lg:rounded-[36px]">
        {/* Photograph */}
        <div className="relative aspect-[4/3] sm:aspect-[16/9] lg:col-span-5 lg:aspect-auto lg:min-h-[34rem]">
          <Image
            src="/images/nhs-pharmacy-care.jpg"
            alt="A smiling pharmacist talks an older woman in glasses through a box of medicine beside the pharmacy shelves"
            fill
            sizes="(min-width: 1024px) 42vw, 100vw"
            className="object-cover object-[30%_40%] lg:object-[3%_40%]"
          />
          {/* Wave edge: along the bottom on small screens, down the right-hand side on large screens. */}
          <svg
            aria-hidden="true"
            className="absolute inset-x-0 -bottom-px h-14 w-full sm:h-20 lg:hidden"
            viewBox="0 0 100 20"
            preserveAspectRatio="none"
          >
            <path d="M0,10 C30,22 62,0 100,9 L100,21 L0,21 Z" fill="var(--color-green-800)" />
            <path d="M0,10 C30,22 62,0 100,9" fill="none" stroke="var(--color-gold-light)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
          </svg>
          <svg
            aria-hidden="true"
            className="absolute inset-y-0 -right-px hidden h-full w-[22%] lg:block"
            viewBox="0 0 20 100"
            preserveAspectRatio="none"
          >
            <path d="M12,0 C-2,30 22,62 8,100 L21,100 L21,0 Z" fill="var(--color-green-800)" />
            <path d="M12,0 C-2,30 22,62 8,100" fill="none" stroke="var(--color-gold-light)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
          </svg>
        </div>

        {/* Content */}
        <div className="relative px-6 pb-10 pt-4 sm:px-12 sm:pb-14 lg:col-span-7 lg:py-16 lg:pl-8 lg:pr-14 xl:py-20 xl:pr-20">
          <svg aria-hidden="true" viewBox="0 0 100 100" className="absolute right-8 top-8 -z-10 h-24 w-24 text-white/[0.05] lg:right-12 lg:top-12 lg:h-32 lg:w-32">
            <path d={CROSS} fill="currentColor" />
          </svg>

          <p className="text-[0.8125rem] font-semibold uppercase tracking-[0.16em] text-gold-light">NHS pharmacy</p>
          <h3 className="mt-4 font-serif text-[1.85rem] font-bold leading-[1.18] sm:text-[2.25rem]">NHS Pharmacy Services</h3>
          <p className="mt-4 max-w-[30rem] font-serif text-[1.15rem] italic leading-[1.55] text-gold-light sm:text-[1.3rem]">
            Have your eligible NHS prescriptions delivered free, directly to your door.
          </p>

          <Stagger as="ul" className="mt-9 grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {NHS_SERVICES.map((service) => (
              <StaggerItem as="li" key={service} className="flex items-start gap-3.5 text-[0.98rem] leading-[1.5] text-white/90">
                <span className="mt-px grid h-6 w-6 shrink-0 place-items-center rounded-full border border-gold-light/60 bg-white/[0.06]">
                  <Check className="h-3.5 w-3.5 text-gold-light" strokeWidth={2.25} aria-hidden="true" />
                </span>
                {service}
              </StaggerItem>
            ))}
          </Stagger>

          <div className="mt-10 flex flex-col gap-3 border-t border-white/15 pt-8 sm:flex-row">
            <Button href="#how-it-works" variant="gold" arrow block>
              Explore Pharmacy Services
            </Button>
            <Button href={BUSINESS.phoneHref} variant="outline-light" icon={<Phone className="h-4 w-4" strokeWidth={1.75} />} block>
              {BUSINESS.phoneDisplay}
            </Button>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

/* B. Private clinic: a treatment menu around a consultation photograph. */
function PrivateClinic() {
  return (
    <div className="bg-paper pb-24 pt-20 sm:pb-28 sm:pt-24 lg:pb-32 lg:pt-28">
      <Container>
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h3 className="font-serif text-[1.85rem] leading-[1.18] text-green-900 sm:text-[2.25rem] lg:col-span-6">
            <span className="block font-bold">Private Clinic</span>
            <span className="block italic text-green-800">Services</span>
          </h3>
          <p className="max-w-[30rem] text-pretty text-[1rem] leading-[1.75] text-muted lg:col-span-5 lg:col-start-8">
            Confidential, personalised support across a range of private treatments. Ask us about the availability and
            suitability of any service before you book.
          </p>
        </Reveal>

        <Stagger as="ul" className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:gap-5 xl:grid-cols-4">
          <ConsultationCard />
          {CLINIC_SERVICES.map((service) => (
            <StaggerItem as="li" key={service.title} className="flex">
              <TreatmentTile service={service} />
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </div>
  );
}

function TreatmentTile({ service }: { service: ClinicService }) {
  const Icon = CLINIC_ICONS[service.icon];
  return (
    <a
      href="#contact"
      className="group relative flex w-full flex-col overflow-hidden rounded-[22px] border border-line bg-white p-6 transition-[background-color,border-color,box-shadow] duration-500 ease-out-soft hover:border-green-900 hover:bg-green-900 hover:shadow-[0_30px_60px_-36px_rgba(4,42,32,0.8)] sm:p-7"
    >
      {/* Gold corner arc that appears on hover. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full border border-gold-light/0 transition-colors duration-500 group-hover:border-gold-light/50"
      />
      <div className="flex items-start justify-between">
        <span className="grid h-14 w-14 place-items-center rounded-full border border-[#e3e6d6] bg-[#eef0e3] text-green-800 transition-colors duration-500 group-hover:border-white/15 group-hover:bg-white/[0.08] group-hover:text-gold-light">
          <Icon className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
        </span>
        <ArrowUpRight
          aria-hidden="true"
          className="h-5 w-5 text-gold transition-[color,transform] duration-500 ease-out-soft group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold-light"
          strokeWidth={1.75}
        />
      </div>
      <h4 className="mt-5 font-serif sm:mt-8 text-[1.2rem] font-bold leading-[1.25] text-green-900 transition-colors duration-500 group-hover:text-white">
        {service.title}
      </h4>
      <p className="mt-2 text-[0.9375rem] leading-[1.6] text-muted transition-colors duration-500 group-hover:text-white/75">
        {service.description}
      </p>
      <span className="mt-auto pt-4 text-[0.8125rem] sm:pt-6 font-semibold tracking-[0.02em] text-green-800 transition-colors duration-500 group-hover:text-gold-light">
        Ask about this service
      </span>
    </a>
  );
}

/* Large photograph tile with the clinic's guidance and contact actions. */
function ConsultationCard() {
  return (
    <StaggerItem
      as="li"
      className="relative isolate flex flex-col overflow-hidden rounded-[22px] bg-green-950 sm:col-span-2 xl:row-span-2"
    >
      {/* Below xl the photograph sits above the text; on xl it fills the card behind it. */}
      <div className="relative -z-10 aspect-[16/10] w-full xl:absolute xl:inset-0 xl:aspect-auto">
        <Image
          src="/images/private-clinic.jpg"
          alt="A clinician in scrubs talks through information on a tablet with a smiling patient in a calm consultation room"
          fill
          sizes="(min-width: 1280px) 46vw, 100vw"
          className="object-cover object-[50%_35%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,42,32,0)_60%,rgba(4,42,32,1)_100%)] xl:bg-[linear-gradient(180deg,rgba(4,42,32,0)_30%,rgba(4,42,32,0.6)_60%,rgba(4,42,32,0.95)_100%)]"
        />
      </div>
      {/* Offset gold arch, echoing the hero's curved frame. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-[16px] rounded-tl-[46%_30%] border border-gold-light/45 sm:inset-5"
      />
      <div className="mt-auto px-7 pb-8 pt-2 sm:px-10 sm:pb-10 xl:pt-10">
        <p className="max-w-[30rem] font-serif text-[1.45rem] italic leading-[1.35] text-white sm:text-[1.7rem]">
          Not sure which service is right for you?
        </p>
        <p className="mt-3 max-w-[26rem] text-[0.96875rem] leading-[1.65] text-white/80">
          Our team can talk you through your options in confidence.
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <Button href="#contact" variant="gold" arrow block>
            Ask About a Service
          </Button>
          <Button href={BUSINESS.phoneHref} variant="outline-light" icon={<Phone className="h-4 w-4" strokeWidth={1.75} />} block>
            {BUSINESS.phoneDisplay}
          </Button>
        </div>
      </div>
    </StaggerItem>
  );
}
