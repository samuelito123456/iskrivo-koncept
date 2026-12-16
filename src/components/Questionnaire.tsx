"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Phone } from "lucide-react";
import { site } from "@/config/site";

type Key = "service" | "object" | "scope" | "when" | "place";

const STEPS: { key: Key; q: string; options: string[] }[] = [
  {
    key: "service",
    q: "S čím potrebujete pomôcť?",
    options: [
      "Porucha / havária",
      "Nová elektroinštalácia",
      "Rekonštrukcia",
      "Revízia",
      "Osvetlenie",
      "Smart home",
      "Rozvádzač",
      "Iné",
    ],
  },
  { key: "object", q: "O aký objekt ide?", options: ["Byt", "Rodinný dom", "Firma / prevádzka", "Novostavba"] },
  { key: "scope", q: "Aký je rozsah?", options: ["Malá oprava", "Jedna miestnosť", "Celý byt / dom", "Neviem posúdiť"] },
  { key: "when", q: "Kedy to potrebujete?", options: ["Čo najskôr", "Do týždňa", "Do mesiaca", "Len plánujem"] },
  { key: "place", q: "Kde?", options: ["Bratislava", "Senec", "Pezinok", "Malacky", "Iné"] },
];
const TOTAL = STEPS.length + 1;
const CALL_TIMES = ["Doobeda", "Poobede", "Kedykoľvek"];

type Status = "idle" | "sending" | "done";

