import { Mail, MapPin, Phone } from "lucide-react";
import Btn from "./Btn";
import Photo from "./Photo";
import { site } from "@/config/site";

const contacts = [
  { icon: Phone, value: site.phone, label: "Zavolať", href: site.phoneHref },
  { icon: Mail, value: site.email, label: "Napísať", href: site.emailHref },
  { icon: MapPin, value: "Bratislava a okolie", label: "do 40 km", href: null },
];

export default function FinalCta() {
  return (
    <section aria-labelledby="final-cta-title" className="panel panel-grid">
      <div className="grid gap-8 lg:grid-cols-[1.15fr_1fr_1.05fr] lg:items-center lg:gap-10 xl:gap-14">
        <div className="relative">
          <span
            className="glow reveal-pop left-[-20%] top-[-60%] size-[300px] lg:size-[460px]"
            aria-hidden="true"
          />
          <h2 id="final-cta-title" className="h2 reveal max-w-[14ch]">
            Elektrina nie je na experimenty. Nechajte to na nás.
          </h2>
          <p className="lead reveal mt-4 max-w-[38ch]" style={{ ["--i" as string]: 1 }}>
            Zavolajte alebo nám napíšte a ozveme sa ešte dnes.
          </p>
        </div>

        <ul className="flex flex-col gap-2 lg:gap-5">
          {contacts.map(({ icon: Icon, value, label, href }, i) => {
            const content = (
              <>
                <span className="grid size-11 flex-none place-items-center rounded-full border border-line text-gold">
                  <Icon size={18} strokeWidth={1.5} />
                </span>
                <span className="min-w-0">
                  <span className="tabular block break-words text-[15px] text-text">{value}</span>
                  <span className="block text-[13px] text-muted">{label}</span>
                </span>
              </>
            );
            return (
              <li key={value} className="reveal" style={{ ["--i" as string]: i + 1 }}>
                {href ? (
                  <a href={href} className="text-link flex min-h-12 items-center gap-3.5 py-1 transition-colors">
                    {content}
                  </a>
                ) : (
                  <div className="flex min-h-12 items-center gap-3.5 py-1">{content}</div>
                )}
              </li>
            );
          })}
        </ul>

        <div className="reveal-photo relative overflow-hidden rounded-[18px] bg-card">
          <div className="aspect-[16/10] w-full lg:aspect-[4/3]">
            <Photo
              name="cta"
              alt="Teplé svetlo závesnej žiarovky v tmavej miestnosti"
              sizes="(min-width: 1024px) 32vw, 100vw"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
          <div className="absolute inset-x-3 bottom-3 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2">
            <Btn href="/kontakt/#dotaznik" shine full className="sm:w-auto sm:whitespace-nowrap">
              Objednať elektrikára
            </Btn>
          </div>
        </div>
      </div>
    </section>
  );
}
