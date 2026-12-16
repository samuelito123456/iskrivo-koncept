"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";

export type FaqItem = { q: string; a: string };

/** Akordeón: viac otázok môže byť otvorených naraz. Výška sa mení okamžite, obsah cez opacity + translateY. */
export default function Faq({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<Record<number, boolean>>({});
  const base = useId();

  return (
    <ul className="border-t border-line">
      {items.map((item, n) => {
        const isOpen = !!open[n];
        const btnId = `${base}-q${n}`;
        const panelId = `${base}-a${n}`;
        return (
          <li
            key={item.q}
            className="faq-item reveal border-b border-line"
            data-open={isOpen}
            style={{ ["--i" as string]: n + 1 }}
          >
            <h3 className="m-0">
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen((o) => ({ ...o, [n]: !o[n] }))}
                className="faq-btn flex min-h-[64px] w-full items-center justify-between gap-5 py-4 text-left"
              >
                <span className="faq-q font-serif text-[19px] leading-snug transition-colors sm:text-[21px]">
                  {item.q}
                </span>
                <span className="faq-icon grid size-9 flex-none place-items-center rounded-full border border-line text-gold">
                  <Plus size={17} strokeWidth={1.5} aria-hidden="true" />
                </span>
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={btnId} hidden={!isOpen} className="faq-body">
              <div className="max-w-[62ch] pb-5 pr-12 text-[15px] leading-relaxed text-muted">{item.a}</div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
