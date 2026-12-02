import { Clock, MapPin, Phone, ShieldCheck, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Wave } from "@/components/ui/Wave";
import { BUSINESS } from "@/lib/constants";
import { REGISTER_ANCHOR } from "@/lib/navigation";
import { ContactForm } from "./ContactForm";

export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative isolate bg-green-900 text-white">
      <Wave fill="var(--color-green-900)" />

      {/* Soft gold glow, matching How It Works. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-48 top-0 h-[38rem] w-[38rem] rounded-full bg-[radial-gradient(circle,rgba(208,177,106,0.12)_0%,rgba(208,177,106,0)_65%)]" />
      </div>

      <Container className="grid gap-14 pb-24 pt-14 sm:pb-28 sm:pt-16 lg:grid-cols-12 lg:gap-x-12 lg:pb-32 lg:pt-16">
        <div className="lg:col-span-5">
          <Reveal>
            <SectionHeading
              id="contact-title"
              tone="light"
              eyebrow="Get in touch"
              title="Let's Make Healthcare"
              accent="Easier for You."
              description="Whether you need prescription delivery or want to explore our private clinic services, our friendly team is here to help."
            />
          </Reveal>

          <Stagger as="ul" className="mt-12 space-y-3">
            <ContactRow icon={Phone} label="Call our team">
              <a
                href={BUSINESS.phoneHref}
                className="font-serif text-[1.6rem] font-bold leading-tight text-gold-light underline-offset-4 hover:underline sm:text-[1.85rem]"
              >
                {BUSINESS.phoneDisplay}
              </a>
            </ContactRow>
            <ContactRow icon={Clock} label="Response time">
              Within 24 hours, excluding weekends and bank holidays.
            </ContactRow>
            <ContactRow icon={MapPin} label="Where we help">
              {BUSINESS.region}, with nationwide delivery for care homes.
            </ContactRow>
          </Stagger>

          <Reveal className="mt-8 flex items-start gap-3 text-[0.875rem] leading-relaxed text-white/60">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" strokeWidth={1.75} aria-hidden="true" />
            <p>
              GPhC registered pharmacy {BUSINESS.gphc.pharmacyNumber}. Superintendent pharmacist{" "}
              {BUSINESS.gphc.superintendent} ({BUSINESS.gphc.superintendentNumber}).
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:col-span-7">
          <div
            id={REGISTER_ANCHOR}
            data-anchor=""
            className="relative overflow-hidden rounded-[28px] bg-white p-6 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.65)] sm:p-10 lg:p-12"
          >
            {/* Gold arc in the top-right corner, echoing the hero frame. */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 hidden h-48 w-48 rounded-full border border-gold/40 sm:block"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 hidden h-32 w-32 rounded-full bg-[#eef0e3] sm:block"
            />
            <div className="relative">
              <ContactForm />
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

function ContactRow({ icon: Icon, label, children }: { icon: LucideIcon; label: string; children: ReactNode }) {
  return (
    <StaggerItem
      as="li"
      className="flex items-center gap-5 rounded-[20px] border border-white/10 bg-white/[0.04] p-5 sm:p-6"
    >
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-gold-light/50 text-gold-light">
        <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
      </span>
      <div>
        <p className="text-[0.8125rem] font-medium text-white/55">{label}</p>
        <div className="mt-1 text-[0.98rem] leading-relaxed text-white/90">{children}</div>
      </div>
    </StaggerItem>
  );
}
