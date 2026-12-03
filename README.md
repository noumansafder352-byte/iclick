# IClick Pharmacy: homepage

A single-page, statically exported homepage for IClick Pharmacy (Ramin Healthcare Ltd), built with Next.js (App Router), React, TypeScript, Tailwind CSS v4, Framer Motion and Lucide icons.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

## Build and deploy

```bash
npm run build      # writes the complete static site to /out
```

Upload the contents of `/out` to any static host (Apache, Nginx, Netlify, Cloudflare Pages, S3 + CloudFront, and so on). There is no server, API or database. `trailingSlash: true` means pages are emitted as `index.html` inside folders, which most hosts serve without extra configuration.

## Project structure

```
src/
  app/            layout.tsx (fonts, metadata, JSON-LD), page.tsx, globals.css (design tokens), icon.png, apple-icon.png
  components/
    layout/       Header, MobileMenu, Footer
    sections/     Hero, WhyIClick, Services, HowItWorks, PharmacyFirst, Reviews, Contact, ContactForm
    ui/           Button, Container, SectionHeading, FramedImage, Reveal (motion helpers)
  lib/            constants.ts (all business facts and copy), navigation.ts (section ids)
public/images/    logo, photography, Open Graph image
```

Sections are server components. Only the header, mobile menu, enquiry form and the small animation wrappers in `ui/Reveal.tsx` run on the client.

## Content rules

`src/lib/constants.ts` holds every business fact. It contains only details from the brief or the current iclickpharmacy.co.uk site.

- **Reviews:** `VERIFIED_REVIEWS` is empty on purpose. The current site's Google reviews load through a widget and could not be verified. Until it has entries, the section shows the four `SAMPLE_REVIEWS`, each tagged "Sample review" on the page. Add real reviews word for word from their public source and they replace the samples automatically (up to four are shown). Never present invented reviews or ratings as real: fake reviews are banned under the Digital Markets, Competition and Consumers Act 2024.
- **Social icons:** the footer shows Facebook, Instagram, LinkedIn and TikTok. At the owner's request none of them are linked yet (they have a hover effect only). Only Instagram has a confirmed URL in `SOCIAL_LINKS`; to link the icons, add each confirmed URL there and render `SocialButton` in `Footer.tsx` as a link.
- **Legal links:** `LEGAL_LINKS` holds the policy pages the current site links to (hosted on Kartra), but they are not shown in the footer at the owner's request. Before the enquiry form is connected, publish a privacy notice and link to it (UK GDPR requires one wherever personal data is collected).
- No address, opening hours or email are shown, because none were supplied.
- **Health advice (blog section):** the four guides shown on the homepage live in `src/lib/blog.ts` (title, short summary, category and image; there are no separate article pages). They are general information drafted for the site; have a pharmacist review them before launch.

## The enquiry form

The registration form validates input in the browser but **does not send or store anything**: there is no backend. It says so above the form and again after a valid submission, and it directs visitors to call 01782 213015.

To connect it:
1. Choose a form processor that is suitable for UK GDPR, has a data processing agreement and stores data in the UK or EU.
2. Send the data over HTTPS from `handleSubmit` in `ContactForm.tsx`, and keep secrets out of client code.
3. Publish a privacy notice covering that processor and link to it from the form.
4. Update the notice and success copy in `ContactForm.tsx`.

Keep the form limited to basic contact details. It deliberately asks for no medical history, NHS numbers or prescription details.

## Security headers (set at the host)

Serve the site over HTTPS only. Recommended headers:

```
Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=()
X-Frame-Options: DENY
Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'
```

Static Next.js pages use inline bootstrap scripts, so `script-src` needs `'unsafe-inline'` (or per-build hashes). Add your form processor's domain to `connect-src` when the form is connected. These frontend measures do not by themselves make the site GDPR compliant; compliance depends on the whole data-processing setup.

The one `dangerouslySetInnerHTML` in the codebase renders the JSON-LD structured data in `layout.tsx`. It serialises a compile-time constant (never user input) and escapes `<`.

## Logo files

`public/images/logo.svg` is a vector trace of the supplied logo PNG (transparent background, original colours). It is used in the header and footer. `public/images/logo.png` (2148×572, transparent) is rendered from it for structured data. `src/app/icon.png` (transparent) and `src/app/apple-icon.png` (white background, which iOS requires) use the cross-and-leaf mark. If the brand's original vector artwork is available from its designer, drop it in as `logo.svg` for a perfect match.

## Photography credits

`hero-pharmacy.jpg` and `og-image.jpg` use the team image supplied by IClick Pharmacy (three pharmacists in IClick-branded coats). If the people shown are not IClick's own staff, avoid copy that presents them as the team.

`why-iclick-mortar.webp` (mortar and pestle in the Why IClick section) is cut from the IClick design mockup along its gold wave. It comes from a screenshot, so replacing it with the original full-resolution image would make it sharper on high-density screens.

The other photographs are from Pexels, used under the Pexels licence (free for commercial use; attribution not required but appreciated):

| File | Pexels photo |
| --- | --- |
| nhs-pharmacy-care.jpg | https://www.pexels.com/photo/8657366/ (cottonbro studio) |
| blog/prescription-delivery.jpg | https://www.pexels.com/photo/13443825/ |
| blog/pharmacy-first.jpg | https://www.pexels.com/photo/8657368/ (cottonbro studio) |
| blog/managing-medication.jpg | https://www.pexels.com/photo/8088898/ |
| blog/travel-health.jpg | https://www.pexels.com/photo/346793/ |
| private-clinic.jpg | https://www.pexels.com/photo/4266944/ |
| pharmacist-consultation.jpg | https://www.pexels.com/photo/5215016/ |

Photographs of IClick's own premises and team should replace these when available, since real photography builds the most trust.
