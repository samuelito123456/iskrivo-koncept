"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const SELECTOR = ".reveal, .reveal-pop, .reveal-line, .reveal-line-y, .reveal-photo, .light-icons";

/**
 * Reveal systém: IntersectionObserver pridá triedu `is-in` (raz).
 * Poistka: po 2,5 s sa zobrazí všetko, čo je nad aktuálnou pozíciou alebo vo viewporte.
 * Pri navigácii (zmena pathname) sa observer inicializuje znova.
 */
export default function RevealInit() {
  const pathname = usePathname();

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(SELECTOR)).filter(
      (el) => !el.classList.contains("is-in"),
    );
    const show = (el: Element) => el.classList.add("is-in");

    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach(show);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            show(entry.target);
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.01 },
    );

    const vh = window.innerHeight;
    els.forEach((el) => {
      const r = el.getBoundingClientRect();
      // už vo viewporte pri načítaní → hneď
      if (r.top < vh && r.bottom > 0) show(el);
      else io.observe(el);
    });

    const safety = window.setTimeout(() => {
      const h = window.innerHeight;
      document.querySelectorAll<HTMLElement>(SELECTOR).forEach((el) => {
        if (el.classList.contains("is-in")) return;
        if (el.getBoundingClientRect().top < h) {
          show(el);
          io.unobserve(el);
        }
      });
    }, 2500);

    return () => {
      io.disconnect();
      window.clearTimeout(safety);
    };
  }, [pathname]);

  return null;
}