export default function Questionnaire() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Partial<Record<Key, string>>>({});
  const [leaving, setLeaving] = useState<null | "fwd" | "back">(null);
  const [dir, setDir] = useState<"fwd" | "back">("fwd");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [callTime, setCallTime] = useState("");
  const [note, setNote] = useState("");
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [status, setStatus] = useState<Status>("idle");
  const rootRef = useRef<HTMLDivElement>(null);
  const busy = useRef(false);

  const go = (to: number, direction: "fwd" | "back") => {
    if (busy.current) return;
    busy.current = true;
    setLeaving(direction);
    window.setTimeout(() => {
      setDir(direction);
      setStep(to);
      setLeaving(null);
      busy.current = false;
      const top = rootRef.current?.getBoundingClientRect().top ?? 0;
      if (top < 70) rootRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 180);
  };

  const choose = (key: Key, value: string) => {
    if (busy.current) return;
    setAnswers((a) => ({ ...a, [key]: value }));
    window.setTimeout(() => go(step + 1, "fwd"), 250);
  };

  const validate = () => {
    const e: typeof errors = {};
    if (!name.trim()) e.name = "Zadajte meno.";
    const digits = phone.replace(/\D/g, "");
    if (!phone.trim()) e.phone = "Zadajte telefónne číslo.";
    else if (digits.length < 9) e.phone = "Telefónne číslo musí mať aspoň 9 číslic.";
    setErrors(e);
    return e;
  };

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (status !== "idle") return;
    const e = validate();
    if (e.name || e.phone) {
      document.getElementById(e.name ? "q-name" : "q-phone")?.focus();
      return;
    }
    setStatus("sending");
    window.setTimeout(() => {
      setStatus("done");
      window.requestAnimationFrame(() =>
        rootRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }),
      );
    }, 1200);
  };

  const keepVisible = (e: React.FocusEvent<HTMLElement>) => {
    if (!window.matchMedia("(max-width: 1023px)").matches) return;
    const el = e.currentTarget;
    window.setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "center" }), 320);
  };

  if (status === "done") {
    const summary = [
      ["Služba", answers.service],
      ["Objekt", answers.object],
      ["Termín", answers.when],
      ["Lokalita", answers.place],
    ].filter(([, v]) => v) as [string, string][];
    return (
      <div ref={rootRef} className="card scroll-mt-28 p-6 sm:p-8" role="status" aria-live="polite">
        <div className="relative w-fit">
          <span className="done-mark grid size-16 place-items-center rounded-full border border-gold/50 bg-gold/10 text-gold">
            <Check size={30} strokeWidth={1.6} aria-hidden="true" />
          </span>
          <svg viewBox="0 0 12 16" className="done-spark absolute -right-2 -top-3 h-6 w-auto" aria-hidden="true">
            <path d="M7.4 0 1 9.1h4.2L3.9 16 11 6.3H6.7L7.4 0Z" fill="#E2C48F" />
          </svg>
        </div>
        <h2 className="h2 mt-6">Ďakujeme! Vaša správa bola odoslaná.</h2>
        <p className="mt-4 max-w-[50ch] text-[16px] text-muted">
          Ozveme sa vám čo najskôr – zvyčajne do 30 minút v pracovnom čase. Ak je to súrne, zavolajte nám na{" "}
          <a href={site.phoneHref} className="tabular whitespace-nowrap text-gold-light underline underline-offset-4">
            {site.phone}
          </a>
          .
        </p>
        {summary.length > 0 && (
          <dl className="mt-7 grid gap-x-6 border-t border-line pt-5 sm:grid-cols-2">
            {summary.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 border-b border-line py-3 sm:block sm:border-0 sm:py-2">
                <dt className="text-[13px] uppercase tracking-[0.18em] text-muted">{k}</dt>
                <dd className="text-right text-[15px] sm:mt-1 sm:text-left">{v}</dd>
              </div>
            ))}
          </dl>
        )}
        <Link href="/" className="btn btn-primary mt-8 w-full sm:w-auto">
          <span>Späť na úvod</span>
          <span className="btn-ring" aria-hidden="true">
            <ArrowRight size={17} strokeWidth={1.5} className="arrow" />
          </span>
        </Link>
      </div>
    );
  }

  const isContact = step === STEPS.length;
  const current = STEPS[step];
  const stepCls = `q-step ${dir === "back" ? "from-left" : ""} ${leaving ? "is-leaving" : ""} ${
    leaving === "back" ? "to-right" : ""
  }`;

  return (
    <div ref={rootRef} className="card scroll-mt-28 p-5 sm:p-7">
      {/* postup */}
      <div className="flex items-center justify-between gap-4">
        <p className="tabular text-[13px] text-muted" aria-live="polite">
          Krok <span className="text-text">{step + 1}</span> z {TOTAL}
        </p>
        {step > 0 && (
          <button
            type="button"
            onClick={() => go(step - 1, "back")}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-[14px] text-text/80 transition-colors active:scale-95 [@media(hover:hover)]:hover:text-gold-light"
          >
            <ArrowLeft size={16} strokeWidth={1.5} aria-hidden="true" /> Späť
          </button>
        )}
      </div>
      <div className="mt-3 h-[3px] overflow-hidden rounded-full bg-line">
        <div
          className="q-progress h-full rounded-full bg-gradient-to-r from-gold to-gold-light"
          style={{ transform: `scaleX(${(step + 1) / TOTAL})` }}
        />
      </div>

      <div key={step} className={`${stepCls} mt-6`}>
        {step === 1 && answers.service === "Porucha / havária" && (
          <div className="mb-5 flex flex-col gap-3 rounded-[14px] border border-alert/40 bg-alert/10 p-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-center gap-2.5 text-[15px]">
              <span className="dot" aria-hidden="true" /> Pri havárii je rýchlejšie zavolať.
            </p>
            <a
              href={site.phoneHref}
              className="btn btn-primary btn-sm flex-none justify-center gap-2 !px-5"
            >
              <Phone size={16} strokeWidth={1.5} aria-hidden="true" />
              Zavolať {site.phone}
            </a>
          </div>
        )}

        {!isContact && current && (
          <fieldset>
            <legend className="font-serif text-[26px] leading-tight sm:text-[30px]">{current.q}</legend>
            <div className="mt-5 grid grid-cols-1 gap-2 xs:grid-cols-2">
              {current.options.map((opt) => {
                const selected = answers[current.key] === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => choose(current.key, opt)}
                    className="tile"
                  >
                    <span className="min-w-0 break-words">{opt}</span>
                    <span className="tile-check" aria-hidden="true">
                      <Check size={14} strokeWidth={2.2} />
                    </span>
                  </button>
                );
              })}
            </div>
          </fieldset>
        )}

        {isContact && (
          <form onSubmit={submit} noValidate>
            <h3 className="font-serif text-[26px] leading-tight sm:text-[30px]">Kam vám máme zavolať?</h3>
            <div className="mt-5 grid gap-4">
              <div>
                <label htmlFor="q-name" className="mb-1.5 block text-[14px] text-text/85">
                  Meno
                </label>
                <input
                  id="q-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  className="field"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((er) => ({ ...er, name: undefined }));
                  }}
                  onFocus={keepVisible}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "q-name-err" : undefined}
                  required
                />
                {errors.name && (
                  <p id="q-name-err" className="mt-1.5 text-[14px] text-alert">
                    {errors.name}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="q-phone" className="mb-1.5 block text-[14px] text-text/85">
                  Telefón
                </label>
                <input
                  id="q-phone"
                  name="tel"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="0900 000 000"
                  className="field tabular"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (errors.phone) setErrors((er) => ({ ...er, phone: undefined }));
                  }}
                  onFocus={keepVisible}
                  aria-invalid={!!errors.phone}
                  aria-describedby={errors.phone ? "q-phone-err" : undefined}
                  required
                />
                {errors.phone && (
                  <p id="q-phone-err" className="mt-1.5 text-[14px] text-alert">
                    {errors.phone}
                  </p>
                )}
              </div>
              <fieldset>
                <legend className="mb-1.5 block text-[14px] text-text/85">Kedy vám môžeme zavolať?</legend>
                <div className="grid grid-cols-1 gap-2 xs:grid-cols-3">
                  {CALL_TIMES.map((t) => (
                    <button
                      key={t}
                      type="button"
                      aria-pressed={callTime === t}
                      onClick={() => setCallTime(t)}
                      className="tile"
                    >
                      <span>{t}</span>
                      <span className="tile-check" aria-hidden="true">
                        <Check size={14} strokeWidth={2.2} />
                      </span>
                    </button>
                  ))}
                </div>
              </fieldset>
              <div>
                <label htmlFor="q-note" className="mb-1.5 block text-[14px] text-text/85">
                  Poznámka <span className="text-muted">(nepovinná)</span>
                </label>
                <textarea
                  id="q-note"
                  name="note"
                  rows={3}
                  className="field resize-y"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  onFocus={keepVisible}
                />
              </div>
              <button
                type="submit"
                disabled={status === "sending"}
                className="btn btn-primary mt-1 w-full disabled:cursor-wait sm:w-auto sm:self-start"
              >
                <span>{status === "sending" ? "Odosiela sa…" : "Odoslať dopyt"}</span>
                <span className="btn-ring" aria-hidden="true">
                  {status === "sending" ? (
                    <span className="spinner" />
                  ) : (
                    <ArrowRight size={17} strokeWidth={1.5} className="arrow" />
                  )}
                </span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
