"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Phone, Zap } from "lucide-react";
import { site } from "@/config/site";

/**
 * Fixná spodná lišta pre < 1024 px. Vysunie sa po odscrollovaní prvého panelu (data-hero),
 * skryje sa, keď je dotazník vo viewporte.
 */
export default function MobileBar() {
  const pathname = usePathname();
  const [pastHero, setPastHero] = useState(false);
  const [formVisible, setFormVisible] = useState(false);

  useEffect(() => {
    setPastHero(false);
    setFormVisible(false);
    const hero = document.querySelector<HTMLElement>("[data-hero]");
    const form = document.getElementById("dotaznik");
    let raf = 0;

    const check = () => {
      raf = 0;
      const limit = hero ? hero.offsetTop + hero.offsetHeight - 80 : 320;
      setPastHero(window.scrollY > limit);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    let io: IntersectionObserver | undefined;
    if (form && "IntersectionObserver" in window) {
      io = new IntersectionObserver(([entry]) => setFormVisible(entry.isIntersecting), {
        threshold: 0,
      });
      io.observe(form);
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
      io?.disconnect();
    };
  }, [pathname]);

  const visible = pastHero && !formVisible;

  return (
    <div className={`mobile-bar lg:hidden ${visible ? "is-visible" : ""}`} aria-hidden={!visible}>
      <div className="mx-auto flex max-w-xl gap-2">
        <a
          href={site.phoneHref}
          tabIndex={visible ? 0 : -1}
          className="btn flex-1 justify-center gap-2.5 bg-text px-4 text-[#111]"
        >
          <Phone size={18} strokeWidth={1.5} />
          Zavolať
        </a>
        <Link
          href="/kontakt/#dotaznik"
          tabIndex={visible ? 0 : -1}
          className="btn btn-dark flex-1 justify-center gap-2.5 px-4"
        >
          <Zap size={18} strokeWidth={1.5} className="text-gold" />
          Objednať
        </Link>
      </div>
    </div>
  );
}
