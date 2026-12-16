import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import Btn from "@/components/Btn";
import Photo from "@/components/Photo";
import { services } from "@/config/content";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Služby a cenník elektrikára – Iskrivo Bratislava",
  description:
    "Elektroinštalácie, revízie, havarijná služba, osvetlenie, smart home a rozvádzače v Bratislave a okolí. Orientačný cenník s DPH, presnú cenu povieme po obhliadke.",
  alternates: { canonical: "/sluzby/" },
};

const FORM = "/kontakt/#dotaznik";

type Detail = {
  id: string;
  photo: string;
  alt: string;
  includes: string[];
  cta: { label: string; href: string; icon?: "phone" };
  extra?: { label: string; href: string };
};

const details: Detail[] = [
  {
    id: "elektroinstalacie",
    photo: "elektroinstalacie",
    alt: "Elektrikár ťahá nové rozvody v stene počas rekonštrukcie",
    includes: [
      "Nové rozvody v novostavbách",
      "Kompletná rekonštrukcia bytu a domu",
      "Projekt a výber materiálu",
      "Revízia po dokončení v cene",
    ],
    cta: { label: "Chcem cenovú ponuku", href: FORM },
  },
  {
    id: "revizie",
    photo: "revizie",
    alt: "Meranie elektroinštalácie multimetrom",
    includes: [
      "Východisková revízia pri kolaudácii",
      "Revízia pri predaji a kúpe nehnuteľnosti",
      "Pravidelné revízie pre firmy a prevádzky",
      "Revízna správa v deň obhliadky",
    ],
    cta: { label: "Objednať revíziu", href: FORM },
  },
  {
    id: "havarijna",
    photo: "havaria",
    alt: "Elektrikár opravuje rozvádzač pri poruche",
    includes: [
      "Výpadok prúdu a vyhadzujúci istič",
      "Iskrenie a zápach spáleniny",
      "Voda v elektroinštalácii",
      "Výjazd do 60 minút, NONSTOP",
    ],
    cta: { label: "Zavolať hneď", href: site.phoneHref, icon: "phone" },
    extra: { label: "Viac o havarijnej službe", href: "/havarijna-sluzba/" },
  },
  {
    id: "osvetlenie",
    photo: "osvetlenie",
    alt: "Obývačka so závesnými svietidlami večer",
    includes: [
      "Návrh osvetlenia interiéru",
      "LED pásy, bodové a závesné svetlá",
      "Svetelné scény a stmievanie",
      "Vonkajšie a záhradné osvetlenie",
    ],
    cta: { label: "Poradiť s osvetlením", href: FORM },
  },
  {
    id: "smart-home",
    photo: "smart-home",
    alt: "Ovládanie inteligentnej domácnosti cez dotykový panel",
    includes: [
      "Ovládanie svetiel, žalúzií a kúrenia z mobilu",
      "Inteligentné zásuvky a scény",
      "Nabíjacia stanica pre elektromobil",
      "Konzultácia zdarma",
    ],
    cta: { label: "Konzultácia zdarma", href: FORM },
  },
  {
    id: "rozvadzace",
    photo: "rozvadzac",
    alt: "Nový úhľadne zapojený rozvádzač s ističmi",
    includes: [
      "Výmena starej poistkovej skrine",
      "Prúdové chrániče a prepäťová ochrana",
      "Prehľadné popísanie ističov",
      "Schéma rozvádzača do ruky",
    ],
    cta: { label: "Vymeniť rozvádzač", href: FORM },
  },
];

const prices: [string, string][] = [
  ["Výjazd Bratislava", "25 €"],
  ["Hodinová sadzba", "od 35 €/h"],
  ["Havarijný výjazd 24/7", "od 79 €"],
  ["Výmena zásuvky / vypínača", "od 15 €/ks"],
  ["Montáž svietidla", "od 25 €"],
  ["Revízia bytu", "od 120 €"],
  ["Revízia rodinného domu", "od 220 €"],
  ["Výmena rozvádzača", "od 450 €"],
  ["Nová elektroinštalácia", "od 55 €/m²"],
  ["Smart home", "individuálne · konzultácia zdarma"],
];

const i = (n: number) => ({ ["--i" as string]: n });

