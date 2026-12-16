import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Check,
  Clock,
  FileText,
  MapPin,
  ShieldCheck,
  Sparkles,
  Tag,
} from "lucide-react";
import Btn from "@/components/Btn";
import Photo from "@/components/Photo";
import Counter from "@/components/Counter";
import HeroGlow from "@/components/HeroGlow";
import Steps from "@/components/Steps";
import { services } from "@/config/content";
import { site, SITE_URL } from "@/config/site";
import { pageMeta } from "@/config/seo";

export const metadata: Metadata = pageMeta(
  "Elektrikár Bratislava – Iskrivo | Elektroinštalácie, revízie, NONSTOP",
  "Elektrikár v Bratislave a okolí do 40 km. Elektroinštalácie, revízie, osvetlenie, smart home a havarijná služba NONSTOP s výjazdom do 60 minút.",
  "/",
);

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Electrician",
  name: "Iskrivo, s.r.o.",
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/og-image.jpg`,
  telephone: "+421915406456",
  email: "ahoj@novumagency.sk",
  priceRange: "€€",
  address: { "@type": "PostalAddress", addressLocality: "Bratislava", addressCountry: "SK" },
  areaServed: [
    { "@type": "City", name: "Bratislava" },
    { "@type": "GeoCircle", geoMidpoint: { "@type": "GeoCoordinates", latitude: 48.1486, longitude: 17.1077 }, geoRadius: 40000 },
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "07:00",
      closes: "18:00",
    },
  ],
};

const heroStats = [
  { to: 12, suffix: "+", label: "rokov praxe" },
  { to: 3400, suffix: "+", label: "zákaziek" },
  { to: 60, suffix: " min", label: "výjazd pri havárii" },
];

const guarantees = [
  { icon: Tag, title: "Pevná cena vopred", text: "Cenu vám povieme ešte pred začatím práce a nič nepribudne bez vášho súhlasu." },
  { icon: Clock, title: "Prídeme v dohodnutom čase", text: "Ak meškáme viac ako 15 minút, výjazd platíme my." },
  { icon: Sparkles, title: "Čisto a bez neporiadku", text: "Pracujeme s návlekmi, plachtami a priemyselným vysávačom." },
  { icon: ShieldCheck, title: "Záruka 36 mesiacov", text: "Na všetku našu prácu dávame písomnú záruku." },
  { icon: BadgeCheck, title: "Certifikovaní technici", text: "Máme oprávnenia podľa vyhlášky 508/2009 a pravidelne sa školíme." },
  { icon: FileText, title: "Všetko na papieri", text: "Revízna správa, fotodokumentácia aj schéma rozvádzača." },
];

const steps = [
  { title: "Ozvete sa", text: "Zavoláte alebo vyplníte krátky dotazník (60 s)." },
  { title: "Obhliadka a cena", text: "Prídeme, pozrieme sa na to a povieme vám pevnú cenu." },
  { title: "Realizácia", text: "V dohodnutom termíne, čisto a bez naťahovania." },
  { title: "Odovzdanie", text: "Revízna správa, záruka a vysvetlenie, ako všetko funguje." },
];

const projects = [
  { img: "realizacia-1", title: "Rekonštrukcia 3-izbového bytu", place: "Petržalka", alt: "Moderný byt so zapnutými stropnými svetlami" },
  { img: "realizacia-2", title: "LED osvetlenie obývačky", place: "Ružinov", alt: "Obývačka s nepriamym LED pásom v strope" },
  { img: "realizacia-3", title: "Osvetlenie záhrady a fasády", place: "Chorvátsky Grob", alt: "Osvetlená záhrada a fasáda domu večer" },
  { img: "realizacia-4", title: "Osvetlenie kuchynskej linky", place: "Senec", alt: "Tmavá kuchyňa s LED osvetlením pod skrinkami" },
];

const i = (n: number) => ({ ["--i" as string]: n });

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {/* 7.1 HERO */}
      <section data-hero className="panel hero" aria-labelledby="hero-title">
        <div className="hero-photo absolute inset-0 -z-10 bg-panel">
          <Photo
            name="hero-dom"
            mobileName="hero-dom-mobil"
            alt="Moderný dom za súmraku so zapnutými svetlami"
            sizes="100vw"
            priority
          />
        </div>
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0e0e0e] via-[#0e0e0e]/75 to-[#0e0e0e]/25 lg:via-[#0e0e0e]/45"
          aria-hidden="true"
        />
        <div className="absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-black/45 to-transparent" aria-hidden="true" />
        <div
          className="absolute inset-y-0 left-0 -z-10 hidden w-2/3 bg-gradient-to-r from-[#0e0e0e]/75 to-transparent lg:block"
          aria-hidden="true"
        />

        <div className="flex w-full flex-col px-[var(--pad)] pb-5 pt-[calc(var(--header-h)+18px)] sm:pb-8 lg:px-10 lg:pb-10 xl:px-12">
          <div className="text-center">
            <p className="hero-word select-none" aria-hidden="true">
              ISKRIVO
            </p>
            <p className="eyebrow hero-in mt-2 justify-center text-text/80 lg:mt-3" style={{ ["--d" as string]: "0.6s" }}>
              Elektro servis · Bratislava
            </p>
          </div>

          <div className="relative mt-auto flex flex-col gap-8 pt-10 lg:flex-row lg:items-end lg:justify-between lg:gap-12 lg:pt-6">
            <HeroGlow className="bottom-[-30%] left-[-15%] size-[520px] lg:size-[760px]" />
            <div className="max-w-[640px] lg:max-w-[980px]">
              <p className="eyebrow hero-in" style={{ ["--d" as string]: "0.45s" }}>
                Elektrikár Bratislava a okolie
              </p>
              <h1 id="hero-title" className="h1 mt-4 lg:text-[clamp(3.25rem,1.6rem+3.3vw,4.5rem)]">
                <span className="slit" style={i(0)}>
                  <span>Elektrikár, ktorý príde načas.</span>
                </span>
                <span className="slit" style={i(1)}>
                  <span>A odíde po sebe upratané.</span>
                </span>
              </h1>
              <p className="lead hero-in mt-5 max-w-[54ch] text-text/75" style={{ ["--d" as string]: "0.85s" }}>
                Elektroinštalácie, revízie, osvetlenie aj smart home. Cenu poznáte ešte pred začatím práce a revíznu
                správu dostanete v deň dokončenia.
              </p>
              <div
                className="hero-in mt-7 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap"
                style={{ ["--d" as string]: "1s" }}
              >
                <Btn href={site.phoneHref} icon="phone" className="w-full sm:w-auto">
                  Zavolať elektrikára
                </Btn>
                <Btn href="/kontakt/#dotaznik" variant="dark" className="w-full sm:w-auto">
                  Objednať online za 60 sekúnd
                </Btn>
              </div>
              <ul
                className="hero-in mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-text/80"
                style={{ ["--d" as string]: "1.15s" }}
              >
                {["Pevná cena vopred", "Oprávnenie §21–§24", "Záruka 36 mesiacov"].map((t) => (
                  <li key={t} className="flex items-center gap-1.5">
                    <Check size={15} strokeWidth={1.8} className="text-gold" aria-hidden="true" />
                    {t}
                  </li>
                ))}
              </ul>
              <p
                className="hero-in mt-6 hidden items-center gap-3 text-[11px] font-medium uppercase tracking-[0.3em] text-text/60 lg:flex"
                style={{ ["--d" as string]: "1.3s" }}
              >
                <span className="h-px w-10 bg-gold" aria-hidden="true" />
                Od roku 2014
              </p>
            </div>

            <ul className="grid grid-cols-3 gap-2 lg:w-[232px] lg:flex-none lg:grid-cols-1 lg:gap-2.5">
              {heroStats.map((s, n) => (
                <li
                  key={s.label}
                  className="glass hero-in min-w-0 p-3 sm:p-4 lg:px-5 lg:py-4"
                  style={{ ["--d" as string]: `${1.05 + n * 0.1}s` }}
                >
                  <p className="whitespace-nowrap font-serif text-[22px] leading-none xs:text-[25px] sm:text-[30px] lg:text-[34px]">
                    <Counter to={s.to} suffix={s.suffix} delay={900} />
                  </p>
                  <p className="mt-1.5 text-[11px] leading-snug text-text/70 sm:text-[12.5px]">{s.label}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 7.2 HAVARIJNÝ PÁS */}
      <section className="panel" aria-labelledby="havaria-title">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-14">
          <div className="order-2 lg:order-1">
            <p className="eyebrow reveal">
              <span className="dot" aria-hidden="true" /> Havarijná služba 24/7
            </p>
            <h2 id="havaria-title" className="h2 reveal mt-4 max-w-[16ch]" style={i(1)}>
              Vypadol prúd? Iskrí zásuvka? Voláme sa hneď.
            </h2>
            <span className="gold-rule reveal-line mt-6 block w-full max-w-[280px]" aria-hidden="true" />
            <p className="lead reveal mt-6 max-w-[48ch]" style={i(2)}>
              Pri poruche nečakáte na termín. Technik k vám vyrazí do 60 minút, a to aj v noci, cez víkend a sviatky.
            </p>
            <div className="reveal mt-8 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap" style={i(3)}>
              <Btn href={site.phoneHref} icon="phone" className="ring-pulse w-full sm:w-auto">
                Zavolať havarijnú linku
              </Btn>
              <Btn href="/havarijna-sluzba/" variant="dark" className="w-full sm:w-auto">
                Viac o havarijnej službe
              </Btn>
            </div>
          </div>
          <div className="reveal-photo relative order-1 overflow-hidden rounded-[18px] bg-card lg:order-2">
            <div className="relative aspect-[4/3] overflow-hidden lg:aspect-[5/4]">
              <div className="parallax" data-parallax>
                <Photo
                  name="havaria"
                  alt="Elektrikár opravuje rozvádzač"
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" aria-hidden="true" />
            <div className="glass absolute bottom-3 left-3 flex items-center gap-3 px-4 py-3 sm:bottom-5 sm:left-5">
              <span className="dot" aria-hidden="true" />
              <span className="text-[14px] font-medium tracking-wide">NONSTOP · do 60 min</span>
            </div>
          </div>
        </div>
      </section>

      {/* 7.3 SLUŽBY */}
      <section className="panel panel-grid" aria-labelledby="sluzby-title">
        <div className="grid gap-10 xl:grid-cols-[minmax(0,0.75fr)_minmax(0,2fr)] xl:gap-12">
          <div>
            <p className="eyebrow reveal">Naše služby</p>
            <h2 id="sluzby-title" className="h2 reveal mt-4 max-w-[15ch]" style={i(1)}>
              Všetko okolo elektriny. Od zásuvky po celý dom.
            </h2>
            <div className="reveal mt-8" style={i(2)}>
              <Btn href="/sluzby/" variant="dark" size="sm">
                Služby a cenník
              </Btn>
            </div>
          </div>

          <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, n) => {
              const Icon = s.icon;
              return (
                <li key={s.slug} className="reveal" style={i(n + 2)}>
                  <Link
                    href={s.href}
                    className="card service-card flex h-full items-center gap-4 p-4 sm:flex-col sm:items-start sm:p-5"
                  >
                    <span className="svc-icon grid size-11 flex-none place-items-center rounded-full border border-line text-gold sm:size-12">
                      <Icon size={21} strokeWidth={1.5} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-serif text-[21px] leading-tight sm:mt-3 sm:text-[23px]">
                        {s.title}
                      </span>
                      <span className="mt-1.5 block text-[14px] leading-relaxed text-muted">{s.text}</span>
                    </span>
                    <span
                      className="arrow-ring grid size-9 flex-none place-items-center rounded-full border border-line text-text sm:mt-auto"
                      aria-hidden="true"
                    >
                      <ArrowRight size={16} strokeWidth={1.5} />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 7.4 PREČO ISKRIVO */}
      <section className="panel" aria-labelledby="preco-title">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-center lg:gap-14">
          <div className="order-2 lg:order-1">
            <p className="eyebrow reveal">Prečo Iskrivo</p>
            <h2 id="preco-title" className="h2 reveal mt-4" style={i(1)}>
              Spoľahlivosť, ktorú vidno.
            </h2>
            <ul className="light-icons mt-9 grid grid-cols-1 gap-x-8 gap-y-7 xs:grid-cols-2">
              {guarantees.map((g, n) => {
                const Icon = g.icon;
                return (
                  <li key={g.title} className="reveal" style={i(n + 2)}>
                    <span className="light-icon block text-gold" style={i(n)}>
                      <Icon size={26} strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <h3 className="mt-3 font-serif text-[20px] leading-tight">{g.title}</h3>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{g.text}</p>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="reveal-photo relative order-1 overflow-hidden rounded-[18px] bg-card lg:order-2">
            <div className="relative aspect-[4/5] overflow-hidden sm:aspect-[16/11] lg:aspect-[4/5]">
              <div className="parallax" data-parallax>
                <Photo
                  name="elektrikar"
                  alt="Elektrikár sústredene pracuje na rozvádzači"
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="h-full w-full object-cover object-[50%_30%]"
                />
              </div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent" aria-hidden="true" />
            <div className="glass absolute bottom-3 left-3 px-5 py-4 sm:bottom-5 sm:left-5">
              <p className="text-[12px] uppercase tracking-[0.2em] text-text/70">Záruka</p>
              <p className="mt-1 font-serif text-[22px] leading-none">
                <span className="text-[40px] text-gold-light">36</span> mesiacov
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7.5 POSTUP */}
      <section className="panel panel-grid" aria-labelledby="postup-title">
        <p className="eyebrow reveal">Ako to funguje</p>
        <h2 id="postup-title" className="h2 reveal mt-4 max-w-[20ch]" style={i(1)}>
          Od telefonátu po hotovú prácu v 4 krokoch.
        </h2>
        <Steps steps={steps} />
      </section>

      {/* 7.6 REALIZÁCIE */}
      <section className="panel" aria-labelledby="realizacie-title">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow reveal">Ukážky prác</p>
            <h2 id="realizacie-title" className="h2 reveal mt-4" style={i(1)}>
              Ukážky našej práce.
            </h2>
          </div>
          <div className="reveal" style={i(2)}>
            <Btn href="/kontakt/#dotaznik" variant="dark" size="sm">
              Objednať elektrikára
            </Btn>
          </div>
        </div>

        <ul
          className="snap-row no-scrollbar -mx-[var(--pad)] mt-9 flex gap-2.5 overflow-x-auto px-[var(--pad)] scroll-px-[var(--pad)] lg:mx-0 lg:grid lg:grid-cols-4 lg:overflow-visible lg:px-0"
          aria-label="Realizácie"
        >
          {projects.map((p, n) => (
            <li key={p.img} className="reveal-photo w-[82%] flex-none sm:w-[46%] lg:w-auto" style={i(n + 2)}>
              <figure>
                <div className="relative aspect-[4/3] overflow-hidden rounded-[18px] bg-card">
                  <div className="parallax" data-parallax>
                    <Photo
                      name={p.img}
                      alt={p.alt}
                      sizes="(min-width: 1024px) 24vw, (min-width: 640px) 46vw, 82vw"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
                <figcaption className="mt-3.5 px-1">
                  <span className="block font-serif text-[20px] leading-tight">{p.title}</span>
                  <span className="mt-1 flex items-center gap-1.5 text-[13px] text-muted">
                    <MapPin size={14} strokeWidth={1.5} className="text-gold" aria-hidden="true" />
                    {p.place}
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
