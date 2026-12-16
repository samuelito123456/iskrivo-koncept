# MASTER PROMPT – Iskrivo (koncept webu pre elektrikára)

Si senior frontend developer a dizajnér. Postav kompletný, hotový web podľa tohto zadania. Toto je jediný zdroj pravdy: drž sa ho presne, nič nevynechávaj a nič si nevymýšľaj nad rámec, ak to tu nie je povedané.

- **Klient:** Novum Agency (novumagency.sk) – Samuel a Patrik. Web je **koncept do portfólia** (vymyslená firma, nekomerčný).
- **Komunikácia so Samuelom:** po slovensky, tykaj mu. Krátko a vecne.
- **Jazyk webu:** slovenčina, zákazníkom sa **vyká**.
- **Testovanie:** robí Samuel na iPhone (Safari, Messenger, Instagram). Ty netestuješ dlhými opakovanými testami (pozri „Šetrenie limitu“).

---

## 0. Šetrenie limitu a pracovný postup (dôležité)

1. Pracuj po **fázach** (kapitola 14). Po každej fáze: `npm run build` **raz** (kontrola, že build prejde), potom `git add -A && git commit -m "..." && git push`.
2. Žiadne dlhé opakované testy, žiadny Playwright/Puppeteer, žiadne opakované buildy v slučke. Ak build zlyhá, oprav chybu a spusti build znova – to je v poriadku.
3. Dev server nespúšťaj na pozadí donekonečna. Ak ho spustíš na kontrolu, po kontrole ho vypni.
4. Po každej fáze napíš Samuelovi 2–4 vety: čo je hotové a čo má otestovať na iPhone.
5. Nepýtaj sa na veci, ktoré sú v tomto zadaní. Pýtaj sa len, ak niečo naozaj chýba (napr. URL GitHub repozitára).
6. Na webe **nesmie byť nič na doplnenie** – žiadne „Lorem ipsum“, „doplniť“, „TODO“, „sem príde text“, prázdne odkazy `#`. Všetko je hotové a pôsobí ako web skutočnej firmy.

---

## 1. Technológie

- **Next.js** (najnovší stabilný, App Router) + **TypeScript** + **Tailwind CSS** (najnovší stabilný).
- **GSAP** (vrátane ScrollTrigger) + **Lenis** (balík `lenis`).
- **Statický export:** v `next.config` nastav `output: 'export'`, `images: { unoptimized: true }`, `trailingSlash: true`.
- Ikony: **lucide-react** (tenké čiary, `strokeWidth={1.5}`).
- Fonty cez `next/font/google` so `subsets: ['latin', 'latin-ext']` (slovenská diakritika!):
  - **Crimson Pro** – nadpisy (váhy 400, 500),
  - **Montserrat** – iba obrovský nápis „ISKRIVO“ v hero (váha 600),
  - **Inter** – texty, menu, tlačidlá, popisky (400, 500, 600).
- **Hosting:** Vercel (zadarmo, koncept). Statický export Vercel podporuje bez ďalšieho nastavovania.
- Jedna konštanta `SITE_URL` v `src/config/site.ts` (default `https://iskrivo.vercel.app`). Všetky absolútne URL (OG obrázok, sitemap, canonical) z nej. Po nasadení ju Samuel/ty zmeníte na skutočnú Vercel URL.
- Git: inicializuj repozitár. Ak je nainštalované a prihlásené `gh`, vytvor verejný repozitár `iskrivo-koncept` a pushni. Ak nie, popýtaj od Samuela URL repozitára a pridaj ho ako `origin`.

---

## 2. Referencia dizajnu

V priečinku `references/` je **`referencia-dizajn.jpg`** (web architektonického štúdia z Pinterestu).

- **Preber z nej:** štýl, písmo (serif nadpisy + čisté bezpätkové texty), farby (tmavá uhľová + teplá zlatá), „panelový“ vzhľad (sekcie v zaoblených tmavých blokoch s medzerou), obrovský polopriehľadný nápis cez hero fotku, matné sklenené karty, pilulkové tlačidlá (biela pilulka s čiernym krúžkom a šípkou), tenké zlaté ikony, malé popisky veľkými písmenami s rozostupom, teplé večerné fotky.
- **Nepreberaj:** obsah, texty, témy (architektúra, interiéry), blok s recenziami. Rozloženie sekcií je dané v kapitolách 6–10 podľa nášho obsahu.
- Po každej fáze si referenciu **otvor a porovnaj** s tým, čo si postavil (farby, písmo, medzery, zaoblenia, tlačidlá, celkový dojem). Ak sa to odlišuje, oprav to.

---

## 3. Dizajn systém

### Farby (CSS premenné + Tailwind theme)
| Token | Hodnota | Použitie |
|---|---|---|
| `--bg` | `#0E0E0E` | pozadie stránky (medzi panelmi) |
| `--panel` | `#171717` | panely sekcií |
| `--card` | `#202020` | karty |
| `--line` | `rgba(255,255,255,0.08)` | okraje, oddeľovače |
| `--text` | `#F3F1EC` | hlavný text (teplá biela) |
| `--muted` | `#A7A29A` | vedľajší text |
| `--gold` | `#C9A46A` | akcent: ikony, popisky, čiary prúdu |
| `--gold-light` | `#E2C48F` | svetlejší akcent, žiara |
| `--alert` | `#E8893A` | IBA havarijné prvky (pulzujúca bodka, štítok NONSTOP) |

Hlavné CTA: biela pilulka (`#F3F1EC`) s tmavým textom (`#111`) a čiernym krúžkom so šípkou vpravo. Vedľajšie CTA: tmavá pilulka s okrajom `--line`.

### Typografia
- Nadpisy H1/H2: Crimson Pro 400–500, `line-height: 1.05–1.15`, veľkosti cez `clamp()` (H1 mobil ~40 px → desktop ~76 px; H2 mobil ~32 px → desktop ~52 px).
- Hero nápis **ISKRIVO**: Montserrat 600, obrovský (`clamp(64px, 19vw, 260px)`), letter-spacing mierne záporný, farba biela s lineárnym prechodom do priehľadna (`background-clip: text`), opacity ~0.85. Musí sa zmestiť na šírku na 360 px displeji bez orezania.
- Texty: Inter 400, 16–18 px, `line-height: 1.6`, farba `--muted` pre podnadpisy.
- Popisky nad nadpismi (eyebrow): Inter 500, 11–12 px, VEĽKÉ PÍSMENÁ, `letter-spacing: 0.3em`, farba `--gold`.
- Čísla (štatistiky, ceny): `font-variant-numeric: tabular-nums`.

