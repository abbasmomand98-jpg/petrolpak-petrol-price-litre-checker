// PetrolPak pure logic — no DOM, unit-testable in Node.
// Rates are dated OGRA notified maximum ex-depot prices
// (see data.js). Persona and sample fill are sample data.
const PetrolPakLogic = (() => {
  function rs(n) { return "Rs " + Number(n).toLocaleString("en-US"); }
  function rs2(n) {
    return "Rs " + Number(n).toLocaleString("en-US",
      { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  function num(v) { return Math.max(0, Number(v) || 0); }
  function round2(n) { return Math.round(n * 100) / 100; }
  function round1(n) { return Math.round(n * 10) / 10; }
  function round0(n) { return Math.round(n); }

  // Checker: rupees paid + litres shown + rate.
  // Canonical sample: paid Rs 3,050 at Rs 305/litre,
  // 9.5 litres received (5% short). Expected 10 litres,
  // short 0.5 litre, lost Rs 152.50, effective
  // Rs 321.05/litre.
  function checkFill(input) {
    const paid = num(input.paid);
    const shown = num(input.litresShown);
    const rate = num(input.rate);
    const expected = rate > 0 ? round2(paid / rate) : 0;
    const short = round2(expected - shown);
    const lost = round2(short * rate);
    const effective = shown > 0 ? round2(paid / shown) : 0;
    const shortPct = expected > 0 ? round1(short / expected * 100) : 0;
    return {
      paid, shown, rate, expected, short, lost, effective, shortPct,
      verdict: rate <= 0
        ? "ENTER TODAY'S RATE — CHECK THE BOARD FIRST"
        : short > 0.01
          ? "SHORT MEASURE — ASK FOR THE MISSING LITRES"
          : short < -0.01
            ? "MORE THAN DUE — CHECK THE RATE ON THE BOARD"
            : "FULL MEASURE — EVERY LITRE COUNTED"
    };
  }

  // Planner: km/month + km/litre + rate, with short-measure
  // loss scenarios. Canonical sample (Shahid Mehmood):
  // 1,200 km/month, 45 km/litre, Rs 305/litre.
  // Litres = 1200 / 45 = 26.67; monthly = 26.67 x 305
  // = Rs 8,133.33, shown Rs 8,133. Loss at p% short is
  // p% of monthly spend: 3% Rs 244/mo (Rs 2,928/yr),
  // 5% Rs 407/mo (Rs 4,880/yr), 10% Rs 813/mo
  // (Rs 9,760/yr) — monthly figures rounded to whole
  // rupees, yearly = exact monthly loss x 12, rounded.
  function planner(input) {
    const km = num(input.kmPerMonth);
    const kmPerLitre = num(input.kmPerLitre);
    const rate = num(input.rate);
    const litresExact = kmPerLitre > 0 ? km / kmPerLitre : 0;
    const monthlyExact = litresExact * rate;
    const scenarios = [3, 5, 10].map(function (pct) {
      const lossExact = monthlyExact * pct / 100;
      return {
        pct: pct,
        monthlyLoss: round0(lossExact),
        yearlyLoss: round0(lossExact * 12)
      };
    });
    return {
      km, kmPerLitre, rate,
      litres: round2(litresExact),
      monthlyCost: round0(monthlyExact),
      monthlyExact: round2(monthlyExact),
      yearlyCost: round0(monthlyExact * 12),
      scenarios: scenarios
    };
  }

  // Fill cost at a dated rate. Canonical: diesel 40L at
  // Rs 314 = Rs 12,560; petrol 40L at Rs 305 = Rs 12,200
  // (Rs 12,120 at the previous Rs 303).
  function fillCost(litres, rate) {
    return round2(num(litres) * num(rate));
  }

  // Change between two dated rates (e.g. Rs 303 -> Rs 305).
  function trendChange(from, to) {
    const f = num(from), t = num(to);
    const diff = round2(t - f);
    return {
      from: f, to: t, diff,
      pct: f > 0 ? round1(diff / f * 100) : 0,
      pct2: f > 0 ? round2(diff / f * 100) : 0
    };
  }

  function scoreQuiz(quiz, answers) {
    let score = 0; const detail = quiz.map((item, i) => {
      const ok = answers[i] === item.a; if (ok) score++;
      return { ok, why: item.why };
    });
    return { score, total: quiz.length, detail };
  }
  function progress(done, totalItems) {
    return { done, total: totalItems,
      pct: totalItems ? Math.round(done / totalItems * 100) : 0 };
  }
  return { rs, rs2, checkFill, planner, fillCost,
           trendChange, scoreQuiz, progress };
})();
if (typeof module !== "undefined") module.exports = PetrolPakLogic;
