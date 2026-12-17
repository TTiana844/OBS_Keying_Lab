# OBS Lab: bezpečnostná záplata (server rozhoduje, osobný PIN, kontrola kopírovania, ústne preskúšanie)

Rovnaká záplata ako v Insta360 Lab, prenesená do OBS Lab. Obsah cvičení, tutoriály, učebnica, metodická príručka a hodnotiace kritériá (30 / 25 / 20 / 25) ostali nezmenené.

## Súbory
| Súbor | Stav | Čo robí |
|---|---|---|
| `api/evaluate.js` | NOVÝ (nahrádza starý) | prompt, model a limity určuje server; PIN; ochrana pred manipuláciou; porovnávanie odovzdaní; limity |
| `api/teacher.js` | NOVÝ (nahrádza starý) | pôvodný + PIN-y, ústne preskúšanie; príručka zachovaná |
| `api/_pin.js`, `_similar.js`, `_oral.js`, `_guard.js` | PRIDAŤ | PIN, porovnávanie, ústne otázky, ochrana |
| `api/_prompt.js` | PRIDAŤ | systémový prompt: rubrika OBS Lab doslovne z pôvodnej stránky + bezpečnostné pravidlá |
| `api/_exercises.js` | PRIDAŤ | zadania a referenčné údaje (už nie sú potrebné v prehliadači) |
| `index.html` | NOVÝ (nahrádza starý) | PIN pole, výber odovzdávajúceho pri tíme, tlačidlá PIN-y a Ústne preskúšanie, značky 🚩 🔁 🗣 |
| `package.json`, `package-lock.json` | NOVÉ | pribudla knižnica `jpeg-js` |
| `test/*.test.mjs` | voliteľné | automatické testy |

`api/config.js`, `api/_db.js`, `api/_handbook.js`, `img/` a PDF sa nemenia. **Nahraj všetko naraz v jednom commite.**

## Nasadenie
1. Vo Verceli nastav `PIN_SALT` (rovnaký ako v Insta360 Lab, ak spolu zdieľate databázu).
2. Nahraj všetko naraz a počkaj na nasadenie.
3. Učiteľ → PIN-y žiakov → Vytvoriť chýbajúce PIN-y → Vytlačiť lístky.
