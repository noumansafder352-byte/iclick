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
  | "reviews"
  | "contact";

export const NAV_ITEMS: readonly NavItem[] = [
  { label: "Home", id: "home" },
  { label: "Why IClick", id: "why-iclick" },
  { label: "Our Services", id: "services" },
  { label: "How It Works", id: "how-it-works" },
  { label: "Pharmacy First", id: "pharmacy-first" },
  { label: "Reviews", id: "reviews" },
  { label: "Contact", id: "contact" },
] as const;

export const SECTION_IDS: readonly SectionId[] = NAV_ITEMS.map((item) => item.id);

/** Anchor of the enquiry form inside the contact section. */
export const REGISTER_ANCHOR = "register";
