"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const L = require("../assets/logic.js");
const I = require("../assets/i18n.js");
const root = path.join(__dirname, "..");

test("i18n: EN and FR have identical, non-empty keys", () => {
  const en = Object.keys(I.STRINGS.en).sort();
  const fr = Object.keys(I.STRINGS.fr).sort();
  assert.deepEqual(fr, en);
  for (const lang of ["en", "fr"])
    for (const k of en) assert.ok(I.STRINGS[lang][k].trim().length > 0, `${lang}.${k} empty`);
});

test("i18n: every data-i18n key in index.html exists in both languages", () => {
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const keys = [...html.matchAll(/data-i18n="([^"]+)"/g)].map((m) => m[1]);
  assert.ok(keys.length >= 30);
  for (const k of keys) {
    assert.ok(k in I.STRINGS.en, `missing en.${k}`);
    assert.ok(k in I.STRINGS.fr, `missing fr.${k}`);
  }
});

test("quiz content: 6 questions, bilingual, valid answer index", () => {
  assert.equal(I.QUIZ.length, 6);
  for (const q of I.QUIZ) {
    assert.ok(q.q.en && q.q.fr && q.why.en && q.why.fr);
    assert.equal(q.options.length, 3);
    for (const o of q.options) assert.ok(o.en && o.fr);
    assert.ok(q.answer >= 0 && q.answer < q.options.length);
  }
});

test("glossary and scams are bilingual", () => {
  assert.equal(I.GLOSSARY.length, 8);
  for (const g of I.GLOSSARY) assert.ok(g.term.en && g.term.fr && g.def.en && g.def.fr);
  assert.equal(I.SCAMS.length, 6);
  for (const s of I.SCAMS) assert.ok(s.en && s.fr);
});

test("simulator: public exposes all six fields, score 100", () => {
  const rows = L.visibilityFor("public");
  assert.equal(rows.length, 6);
  assert.ok(rows.every((r) => r.visibility === "public"));
  assert.equal(L.exposureScore("public"), 100);
});

test("simulator: shielded hides five fields, timing partial, score 8", () => {
  const rows = Object.fromEntries(L.visibilityFor("shielded").map((r) => [r.field, r.visibility]));
  for (const f of ["sender", "receiver", "amount", "asset", "metadata"])
    assert.equal(rows[f], "hidden", f);
  assert.equal(rows.timing, "partial");
  assert.equal(L.exposureScore("shielded"), 8); // 0.5/6 = 8.33 -> 8
});

test("simulator: masked values never leak demo data when shielded", () => {
  const p = L.demoPayment();
  for (const f of ["sender", "receiver", "amount", "asset", "metadata"]) {
    const v = L.maskedValue("shielded", f, p);
    assert.ok(!v.includes(p[f]), `${f} leaked`);
    assert.equal(L.maskedValue("public", f, p), p[f]);
  }
  assert.throws(() => L.visibilityFor("nope"));
});

test("quiz scoring: all correct, all wrong, partial", () => {
  const answers = I.QUIZ.map((q) => q.answer);
  assert.deepEqual(
    (({ correct, total, percent }) => ({ correct, total, percent }))(L.scoreQuiz(answers, I.QUIZ)),
    { correct: 6, total: 6, percent: 100 });
  const wrong = I.QUIZ.map((q) => (q.answer + 1) % q.options.length);
  assert.equal(L.scoreQuiz(wrong, I.QUIZ).correct, 0);
  const partial = answers.slice(); partial[0] = null;
  const r = L.scoreQuiz(partial, I.QUIZ);
  assert.equal(r.correct, 5);
  assert.equal(r.results[0].correct, false);
});

test("disclosure: recommended sets are minimal with no warnings", () => {
  for (const aud of L.AUDIENCES) {
    const r = L.assessDisclosure(aud, L.recommendedShares(aud));
    assert.equal(r.level, "minimal", aud);
    assert.deepEqual(r.warnings, [], aud);
  }
});

test("disclosure: history and public identity+amount are high exposure", () => {
  assert.equal(L.assessDisclosure("accountant", ["history", "proof"]).level, "high");
  const pub = L.assessDisclosure("public", ["identity", "amount", "proof"]);
  assert.equal(pub.level, "high");
  assert.ok(pub.warnings.includes("warnPublicIdentityAmount"));
  assert.ok(L.assessDisclosure("receiver", ["amount"]).warnings.includes("warnNoProof"));
  assert.equal(L.assessDisclosure("receiver", []).level, "none");
  assert.throws(() => L.assessDisclosure("nobody", []));
  assert.throws(() => L.assessDisclosure("receiver", ["seedphrase"]));
});

test("offline: no external assets, trackers, or network calls in app code", () => {
  const files = ["index.html", "assets/app.js", "assets/logic.js", "assets/i18n.js", "assets/styles.css"];
  for (const f of files) {
    const src = fs.readFileSync(path.join(root, f), "utf8");
    assert.ok(!/fetch\(|XMLHttpRequest|WebSocket|sendBeacon/.test(src), `${f} network call`);
    assert.ok(!/(src|href)="https?:\/\/(?!docs\.anoma\.net|www\.bnbchain\.org|www\.hackquest\.io)/.test(src),
      `${f} unexpected external asset`);
    assert.ok(!/google-analytics|gtag|mixpanel|hotjar/i.test(src), `${f} tracker`);
  }
});
