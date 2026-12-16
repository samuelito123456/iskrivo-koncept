"use client";

import { useEffect, useRef } from "react";

type Step = { title: string; text: string };

/**
 * Kroky s čiarou prúdu.
 * Desktop: vodorovná čiara sa plní podľa scrollu (ScrollTrigger scrub, scaleX), kroky sa rozsvietia.
 * Mobil: zvislá čiara scaleY 0→1 jednorazovo (reveal-line-y), kroky reveal.
 */
export default function Steps({ steps }: { steps: Step[] }) {
  const wrap = useRef<HTMLOListElement>(null);
  const fill = useRef<HTMLSpanElement>(null);
  const cols = steps.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3";

  useEffect(() => {
    const el = wrap.current;
    const line = fill.current;
    if (!el || !line) return;
    const ok =
      window.matchMedia("(min-width: 1024px)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!ok) return;

    let ctx: { revert: () => void } | null = null;
    let cancelled = false;
    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const items = Array.from(el.querySelectorAll<HTMLElement>(".step"));
      el.classList.add("is-dim");
      ctx = gsap.context(() => {
        gsap.fromTo(
          line,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 78%",
              end: "bottom 50%",
              scrub: 0.6,
              onUpdate: (self) => {
                const p = self.progress;
                items.forEach((item, i) => {
                  const at = items.length > 1 ? i / (items.length - 1) : 0;
                  item.classList.toggle("is-lit", p >= at - 0.02);
                });
              },
            },
          },
        );
      }, el);
    })();

    return () => {
      cancelled = true;
      ctx?.revert();
      el.classList.remove("is-dim");
    };
  }, []);

  return (
    <ol ref={wrap} className={`steps relative mt-10 grid gap-8 pl-11 lg:mt-14 lg:gap-6 lg:pl-0 ${cols}`}>
      {/* zvislá čiara (mobil) */}
      <span className="absolute bottom-3 left-[15px] top-3 w-px bg-line lg:hidden" aria-hidden="true" />
      <span
        className="reveal-line-y absolute bottom-3 left-[15px] top-3 w-px origin-top bg-gradient-to-b from-gold to-gold/20 lg:hidden"
        aria-hidden="true"
      />
      {/* vodorovná čiara (desktop) */}
      <span className="absolute left-0 right-0 top-[15px] hidden h-px bg-line lg:block" aria-hidden="true" />
      <span
        ref={fill}
        className="gold-rule absolute left-0 right-0 top-[15px] hidden lg:block"
        aria-hidden="true"
      />

      {steps.map((s, i) => (
        <li key={s.title} className="step reveal relative" style={{ ["--i" as string]: i + 2 }}>
          <span
            className="step-node absolute -left-11 top-[9px] grid size-[13px] place-items-center rounded-full border border-gold bg-panel lg:static lg:mb-7 lg:mt-[9px]"
            aria-hidden="true"
          >
            <span className="size-[5px] rounded-full bg-gold" />
          </span>
          <span className="tabular block font-serif text-[52px] leading-none text-gold/90 lg:text-[64px]">
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className="h3 mt-4">{s.title}</h3>
          <p className="mt-2 text-[15px] text-muted">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}
