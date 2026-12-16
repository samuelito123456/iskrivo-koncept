import Link from "next/link";
import Logo from "./Logo";
import { nav, site } from "@/config/site";

export default function Footer() {
  return (
    <footer className="px-[var(--edge)] pb-[calc(var(--edge)+env(safe-area-inset-bottom))] pt-[var(--gap)]">
      <div className="panel !pb-6 lg:!pb-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" aria-label="Iskrivo – domov" className="inline-flex min-h-12 items-center">
              <Logo />
            </Link>
            <p className="mt-4 max-w-[34ch] text-[15px] text-muted">
              Elektroinštalácie, revízie a havarijná služba v Bratislave a okolí.
            </p>
          </div>

          <nav aria-label="Stránky">
            <p className="eyebrow mb-3">Stránky</p>
            <ul className="flex flex-col">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-link flex min-h-11 items-center text-[15px] transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="eyebrow mb-3">Kontakt</p>
            <ul className="flex flex-col text-[15px]">
              <li>
                <a href={site.phoneHref} className="text-link tabular flex min-h-11 items-center transition-colors">
                  {site.phone}
                </a>
              </li>
              <li>
                <a href={site.emailHref} className="text-link flex min-h-11 items-center break-all transition-colors">
                  {site.email}
                </a>
              </li>
              <li className="flex min-h-11 items-center text-muted">{site.hours}</li>
              <li className="flex min-h-11 items-center gap-2.5 text-muted">
                <span className="dot" aria-hidden="true" /> Havarijná linka NONSTOP
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-line pt-6 text-[13px] text-muted lg:flex-row lg:items-center lg:justify-between lg:gap-6">
          <p>© 2026 {site.legalName}</p>
          <p>Fotografie: Unsplash</p>
          <p>
            <a
              href={site.agencyUrl}
              target="_blank"
              rel="noopener"
              className="text-link inline-flex min-h-11 items-center transition-colors lg:min-h-0"
            >
              Koncept – vymyslená firma. Web vytvorila Novum Agency
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
