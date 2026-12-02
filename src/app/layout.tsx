import type { Metadata, Viewport } from "next";
import { Inter, Libre_Baskerville, Manrope } from "next/font/google";
import { MotionProvider } from "@/components/ui/Reveal";
import { BUSINESS, SITE_URL, SOCIAL_LINKS } from "@/lib/constants";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

// Classical serif for the hero headline, in keeping with the serif "iClick" wordmark.
const baskerville = Libre_Baskerville({
  variable: "--font-baskerville",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const TITLE = "IClick Pharmacy | NHS Prescription Delivery & Private Clinics";
const DESCRIPTION =
  "IClick Pharmacy provides convenient NHS prescription delivery, care home pharmacy services and private clinic treatments. Your health is our priority.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  applicationName: BUSINESS.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "/",
    siteName: BUSINESS.name,
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Three smiling pharmacists in IClick Pharmacy white coats behind a marble counter in a bright pharmacy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/images/og-image.jpg"],
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#07513c",
};

/*
  Structured data uses verified facts only: no address, opening hours,
  ratings or reviews. It is a constant built at compile time from our own
  data (never user input), and "<" is escaped so it cannot close the tag.
*/
const structuredData = {
  "@context": "https://schema.org",
  "@type": "Pharmacy",
  name: BUSINESS.name,
  slogan: BUSINESS.tagline,
  url: SITE_URL,
  logo: `${SITE_URL}/images/logo.png`,
  image: `${SITE_URL}/images/og-image.jpg`,
  telephone: "+44 1782 213015",
  areaServed: [{ "@type": "AdministrativeArea", name: BUSINESS.region }, { "@type": "Country", name: "United Kingdom" }],
  parentOrganization: { "@type": "Organization", name: BUSINESS.company },
  sameAs: SOCIAL_LINKS.flatMap((link) => (link.href ? [link.href] : [])),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={`${manrope.variable} ${inter.variable} ${baskerville.variable} antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
        />
        {/* Without JavaScript, show content that would otherwise wait for its entrance animation. */}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important;clip-path:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
