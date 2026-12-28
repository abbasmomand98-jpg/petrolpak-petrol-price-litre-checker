// PetrolPak DOM smoke test — fake DOM, node dom-smoke.js
const fs = require("fs");
let n = 0;
function ok(cond, msg) { n++; if (!cond) { console.error("FAIL:", msg); process.exit(1); } }
function has(id, s, msg) { ok(els[id].innerHTML.includes(s) || els[id].textContent.includes(s), msg + " (missing: " + s + ")"); }

class El {
  constructor(tag) {
    this.tagName = tag; this.children = []; this.style = {}; this.className = "";
    this._innerHTML = ""; this.textContent = ""; this.value = ""; this.checked = false;
    this.selected = false; this.listeners = {};
  }
  set innerHTML(v) {
    this._innerHTML = v;
    const re = /id="([^"]+)"/g; let m;
    while ((m = re.exec(v))) { if (!els[m[1]]) els[m[1]] = new El("div"); }
  }
  get innerHTML() { return this._innerHTML; }
  appendChild(c) {
    this.children.push(c);
    if (c.selected) this.value = c.value;
    if (!this.value) this.value = c.value;
    return c;
  }
  addEventListener(ev, fn) { (this.listeners[ev] = this.listeners[ev] || []).push(fn); }
  dispatch(ev) { (this.listeners[ev] || []).forEach(fn => fn()); }
}

const html = fs.readFileSync(__dirname + "/index.html", "utf8");
const els = {};
let m; const idRe = /id="([^"]+)"/g;
while ((m = idRe.exec(html))) els[m[1]] = new El("div");
ok(Object.keys(els).length >= 20, "index.html exposes ids");
const valRe = /id="([^"]+)"[^>]*value="([^"]*)"/g;
while ((m = valRe.exec(html))) els[m[1]].value = m[2];

global.document = {
  getElementById: id => { if (!els[id]) els[id] = new El("div"); return els[id]; },
  createElement: tag => new El(tag)
};

global.PetrolPakData = require("./data.js");
global.PetrolPakLogic = require("./logic.js");
require("./app.js");

// Initial checker: sample Rs 3,050, 9.5L, Rs 305
has("check-result", "Rs 3,050 paid, 9.50 litres received", "canonical totals");
has("check-result", "10.00 L", "expected litres");
has("check-result", "Rs 152.50 lost", "lost amount");
has("check-result", "Rs 321.05/litre", "effective rate");
has("check-result", "5.0% of the fill", "short pct");
has("check-result", "SHORT MEASURE", "verdict");
has("check-summary", "last day of the window", "window note");
// Full measure
els["check-litres"].value = "10"; els["check-btn"].dispatch("click");
has("check-result", "FULL MEASURE", "full verdict");
ok(!els["check-result"].innerHTML.includes("lost"), "no lost row at full measure");
// Diesel rate
els["check-paid"].value = "3140"; els["check-rate"].value = "314";
els["check-btn"].dispatch("click");
has("check-result", "Rs 314.00/litre", "diesel effective");

// Planner canonical (Shahid Mehmood sample)
has("plan-result", "Rs 8,133 / month of petrol", "planner hero");
has("plan-result", "26.67", "litres per month");
has("plan-result", "Rs 244/mo", "3% loss");
has("plan-result", "Rs 407/mo", "5% loss");
has("plan-result", "Rs 4,880/yr", "5% yearly");
has("plan-result", "Rs 813/mo", "10% loss");
has("checklist-progress", "0 of 7", "checklist start");
els["check-item-0"].checked = true; els["check-item-0"].dispatch("change");
has("checklist-progress", "1 of 7", "checklist progress");
// Riding change recomputes
els["plan-km"].value = "2400"; els["plan-btn"].dispatch("click");
has("plan-result", "Rs 16,267 / month", "double km recomputes");

// Rates
has("rates-list", "25-28 Dec 2026", "current window dated");
has("rates-list", "last day of this window", "last day note");
has("rates-list", "1 Dec 2026", "1 Dec dated");
has("rates-list", "Pakistan Observer", "kerosene attributed");
has("trend-list", "Rs 12,560", "diesel 40L");
has("trend-list", "Rs 12,200", "petrol 40L");
has("trend-list", "Rs 12,120", "petrol 40L previous");
has("trend-list", "up Rs 2", "rate change");

// Spotter
has("flags-list", "Meter not reset to zero", "trap 1");
has("flags-list", "digital short-measure kit", "trap 7");
has("facts-strip", "0800-77733", "OGRA fact");
has("facts-strip", "1799", "NCCIA fact");
has("facts-strip", "Allegations under investigation", "allegations labelled");
const D = global.PetrolPakData;
D.quiz.forEach((q, i) => { els["quiz-" + i + (q.a ? "-true" : "-false")].checked = true; });
els["quiz-btn"].dispatch("click");
has("quiz-result", "8 of 8", "quiz perfect score");
has("quiz-result", "Rs 305 a litre", "quiz reward line");

// Tabs (Checker / Planner / Rates / Spotter)
els["tab-planner"].dispatch("click");
ok(els["section-planner"].style.display === "", "planner visible");
ok(els["section-checker"].style.display === "none", "checker hidden");
ok(els["tab-planner"].className.includes("active"), "planner tab active");
els["tab-rates"].dispatch("click");
ok(els["section-rates"].style.display === "", "rates visible");
els["tab-checker"].dispatch("click");
ok(els["section-checker"].style.display === "", "checker visible again");

// Reset
els["reset-demo"].dispatch("click");
has("check-result", "Rs 3,050 paid, 9.50 litres received", "reset checker");
has("plan-result", "Rs 8,133 / month of petrol", "reset planner");
ok(els["quiz-result"].innerHTML === "", "reset quiz cleared");

// HTML honesty + structure
["SAMPLE DATA", "sample data", "unofficial",
 "abbasmomand98@gmail.com", "Rs 305 a litre. 9.5 litres for 10.",
 "Shahid Mehmood", "Rs 8,133", "Rs 407", "25–28 Dec 2026",
 "0800-77733", "1799", "allegations under investigation"].forEach(s => ok(html.includes(s), "html contains " + s));
["data.js", "logic.js", "app.js", "style.css"].forEach(f => ok(html.includes(f), "html loads " + f));
ok(!html.includes("9771"), "no unverified relief scheme in html");

console.log(n + " DOM assertions passed");
