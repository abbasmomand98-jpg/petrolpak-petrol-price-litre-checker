// PetrolPak canonical data. Demo "today" pinned 28 Dec 2026.
// Grounded facts (web-searched 28 Dec 2026, use ONLY these):
// OGRA notification: petrol Rs 305/litre, high-speed diesel
// Rs 314/litre, effective 25-28 Dec 2026 (petrol up Rs 2
// from Rs 303; diesel unchanged). 28 Dec is the last day of
// this window; next revision expected 28 Dec setting the
// rate from 29 Dec. Recent dated rates: 1 Dec petrol 310 /
// diesel 341; 22 Dec 301 / 313; 23 Dec 302 / 313; 24 Dec
// 303 / 314; 25-28 Dec 305 / 314. Kerosene Rs 229.34 and
// LDO Rs 182.39 unchanged (reported by Pakistan Observer).
// Pricing: federal cabinet approved a changed pricing
// mechanism 30 Oct 2026; government switched to a daily
// fuel price review, OGRA publishes daily prices. Rates are
// notified maximum ex-depot prices.
// 28 Nov 2026: NCCIA raided 4 petrol pumps in Lahore,
// arrested 14 people, recovered 12 electronic kits allegedly
// fitted inside dispensers and controlled via a mobile app
// ("Home Load") to deliver less fuel while the display
// showed the full amount. Allegations under investigation.
// Complaint routes: OGRA 0800-77733 / complaint.ogra.org.pk;
// suspected digital tampering to NCCIA on 1799. Pump checks:
// meter starts at zero, watch whole fill, printed receipt
// with litres, photograph display, note station/date/
// dispenser. Inspectors use a certified 5-litre measure.
// Persona and sample fill are SAMPLE data.
const PetrolPakData = {
  today: "2026-12-28",
  persona: { name: "Shahid Mehmood", age: 34, city: "Lahore", job: "delivery rider" },
  canonical: {
    petrolRate: 305, dieselRate: 314, previousPetrol: 303,
    samplePaid: 3050, expectedLitres: 10, receivedLitres: 9.5,
    shortLitres: 0.5, shortPct: 5, lostRs: 152.50, effectiveRate: 321.05,
    kmPerMonth: 1200, kmPerLitre: 45, litresPerMonth: 26.67,
    monthlyCost: 8133,
    loss3Monthly: 244, loss3Yearly: 2928,
    loss5Monthly: 407, loss5Yearly: 4880,
    loss10Monthly: 813, loss10Yearly: 9760,
    diesel40: 12560, petrol40: 12200, petrol40Previous: 12120
  },
  // Dated OGRA rates for the Rates tab. Every row dated.
  rates: [
    { id: "r-25-28", name: "Petrol / diesel — 25-28 Dec 2026", date: "25-28 Dec 2026",
      price: 305, note: "petrol Rs 305/litre (up Rs 2 from Rs 303) · diesel Rs 314/litre (unchanged) · today 28 Dec is the last day of this window" },
    { id: "r-24", name: "Petrol / diesel — 24 Dec 2026", date: "24 Dec 2026",
      price: 303, note: "petrol Rs 303/litre · diesel Rs 314/litre" },
    { id: "r-23", name: "Petrol / diesel — 23 Dec 2026", date: "23 Dec 2026",
      price: 302, note: "petrol Rs 302/litre · diesel Rs 313/litre" },
    { id: "r-22", name: "Petrol / diesel — 22 Dec 2026", date: "22 Dec 2026",
      price: 301, note: "petrol Rs 301/litre · diesel Rs 313/litre" },
    { id: "r-01", name: "Petrol / diesel — 1 Dec 2026", date: "1 Dec 2026",
      price: 310, note: "petrol Rs 310/litre · diesel Rs 341/litre" },
    { id: "kerosene", name: "Kerosene / LDO", date: "reported Dec 2026",
      price: 229.34, note: "kerosene Rs 229.34 and LDO Rs 182.39 unchanged (reported by Pakistan Observer)" },
    { id: "mechanism", name: "Daily price review", date: "from 30 Oct 2026",
      price: 0, note: "federal cabinet approved a changed pricing mechanism 30 Oct 2026; daily fuel price review, OGRA publishes daily notified maximum ex-depot prices" },
    { id: "next", name: "Next revision", date: "expected 28 Dec 2026",
      price: 0, note: "next revision expected 28 Dec 2026, setting the rate from 29 Dec 2026 — check the board before you fill" }
  ],
  // Fill-size comparison at today's dated rates.
  trend: [
    { date: "Petrol 40L at Rs 305 — 25-28 Dec 2026", price: 12200, note: "40 x Rs 305" },
    { date: "Petrol 40L at Rs 303 — 24 Dec 2026", price: 12120, note: "40 x Rs 303, the previous rate" },
    { date: "Diesel 40L at Rs 314 — 25-28 Dec 2026", price: 12560, note: "40 x Rs 314" },
    { date: "Sample fill: Rs 3,050 for 10L, 9.5 received (SAMPLE)", price: 321.05, note: "effective Rs 321.05/litre, Rs 152.50 lost" }
  ],
  traps: [
    { title: "Meter not reset to zero",
      fix: "Watch the display start at 0.00 before the nozzle lifts. If it starts above zero, you are paying for the last customer's fuel." },
    { title: "Attendant distracts you mid-fill",
      fix: "Sign this, pay now, look over there — keep your eyes on the display for the whole fill." },
    { title: "Nozzle out while the display still climbs",
      fix: "A display that jumps, freezes or keeps climbing after the nozzle is out is a red flag. Photograph it." },
    { title: "No printed receipt, or receipt without litres",
      fix: "Ask for a printed receipt showing litres, rate and amount — without litres you cannot check the fill." },
    { title: "Old rate still on the board after a daily revision",
      fix: "Prices now change almost daily (daily review since 30 Oct 2026). Petrol is Rs 305/litre for 25-28 Dec 2026 — check today's board." },
    { title: "Hi-octane upsell or mixing you didn't ask for",
      fix: "If you asked for regular petrol, say no to silent mixing or an upsell you never agreed to." },
    { title: "Invisible digital short-measure kit",
      fix: "28 Nov 2026: NCCIA raided 4 Lahore pumps, arrested 14 people and recovered 12 electronic kits allegedly fitted inside dispensers and controlled via a mobile app to deliver less fuel while the display showed the full amount. Allegations under investigation. Suspected tampering: NCCIA 1799." },
    { title: "Paying a round amount and never checking litres",
      fix: "Rupees / rate = litres due. Sample: Rs 3,050 / Rs 305 = 10 litres due; 9.5 received is Rs 152.50 lost." }
  ],
  quiz: [
    { q: "Petrol is Rs 305/litre and diesel Rs 314/litre for 25-28 Dec 2026 (OGRA).", a: true,
      why: "OGRA notification: petrol Rs 305 (up Rs 2 from Rs 303), diesel Rs 314 unchanged, 25-28 Dec 2026. Today 28 Dec is the last day of the window." },
    { q: "Rs 3,050 at Rs 305/litre should buy exactly 10 litres.", a: true,
      why: "3,050 / 305 = 10 litres due. The sample fill received 9.5 litres — 0.5 litre, Rs 152.50, lost." },
    { q: "A 5% short measure costs the same effective price per litre.", a: false,
      why: "Trap #8 — sample Rs 3,050 / 9.5 litres = Rs 321.05/litre effective, not Rs 305." },
    { q: "Fuel prices in Pakistan are still revised only once a month.", a: false,
      why: "The federal cabinet approved a changed pricing mechanism on 30 Oct 2026 and the government switched to a daily fuel price review; OGRA publishes daily prices." },
    { q: "Shahid (sample) loses about Rs 407/month to a 5% short measure.", a: true,
      why: "Sample: 1,200 km/month at 45 km/litre = 26.67 litres = Rs 8,133/month at Rs 305. 5% of Rs 8,133 is about Rs 407/month, Rs 4,880/year." },
    { q: "The Lahore pump kits are proven fact, case closed.", a: false,
      why: "28 Nov 2026 NCCIA raids recovered 12 kits allegedly used to short-deliver fuel — allegations under investigation, not proven." },
    { q: "A 40-litre diesel fill at Rs 314 costs Rs 12,560.", a: true,
      why: "40 x Rs 314 = Rs 12,560. Petrol 40L at Rs 305 is Rs 12,200 (was Rs 12,120 at Rs 303)." },
    { q: "Complaints go to OGRA on 0800-77733, tampering to NCCIA on 1799.", a: true,
      why: "OGRA 0800-77733 / complaint.ogra.org.pk; suspected digital tampering to NCCIA on 1799." }
  ],
  checklist: [
    "Check today's OGRA rate on the board (petrol Rs 305, 25-28 Dec 2026)",
    "Meter starts at zero before the nozzle lifts",
    "Watch the whole fill — no signing or paying mid-fill",
    "Display steady: no jumps, freezes or climbing after nozzle out",
    "Printed receipt with litres, rate and amount",
    "Divide rupees by rate — litres due vs litres shown",
    "Photograph the display; note station, date and dispenser"
  ],
  facts: [
    "OGRA notification: petrol Rs 305/litre, high-speed diesel Rs 314/litre, effective 25-28 Dec 2026 (petrol up Rs 2 from Rs 303; diesel unchanged). Today 28 Dec 2026 is the last day of this window; next revision expected 28 Dec setting the rate from 29 Dec",
    "Recent dated rates (petrol / diesel, Rs per litre): 1 Dec 2026 310 / 341; 22 Dec 301 / 313; 23 Dec 302 / 313; 24 Dec 303 / 314; 25-28 Dec 305 / 314",
    "Kerosene Rs 229.34 and LDO Rs 182.39 unchanged (reported by Pakistan Observer)",
    "Federal cabinet approved a changed pricing mechanism 30 Oct 2026; government switched to a daily fuel price review, OGRA publishes daily prices. Rates are notified maximum ex-depot prices",
    "28 Nov 2026: NCCIA raided 4 petrol pumps in Lahore, arrested 14 people, recovered 12 electronic kits allegedly fitted inside dispensers and controlled via a mobile app (\"Home Load\") to deliver less fuel while the display showed the full amount. Allegations under investigation",
    "Complaint routes: OGRA 0800-77733 / complaint.ogra.org.pk; suspected digital tampering to NCCIA on 1799",
    "Pump checks: meter starts at zero, watch the whole fill, printed receipt with litres, photograph the display, note station/date/dispenser. Inspectors use a certified 5-litre measure test",
    "Sample story: Shahid Mehmood, 34, Lahore delivery rider (proto-persona, sample) — 1,200 km/month at 45 km/litre = 26.67 litres = Rs 8,133/month at Rs 305; sample 5% short measure loses Rs 407/month, Rs 4,880/year"
  ]
};
if (typeof module !== "undefined") module.exports = PetrolPakData;
