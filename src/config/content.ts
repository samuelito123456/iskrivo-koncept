import {
  Cable,
  ClipboardCheck,
  LayoutGrid,
  Lightbulb,
  Smartphone,
  Zap,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  slug: string;
  href: string;
  icon: LucideIcon;
  title: string;
  text: string;
};

export const services: Service[] = [
  {
    slug: "elektroinstalacie",
    href: "/sluzby/#elektroinstalacie",
    icon: Cable,
    title: "Elektroinštalácie",
    text: "Nové rozvody v novostavbách aj kompletné rekonštrukcie bytov a domov, od projektu až po revíziu.",
  },
  {
    slug: "revizie",
    href: "/sluzby/#revizie",
    icon: ClipboardCheck,
    title: "Revízie elektro",
    text: "Revízie pri kolaudácii a predaji alebo kúpe nehnuteľnosti, aj pravidelné revízie pre firmy. Revíznu správu dostanete v deň obhliadky.",
  },
  {
    slug: "havarijna",
    href: "/havarijna-sluzba/",
    icon: Zap,
    title: "Havarijná služba 24/7",
    text: "Porucha nečaká na pracovný čas, a preto ani my. Výjazd do 60 minút.",
  },
  {
    slug: "osvetlenie",
    href: "/sluzby/#osvetlenie",
    icon: Lightbulb,
    title: "Osvetlenie",
    text: "LED osvetlenie, svetelné scény, vonkajšie a záhradné osvetlenie aj LED pásy. Navrhneme ho tak, aby priestor vyzeral lepšie.",
  },
  {
    slug: "smart-home",
    href: "/sluzby/#smart-home",
    icon: Smartphone,
    title: "Smart home",
    text: "Inteligentné ovládanie svetiel, žalúzií a kúrenia cez mobil, aj nabíjačka pre elektromobil.",
  },
  {
    slug: "rozvadzace",
    href: "/sluzby/#rozvadzace",
    icon: LayoutGrid,
    title: "Rozvádzače",
    text: "Výmena starých poistkových skríň, nové rozvádzače s prúdovými chráničmi a prepäťovou ochranou.",
  },
];
