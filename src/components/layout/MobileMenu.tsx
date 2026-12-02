"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Phone } from "lucide-react";
import { useEffect, useRef, type KeyboardEvent, type MouseEvent } from "react";
import { BUSINESS } from "@/lib/constants";
import { NAV_ITEMS, REGISTER_ANCHOR, type SectionId } from "@/lib/navigation";

interface MobileMenuProps {
  open: boolean;
  active: SectionId;
  onNavigate: (event: MouseEvent<HTMLAnchorElement>, id: string) => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function MobileMenu({ open, active, onNavigate }: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  // Move focus into the menu when it opens.
  useEffect(() => {
    if (open) panelRef.current?.querySelector<HTMLElement>("a")?.focus();
  }, [open]);

  // Keep Tab inside the open menu.
  const trapFocus = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Tab" || !panelRef.current) return;
    const focusable = panelRef.current.querySelectorAll<HTMLElement>("a[href], button");
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          key="menu"
          id="mobile-menu"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          onKeyDown={trapFocus}
          className="fixed inset-0 z-40 overflow-y-auto bg-green-800 pt-[4.75rem] text-white xl:hidden"
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.55, ease: EASE }}
        >
          <div className="mx-auto flex min-h-full max-w-site flex-col px-5 pb-10 pt-8 sm:px-8">
            <nav aria-label="Mobile">
              <ul className="border-t border-white/10">
                {NAV_ITEMS.map((item, index) => (
                  <motion.li
                    key={item.id}
                    className="border-b border-white/10"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: EASE, delay: 0.12 + index * 0.04 }}
                  >
                    <a
                      href={`#${item.id}`}
                      onClick={(event) => onNavigate(event, item.id)}
                      aria-current={active === item.id ? "location" : undefined}
                      className="flex min-h-14 items-center justify-between py-3 font-serif text-[1.5rem] font-bold sm:text-[1.85rem]"
                    >
                      <span className={active === item.id ? "text-gold-light" : "text-white"}>{item.label}</span>
                      {active === item.id ? <span className="plus-mark text-gold-light" aria-hidden="true" /> : null}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <div className="mt-auto flex flex-col gap-3 pt-10 sm:flex-row">
              <a
                href={`#${REGISTER_ANCHOR}`}
                onClick={(event) => onNavigate(event, REGISTER_ANCHOR)}
                className="inline-flex min-h-12 items-center justify-center rounded-[3px] bg-gold-light px-6 font-semibold text-green-950"
              >
                Connect Now
              </a>
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-[3px] border border-white/30 px-6 font-semibold text-white"
              >
                <Phone className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                Call {BUSINESS.phoneDisplay}
              </a>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
