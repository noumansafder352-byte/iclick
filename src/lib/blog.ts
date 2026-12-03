/**
 * Health advice shown in the homepage "Health advice" section.
 * General information only. Have a pharmacist review any changes before
 * publishing, and keep claims general: no promises about specific
 * treatments, prices or outcomes.
 */

export interface Article {
  title: string;
  excerpt: string;
  category: string;
  image: string;
  imageAlt: string;
}

export const ARTICLES: readonly Article[] = [
  {
    title: "How Free NHS Prescription Delivery Works",
    excerpt: "Your eligible NHS prescriptions, delivered free to your door.",
    category: "Prescriptions",
    image: "/images/blog/prescription-delivery.jpg",
    imageAlt: "A woman at her front door takes a paper bag from a delivery driver",
  },
  {
    title: "Pharmacy First: When to See Your Pharmacist Before Your GP",
    excerpt: "Quick advice for common conditions.",
    category: "Pharmacy First",
    image: "/images/blog/pharmacy-first.jpg",
    imageAlt: "A pharmacist in a white coat talks with an older customer beside a display of medicines",
  },
  {
    title: "Managing Medication for Someone You Care For",
    excerpt: "Keeping track of a loved one's medicines.",
    category: "Family carers",
    image: "/images/blog/managing-medication.jpg",
    imageAlt: "An older person sorts tablets into a colourful weekly pill organiser on a table",
  },
  {
    title: "Travel Health: What to Sort Before You Fly",
    excerpt: "What to sort before your trip abroad.",
    category: "Travel clinic",
    image: "/images/blog/travel-health.jpg",
    imageAlt: "A passport, sunglasses, a sun hat and a toy aeroplane laid out on a wooden table",
  },
];
