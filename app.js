// PetrolPak demo wiring. "Today" is pinned to 2026-12-28 so
// the sample story (Shahid Mehmood, Lahore) stays stable and
// the OGRA rate window 25-28 Dec 2026 is "today".
(function () {
  var D = PetrolPakData, L = PetrolPakLogic;
  var TODAY = D.today; // "2026-12-28"
  function el(id) { return document.getElementById(id); }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
  function row(name, sub, val) {
    return '<div class="row"><div><span class="name">' + esc(name) + '</span>' +
      '<div class="sub">' + esc(sub) + '</div></div><div class="val">' + esc(val) + '</div></div>';
  }

  var tabs = ["checker", "planner", "rates", "spotter"];
  tabs.forEach(function (t) {
    el("tab-" + t).addEventListener("click", function () {
      tabs.forEach(function (u) {
        el("section-" + u).style.display = u === t ? "" : "none";
        el("tab-" + u).className = "tab-btn" + (u === t ? " active" : "");
      });
    });
  });

  // Checker — rupees paid / litres shown / rate recompute.
  function renderCheck() {
    var r = L.checkFill({
      paid: el("check-paid").value,
      litresShown: el("check-litres").value,
      rate: el("check-rate").value
    });
    var big = L.rs(r.paid) + " paid, " + r.shown.toFixed(2) +
      " litres received";
    var body = "At " + L.rs(r.rate) + "/litre you were due " +
      r.expected.toFixed(2) + " litres. Verdict: " + r.verdict + ".";
    var html = '<div class="hero"><p class="eyebrow">LITRE CHECK · ' +
      esc(TODAY) + '</p><div class="big">' + esc(big) + '</div><p>' +
      esc(body) + '</p></div>';
    html += row("Expected litres",
      L.rs(r.paid) + " / " + L.rs(r.rate) + " per litre",
      r.expected.toFixed(2) + " L");
    html += row("Litres received (sample fill)",
      r.shown.toFixed(2) + " litres actually in the tank",
      r.shown.toFixed(2) + " L");
    if (r.short > 0.01) {
      html += row("Short measure",
        r.short.toFixed(2) + " litres short · " +
          r.shortPct.toFixed(1) + "% of the fill",
        L.rs2(r.lost) + " lost");
    }
    html += row("Effective price",
      L.rs(r.paid) + " / " + r.shown.toFixed(2) + " litres received",
      L.rs2(r.effective) + "/litre");
    el("check-result").innerHTML = html;
    el("check-summary").textContent =
      "Canonical check: sample Rs 3,050 at Rs 305/litre = 10 litres due; " +
      "9.5 litres received is 0.50 litre short, Rs 152.50 lost, " +
      "effective Rs 321.05/litre. Petrol Rs 305 / diesel Rs 314, " +
      "OGRA 25-28 Dec 2026 — today is the last day of the window.";
  }
  el("check-btn").addEventListener("click", renderCheck);
  ["check-paid", "check-litres", "check-rate"]
    .forEach(function (id) { el(id).addEventListener("change", renderCheck); });

  // Planner — km / average / rate recompute the month.
  function renderPlan() {
    var r = L.planner({
      kmPerMonth: el("plan-km").value,
      kmPerLitre: el("plan-avg").value,
      rate: el("plan-rate").value
    });
    var five = r.scenarios[1];
    var big = L.rs(r.monthlyCost) + " / month of petrol";
    var body = "Sample riding " + r.km.toLocaleString("en-US") +
      " km/month at " + r.kmPerLitre + " km/litre = " +
      r.litres.toFixed(2) + " litres at " + L.rs(r.rate) +
      "/litre. A 5% short measure loses " + L.rs(five.monthlyLoss) +
      "/month (" + L.rs(five.yearlyLoss) + "/year).";
    var html = '<div class="hero"><p class="eyebrow">MONTHLY PLANNER · ' +
      esc(TODAY) + '</p><div class="big">' + esc(big) + '</div><p>' +
      esc(body) + '</p></div>';
    html += row("Litres needed",
      r.km.toLocaleString("en-US") + " km / " + r.kmPerLitre + " km/litre (sample)",
      r.litres.toFixed(2) + " L/month");
    html += row("Monthly cost, full measure",
      r.litres.toFixed(2) + " litres x " + L.rs(r.rate),
      L.rs(r.monthlyCost) + "/mo");
    r.scenarios.forEach(function (s) {
      html += row(s.pct + "% short measure",
        "fuel paid for, never received" +
          (s.pct === 5 ? " — the sample scenario" : ""),
        L.rs(s.monthlyLoss) + "/mo · " + L.rs(s.yearlyLoss) + "/yr");
    });
    el("plan-result").innerHTML = html;
    el("checklist-list").innerHTML = D.checklist.map(function (c, i) {
      return '<div class="check-item"><label><input type="checkbox" id="check-item-' + i +
        '"> ' + esc(c) + "</label></div>";
    }).join("");
    D.checklist.forEach(function (c, i) {
      el("check-item-" + i).addEventListener("change", renderProgress);
    });
    renderProgress();
  }
  function renderProgress() {
    var done = 0;
    D.checklist.forEach(function (c, i) { if (el("check-item-" + i).checked) done++; });
    var p = L.progress(done, D.checklist.length);
    el("checklist-progress").textContent = p.done + " of " + p.total +
      " before-you-pay checks done (" + p.pct + "%)";
  }
  el("plan-btn").addEventListener("click", renderPlan);
  ["plan-km", "plan-avg", "plan-rate"]
    .forEach(function (id) { el(id).addEventListener("change", renderPlan); });

  // Rates — dated OGRA rates + fill costs.
  function renderRates() {
    el("rates-list").innerHTML = D.rates.map(function (r) {
      return row(r.name + " · " + r.date, r.note,
        r.price > 0 ? L.rs2(r.price) + "/litre" : "dated");
    }).join("");
    el("trend-list").innerHTML = D.trend.map(function (p) {
      return row(p.date, p.note, L.rs(p.price));
    }).join("");
    var change = L.trendChange(303, 305);
    el("trend-list").innerHTML +=
      row("Petrol change into today — 24 Dec to 25-28 Dec 2026",
        "Rs 303 to Rs 305/litre, up Rs 2; diesel unchanged at Rs 314",
        "+" + L.rs(change.diff) + " (" + change.pct2.toFixed(2) + "%)");
  }

  // Spotter — quiz, traps, facts.
  function renderSpotter() {
    el("quiz-list").innerHTML = D.quiz.map(function (q, i) {
      return '<div class="quiz-item"><p>' + (i + 1) + ". " + esc(q.q) + "</p>" +
        '<label><input type="radio" name="quiz-' + i + '" id="quiz-' + i + '-true"> True</label> ' +
        '<label><input type="radio" name="quiz-' + i + '" id="quiz-' + i + '-false"> False</label></div>';
    }).join("");
    el("flags-list").innerHTML = D.traps.map(function (t, i) {
      return row((i + 1) + ". " + t.title, t.fix, "TRAP");
    }).join("");
    el("facts-strip").innerHTML = D.facts.map(function (f) {
      return row(f, "dated as labelled", "FACT");
    }).join("");
  }
  function renderQuiz() {
    var answers = D.quiz.map(function (q, i) {
      if (el("quiz-" + i + "-true").checked) return true;
      if (el("quiz-" + i + "-false").checked) return false;
      return null;
    });
    var r = L.scoreQuiz(D.quiz, answers);
    var html = '<div class="hero"><p class="eyebrow">SPOTTER QUIZ</p>' +
      '<div class="big">' + r.score + " of " + r.total + "</div><p>" +
      (r.score === r.total ? "Rs 305 a litre — no pump trap can fool you."
        : "Check the traps below, then try again before you pay.") + "</p></div>";
    html += r.detail.map(function (d, i) {
      return row("Q" + (i + 1) + (d.ok ? " — correct" : " — not yet"), d.why, d.ok ? "OK" : "TRAP");
    }).join("");
    el("quiz-result").innerHTML = html;
  }
  el("quiz-btn").addEventListener("click", renderQuiz);

  el("reset-demo").addEventListener("click", function () {
    el("check-paid").value = "3050";
    el("check-litres").value = "9.5";
    el("check-rate").value = "305";
    el("plan-km").value = "1200";
    el("plan-avg").value = "45";
    el("plan-rate").value = "305";
    renderCheck(); renderPlan(); renderRates(); renderSpotter();
    el("quiz-result").innerHTML = "";
  });

  renderCheck(); renderPlan(); renderRates(); renderSpotter();
})();
