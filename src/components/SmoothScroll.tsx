"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import type Lenis from "lenis";

/**
 * Lenis iba na desktope s myšou, nie v in-app prehliadačoch a nie pri reduced motion.
 * Prepojený s GSAP ScrollTrigger.
 */
export default function SmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const ua = navigator.userAgent;
    const inApp = /FBAN|FBAV|Instagram|Messenger/i.test(ua);
    const desktop = window.matchMedia("(pointer: fine) and (min-width: 1024px)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (inApp || !desktop || reduced) return;

    let cancelled = false;
    let tick: ((time: number) => void) | null = null;
    let cleanupGsap: (() => void) | null = null;

    (async () => {
      const [{ default: LenisCtor }, { gsap }, { ScrollTrigger }] = await Promise.all([
        import("lenis"),
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      const lenis = new LenisCtor({
        duration: 1.1,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        anchors: { offset: -96 },
      });
      lenisRef.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      cleanupGsap = () => {
        if (tick) gsap.ticker.remove(tick);
      };
    })();

    return () => {
      cancelled = true;
      cleanupGsap?.();
      lenisRef.current?.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Po navigácii: na začiatok, alebo na kotvu, ak je v URL
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    const hash = window.location.hash;
    const target = hash ? document.querySelector<HTMLElement>(hash) : null;
    if (target) lenis.scrollTo(target, { offset: -96, immediate: true });
    else lenis.scrollTo(0, { immediate: true });
    lenis.resize();
  }, [pathname]);

  return null;
}
