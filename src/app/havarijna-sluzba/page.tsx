import type { Metadata } from "next";
import { CloudLightning, Droplets, Flame, Power, ShieldAlert, TriangleAlert, ZapOff } from "lucide-react";
import Btn from "@/components/Btn";
import Photo from "@/components/Photo";
import Counter from "@/components/Counter";
import Steps from "@/components/Steps";
import Faq from "@/components/Faq";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Havarijná služba elektrikára NONSTOP Bratislava – Iskrivo",
  description:
    "Havarijný elektrikár v Bratislave a okolí NONSTOP. Výjazd do 60 minút aj v noci, cez víkend a sviatky. Výpadok prúdu, iskrenie, vyhadzujúci istič. Volajte 0915 406 456.",
  alternates: { canonical: "/havarijna-sluzba/" },
};

const problems = [
  { icon: ZapOff, title: "Výpadok prúdu", text: "V celom byte, dome alebo jednej časti." },
  { icon: Power, title: "Vyhadzujúci istič", text: "Istič alebo chránič, ktorý sa nedá zapnúť." },
  { icon: Flame, title: "Iskrenie a zápach spáleniny", text: "Zo zásuvky, vypínača alebo rozvádzača." },
  { icon: Droplets, title: "Voda v elektroinštalácii", text: "Po zatečení alebo prasknutom potrubí." },
  { icon: TriangleAlert, title: "Poškodený rozvádzač", text: "Po skrate, búrke alebo mechanickom poškodení." },
  { icon: CloudLightning, title: "Porucha po búrke", text: "Zničené zásuvky a spotrebiče po prepätí." },
];

const steps = [
  { title: "Zavoláte", text: "Poviete nám, čo sa deje, a my vám hneď povieme orientačnú cenu." },
  { title: "Vyrazíme do 60 minút", text: "Technik príde s vybavením na väčšinu porúch." },
  { title: "Zabezpečíme a opravíme", text: "Najprv zaistíme bezpečnosť, potom poruchu odstránime." },
];

const faq = [
  {
    q: "Ako rýchlo viete prísť?",
    a: "Pri havárii do 60 minút, na bežné práce zvyčajne do 2–5 pracovných dní.",
  },
  {
    q: "Platí sa za havarijný výjazd aj v noci viac?",
    a: "Áno, mimo pracovného času platí príplatok. Vopred vám povieme presnú sumu.",
  },
  {
    q: "Čo mám urobiť, kým prídete?",
    a: "Ak je to bezpečné, vypnite hlavný istič a nedotýkajte sa poškodených častí. Ak cítite dym alebo vidíte oheň, volajte 112.",
  },
  { q: "Dá sa platiť kartou?", a: "Áno, na mieste kartou, alebo prevodom na faktúru." },
];

const i = (n: number) => ({ ["--i" as string]: n });

