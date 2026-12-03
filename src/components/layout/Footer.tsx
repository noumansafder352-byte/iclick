import { ArrowUp, Phone, ShieldCheck } from "lucide-react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { Wave } from "@/components/ui/Wave";
import { BUSINESS, SOCIAL_LINKS, type ExternalLink, type SocialNetwork } from "@/lib/constants";
import { FOOTER_NAV_ITEMS } from "@/lib/navigation";

const FOOTER_SERVICES = [
  "Prescription Delivery",
  "Care Home Services",
  "Weight Management",
  "Travel Clinic",
  "Earwax Microsuction",
] as const;

const IVORY = "#f6f6f1";
const linkClass = "text-muted transition-colors duration-300 hover:text-green-800";
const registerLink =
  "font-semibold text-green-900 underline decoration-gold/50 underline-offset-[3px] transition-colors hover:decoration-gold";

function FooterHeading({ children }: { children: string }) {
  return (
    <h2 className="flex items-center gap-3 font-serif text-[1.05rem] font-bold text-green-900">
      {children}
      <span aria-hidden="true" className="h-px w-8 bg-gold" />
    </h2>
  );
}

const socialClass =
  "grid h-10 w-10 xl:h-11 xl:w-11 place-items-center rounded-full border border-green-800/20 bg-white text-green-800 transition-[background-color,color,border-color,box-shadow,transform] duration-300";

/**
 * A social icon with a hover state but no link yet, at the owner's request.
 * To link one, render an <a> with link.href (target="_blank", rel="noopener noreferrer").
 */
function SocialButton({ link }: { link: ExternalLink & { network: SocialNetwork } }) {
  return (
    <button
      type="button"
      aria-label={link.label}
      className={`${socialClass} cursor-pointer hover:-translate-y-0.5 hover:border-green-800 hover:bg-green-800 hover:text-white hover:shadow-[0_10px_20px_-10px_rgba(4,42,32,0.6)]`}
    >
      <SocialIcon network={link.network} />
    </button>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative isolate text-ink" style={{ backgroundColor: IVORY }} aria-labelledby="footer-title">
      <Wave fill={IVORY} flip />
      <h2 id="footer-title" className="sr-only">
        IClick Pharmacy site information
      </h2>

      {/* Oversized tagline as a quiet watermark behind the columns. */}
      <p
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-24 -z-10 select-none overflow-hidden whitespace-nowrap text-center font-serif text-[clamp(4rem,11vw,10rem)] italic leading-none text-green-800/[0.045]"
      >
        Your Health Is Our Priority.
      </p>

      <Container className="pt-12 sm:pt-14 lg:pt-16">
        {/* Brand and call-to-action row */}
        <div className="flex flex-col gap-10 border-b border-gold/30 pb-12 lg:flex-row lg:items-end lg:justify-between lg:pb-14">
          <div className="max-w-[30rem]">
            <a href="#home" className="inline-block" aria-label="IClick Pharmacy, back to the top of the page">
              <Image src="/images/logo.svg" alt="IClick Pharmacy" width={4296} height={1144} className="h-12 w-auto" />
            </a>
            <p className="mt-6 font-serif text-[1.45rem] italic leading-snug text-green-900">{BUSINESS.tagline}</p>
            <p className="mt-3 text-[0.96875rem] leading-relaxed text-muted">
              Professional pharmacy services, convenient prescription delivery and personalised private healthcare.
            </p>
          </div>

          <a
            href={BUSINESS.phoneHref}
            className="group flex items-center gap-5 self-start rounded-full border border-green-800/15 bg-white py-3 pl-3 pr-8 shadow-[0_24px_50px_-30px_rgba(4,42,32,0.45)] transition-colors duration-300 hover:border-green-800/40 lg:self-auto"
          >
            <span className="grid h-14 w-14 place-items-center rounded-full bg-green-800 text-white transition-colors duration-300 group-hover:bg-green-900">
              <Phone className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
            </span>
            <span>
              <span className="block text-[0.8125rem] font-medium text-muted">Speak to our team</span>
              <span className="block font-serif text-[1.5rem] font-bold leading-tight text-green-900 sm:text-[1.7rem]">
                {BUSINESS.phoneDisplay}
              </span>
            </span>
          </a>
        </div>

        {/* Link columns */}
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 py-14 lg:grid-cols-12 lg:gap-x-10 lg:py-16">
          <nav aria-label="Footer" className="lg:col-span-2">
            <FooterHeading>Navigate</FooterHeading>
            <ul className="mt-5 space-y-3 text-[0.9375rem]">
              {FOOTER_NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className={linkClass}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <FooterHeading>Services</FooterHeading>
            <ul className="mt-5 space-y-3 text-[0.9375rem]">
              {FOOTER_SERVICES.map((service) => (
                <li key={service}>
                  <a href="#services" className={linkClass}>
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Regulatory details, presented as a quiet credential card. */}
          <div className="col-span-2 sm:col-span-1 lg:col-span-4">
            <FooterHeading>Regulated pharmacy</FooterHeading>
            <div className="mt-5 rounded-[20px] border border-gold/30 bg-white/70 p-5 text-[0.875rem] leading-relaxed text-muted">
              <div className="flex gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-gold" strokeWidth={1.6} aria-hidden="true" />
                <div className="space-y-2">
                  <p>
                    GPhC pharmacy registration:{" "}
                    <a href={BUSINESS.gphc.pharmacyRegisterUrl} target="_blank" rel="noopener noreferrer" className={registerLink}>
                      {BUSINESS.gphc.pharmacyNumber}
                      <span className="sr-only"> (opens the GPhC register in a new tab)</span>
                    </a>
                  </p>
                  <p>
                    Superintendent pharmacist: {BUSINESS.gphc.superintendent} (
                    <a href={BUSINESS.gphc.superintendentRegisterUrl} target="_blank" rel="noopener noreferrer" className={registerLink}>
                      {BUSINESS.gphc.superintendentNumber}
                      <span className="sr-only"> (opens the GPhC register in a new tab)</span>
                    </a>
                    )
                  </p>
                  <p>Operated by {BUSINESS.company}.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="col-span-2 sm:col-span-1 lg:col-span-3">
            <FooterHeading>Connect</FooterHeading>
            <p className="mt-5 text-[0.9375rem] text-muted">Follow us</p>
            <ul className="mt-4 flex flex-wrap gap-2 xl:gap-3">
              {SOCIAL_LINKS.map((link) => (
                <li key={link.network}>
                  <SocialButton link={link} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>

      {/* Bottom bar */}
      <div className="bg-green-950 text-white/60">
        <Container className="flex flex-col gap-5 py-6 text-[0.8125rem] sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} IClick Pharmacy &ndash; {BUSINESS.company}. All rights reserved.
          </p>
          <a
            href="#top"
            className="group inline-flex items-center gap-3 self-start text-white/70 transition-colors hover:text-white sm:self-auto"
          >
            Back to top
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-gold-light/50 text-gold-light transition-colors duration-300 group-hover:bg-gold-light group-hover:text-green-950">
              <ArrowUp className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </span>
          </a>
        </Container>
      </div>
    </footer>
  );
}
