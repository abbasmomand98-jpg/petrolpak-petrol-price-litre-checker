# PetrolPak — Petrol Price & Litre Checker (UX Concept)

**Rs 305 a litre. 9.5 litres for 10.**

Petrol prices in Pakistan now change almost daily, and pump short-measure means riders pay for litres they never receive. PetrolPak is a UX concept that checks the litres you actually got against the rupees you paid, plans a rider's month of fuel, shows dated OGRA rates, and names the 8 pump traps.

- **Live demo:** https://abbasmomand98-jpg.github.io/petrolpak-petrol-price-litre-checker/
- **Code:** https://github.com/abbasmomand98-jpg/petrolpak-petrol-price-litre-checker
- **Full case study:** https://www.behance.net/gallery/260562209/PetrolPak-Petrol-Price-Litre-Checker-(UX-Concept)

## The four tabs

- **Checker** — rupees paid + litres shown + today's rate → expected litres, short litres, rupees lost, effective Rs/litre, verdict. Sample fill: Rs 3,050 at Rs 305/litre should buy 10 litres; 9.5 litres received is 0.5 litre short — Rs 152.50 lost, an effective Rs 321.05/litre.
- **Planner** — km/month + km/litre + rate → litres needed, monthly cost, and short-measure loss at 3% / 5% / 10%. Sample rider Shahid Mehmood, 34, Lahore: 1,200 km/month at 45 km/litre = 26.67 litres = Rs 8,133/month at Rs 305; 5% short on every fill loses Rs 407/month, Rs 4,880/year.
- **Rates** — dated OGRA rates: petrol/diesel Rs 310/341 (1 Dec 2026), 301/313 (22 Dec), 302/313 (23 Dec), 303/314 (24 Dec), 305/314 (25–28 Dec 2026). Today, 28 Dec, is the last day of this window. A 40-litre fill: diesel Rs 12,560, petrol Rs 12,200 (was Rs 12,120 at Rs 303).
- **Spotter** — the 8 traps (meter not at zero, mid-fill distraction, nozzle out while the display climbs, no receipt with litres, yesterday's rate on the board, hi-octane upsells, invisible digital kits, round amounts never divided by the rate), a true/false quiz, and the complaint routes: OGRA 0800-77733 / complaint.ogra.org.pk, suspected digital tampering to NCCIA on 1799.

## How it works

Pure HTML, CSS and JavaScript — no frameworks, no build step. Open `index.html` and it runs.

- `data.js` — all canonical data in one place: dated OGRA rates, the 8 traps, quiz, checklist and grounded facts, each labelled with its date or source. The demo's "today" is pinned to 2026-12-28 so the sample story and the 25–28 Dec rate window stay stable.
- `logic.js` — pure, DOM-free functions: `checkFill` (rupees ÷ rate = litres due, short litres, rupees lost, effective price), `planner` (km ÷ average = litres, monthly cost, 3/5/10% short-measure losses), `fillCost`, `trendChange`, `scoreQuiz`, `progress`. Because the logic never touches the page, it is unit-tested directly in Node (`node test.js`).
- `app.js` — thin wiring: reads the inputs, calls the logic, renders rows. A fake-DOM smoke test (`node dom-smoke.js`) exercises tabs, inputs, quiz, checklist and reset without a browser.
- `style.css` — one stylesheet, deep petrol teal `#115E59` on warm paper `#F7FAF9`, signal amber `#F59E0B` for warnings, dark outro `#042F2E`.

The maths is deliberately plain and shown on screen: litres due is always rupees paid divided by the rate, and the effective price is always rupees paid divided by litres actually received. Every number in the demo can be checked with a phone calculator at the pump.

## What you can learn from this project

- **Separate data, logic and wiring.** Dated facts live in `data.js`, arithmetic in `logic.js`, DOM code in `app.js`. When tomorrow's OGRA rate lands, only the data file changes.
- **Make the verdict one division.** "Rupees ÷ rate = litres due" is the whole product. A checker people can verify in their head is a checker people trust.
- **Date every rate.** With daily price revisions, an undated price is misinformation. Every rate here carries its window, and the UI says when today is the last day of it.
- **Label sample data and allegations honestly.** The rider and the 5% short fill are sample data; the Lahore pump-kit claims (NCCIA raids, 28 Nov 2026) are allegations under investigation, and the copy says so everywhere they appear.
- **Test without a browser.** Pure logic plus a tiny fake DOM gives fast, dependency-free tests that run anywhere Node runs.

## Fork it

Fork this repo and adapt the pattern to your own local problem: swap `data.js` for your city's dated prices (bus fares, LPG refills, milk, flour), keep the checker/planner/rates/spotter structure, and recolour the accent. If your town has a price nobody can verify, this template is yours.

## Honesty note

Shahid Mehmood is an illustrative proto-persona — a design hypothesis, not an interviewed participant — and his riding and the sample 5% short fill are sample data. Petrol Rs 305/litre and diesel Rs 314/litre are OGRA notified maximum ex-depot prices for 25–28 Dec 2026 (petrol up Rs 2 from Rs 303; diesel unchanged); the next revision was expected 28 Dec setting the rate from 29 Dec, so check today's board before relying on these rates. Kerosene Rs 229.34 and LDO Rs 182.39 unchanged are as reported by Pakistan Observer. The 28 Nov 2026 Lahore raids (4 pumps, 14 arrests, 12 kits allegedly controlled via a mobile app) are allegations under investigation. PetrolPak is an unofficial UX concept by Muhammad Abbas Khan, not affiliated with OGRA.

Available for new projects: abbasmomand98@gmail.com
