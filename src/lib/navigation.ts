export interface NavItem {
  label: string;
  /** Section id on the homepage, without the leading "#". */
  id: SectionId;
}

export type SectionId =
  | "home"
  | "why-iclick"
  | "services"
  | "how-it-works"
  | "pharmacy-first"
  | "blog"
  | "reviews"
  | "contact";

export const NAV_ITEMS: readonly NavItem[] = [
  { label: "Home", id: "home" },
  { label: "Why IClick", id: "why-iclick" },
  { label: "Our Services", id: "services" },
  { label: "How It Works", id: "how-it-works" },
  { label: "Pharmacy First", id: "pharmacy-first" },
  { label: "Blog", id: "blog" },
  { label: "Contact", id: "contact" },
] as const;

/** Footer links: the header items plus Reviews, which is left out of the header to keep it compact. */
export const FOOTER_NAV_ITEMS: readonly NavItem[] = [
  ...NAV_ITEMS.slice(0, -1),
  { label: "Reviews", id: "reviews" },
  NAV_ITEMS[NAV_ITEMS.length - 1],
];

export const SECTION_IDS: readonly SectionId[] = NAV_ITEMS.map((item) => item.id);

/** Anchor of the enquiry form inside the contact section. */
export const REGISTER_ANCHOR = "register";