export default function ServicesPage() {
  return (
    <>
      {/* 8.1 ÚVOD */}
      <section
        data-hero
        className="panel panel-grid pt-[calc(var(--header-h)+48px)] lg:pt-[calc(var(--header-h)+72px)]"
      >
        <span className="glow right-[-10%] top-[-20%] size-[420px] lg:size-[640px]" aria-hidden="true" />
        <p className="eyebrow hero-in" style={{ ["--d" as string]: "0.1s" }}>
          Služby a cenník
        </p>
        <h1 className="h1 mt-4 max-w-[18ch]">
          <span className="slit" style={i(-3)}>
            <span>Všetko okolo elektriny.</span>
          </span>
          <span className="slit" style={i(-2)}>
            <span>Od zásuvky po celý dom.</span>
          </span>
        </h1>
        <p className="lead hero-in mt-5 max-w-[56ch]" style={{ ["--d" as string]: "0.45s" }}>
          Elektroinštalácie, revízie, osvetlenie, smart home aj rozvádzače. Pre byty, rodinné domy aj firmy v
          Bratislave a okolí.
        </p>
        <div className="hero-in mt-8 flex flex-col gap-2.5 sm:flex-row" style={{ ["--d" as string]: "0.55s" }}>
          <Btn href={site.phoneHref} icon="phone" className="w-full sm:w-auto">
            Zavolať
          </Btn>
          <Btn href={FORM} variant="dark" className="w-full sm:w-auto">
            Zistiť presnú cenu
          </Btn>
        </div>
        <nav
          aria-label="Služby na tejto stránke"
          className="hero-in mt-10 lg:mt-14"
          style={{ ["--d" as string]: "0.7s" }}
        >
          <ul className="flex flex-wrap gap-2">
            {services.map((s) => {
              const Icon = s.icon;
              return (
                <li key={s.slug}>
                  <a href={`#${s.slug}`} className="pill nav-link min-h-11">
                    <Icon size={16} strokeWidth={1.5} className="text-gold" aria-hidden="true" />
                    {s.title}
                  </a>
                </li>
              );
            })}
            <li>
              <a href="#cennik" className="pill nav-link min-h-11">
                Cenník
              </a>
            </li>
          </ul>
        </nav>
      </section>

      {/* 8.2 SLUŽBY */}
      {details.map((d, n) => {
        const s = services[n];
        const reverse = n % 2 === 1;
        return (
          <section key={d.id} id={d.id} className="panel" aria-labelledby={`${d.id}-title`}>
            <div className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-14">
              <div
                className={`reveal-photo relative overflow-hidden rounded-[18px] bg-card ${reverse ? "lg:order-2" : ""}`}
              >
                <div className="relative aspect-[3/2] overflow-hidden lg:aspect-[5/4]">
                  <div className="parallax" data-parallax>
                    <Photo
                      name={d.photo}
                      alt={d.alt}
                      sizes="(min-width: 1024px) 46vw, 100vw"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>
              <div className={reverse ? "lg:order-1" : ""}>
                <p className="eyebrow reveal">
                  <span className="tabular">{String(n + 1).padStart(2, "0")}</span>
                  <span className="h-px w-8 bg-gold/60" aria-hidden="true" />
                  Služba
                </p>
                <h2 id={`${d.id}-title`} className="h2 reveal mt-4" style={i(1)}>
                  {s.title}
                </h2>
                <p className="lead reveal mt-4 max-w-[52ch]" style={i(2)}>
                  {s.text}
                </p>
                <p
                  className="reveal mt-8 text-[13px] font-medium uppercase tracking-[0.2em] text-text/70"
                  style={i(3)}
                >
                  Čo zahŕňa
                </p>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2 sm:gap-x-6">
                  {d.includes.map((item, k) => (
                    <li key={item} className="reveal flex gap-3 text-[15px] leading-snug" style={i(k + 3)}>
                      <span className="mt-[1px] grid size-6 flex-none place-items-center rounded-full border border-gold/40 text-gold">
                        <Check size={14} strokeWidth={1.8} aria-hidden="true" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="reveal mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5" style={i(7)}>
                  <Btn
                    href={d.cta.href}
                    icon={d.cta.icon ?? "arrow"}
                    className={`w-full sm:w-auto ${d.cta.icon ? "ring-pulse" : ""}`}
                  >
                    {d.cta.label}
                  </Btn>
                  {d.extra && (
                    <Link
                      href={d.extra.href}
                      className="text-link inline-flex min-h-12 items-center justify-center gap-2 text-[15px] text-gold-light transition-colors sm:justify-start"
                    >
                      {d.extra.label}
                      <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* 8.3 CENNÍK */}
      <section id="cennik" className="panel panel-grid" aria-labelledby="cennik-title">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.4fr)] lg:gap-16">
          <div>
            <p className="eyebrow reveal">Cenník</p>
            <h2 id="cennik-title" className="h2 reveal mt-4" style={i(1)}>
              Orientačný cenník
            </h2>
            <p className="lead reveal mt-4 max-w-[38ch]" style={i(2)}>
              Ceny sú s DPH. Presnú cenu vám povieme po obhliadke alebo telefonicky.
            </p>
            <div className="reveal mt-8" style={i(3)}>
              <Btn href={FORM} className="w-full sm:w-auto">
                Zistiť presnú cenu
              </Btn>
            </div>
          </div>
          <dl className="border-t border-gold/25">
            {prices.map(([name, price], n) => (
              <div
                key={name}
                className="price-row reveal flex items-baseline justify-between gap-4 py-4 sm:py-[18px]"
                style={i(n)}
              >
                <dt className="min-w-0 text-[15px] sm:text-[17px]">{name}</dt>
                <dd className="tabular max-w-[55%] flex-none text-right font-serif text-[19px] leading-tight text-gold-light sm:text-[22px]">
                  {price}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
