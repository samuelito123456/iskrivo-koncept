# Iskrivo – pravidlá projektu

- Celé zadanie je v **MASTER-PROMPT.md** – je to jediný zdroj pravdy. Pred každou fázou si ho znova prečítaj.
- Referencia dizajnu: `references/referencia-dizajn.jpg` – po každej fáze porovnaj výsledok s ňou (štýl, písmo, farby; nie obsah).
- So Samuelom komunikuj po slovensky, tykaj mu, stručne.
- Šetri limit: po každej fáze `npm run build` raz, potom commit + push. Žiadne dlhé opakované testy ani Playwright. Testuje Samuel na iPhone.
- Animuj iba `transform` a `opacity`. Sekcie nikdy nesmú ostať skryté. Hero nečaká na JS (CSS animácia). Hlavička viditeľná hneď.
- Mobil má najvyššiu prioritu: žiadne vodorovné posúvanie, nič orezané, `svh`/`lvh`, safe-area, polia min. 16 px.
- Hover iba v `@media (hover: hover) and (pointer: fine)` a po odchode kurzora sa hneď vráti.
- Formuláre: simulované odoslanie („Odosiela sa…“ → „Ďakujeme! Vaša správa bola odoslaná.“), bez poznámok typu „ukážka“.
- Na webe nič na doplnenie (žiadne TODO, Lorem ipsum, prázdne odkazy).
- Fotky si nájdeš, stiahneš a skontroluješ sám (Unsplash, záloha Pexels). Samuela nežiadaj o sťahovanie.
