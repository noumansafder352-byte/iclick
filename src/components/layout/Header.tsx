"use client";

import { UserRound } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import { NAV_ITEMS, REGISTER_ANCHOR, SECTION_IDS, type SectionId } from "@/lib/navigation";
import { Container } from "@/components/ui/Container";
import { MobileMenu } from "./MobileMenu";

/** Scroll to a section and update the URL hash without adding personal data. */
export function scrollToId(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  window.history.pushState(null, "", `#${id}`);
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<SectionId>("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Header becomes a solid bar once the page moves.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section that occupies the middle band of the viewport.
  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id as SectionId);
        }
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Lock page scroll while the mobile menu is open; close it on Escape or when the desktop nav appears.
  useEffect(() => {
    if (!menuOpen) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    const desktop = window.matchMedia("(min-width: 1280px)");
    const onDesktop = () => desktop.matches && setMenuOpen(false);

    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onDesktop);
    return () => {
      root.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [menuOpen]);

  const navigateFromMenu = useCallback((event: MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    // Release the scroll lock before scrolling, then let the menu animate away.
    document.documentElement.style.overflow = "";
    setMenuOpen(false);
    requestAnimationFrame(() => scrollToId(id));
  }, []);

  const solid = scrolled || menuOpen;

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-[3px] focus:bg-green-900 focus:px-4 focus:py-3 focus:text-white"
      >
        Skip to content
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-500 ease-out-soft ${
          solid
            ? "border-b border-white/10 bg-green-800/[0.97] shadow-[0_10px_30px_-18px_rgba(4,42,32,0.7)] backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <Container
          className={`flex items-center justify-between gap-6 transition-[height] duration-500 ease-out-soft ${
            scrolled ? "h-[4.25rem]" : "h-[4.75rem] lg:h-[5.5rem]"
          }`}
        >
          <a href="#home" className="relative shrink-0" aria-label="IClick Pharmacy, back to the top of the page">
            {/* Full-colour logo over the page; reversed logo (white cross) once the bar turns green. */}
            <Image
              src="/images/logo.svg"
              alt="IClick Pharmacy"
              width={4296}
              height={1144}
              preload
              className={`w-auto transition-[height,opacity] duration-500 ease-out-soft ${
                scrolled ? "h-8 sm:h-9" : "h-9 sm:h-10 lg:h-12"
              } ${solid ? "opacity-0" : "opacity-100"}`}
            />
            <Image
              src="/images/logo-reverse.svg"
              alt=""
              aria-hidden="true"
              width={4296}
              height={1144}
              className={`absolute inset-0 h-full w-auto transition-opacity duration-500 ease-out-soft ${
                solid ? "opacity-100" : "opacity-0"
              }`}
            />
          </a>

          <nav aria-label="Main" className="hidden flex-1 justify-center xl:flex">
            <ul className="flex items-center gap-6 2xl:gap-9">
              {NAV_ITEMS.map((item) => {
                const isActive = active === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      aria-current={isActive ? "location" : undefined}
                      className={`group relative py-2 text-[0.9375rem] font-medium tracking-[-0.005em] transition-colors duration-300 ${
                        isActive
                          ? solid
                            ? "text-gold-light"
                            : "text-green-800"
                          : solid
                            ? "text-white/85 hover:text-white"
                            : "text-ink hover:text-green-800"
                      }`}
                    >
                      {item.label}
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-0 -bottom-1 h-[2px] origin-center rounded-full transition-transform ${solid ? "bg-gold-light" : "bg-gold"} duration-500 ease-out-soft ${
                          isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                        }`}
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={`#${REGISTER_ANCHOR}`}
              className={`hidden min-h-11 items-center gap-2.5 rounded-full px-6 text-[0.9375rem] font-semibold shadow-[0_10px_24px_-12px_rgba(6,61,46,0.6)] transition-colors duration-300 sm:inline-flex ${
                solid ? "bg-gold-light text-green-950 hover:bg-[#dcc183]" : "bg-green-900 text-white hover:bg-green-800"
              }`}
            >
              <UserRound className="h-[1.125rem] w-[1.125rem]" strokeWidth={1.75} aria-hidden="true" />
              Connect Now
            </a>

            <button
              ref={toggleRef}
              type="button"
              className={`relative inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors xl:hidden ${
                solid
                  ? "bg-white/10 text-white hover:bg-white/20"
                  : "bg-white/85 text-green-900 shadow-[0_6px_18px_-10px_rgba(6,61,46,0.5)] backdrop-blur hover:bg-white"
              }`}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span
                aria-hidden="true"
                className={`absolute h-[1.5px] w-6 bg-current transition-transform duration-400 ease-out-soft ${
                  menuOpen ? "rotate-45" : "-translate-y-[4px]"
                }`}
              />
              <span
                aria-hidden="true"
                className={`absolute h-[1.5px] bg-current transition-[transform,width] duration-400 ease-out-soft ${
                  menuOpen ? "w-6 -rotate-45" : "w-6 translate-x-0 translate-y-[4px]"
                }`}
              />
            </button>
          </div>
        </Container>
      </header>

      <MobileMenu open={menuOpen} active={active} onNavigate={navigateFromMenu} />
    </>
  );
}
