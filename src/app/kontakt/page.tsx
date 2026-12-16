import type { Metadata } from "next";
import { Check, Clock, Mail, Phone } from "lucide-react";
import Btn from "@/components/Btn";
import Faq from "@/components/Faq";
import Questionnaire from "@/components/Questionnaire";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Objednať elektrikára – Iskrivo Bratislava",
  description:
    "Objednajte elektrikára v Bratislave a okolí za 60 sekúnd. Krátky dotazník, ozveme sa do 30 minút v pracovnom čase. Havarijná linka NONSTOP 0915 406 456.",
  alternates: { canonical: "/kontakt/" },
};

const towns = [
  "Bratislava (všetky mestské časti)",
  "Senec",
  "Pezinok",
  "Modra",
  "Malacky",
  "Stupava",
  "Šamorín",
  "Chorvátsky Grob",
  "Bernolákovo",
  "Ivanka pri Dunaji",
];

const faq = [
  { q: "Ako rýchlo viete prísť?", a: "Pri havárii do 60 minút, na bežné práce zvyčajne do 2–5 pracovných dní." },
  { q: "Koľko stojí obhliadka?", a: "Pri objednaní zákazky je zadarmo. Bez objednávky ju účtujeme ako výjazd (25 €)." },
  {
    q: "Platí sa za havarijný výjazd aj v noci viac?",
    a: "Áno, mimo pracovného času platí príplatok. Vopred vám povieme presnú sumu.",
  },
  { q: "Robíte aj revíziu pri predaji bytu?", a: "Áno a revíznu správu dostanete v deň obhliadky." },
  {
    q: "Potrebujem pri rekonštrukcii projekt?",
    a: "Pri väčšej rekonštrukcii áno. Projekt vám vieme zabezpečiť.",
  },
  { q: "Dávate záruku?", a: "Áno, 36 mesiacov na prácu a na materiál podľa výrobcu." },
  { q: "Dá sa platiť kartou?", a: "Áno, na mieste kartou, alebo prevodom na faktúru." },
  { q: "Pracujete aj pre firmy?", a: "Áno, robíme pravidelné revízie, údržbu aj servisné zmluvy." },
];

const i = (n: number) => ({ ["--i" as string]: n });