### Komponenty a tvary
- Panely sekcií: `border-radius: 24px` (mobil 20px), pozadie `--panel`, vnútorný padding desktop 64–80 px, mobil 20–24 px. Medzi panelmi 12 px (mobil 8 px), okraj stránky 12 px (mobil 8 px). Hero je tiež panel (fotka zaoblená).
- Karty: `--card`, okraj `1px --line`, `border-radius: 18px`.
- Sklenené karty (hero, odznaky na fotkách): `background: rgba(30,30,30,0.45)`, `backdrop-filter: blur(14px)` (**statický**, nikdy ho neanimuj), okraj `rgba(255,255,255,0.12)`.
- Ikony: lucide, zlaté, tenké. V kartách služieb vpravo dole malý krúžok so šípkou (ako referencia).
- Jemná technická mriežka (tenké čiary 1 px, opacity 0.04) v pozadí niektorých panelov – statické CSS pozadie.
- Žiara: statický `radial-gradient` v zlatej s nízkou priehľadnosťou. Animuje sa len `transform`/`opacity`, nikdy `filter`.

### Logo
Textové logo „iskrivo“ (Inter 600 alebo Montserrat 600, malé písmená), bodku nad prvým „i“ nahrádza malá zlatá iskra/blesk (SVG). Pod logom drobný popis „ELEKTRO SERVIS“ (eyebrow štýl). Logo vytvor ako SVG komponent, použi ho aj na favicon.

---

## 4. Fotky – nájdi, stiahni a skontroluj ich SÁM

Samuel fotky **nesťahuje**. Celé to robíš ty.

### Postup
1. Pre každú fotku nájdi vhodnú fotku na **Unsplash** (použi web search, napr. `site:unsplash.com/photos modern house dusk lights`, alebo otvor `https://unsplash.com/s/photos/<výraz>`).
2. Stiahni ju (`curl -L "https://unsplash.com/photos/<ID>/download?force=true" -o ...` alebo priamo URL `https://images.unsplash.com/photo-...?w=2600&q=85`).
3. **Pozri sa na každú fotku** (otvor obrázok) a skontroluj: sedí obsah, orientácia, teplé večerné svetlo, žiadne logá ani nápisy, dobrá kvalita. Ak nesedí, nájdi inú.
4. Ak Unsplash sťahovanie blokuje, použi **Pexels** (`https://images.pexels.com/photos/<ID>/pexels-photo-<ID>.jpeg?auto=compress&cs=tinysrgb&w=2600`). Samuela nikdy nežiadaj o stiahnutie.
5. Optimalizuj cez `sharp` (dev závislosť, jednorazový skript `scripts/optimize-images.mjs`): WebP vo šírkach 640 / 1080 / 1600 / 2400 (q ~78), uložené do `public/images/`. Použi `<img srcset sizes>` alebo `<picture>`, `loading="lazy"` všade okrem hero (hero: `fetchpriority="high"`, bez lazy), vždy `width`/`height` alebo `aspect-ratio` (žiadne skákanie layoutu).
6. Zdroj a autora každej fotky zapíš do `public/images/CREDITS.md`. V pätičke drobne „Fotografie: Unsplash“ (prípadne „Unsplash, Pexels“).

### Zoznam fotiek (všetky: teplé večerné svetlo, bez lôg a nápisov, min. 2000 px na dlhšej strane)
| Súbor | Kde | Čo má byť na fotke | Orientácia | Hľadacie výrazy |
|---|---|---|---|---|
| `hero-dom` | Domov – hero (desktop) | moderný dom za súmraku, všetky svetlá zapnuté | na šírku | modern house dusk lights, modern house night, luxury home evening lighting |
| `hero-dom-mobil` | Domov – hero (mobil) | rovnaký typ záberu, dom dobre viditeľný na výšku | na výšku | modern house night vertical, house exterior lights evening |
| `havaria` | Domov – havarijný pás, Havarijná – hero | elektrikár s baterkou alebo rozvádzač v tme | na šírku | electrician flashlight, electrical panel dark, electrician night |
| `elektroinstalacie` | Služby | rozvody v stene, kabeláž pri rekonštrukcii | na šírku | electrician wiring wall, electrical installation renovation |
| `revizie` | Služby | meranie multimetrom / revíznym prístrojom | na šírku | electrician multimeter, electrical testing |
| `osvetlenie` | Služby | moderný interiér s LED a závesnými svetlami večer | na šírku | modern interior lighting evening, pendant lights living room |
| `smart-home` | Služby | ovládanie domu cez tablet/mobil, svetlá v pozadí | na šírku | smart home control tablet, smart home lighting |
| `rozvadzac` | Služby | nový, úhľadne zapojený rozvádzač s ističmi | na šírku | circuit breaker panel, electrical distribution board |
| `elektrikar` | Domov – Prečo Iskrivo | elektrikár pri práci, sústredený, čisté prostredie | na výšku | electrician working, electrician portrait |
| `realizacia-1` | Domov – Realizácie | moderný byt so zapnutými svetlami | na šírku | modern apartment interior night |
| `realizacia-2` | Domov – Realizácie | obývačka s LED pásom v strope | na šírku | led strip ceiling living room |
| `realizacia-3` | Domov – Realizácie | osvetlenie záhrady a fasády večer | na šírku | garden lighting house night, facade lighting |
| `realizacia-4` | Domov – Realizácie | kuchyňa s osvetlením pod skrinkami | na šírku | kitchen under cabinet lighting, modern kitchen evening |
| `cta` | Záverečné CTA (všetky stránky) | detail teplého závesného svietidla / žiarovky | na šírku | warm pendant light, edison bulb dark |
| `og-image.jpg` | OG náhľad | vyrob z `hero-dom`: 1200×630 JPG, tmavé prekrytie, logo iskrivo + text „Elektrikár Bratislava · NONSTOP“ | – | – |

