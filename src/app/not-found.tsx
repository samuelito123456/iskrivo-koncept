import type { Metadata } from "next";
import Btn from "@/components/Btn";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Stránka neexistuje – Iskrivo",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section
      data-hero
      className="panel panel-grid flex min-h-[70vh] flex-col justify-center pt-[calc(var(--header-h)+40px)] [min-height:70svh]"
    >
      <span className="glow left-[-10%] top-[-10%] size-[460px]" aria-hidden="true" />
      <p className="eyebrow hero-in" style={{ ["--d" as string]: "0.1s" }}>
        Chyba 404
      </p>
      <h1 className="h1 mt-4">
        <span className="slit" style={{ ["--i" as string]: -3 }}>
          <span>Táto stránka neexistuje.</span>
        </span>
      </h1>
      <div className="hero-in mt-8 flex flex-col gap-2.5 sm:flex-row" style={{ ["--d" as string]: "0.4s" }}>
        <Btn href="/" className="w-full sm:w-auto">
          Na úvod
        </Btn>
        <Btn href={site.phoneHref} variant="dark" icon="phone" className="w-full sm:w-auto">
          Zavolať
        </Btn>
      </div>
    </section>
  );
}