export default function ContactPage() {
  return (
    <>
      {/* 10.1 DOTAZNÍK */}
      <section
        id="dotaznik"
        data-hero
        className="panel panel-grid pt-[calc(var(--header-h)+40px)] lg:pt-[calc(var(--header-h)+64px)]"
        aria-labelledby="kontakt-title"
      >
        <span className="glow left-[-15%] top-[-10%] size-[420px] lg:size-[620px]" aria-hidden="true" />
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14 xl:gap-20">
          <div>
            <p className="eyebrow hero-in" style={{ ["--d" as string]: "0.1s" }}>
              Objednať elektrikára
            </p>
            <h1 id="kontakt-title" className="h1 mt-4 max-w-[14ch]">
              <span className="slit" style={i(-3)}>
                <span>Objednajte elektrikára</span>
              </span>
              <span className="slit" style={i(-2)}>
                <span>za 60 sekúnd.</span>
              </span>
            </h1>
            <p className="lead hero-in mt-5 max-w-[44ch]" style={{ ["--d" as string]: "0.4s" }}>
              Stačí niekoľko ťuknutí. Ozveme sa vám do 30 minút v pracovnom čase.
            </p>
            <ul className="hero-in mt-7 grid gap-3" style={{ ["--d" as string]: "0.5s" }}>
              {["Pevná cena vopred", "Výjazd do 60 min pri havárii", "Záruka 36 mesiacov"].map((t) => (
                <li key={t} className="flex items-center gap-3 text-[15px]">
                  <span className="grid size-6 flex-none place-items-center rounded-full border border-gold/40 text-gold">
                    <Check size={14} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <div className="hero-in mt-8" style={{ ["--d" as string]: "0.6s" }}>
              <Btn href={site.phoneHref} variant="dark" icon="phone" className="w-full sm:w-auto">
                Radšej zavolať
              </Btn>
            </div>
          </div>
          <div className="hero-in min-w-0" style={{ ["--d" as string]: "0.45s" }}>
            <Questionnaire />
          </div>
        </div>
      </section>

      {/* 10.2 KONTAKTY + OBLASŤ */}
      <div className="grid gap-[var(--gap)] lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <section className="panel" aria-labelledby="kontakty-title">
          <p className="eyebrow reveal">Kontakty</p>
          <h2 id="kontakty-title" className="h2 reveal mt-4" style={i(1)}>
            Zavolajte alebo nám napíšte.
          </h2>
          <ul className="mt-8 grid gap-2.5">
            <li className="reveal" style={i(2)}>
              <a href={site.phoneHref} className="card service-card flex min-h-[72px] items-center gap-4 p-4">
                <span className="grid size-11 flex-none place-items-center rounded-full border border-line text-gold">
                  <Phone size={19} strokeWidth={1.5} aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[13px] text-muted">Telefón</span>
                  <span className="tabular block text-[17px]">{site.phone}</span>
                </span>
                <span className="text-[14px] font-medium text-gold-light">Zavolať</span>
              </a>
            </li>
            <li className="reveal" style={i(3)}>
              <a href={site.emailHref} className="card service-card flex min-h-[72px] items-center gap-4 p-4">
                <span className="grid size-11 flex-none place-items-center rounded-full border border-line text-gold">
                  <Mail size={19} strokeWidth={1.5} aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[13px] text-muted">E-mail</span>
                  <span className="block break-all text-[17px]">{site.email}</span>
                </span>
                <span className="text-[14px] font-medium text-gold-light">Napísať</span>
              </a>
            </li>
            <li className="reveal card flex min-h-[72px] items-center gap-4 p-4" style={i(4)}>
              <span className="grid size-11 flex-none place-items-center rounded-full border border-line text-gold">
                <Clock size={19} strokeWidth={1.5} aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[13px] text-muted">Pracovný čas</span>
                <span className="block text-[17px]">{site.hours}</span>
                <span className="mt-1 flex items-center gap-2 text-[14px] text-text/85">
                  <span className="dot" aria-hidden="true" /> Havarijná linka NONSTOP
                </span>
              </span>
            </li>
          </ul>
        </section>

        <section className="panel panel-grid" aria-labelledby="oblast-title">
          <p className="eyebrow reveal">Kde pôsobíme</p>
          <h2 id="oblast-title" className="h2 reveal mt-4" style={i(1)}>
            Bratislava a okolie do 40 km.
          </h2>
          <ul className="mt-8 flex flex-wrap gap-2">
            {towns.map((t, n) => (
              <li key={t} className="reveal-pop pill" style={i(n + 2)}>
                {n === 0 && <span className="dot dot-gold" aria-hidden="true" />}
                {t}
              </li>
            ))}
          </ul>
          <p className="reveal mt-7 max-w-[46ch] text-[15px] text-muted" style={i(2)}>
            Bývate mimo tohto zoznamu?{" "}
            <a href={site.phoneHref} className="text-gold-light underline underline-offset-4">
              Zavolajte nám
            </a>
            , do 40 km od Bratislavy prídeme.
          </p>
        </section>
      </div>

      {/* 10.3 FAQ */}
      <section className="panel" aria-labelledby="faq-title">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)] lg:gap-16">
          <div>
            <p className="eyebrow reveal">Časté otázky</p>
            <h2 id="faq-title" className="h2 reveal mt-4 max-w-[14ch]" style={i(1)}>
              Na čo sa nás často pýtate.
            </h2>
          </div>
          <Faq items={faq} />
        </div>
      </section>
    </>
  );
}