Služba „Havarijná služba“ na stránke Služby používa fotku `havaria`.

---

## 5. Firemné údaje (používaj presne tieto)

- **Názov:** Iskrivo, s.r.o. (vymyslená firma – koncept)
- **Oblasť:** Bratislava a okolie do 40 km
- **Telefón (aj havarijná linka):** 0915 406 456 → `tel:+421915406456` (reálne číslo Novum Agency – volanie naozaj funguje, žiadne vyskakovacie okno)
- **E-mail:** ahoj@novumagency.sk → `mailto:` (reálny, funguje)
- **Pracovný čas:** Po–Pi 7:00–18:00 · Havarijná linka NONSTOP
- **Sídlo (zobrazenie):** Bratislava
- Pätička, spodný riadok: **„Koncept – vymyslená firma. Web vytvorila Novum Agency“** (odkaz na https://novumagency.sk, `target="_blank" rel="noopener"`). Toto je jediné miesto, kde je uvedené, že ide o koncept.

---

## 6. Spoločné prvky (na všetkých stránkach)

### Horný pás (nad hlavičkou)
Tenký pás: pulzujúca oranžová bodka (`--alert`) + **„Havarijná služba NONSTOP – výjazd do 60 minút“** · odkaz „0915 406 456 →“ (`tel:`). Na mobile skrátene: „NONSTOP · výjazd do 60 min · Zavolať →“.

### Hlavička
- Viditeľná **okamžite** (server-renderovaná, nečaká na JS, žiadna úvodná animácia, ktorá by ju skryla).
- Desktop: logo vľavo · menu v strede v tmavej pilulke (aktívna položka v bielej pilulke ako na referencii): **Domov · Služby a cenník · Havarijná služba · Kontakt** · vpravo biela pilulka **„Zavolať“** s krúžkom a ikonou telefónu.
- Po odscrollovaní ~40 px dostane hlavička tmavé polopriehľadné pozadie s blur (zmena len cez `opacity` pseudo-elementu).
- Mobil: logo · kruhové tlačidlo telefónu · hamburger. Menu sa otvorí ako celoobrazovkový panel (`transform`/`opacity`), veľké položky, dole CTA „Zavolať“ a „Objednať elektrikára“. Pri otvorenom menu zamkni scroll stránky (bez skákania). Zatvorenie: krížik, klik na položku, klávesa Esc.

### Mobilná spodná lišta (len < 1024 px)
Fixná lišta dole: **[📞 Zavolať]** (biela pilulka, `tel:`) a **[⚡ Objednať]** (tmavá pilulka, odkaz na `/kontakt/#dotaznik`). Ikony z lucide, nie emoji.
- Vysunie sa (`translateY`) až po odscrollovaní hero sekcie; na stránke Kontakt sa skryje, keď je dotazník vo viewporte (aby nezakrývala formulár ani klávesnicu).
- `padding-bottom: env(safe-area-inset-bottom)`; obsahu stránky pridaj spodný priestor, aby lišta nikdy nezakryla pätičku.

### Záverečné CTA (na konci každej stránky, nad pätičkou)
Panel ako spodná karta referencie, 3 časti:
- vľavo **H2: „Elektrina nie je na experimenty. Nechajte to na nás.“** + podnadpis „Zavolajte alebo nám napíšte a ozveme sa ešte dnes.“
- v strede kontakty s ikonami: telefón 0915 406 456 (Zavolať), e-mail ahoj@novumagency.sk (Napísať), Bratislava a okolie do 40 km,
- vpravo karta s fotkou `cta` a bielou pilulkou **„Objednať elektrikára“** (→ `/kontakt/#dotaznik`).
- Mobil: pod sebou, fotka s tlačidlom na konci.

### Pätička
Logo + krátky popis „Elektroinštalácie, revízie a havarijná služba v Bratislave a okolí.“ · stĺpec Stránky (4 odkazy) · stĺpec Kontakt (telefón, e-mail, Po–Pi 7:00–18:00, Havarijná linka NONSTOP) · spodný riadok: „© 2026 Iskrivo, s.r.o.“ · „Fotografie: Unsplash“ · **„Koncept – vymyslená firma. Web vytvorila Novum Agency“**. Žiadne odkazy na neexistujúce stránky (žiadne „Ochrana osobných údajov“, ak ju nevytvoríš).

---

## 7. Stránka DOMOV `/`

### 7.1 Hero (panel s fotkou `hero-dom`, na mobile `hero-dom-mobil` cez `<picture>`)
- Výška: desktop `min-height: 100svh` mínus okraje (fallback `100vh`), mobil `min-height: 100svh` (fallback `100vh`; **nie** čisté `100vh`). Fotka `object-fit: cover`, tmavé prekrytie zdola (gradient), aby bol text čitateľný.
- Cez hornú časť fotky obrovský nápis **ISKRIVO** (pozri typografiu), pod ním drobný eyebrow „ELEKTRO SERVIS · BRATISLAVA“.
- Vľavo dole:
  - eyebrow: **ELEKTRIKÁR BRATISLAVA A OKOLIE**
  - **H1: „Elektrikár, ktorý príde načas. A odíde po sebe upratané.“**
  - podnadpis: „Elektroinštalácie, revízie, osvetlenie aj smart home. Cenu poznáte ešte pred začatím práce a revíznu správu dostanete v deň dokončenia.“
  - tlačidlá: biela pilulka **„Zavolať elektrikára“** (`tel:`) · tmavá pilulka **„Objednať online za 60 sekúnd“** (→ `/kontakt/#dotaznik`)
  - pod tlačidlami drobne so zlatými fajkami: „Pevná cena vopred · Oprávnenie §21–§24 · Záruka 36 mesiacov“
- Vpravo (desktop) 3 sklenené karty pod sebou: **12+** „rokov praxe“ · **3 400+** „zákaziek“ · **60 min** „výjazd pri havárii“. Vľavo dole na fotke drobne „OD ROKU 2014“.
- Mobil: nápis ISKRIVO hore cez celú šírku, H1 a tlačidlá pod sebou (tlačidlá na celú šírku), 3 sklenené karty v jednom riadku (kompaktné, nič nesmie pretiecť na 360 px).

### 7.2 Havarijný pás
Panel rozdelený: vľavo eyebrow „HAVARIJNÁ SLUŽBA 24/7“ (oranžová bodka), **H2: „Vypadol prúd? Iskrí zásuvka? Voláme sa hneď.“**, text „Pri poruche nečakáte na termín. Technik k vám vyrazí do 60 minút, a to aj v noci, cez víkend a sviatky.“, tlačidlá **„Zavolať havarijnú linku“** (biela, `tel:`) a **„Viac o havarijnej službe“** (tmavá, → `/havarijna-sluzba/`). Vpravo fotka `havaria` so sklenenou kartou „NONSTOP · do 60 min“. Mobil: fotka hore, text pod ňou.

### 7.3 Služby
Vľavo eyebrow „NAŠE SLUŽBY“ + **H2: „Všetko okolo elektriny. Od zásuvky po celý dom.“** + tmavá pilulka „Služby a cenník“. Vpravo 6 kariet (desktop 3×2 alebo 6 v rade ako referencia, podľa šírky). Každá karta: zlatá ikona, názov (Crimson Pro), krátky text, krúžok so šípkou. Celá karta je odkaz na `/sluzby/#<kotva>`.
1. **Elektroinštalácie** (`#elektroinstalacie`, ikona Cable) – Nové rozvody v novostavbách aj kompletné rekonštrukcie bytov a domov, od projektu až po revíziu.
2. **Revízie elektro** (`#revizie`, ClipboardCheck) – Revízie pri kolaudácii a predaji alebo kúpe nehnuteľnosti, aj pravidelné revízie pre firmy. Revíznu správu dostanete v deň obhliadky.
3. **Havarijná služba 24/7** (`/havarijna-sluzba/`, Zap) – Porucha nečaká na pracovný čas, a preto ani my. Výjazd do 60 minút.
4. **Osvetlenie** (`#osvetlenie`, Lightbulb) – LED osvetlenie, svetelné scény, vonkajšie a záhradné osvetlenie aj LED pásy. Navrhneme ho tak, aby priestor vyzeral lepšie.
5. **Smart home** (`#smart-home`, Smartphone) – Inteligentné ovládanie svetiel, žalúzií a kúrenia cez mobil, aj nabíjačka pre elektromobil.
6. **Rozvádzače** (`#rozvadzace`, LayoutGrid) – Výmena starých poistkových skríň, nové rozvádzače s prúdovými chráničmi a prepäťovou ochranou.
Mobil: karty pod sebou ako riadky (ikona vľavo, názov + text, šípka vpravo). Nič sa neposúva do strany.

### 7.4 Prečo Iskrivo
Vľavo eyebrow „PREČO ISKRIVO“ + **H2: „Spoľahlivosť, ktorú vidno.“** + 6 záruk (zlatá ikona, názov, text) v mriežke 2×3 (mobil 2 stĺpce, pri < 380 px 1 stĺpec):
- **Pevná cena vopred** – Cenu vám povieme ešte pred začatím práce a nič nepribudne bez vášho súhlasu.
- **Prídeme v dohodnutom čase** – Ak meškáme viac ako 15 minút, výjazd platíme my.
- **Čisto a bez neporiadku** – Pracujeme s návlekmi, plachtami a priemyselným vysávačom.
- **Záruka 36 mesiacov** – Na všetku našu prácu dávame písomnú záruku.
- **Certifikovaní technici** – Máme oprávnenia podľa vyhlášky 508/2009 a pravidelne sa školíme.
- **Všetko na papieri** – Revízna správa, fotodokumentácia aj schéma rozvádzača.
Vpravo fotka `elektrikar` (na výšku) so sklenenou kartou „Záruka **36** mesiacov“. Mobil: fotka nad zárukami.

### 7.5 Postup spolupráce
Eyebrow „AKO TO FUNGUJE“ + **H2: „Od telefonátu po hotovú prácu v 4 krokoch.“** 4 karty s veľkými serifovými číslami 01–04 a čiarou prúdu:
1. **Ozvete sa** – zavoláte alebo vyplníte krátky dotazník (60 s).
2. **Obhliadka a cena** – prídeme, pozrieme sa na to a povieme vám pevnú cenu.
3. **Realizácia** – v dohodnutom termíne, čisto a bez naťahovania.
4. **Odovzdanie** – revízna správa, záruka a vysvetlenie, ako všetko funguje.
Desktop: vedľa seba, vodorovná čiara. Mobil: pod sebou, zvislá čiara vľavo.

### 7.6 Realizácie
Eyebrow „UKÁŽKY PRÁC“ + **H2: „Ukážky našej práce.“** + tmavá pilulka „Objednať elektrikára“. 4 fotky vedľa seba (zaoblené ako referencia), pod každou popis:
1. `realizacia-1` – „Rekonštrukcia 3-izbového bytu“ · Petržalka
2. `realizacia-2` – „LED osvetlenie obývačky“ · Ružinov
3. `realizacia-3` – „Osvetlenie záhrady a fasády“ · Chorvátsky Grob
4. `realizacia-4` – „Osvetlenie kuchynskej linky“ · Senec
Mobil: vodorovný natívny swipe (`overflow-x: auto`, `scroll-snap-type: x mandatory`, karta ~82 % šírky, ďalšia vytŕča), bez JS knižnice. Skry scrollbar, ponechaj plynulé natívne posúvanie.

### 7.7 Záverečné CTA + pätička (kapitola 6)

---

## 8. Stránka SLUŽBY A CENNÍK `/sluzby/`

### 8.1 Úvod (menší hero panel bez veľkej fotky)
Eyebrow „SLUŽBY A CENNÍK“ · **H1: „Všetko okolo elektriny. Od zásuvky po celý dom.“** · podnadpis „Elektroinštalácie, revízie, osvetlenie, smart home aj rozvádzače. Pre byty, rodinné domy aj firmy v Bratislave a okolí.“ · tlačidlá „Zavolať“ a „Zistiť presnú cenu“ (→ dotazník). Pod tým rad pilulkových odkazov na kotvy 6 služieb.

### 8.2 6 služieb (striedavo fotka vľavo / vpravo, mobil fotka hore)
Každá: kotva (`id`), eyebrow s číslom (01–06), H2 názov, text z 7.3, zoznam **„Čo zahŕňa“** so zlatými fajkami, CTA.
1. **Elektroinštalácie** `#elektroinstalacie` – fotka `elektroinstalacie` – Nové rozvody v novostavbách · Kompletná rekonštrukcia bytu a domu · Projekt a výber materiálu · Revízia po dokončení v cene – CTA „Chcem cenovú ponuku“
2. **Revízie elektro** `#revizie` – `revizie` – Východisková revízia pri kolaudácii · Revízia pri predaji a kúpe nehnuteľnosti · Pravidelné revízie pre firmy a prevádzky · Revízna správa v deň obhliadky – CTA „Objednať revíziu“
3. **Havarijná služba 24/7** `#havarijna` – `havaria` – Výpadok prúdu a vyhadzujúci istič · Iskrenie a zápach spáleniny · Voda v elektroinštalácii · Výjazd do 60 minút, NONSTOP – CTA „Zavolať hneď“ (`tel:`) + odkaz „Viac o havarijnej službe“
4. **Osvetlenie** `#osvetlenie` – `osvetlenie` – Návrh osvetlenia interiéru · LED pásy, bodové a závesné svetlá · Svetelné scény a stmievanie · Vonkajšie a záhradné osvetlenie – CTA „Poradiť s osvetlením“
5. **Smart home** `#smart-home` – `smart-home` – Ovládanie svetiel, žalúzií a kúrenia z mobilu · Inteligentné zásuvky a scény · Nabíjacia stanica pre elektromobil · Konzultácia zdarma – CTA „Konzultácia zdarma“
6. **Rozvádzače** `#rozvadzace` – `rozvadzac` – Výmena starej poistkovej skrine · Prúdové chrániče a prepäťová ochrana · Prehľadné popísanie ističov · Schéma rozvádzača do ruky – CTA „Vymeniť rozvádzač“
Všetky CTA okrem `tel:` vedú na `/kontakt/#dotaznik`.

### 8.3 Cenník (id `cennik`)
Vľavo eyebrow „CENNÍK“ + **H2: „Orientačný cenník“** + text „Ceny sú s DPH. Presnú cenu vám povieme po obhliadke alebo telefonicky.“ + biela pilulka **„Zistiť presnú cenu“** (→ dotazník). Vpravo riadky oddelené tenkými zlatými čiarami (názov vľavo, cena vpravo, tabular-nums):

| Služba | Cena |
|---|---|
| Výjazd Bratislava | 25 € |
| Hodinová sadzba | od 35 €/h |
| Havarijný výjazd 24/7 | od 79 € |
| Výmena zásuvky / vypínača | od 15 €/ks |
| Montáž svietidla | od 25 € |
| Revízia bytu | od 120 € |
| Revízia rodinného domu | od 220 € |
| Výmena rozvádzača | od 450 € |
| Nová elektroinštalácia | od 55 €/m² |
| Smart home | individuálne · konzultácia zdarma |

Mobil: riadky na celú šírku, dlhé názvy sa zalomia, cena vždy vpravo, nič neorezané.

### 8.4 Záverečné CTA + pätička

---

## 9. Stránka HAVARIJNÁ SLUŽBA `/havarijna-sluzba/`

### 9.1 Hero (panel s fotkou `havaria`, tmavé prekrytie)
Eyebrow s pulzujúcou oranžovou bodkou „NONSTOP · 24/7“ · **H1: „Havarijná služba elektrikára NONSTOP“** · podnadpis „Výjazd do 60 minút v Bratislave a okolí – v noci, cez víkend aj sviatky.“ · veľká biela pilulka **„Zavolať 0915 406 456“** (`tel:`) · pod ňou drobne „Hovor prijímame 24 hodín denne.“ · sklenené karty: **60 min** výjazd · **24/7** aj sviatky · **od 79 €** havarijný výjazd. Výška ako hero na Domove (svh, safe-area).

### 9.2 Čo riešime
Eyebrow „ČO RIEŠIME“ + **H2: „S čím vám pomôžeme hneď.“** 6 kariet s ikonami:
- **Výpadok prúdu** – v celom byte, dome alebo jednej časti.
- **Vyhadzujúci istič** – istič alebo chránič, ktorý sa nedá zapnúť.
- **Iskrenie a zápach spáleniny** – zo zásuvky, vypínača alebo rozvádzača.
- **Voda v elektroinštalácii** – po zatečení alebo prasknutom potrubí.
- **Poškodený rozvádzač** – po skrate, búrke alebo mechanickom poškodení.
- **Porucha po búrke** – zničené zásuvky a spotrebiče po prepätí.

### 9.3 Ako to prebieha
**H2: „Od hovoru po opravu.“** 3 kroky s číslami 01–03 a čiarou prúdu:
1. **Zavoláte** – poviete nám, čo sa deje, a my vám hneď povieme orientačnú cenu.
2. **Vyrazíme do 60 minút** – technik príde s vybavením na väčšinu porúch.
3. **Zabezpečíme a opravíme** – najprv zaistíme bezpečnosť, potom poruchu odstránime.

### 9.4 Cena a bezpečnostná rada (dva panely vedľa seba, mobil pod sebou)
- **Koľko to stojí:** Havarijný výjazd 24/7 **od 79 €** · Bežný výjazd v pracovné dni 7:00–18:00 **25 €** · text „Príplatok mimo pracovného času vám vždy povieme vopred, ešte do telefónu.“
- **Kým prídeme** (zvýraznený panel s ikonou ShieldAlert): „Ak je to bezpečné, vypnite hlavný istič. Nedotýkajte sa poškodených častí. Ak cítite dym alebo vidíte oheň, volajte **112**.“

### 9.5 FAQ k havárii (akordeón, rovnaký komponent ako v kapitole 10.3)
- **Ako rýchlo viete prísť?** – Pri havárii do 60 minút, na bežné práce zvyčajne do 2–5 pracovných dní.
- **Platí sa za havarijný výjazd aj v noci viac?** – Áno, mimo pracovného času platí príplatok. Vopred vám povieme presnú sumu.
- **Čo mám urobiť, kým prídete?** – Ak je to bezpečné, vypnite hlavný istič a nedotýkajte sa poškodených častí. Ak cítite dym alebo vidíte oheň, volajte 112.
- **Dá sa platiť kartou?** – Áno, na mieste kartou, alebo prevodom na faktúru.

### 9.6 Záverečné CTA + pätička

---

## 10. Stránka KONTAKT `/kontakt/`

### 10.1 Dotazník (id `dotaznik`) – hlavný konverzný prvok
Panel: vľavo (desktop) eyebrow „OBJEDNAŤ ELEKTRIKÁRA“, **H1: „Objednajte elektrikára za 60 sekúnd.“**, podnadpis „Stačí niekoľko ťuknutí. Ozveme sa vám do 30 minút v pracovnom čase.“, pod tým 3 výhody so zlatými fajkami (Pevná cena vopred · Výjazd do 60 min pri havárii · Záruka 36 mesiacov) a pilulka „Radšej zavolať“ (`tel:`). Vpravo dotazník. Mobil: nadpis hore, dotazník pod ním na celú šírku.

**Pravidlá dotazníka:**
- **1 otázka = 1 krok.** Odpovede sú veľké dlaždice (min. výška 56 px), výber **jedným ťuknutím** → automaticky ďalší krok po ~250 ms (s vizuálnym potvrdením výberu).
- Hore ukazovateľ postupu („Krok 2 z 6“ + čiara, `scaleX`). Tlačidlo „Späť“ (od 2. kroku). Výbery sa pamätajú pri návrate.
- **Kontakt až na konci.** Nič orezané na mobile: výška kontajnera sa prispôsobí obsahu (žiadne fixné výšky, žiadne absolútne pozicovanie krokov, ktoré by orezalo obsah), dlhé texty sa zalamujú.
- Kroky:
  1. **S čím potrebujete pomôcť?** Porucha / havária · Nová elektroinštalácia · Rekonštrukcia · Revízia · Osvetlenie · Smart home · Rozvádzač · Iné
     – pri „Porucha / havária“ sa po výbere v ďalšom kroku nad otázkou zobrazí oranžový pruh: „Pri havárii je rýchlejšie zavolať.“ + tlačidlo „Zavolať 0915 406 456“ (`tel:`). Dotazník pokračuje normálne.
  2. **O aký objekt ide?** Byt · Rodinný dom · Firma / prevádzka · Novostavba
  3. **Aký je rozsah?** Malá oprava · Jedna miestnosť · Celý byt / dom · Neviem posúdiť
  4. **Kedy to potrebujete?** Čo najskôr · Do týždňa · Do mesiaca · Len plánujem
  5. **Kde?** Bratislava · Senec · Pezinok · Malacky · Iné
  6. **Kam vám máme zavolať?** Meno (povinné) · Telefón (povinné, `type="tel"`, `inputmode="tel"`, `autocomplete="tel"`) · Kedy vám môžeme zavolať: dlaždice Doobeda · Poobede · Kedykoľvek · Poznámka (nepovinná, textarea) → biela pilulka **„Odoslať dopyt“**
- Polia: `font-size` min. 16 px (Safari nepribližuje), `autocomplete` (`name`, `tel`), zrozumiteľná chybová hláška pod poľom („Zadajte meno.“, „Zadajte telefónne číslo.“, kontrola min. 9 číslic). Po zameraní poľa na mobile nech pole nie je schované pod klávesnicou alebo spodnou lištou.
- **Odoslanie je simulované, ale musí pôsobiť úplne skutočne:** po kliknutí tlačidlo prejde do stavu „Odosiela sa…“ so spinnerom (~1,2 s), potom sa dotazník nahradí ďakovnou obrazovkou: zlatý ✓ s iskrou, **„Ďakujeme! Vaša správa bola odoslaná.“**, text „Ozveme sa vám čo najskôr – zvyčajne do 30 minút v pracovnom čase. Ak je to súrne, zavolajte nám na 0915 406 456.“, zhrnutie výberu (služba, objekt, termín, lokalita) a tlačidlo „Späť na úvod“. Nič sa reálne neodosiela, žiadny `fetch`, žiadna poznámka typu „ukážka / nič sa neodosiela“.
- **Toto isté platí pre akýkoľvek iný formulár na webe** – vždy realisticky „odošle“ a ukáže poďakovanie.

### 10.2 Kontakty a oblasť pôsobenia
Dva panely vedľa seba (mobil pod sebou):
- **Kontakty:** Telefón 0915 406 456 (Zavolať) · E-mail ahoj@novumagency.sk (Napísať) · Pracovný čas Po–Pi 7:00–18:00 · Havarijná linka NONSTOP (oranžová bodka).
- **Oblasť pôsobenia:** eyebrow „KDE PÔSOBÍME“, **H2: „Bratislava a okolie do 40 km.“**, obce ako tmavé pilulky: Bratislava (všetky mestské časti) · Senec · Pezinok · Modra · Malacky · Stupava · Šamorín · Chorvátsky Grob · Bernolákovo · Ivanka pri Dunaji. Pulzujúci zlatý bod pri „Bratislava“. Text: „Bývate mimo tohto zoznamu? Zavolajte nám, do 40 km od Bratislavy prídeme.“

### 10.3 FAQ (akordeón)
Vľavo eyebrow „ČASTÉ OTÁZKY“ + **H2: „Na čo sa nás často pýtate.“**, vpravo otázky:
1. **Ako rýchlo viete prísť?** – Pri havárii do 60 minút, na bežné práce zvyčajne do 2–5 pracovných dní.
2. **Koľko stojí obhliadka?** – Pri objednaní zákazky je zadarmo. Bez objednávky ju účtujeme ako výjazd (25 €).
3. **Platí sa za havarijný výjazd aj v noci viac?** – Áno, mimo pracovného času platí príplatok. Vopred vám povieme presnú sumu.
4. **Robíte aj revíziu pri predaji bytu?** – Áno a revíznu správu dostanete v deň obhliadky.
5. **Potrebujem pri rekonštrukcii projekt?** – Pri väčšej rekonštrukcii áno. Projekt vám vieme zabezpečiť.
6. **Dávate záruku?** – Áno, 36 mesiacov na prácu a na materiál podľa výrobcu.
7. **Dá sa platiť kartou?** – Áno, na mieste kartou, alebo prevodom na faktúru.
8. **Pracujete aj pre firmy?** – Áno, robíme pravidelné revízie, údržbu aj servisné zmluvy.
Akordeón: tlačidlo s `aria-expanded`, ikona + sa otočí na × (`rotate`). Otvorenie: výška sa zmení okamžite, obsah sa objaví cez `opacity` + `translateY(6px→0)`. Viac otázok môže byť otvorených naraz.

### 10.4 Záverečné CTA + pätička

---

## 11. Animácie (plynulé, iPhone-safe)

### Tvrdé pravidlá
- Animuj **iba `transform` a `opacity`**. Nikdy neanimuj `width/height/top/left/margin/filter/backdrop-filter/box-shadow/clip-path`.
- Žiadne prvky „putujúce“ medzi sekciami, žiadne pinovanie na mobile, žiadne horizontálne scroll-jacking sekcie.
- **Sekcie nikdy nesmú ostať skryté:**
  - Skrytý počiatočný stav reveal prvkov platí iba vtedy, keď má `<html>` triedu `js` (pridaj ju inline skriptom v `<head>`). Bez JS je všetko viditeľné.
  - Reveal rieš cez `IntersectionObserver` + CSS transition (trieda `is-in`), `once`. Prvky, ktoré sú pri načítaní už vo viewporte, sa zobrazia hneď.
  - Poistka: 2,5 s po načítaní pridaj `is-in` všetkým zostávajúcim prvkom, ktoré sú nad aktuálnou pozíciou scrollu alebo vo viewporte; ak `IntersectionObserver` neexistuje, zobraz všetko okamžite. Pri navigácii medzi stránkami (Next.js klient) observer znova inicializuj.
- `prefers-reduced-motion: reduce` → žiadne animácie, všetko viditeľné, Lenis vypnutý.
- Trvanie reveal 0,6–0,8 s, easing `cubic-bezier(0.22, 1, 0.36, 1)`, posun max 24 px (mobil 16 px), stagger 60–80 ms.
- `will-change` len počas animácie, nie trvalo na desiatkach prvkov.

### Plynulý scroll
- **Lenis iba na desktope:** `(pointer: fine) and (min-width: 1024px)` a nie v in-app prehliadači (user agent obsahuje `FBAN`, `FBAV`, `Instagram`, `Messenger`). Na mobile natívny scroll. Lenis prepoj s GSAP ScrollTrigger (`lenis.on('scroll', ScrollTrigger.update)`, ticker). Kotvy (`#dotaznik`, `#cennik`) musia fungovať s Lenis aj bez neho (offset pod hlavičkou: `scroll-margin-top`).

### Hero – NESMIE čakať na JavaScript
Čisté CSS `@keyframes` v globálnom CSS, spustia sa hneď pri vykreslení:
- **„Zapnutie žiarivky“:** fotka `opacity` 0 → 0.6 → 0.15 → 0.85 → 0.4 → 1 počas ~1,1 s (desktop), mobil kratšie ~0,7 s s 2 bliknutiami. Tmavé pozadie panelu je viditeľné od začiatku.
- Nápis ISKRIVO: `opacity` 0→1 + `translateY(20px→0)`, oneskorenie 0,3 s.
- H1 riadky vychádzajú zo „štrbiny“ (wrapper `overflow:hidden`, riadok `translateY(105%→0)`), stagger 0,1 s, začiatok 0,5 s. Riadky rozdeľ ručne v JSX (nie JS split), aby to fungovalo bez JS.
- Podnadpis, tlačidlá, sklenené karty: `opacity` + `translateY`, postupne do ~1,4 s.
- Desktop navyše (JS, voliteľné vylepšenie): statická zlatá žiara za textom sa jemne posúva za myšou (`transform`, lerp, max 30 px). Mobil nie.
- Hlavička je viditeľná okamžite, bez animácie.

### Po sekciách
| Prvok | Desktop | Mobil |
|---|---|---|
| Horný pás | oranžová bodka pulzuje (`scale`+`opacity`, CSS loop) | rovnako |
| Hlavička | pozadie sa objaví po scrolle (`opacity`) | rovnako |
| Sklenené karty – čísla | počítadlo od 0 (GSAP/rAF, raz, pri vstupe), `tabular-nums` | rovnako |
| Havarijný pás | pod nadpisom sa „natiahne prúd“: zlatá čiara `scaleX 0→1` zľava (origin left), kruh okolo ikony telefónu pulzuje | rovnako |
| Karty služieb | reveal so staggerom; **hover**: `translateY(-4px)`, rozžiari sa zlatý okraj (pseudo-element s `opacity`), ikona krátko blikne, šípka sa posunie | len reveal |
| Prečo Iskrivo | ikony sa „rozsvecujú“ jedna po druhej (`opacity` 0.25 → 1 s krátkym bliknutím) | rovnako |
| Cenník | riadky reveal so staggerom; hover riadku: jemné zvýraznenie pozadia (pseudo-element `opacity`) | len reveal |
| Postup | vodorovná čiara prúdu sa plní podľa scrollu (GSAP ScrollTrigger `scrub`, `scaleX`), kroky sa rozsvietia, keď k nim čiara dorazí | zvislá čiara `scaleY 0→1` jednorazovo pri vstupe (bez scrubu), kroky reveal postupne |
| Realizácie / fotky | odkrytie: wrapper `translateY(24px→0)`+`opacity`, obrázok `scale(1.12→1)`; jemný paralax (`yPercent` ±6, scrub) | odkrytie bez paralaxu |
| Oblasť pôsobenia | pilulky obcí „vyskočia“ (`scale 0.9→1`+`opacity`, stagger), zlatý bod pulzuje | rovnako |
| Dotazník | ťuknutie: `scale(0.97)`; prechod krokov: starý `translateX(-24px)`+`opacity 0`, nový z `translateX(24px)`; progress `scaleX`; po odoslaní ✓ s iskrou (`scale`+`opacity`) | rovnako |
| FAQ | ikona `rotate(45deg)`, obsah `opacity`+`translateY` | rovnako |
| Záverečné CTA | za nadpisom sa roztiahne zlatá žiara (`scale 0.6→1`+`opacity`); cez bielu pilulku občas prebehne odlesk (pseudo-element `translateX`, CSS loop každých ~4 s) | rovnako, žiara menšia |
| Mobilná spodná lišta | – | vysunutie `translateY(100%→0)` po hero; skrytie pri dotazníku |
| Mobilné menu | – | panel `opacity`+`translateY`, položky stagger |

### Hover pravidlá (desktop)
- Všetky hover efekty iba v `@media (hover: hover) and (pointer: fine)`. Na dotykových zariadeniach sa hover nesmie „zaseknúť“.
- Po odchode kurzora sa efekt **hneď** vráti (transition späť max 150–200 ms, žiadne oneskorenie, žiadne GSAP animácie, ktoré by dobiehali).
- Tlačidlá: biela pilulka – krúžok so šípkou sa posunie o 4 px a otočí šípku; tmavá pilulka – okraj zosvetlie. Aktívny stav (`:active`) `scale(0.97)` aj na mobile.

---

## 12. Mobil a responzivita (najvyššia priorita)

- **Mobile-first.** Navrhuj od 360 px; testovacie šírky 360, 375, 390, 430, 768, 1024, 1280, 1440+. Na žiadnej šírke **nesmie vzniknúť vodorovné posúvanie** (`overflow-x: clip` na `body` len ako poistka – príčiny oprav).
- Nič neorezané: texty sa zalamujú (`overflow-wrap: anywhere` pri dlhých slovách typu „Elektroinštalácie“), tlačidlá na mobile na celú šírku, ak sa nezmestia vedľa seba.
- Ťukacie plochy min. 48×48 px, rozostupy medzi odkazmi min. 8 px.
- Viewport: `width=device-width, initial-scale=1, viewport-fit=cover`; `theme-color` `#0E0E0E`.
- **Výšky:** `svh`/`lvh` s fallbackom `vh` (`min-height: 100vh; min-height: 100svh;`). Nikdy nepoužívaj `100vh` ako jedinú hodnotu na iOS.
- **Safe-area:** `env(safe-area-inset-*)` pre hlavičku, mobilné menu, spodnú lištu a pätičku.
- Formulárové polia min. 16 px. Žiadne `user-scalable=no`.
- Plynulosť v Safari aj v Messengeri/Instagrame: žiadne ťažké animácie počas scrollu, `backdrop-filter` iba statický a len na pár prvkoch, žiadne veľké `box-shadow` animácie, obrázky správne veľké (srcset).
- Fonty `display: swap`, žiadne skákanie layoutu (rezervované rozmery obrázkov).

---

## 13. SEO, OG, favicon

- Každá stránka: vlastný `title` a `description` (slovensky), `canonical`, `lang="sk"`.
  - Domov: „Elektrikár Bratislava – Iskrivo | Elektroinštalácie, revízie, NONSTOP“
  - Služby: „Služby a cenník elektrikára – Iskrivo Bratislava“
  - Havarijná: „Havarijná služba elektrikára NONSTOP Bratislava – Iskrivo“
  - Kontakt: „Objednať elektrikára – Iskrivo Bratislava“
- **OG + Twitter karty:** `metadataBase` = `SITE_URL`, obrázok `/og-image.jpg` **1200×630**, v meta tagoch **absolútna URL** (`https://.../og-image.jpg`), `og:locale` `sk_SK`, `og:type` `website`, `twitter:card` `summary_large_image`.
- **Favicon:** `app/icon.svg` (iskra/logo), `app/apple-icon.png` 180×180, `favicon.ico`.
- **`sitemap.xml`** a **`robots.txt`** cez `app/sitemap.ts` a `app/robots.ts` (`export const dynamic = 'force-static'`), absolútne URL zo `SITE_URL`, všetky 4 stránky.
- JSON-LD `Electrician` (LocalBusiness) na Domove: názov, telefón, e-mail, oblasť (Bratislava), otváracie hodiny, URL.
- Stránka 404 (`app/not-found.tsx`) v rovnakom dizajne: „Táto stránka neexistuje.“ + tlačidlá „Na úvod“ a „Zavolať“.

---

## 14. Fázy práce (po každej build → commit → push → krátka správa Samuelovi)

1. **Základ:** Next.js projekt, Tailwind, fonty, dizajn tokeny, logo SVG, layout (horný pás, hlavička + mobilné menu, pätička, mobilná spodná lišta, záverečné CTA), reveal systém s poistkou, Lenis (desktop), git + GitHub repozitár.
2. **Fotky:** nájdi, stiahni, skontroluj (pozri sa na každú), optimalizuj do WebP, `CREDITS.md`, `og-image.jpg`.
3. **Domov** (celá stránka vrátane hero animácie v CSS).
4. **Služby a cenník.**
5. **Havarijná služba.**
6. **Kontakt + dotazník** (simulované odoslanie, ďakovná obrazovka).
7. **Dokončenie:** SEO, OG, favicon, sitemap, robots, 404, JSON-LD, kontrola všetkých textov (žiadne „doplniť“, žiadne prázdne odkazy), porovnanie s referenciou, kontrola mobilu na šírkach z kapitoly 12 (len vizuálne, bez dlhých testov). Napíš Samuelovi, ako nasadiť na Vercel (alebo ak je Vercel CLI prihlásené, nasaď sám).

Po fáze 7 napíš Samuelovi krátky zoznam, čo má otestovať na iPhone (Safari + Messenger + Instagram): hero načítanie, menu, spodná lišta, dotazník až po ďakovnú obrazovku, tlačidlo Zavolať, swipe realizácií, FAQ.
