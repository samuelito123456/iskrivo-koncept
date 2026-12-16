import Btn from "@/components/Btn";
import { site } from "@/config/site";

export default function HomePage() {
  return (
    <section
      data-hero
      className="panel panel-grid flex min-h-[70svh] flex-col justify-end pt-[calc(var(--header-h)+40px)]"
    >
      <span className="glow left-[-10%] top-[10%] size-[420px]" aria-hidden="true" />
      <p className="eyebrow reveal">Elektrikár Bratislava a okolie</p>
      <h1 className="h1 reveal mt-4 max-w-[16ch]" style={{ ["--i" as string]: 1 }}>
        Elektrikár, ktorý príde načas. A odíde po sebe upratané.
      </h1>
      <p className="lead reveal mt-5 max-w-[52ch]" style={{ ["--i" as string]: 2 }}>
        Elektroinštalácie, revízie, osvetlenie aj smart home. Cenu poznáte ešte pred začatím práce a
        revíznu správu dostanete v deň dokončenia.
      </p>
      <div className="reveal mt-8 flex flex-col gap-2.5 sm:flex-row" style={{ ["--i" as string]: 3 }}>
        <Btn href={site.phoneHref} icon="phone">
          Zavolať elektrikára
        </Btn>
        <Btn href="/kontakt/#dotaznik" variant="dark">
          Objednať online za 60 sekúnd
        </Btn>
      </div>
    </section>
  );
}
