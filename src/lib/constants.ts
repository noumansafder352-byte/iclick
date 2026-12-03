/**
 * Business facts used across the site.
 * Only details supplied in the brief or published on the current
 * iclickpharmacy.co.uk site are recorded here. Do not add an address,
 * opening hours, email or ratings until the business confirms them.
 */

export const SITE_URL = "https://www.iclickpharmacy.co.uk";

export const BUSINESS = {
  name: "IClick Pharmacy",
  tagline: "Your Health Is Our Priority.",
  company: "Ramin Healthcare Ltd",
  phoneDisplay: "01782 213015",
  phoneHref: "tel:+441782213015",
  websiteDisplay: "www.iclickpharmacy.co.uk",
  websiteHref: SITE_URL,
  region: "Staffordshire",
  gphc: {
    pharmacyNumber: "9010981",
    pharmacyRegisterUrl: "https://www.pharmacyregulation.org/registers/pharmacy/9010981",
    superintendent: "Sana Maqsood",
    superintendentNumber: "2080858",
    superintendentRegisterUrl:
      "https://www.pharmacyregulation.org/registers/pharmacist/registrationnumber/2080858",
  },
} as const;

export interface ExternalLink {
  label: string;
  /** null means no verified destination yet: the label is not rendered as a link. */
  href: string | null;
}

export type SocialNetwork = "facebook" | "instagram" | "linkedin" | "tiktok";

/**
 * Social profiles shown as icons in the footer. Only Instagram is confirmed
 * (linked from the current site). The others stay null, shown as icons
 * without a link, until the business confirms each profile URL.
 */
export const SOCIAL_LINKS: readonly (ExternalLink & { network: SocialNetwork })[] = [
  { label: "Facebook", network: "facebook", href: null },
  { label: "Instagram", network: "instagram", href: "https://www.instagram.com/iclickpharmacy" },
  { label: "LinkedIn", network: "linkedin", href: null },
  { label: "TikTok", network: "tiktok", href: null },
];

/** Policy pages as currently linked from iclickpharmacy.co.uk (hosted on Kartra). */
export const LEGAL_LINKS: readonly ExternalLink[] = [
  { label: "Privacy Policy", href: "https://app.kartra.com/redirect_to/?asset=page&id=WRxZYCz4jJdT" },
  { label: "Terms of Use", href: "https://app.kartra.com/redirect_to/?asset=page&id=4xgUICYVTNoQ" },
  { label: "Complaints Handling", href: "https://app.kartra.com/redirect_to/?asset=page&id=8C6FuystYrYf" },
];

export interface Benefit {
  title: string;
  description: string;
  icon: "truck" | "building" | "heart" | "pack";
}

export const BENEFITS: readonly Benefit[] = [
  {
    title: "Free NHS Prescription Delivery",
    description: "Have your eligible NHS prescriptions delivered to your doorstep.",
    icon: "truck",
  },
  {
    title: "Care Home Services",
    description: "Nationwide delivery services for care homes across the UK.",
    icon: "building",
  },
  {
    title: "Family Carer Support",
    description: "Helping you manage medication for the people you care about.",
    icon: "heart",
  },
  {
    title: "Blister Pack Specialists",
    description: "Contact our team to enquire about medication blister packs.",
    icon: "pack",
  },
];

export const NHS_SERVICES: readonly string[] = [
  "Free NHS repeat prescription delivery",
  "NHS prescription collection",
  "Medication blister packs",
  "Prescription support and guidance",
  "Care home medication delivery",
];

export interface ClinicService {
  title: string;
  description: string;
  icon: "scale" | "mars" | "venus" | "plane" | "ear" | "sparkles" | "syringe" | "stethoscope";
}

export const CLINIC_SERVICES: readonly ClinicService[] = [
  { title: "Weight Management", description: "Personalised weight management support.", icon: "scale" },
  { title: "Men's Health", description: "Confidential support for men's health concerns.", icon: "mars" },
  { title: "Women's Health", description: "Hormonal balance and menopause support.", icon: "venus" },
  { title: "Travel Clinic", description: "Travel health advice, vaccines and certificates.", icon: "plane" },
  { title: "Earwax Microsuction", description: "Professional earwax removal.", icon: "ear" },
  { title: "Aesthetics", description: "Treatments to enhance natural beauty.", icon: "sparkles" },
  { title: "Vitamin B12 Injections", description: "Ask about availability and suitability.", icon: "syringe" },
  { title: "Other Consultations", description: "Ask our team about additional services.", icon: "stethoscope" },
];

export interface Step {
  number: string;
  title: string;
  description: string;
}

export const STEPS: readonly Step[] = [
  {
    number: "01",
    title: "Get in touch",
    description:
      "Send us your basic details and let us know you'd like to join our prescription delivery service.",
  },
  {
    number: "02",
    title: "We'll contact you",
    description:
      "Our team will get back to you within 24 hours, excluding weekends and bank holidays.",
  },
  {
    number: "03",
    title: "Enjoy convenient delivery",
    description:
      "Once registered and your prescription arrangements are in place, enjoy reliable pharmacy care delivered to your door.",
  },
];

export const PHARMACY_FIRST_CONDITIONS: readonly string[] = [
  "Sore throat",
  "Sinusitis",
  "Impetigo",
  "Shingles",
  "Insect bites",
  "Urinary tract infections",
  "Common cold",
  "Earache",
];

export interface Review {
  quote: string;
  /** Name exactly as the reviewer published it. */
  author: string;
  /** Where the review was published, e.g. "Google". */
  source: string;
  /** Star rating given by the reviewer, if the source shows one. */
  rating?: 1 | 2 | 3 | 4 | 5;
}

/**
 * Verified customer reviews only, copied word for word from their public source.
 * Left empty on purpose: the reviews on the current site load from a Google
 * widget and could not be verified. While this list is empty, the reviews
 * section shows a neutral invitation instead of testimonials.
 */
export const VERIFIED_REVIEWS: readonly Review[] = [];

/**
 * Layout placeholders shown only while VERIFIED_REVIEWS is empty. They are
 * labelled "Sample review" on the page and must never be presented as real
 * customer feedback (UK law bans fake reviews). Replace them by adding real,
 * verified reviews to VERIFIED_REVIEWS above.
 */
export const SAMPLE_REVIEWS: readonly Review[] = [
  {
    quote:
      "Sample text: a customer describes how simple it was to set up free delivery of their repeat NHS prescriptions.",
    author: "Customer name",
    source: "Google",
    rating: 5,
  },
  {
    quote: "Sample text: a family carer explains how the team helped them manage a relative's medication.",
    author: "Customer name",
    source: "Google",
    rating: 5,
  },
  {
    quote: "Sample text: a care home manager comments on reliable deliveries and clear communication.",
    author: "Customer name",
    source: "Google",
    rating: 5,
  },
  {
    quote: "Sample text: a patient shares their experience of a private clinic consultation.",
    author: "Customer name",
    source: "Google",
    rating: 5,
  },
];
