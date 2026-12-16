"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import Logo from "./Logo";
import Btn from "./Btn";
import { nav, site } from "@/config/site";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname.startsWith(href.replace(/\/$/, ""));
}

export default function Header() {
  const pathname = usePathname() ?? "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const scrollYRef = useRef(0);
  const closeRef = useRef<HTMLButtonElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Zámok scrollu bez skákania (position: fixed na body, iOS-safe)
  useEffect(() => {
    const body = document.body;
    if (open) {
      scrollYRef.current = window.scrollY;
      body.style.position = "fixed";
      body.style.top = `-${scrollYRef.current}px`;
      body.style.left = "0";
      body.style.right = "0";
      body.style.width = "100%";
      closeRef.current?.focus({ preventScroll: true });
      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") setOpen(false);
      };
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
    }
    if (body.style.position === "fixed") {
      body.style.position = "";
      body.style.top = "";
      body.style.left = "";
      body.style.right = "";
      body.style.width = "";
      window.scrollTo({ top: scrollYRef.current, behavior: "instant" as ScrollBehavior });
    }
  }, [open]);

  // Zatvorenie pri zmene stránky
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Pri prechode na desktop menu zatvor
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    burgerRef.current?.focus({ preventScroll: true });
  }, []);

  return (
    <>
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="flex h-[var(--header-h)] items-center justify-between gap-4">
          <Link href="/" aria-label="Iskrivo – domov" className="flex min-h-12 items-center">
            <Logo />
          </Link>

          <nav aria-label="Hlavné menu" className="hidden lg:block">
            <ul className="nav-pill flex items-center gap-1 rounded-full p-1.5">
              {nav.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`nav-link block rounded-full px-[18px] py-2.5 text-[14px] font-medium ${
                        active ? "bg-text text-[#111]" : "text-text/80"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="hidden lg:block">
            <Btn href={site.phoneHref} icon="phone" size="sm">
              Zavolať
            </Btn>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={site.phoneHref}
              aria-label={`Zavolať ${site.phone}`}
              className="grid size-12 place-items-center rounded-full bg-text text-[#111] active:scale-95"
            >
              <Phone size={19} strokeWidth={1.5} />
            </a>
            <button
              ref={burgerRef}
              type="button"
              aria-label="Otvoriť menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(true)}
              className="nav-pill grid size-12 place-items-center rounded-full text-text active:scale-95"
            >
              <Menu size={21} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={`mobile-menu lg:hidden ${open ? "is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        aria-hidden={!open}
      >
        <div className="flex h-[var(--header-h)] flex-none items-center justify-between">
          <Link href="/" aria-label="Iskrivo – domov" onClick={close} className="flex min-h-12 items-center">
            <Logo />
          </Link>
          <button
            ref={closeRef}
            type="button"
            aria-label="Zavrieť menu"
            onClick={close}
            className="nav-pill grid size-12 place-items-center rounded-full text-text active:scale-95"
          >
            <X size={21} strokeWidth={1.5} />
          </button>
        </div>

        <nav aria-label="Mobilné menu" className="flex flex-1 flex-col justify-center py-8">
          <ul className="flex flex-col">
            {nav.map((item, i) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href} className="menu-item border-b border-line" style={{ ["--i" as string]: i }}>
                  <Link
                    href={item.href}
                    onClick={close}
                    aria-current={active ? "page" : undefined}
                    className="flex min-h-[64px] items-center justify-between gap-4 py-3 font-serif text-[34px] leading-[1.1] xs:text-[38px]"
                  >
                    <span className={active ? "text-text" : "text-text/75"}>{item.label}</span>
                    {active && <span className="dot dot-gold" aria-hidden="true" />}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="menu-item mt-7" style={{ ["--i" as string]: 4 }}>
            <p className="eyebrow">
              <span className="dot" aria-hidden="true" /> Havarijná linka NONSTOP
            </p>
            <p className="mt-2 text-sm text-muted">{site.area}</p>
          </div>
        </nav>

        <div className="menu-item flex flex-none flex-col gap-2.5" style={{ ["--i" as string]: 5 }}>
          <Btn href={site.phoneHref} icon="phone" full onClick={close}>
            Zavolať {site.phone}
          </Btn>
          <Btn href="/kontakt/#dotaznik" variant="dark" full onClick={close}>
            Objednať elektrikára
          </Btn>
        </div>
      </div>
    </>
  );
}