export default function EmergencyPage() {
  return (
    <>
      {/* 9.1 HERO */}
      <section data-hero className="panel hero" aria-labelledby="hav-title">
        <div className="hero-photo absolute inset-0 -z-10 bg-panel">
          <Photo name="havaria" alt="Elektrikár pri oprave rozvádzača" sizes="100vw" priority />
        </div>
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0e0e0e] via-[#0e0e0e]/80 to-[#0e0e0e]/35 lg:bg-gradient-to-r lg:from-[#0e0e0e]/95 lg:via-[#0e0e0e]/70 lg:to-[#0e0e0e]/20"
          aria-hidden="true"
        />
        <div className="flex w-full flex-col justify-end px-[var(--pad)] pb-6 pt-[calc(var(--header-h)+48px)] sm:pb-8 lg:px-12 lg:pb-12">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-[680px]">
              <p className="eyebrow hero-in" style={{ ["--d" as string]: "0.35s" }}>
                <span className="dot" aria-hidden="true" /> NONSTOP · 24/7
              </p>
              <h1 id="hav-title" className="h1 mt-4">
                <span className="slit" style={i(0)}>
                  <span>Havarijná služba</span>
                </span>
                <span className="slit" style={i(1)}>
                  <span>elektrikára NONSTOP</span>
                </span>
              </h1>
              <p className="lead hero-in mt-5 max-w-[46ch] text-text/80" style={{ ["--d" as string]: "0.8s" }}>
                Výjazd do 60 minút v Bratislave a okolí – v noci, cez víkend aj sviatky.
              </p>
              <div className="hero-in mt-8" style={{ ["--d" as string]: "0.95s" }}>
                <Btn
                  href={site.phoneHref}
                  icon="phone"
                  className="ring-pulse min-h-[60px] w-full text-[17px] sm:w-auto sm:pl-7"
                >
                  Zavolať {site.phone}
                </Btn>
                <p className="mt-3 text-[13px] text-text/65">Hovor prijímame 24 hodín denne.</p>
              </div>
            </div>
            <ul className="grid grid-cols-3 gap-2 lg:w-[232px] lg:flex-none lg:grid-cols-1 lg:gap-2.5">
              {[
                { v: <Counter to={60} suffix=" min" delay={900} />, l: "výjazd" },
                { v: "24/7", l: "aj sviatky" },
                { v: <Counter to={79} prefix="od " suffix=" €" delay={900} />, l: "havarijný výjazd" },
              ].map((s, n) => (
                <li
                  key={s.l}
                  className="glass hero-in min-w-0 p-3 sm:p-4 lg:px-5 lg:py-4"
                  style={{ ["--d" as string]: `${1.05 + n * 0.1}s` }}
                >
                  <p className="tabular whitespace-nowrap font-serif text-[20px] leading-none xs:text-[23px] sm:text-[30px] lg:text-[34px]">
                    {s.v}
                  </p>
                  <p className="mt-1.5 text-[11px] leading-snug text-text/70 sm:text-[12.5px]">{s.l}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 9.2 ČO RIEŠIME */}
      <section className="panel panel-grid" aria-labelledby="riesime-title">
        <p className="eyebrow reveal">Čo riešime</p>
        <h2 id="riesime-title" className="h2 reveal mt-4" style={i(1)}>
          S čím vám pomôžeme hneď.
        </h2>
        <ul className="mt-10 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {problems.map((p, n) => {
            const Icon = p.icon;
            return (
              <li key={p.title} className="card reveal flex gap-4 p-5 sm:flex-col sm:p-6" style={i(n + 2)}>
                <span className="grid size-12 flex-none place-items-center rounded-full border border-line text-gold">
                  <Icon size={22} strokeWidth={1.5} aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <h3 className="font-serif text-[21px] leading-tight sm:text-[23px]">{p.title}</h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{p.text}</p>
                </span>
              </li>
            );
          })}
        </ul>
      </section>

      {/* 9.3 AKO TO PREBIEHA */}
      <section className="panel" aria-labelledby="prebieha-title">
        <p className="eyebrow reveal">Ako to prebieha</p>
        <h2 id="prebieha-title" className="h2 reveal mt-4" style={i(1)}>
          Od hovoru po opravu.
        </h2>
        <Steps steps={steps} />
      </section>

      {/* 9.4 CENA + BEZPEČNOSTNÁ RADA */}
      <div className="grid gap-[var(--gap)] lg:grid-cols-2">
        <section className="panel" aria-labelledby="cena-title">
          <p className="eyebrow reveal">Cena</p>
          <h2 id="cena-title" className="h2 reveal mt-4" style={i(1)}>
            Koľko to stojí
          </h2>
          <dl className="mt-8 border-t border-gold/25">
            <div className="price-row reveal flex items-baseline justify-between gap-4 py-4" style={i(2)}>
              <dt className="text-[15px] sm:text-[17px]">Havarijný výjazd 24/7</dt>
              <dd className="tabular flex-none font-serif text-[22px] text-gold-light sm:text-[26px]">od 79 €</dd>
            </div>
            <div className="price-row reveal flex items-baseline justify-between gap-4 py-4" style={i(3)}>
              <dt className="min-w-0 text-[15px] sm:text-[17px]">Bežný výjazd v pracovné dni 7:00–18:00</dt>
              <dd className="tabular flex-none font-serif text-[22px] text-gold-light sm:text-[26px]">25 €</dd>
            </div>
          </dl>
          <p className="reveal mt-6 text-[15px] text-muted" style={i(4)}>
            Príplatok mimo pracovného času vám vždy povieme vopred, ešte do telefónu.
          </p>
        </section>

        <section
          className="panel border border-alert/30 bg-[linear-gradient(160deg,rgba(232,137,58,0.12),rgba(23,23,23,1)_55%)]"
          aria-labelledby="kym-title"
        >
          <span className="reveal grid size-14 place-items-center rounded-full border border-alert/40 text-alert">
            <ShieldAlert size={26} strokeWidth={1.5} aria-hidden="true" />
          </span>
          <h2 id="kym-title" className="h2 reveal mt-6" style={i(1)}>
            Kým prídeme
          </h2>
          <p className="reveal mt-5 max-w-[44ch] text-[17px] leading-relaxed text-text/85" style={i(2)}>
            Ak je to bezpečné, vypnite hlavný istič. Nedotýkajte sa poškodených častí. Ak cítite dym alebo vidíte oheň,
            volajte{" "}
            <a href="tel:112" className="font-semibold text-alert underline underline-offset-4">
              112
            </a>
            .
          </p>
        </section>
      </div>

      {/* 9.5 FAQ */}
      <section className="panel" aria-labelledby="hav-faq-title">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)] lg:gap-16">
          <div>
            <p className="eyebrow reveal">Časté otázky</p>
            <h2 id="hav-faq-title" className="h2 reveal mt-4 max-w-[14ch]" style={i(1)}>
              Na čo sa nás často pýtate.
            </h2>
          </div>
          <Faq items={faq} />
        </div>
      </section>
    </>
  );
}
