// PetrolPak unit tests — node test.js
const D = require("./data.js");
const L = require("./logic.js");
let n = 0;
function eq(actual, expected, msg) {
  n++;
  if (actual !== expected) {
    console.error("FAIL:", msg, "expected", expected, "got", actual);
    process.exit(1);
  }
}
function ok(cond, msg) { n++; if (!cond) { console.error("FAIL:", msg); process.exit(1); } }

// Canonical data
eq(D.today, "2026-12-28", "today pinned");
eq(D.persona.name, "Shahid Mehmood", "persona");
eq(D.persona.age, 34, "persona age");
eq(D.canonical.petrolRate, 305, "petrol rate");
eq(D.canonical.dieselRate, 314, "diesel rate");
eq(D.traps.length, 8, "8 traps");
eq(D.quiz.length, 8, "8 quiz");
eq(D.checklist.length, 7, "7 checklist");
ok(D.rates.every(r => r.date && r.note), "every rate dated");
ok(D.facts.some(f => f.includes("0800-77733")), "OGRA number in facts");
ok(D.facts.some(f => f.includes("1799")), "NCCIA number in facts");
ok(D.facts.some(f => f.includes("Allegations under investigation")), "allegations labelled");
ok(!JSON.stringify(D).includes("9771"), "no unverified relief scheme");

// Checker canonical sample: Rs 3,050, 9.5L, Rs 305
const c = L.checkFill({ paid: 3050, litresShown: 9.5, rate: 305 });
eq(c.expected, 10, "expected 10L");
eq(c.short, 0.5, "short 0.5L");
eq(c.lost, 152.50, "lost Rs 152.50");
eq(c.effective, 321.05, "effective 321.05");
eq(c.shortPct, 5, "5% short");
ok(c.verdict.includes("SHORT MEASURE"), "short verdict");
// Full measure
const full = L.checkFill({ paid: 3050, litresShown: 10, rate: 305 });
eq(full.short, 0, "full short 0");
eq(full.lost, 0, "full lost 0");
eq(full.effective, 305, "full effective = rate");
ok(full.verdict.includes("FULL MEASURE"), "full verdict");
// Round amount at diesel rate
const d = L.checkFill({ paid: 3140, litresShown: 10, rate: 314 });
eq(d.expected, 10, "diesel expected");
eq(d.effective, 314, "diesel effective");
// 10% short
const ten = L.checkFill({ paid: 3050, litresShown: 9, rate: 305 });
eq(ten.short, 1, "10% short litres");
eq(ten.lost, 305, "10% lost");
eq(ten.shortPct, 10, "10% pct");
// Edge cases
eq(L.checkFill({ paid: 0, litresShown: 0, rate: 305 }).expected, 0, "zero paid");
ok(L.checkFill({ paid: 100, litresShown: 1, rate: 0 }).verdict.includes("ENTER"), "zero rate verdict");
eq(L.checkFill({ paid: "abc", litresShown: null, rate: 305 }).paid, 0, "garbage paid");

// Planner canonical sample: 1200 km, 45 km/L, Rs 305
const p = L.planner({ kmPerMonth: 1200, kmPerLitre: 45, rate: 305 });
eq(p.litres, 26.67, "26.67 litres");
eq(p.monthlyCost, 8133, "Rs 8,133/month");
eq(p.monthlyExact, 8133.33, "exact monthly");
eq(p.scenarios.length, 3, "3 scenarios");
eq(p.scenarios[0].pct, 3, "3% scenario");
eq(p.scenarios[0].monthlyLoss, 244, "3% Rs 244/mo");
eq(p.scenarios[0].yearlyLoss, 2928, "3% Rs 2,928/yr");
eq(p.scenarios[1].monthlyLoss, 407, "5% Rs 407/mo");
eq(p.scenarios[1].yearlyLoss, 4880, "5% Rs 4,880/yr");
eq(p.scenarios[2].monthlyLoss, 813, "10% Rs 813/mo");
eq(p.scenarios[2].yearlyLoss, 9760, "10% Rs 9,760/yr");
eq(p.yearlyCost, 97600, "yearly cost");
// Planner recomputes
const p2 = L.planner({ kmPerMonth: 2400, kmPerLitre: 45, rate: 305 });
eq(p2.monthlyCost, 16267, "double km double cost");
eq(L.planner({ kmPerMonth: 1200, kmPerLitre: 0, rate: 305 }).litres, 0, "zero average safe");
eq(L.planner({ kmPerMonth: 0, kmPerLitre: 45, rate: 305 }).monthlyCost, 0, "zero km");

// Fill costs
eq(L.fillCost(40, 314), 12560, "diesel 40L Rs 12,560");
eq(L.fillCost(40, 305), 12200, "petrol 40L Rs 12,200");
eq(L.fillCost(40, 303), 12120, "petrol 40L previous Rs 12,120");
eq(L.fillCost(10, 305), 3050, "sample fill cost");

// Rate change 303 -> 305
const t = L.trendChange(303, 305);
eq(t.diff, 2, "up Rs 2");
eq(t.pct2, 0.66, "0.66% rise");
eq(L.trendChange(314, 314).diff, 0, "diesel unchanged");

// Dated rates table values
const byId = {}; D.rates.forEach(r => { byId[r.id] = r; });
eq(byId["r-25-28"].price, 305, "25-28 Dec petrol");
eq(byId["r-24"].price, 303, "24 Dec petrol");
eq(byId["r-23"].price, 302, "23 Dec petrol");
eq(byId["r-22"].price, 301, "22 Dec petrol");
eq(byId["r-01"].price, 310, "1 Dec petrol");
ok(byId["r-25-28"].note.includes("last day"), "last day note");
ok(byId["kerosene"].note.includes("Pakistan Observer"), "kerosene attributed");

// Quiz + progress + formatting
eq(L.scoreQuiz(D.quiz, D.quiz.map(q => q.a)).score, 8, "quiz perfect");
eq(L.scoreQuiz(D.quiz, D.quiz.map(() => null)).score, 0, "quiz blank");
eq(L.progress(7, 7).pct, 100, "progress full");
eq(L.progress(0, 7).pct, 0, "progress empty");
eq(L.rs(8133), "Rs 8,133", "rs format");
eq(L.rs2(152.5), "Rs 152.50", "rs2 format");
eq(L.rs2(321.05), "Rs 321.05", "rs2 effective");

console.log(n + " unit assertions passed");
