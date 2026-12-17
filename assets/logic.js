/* Seen or Shielded? — pure logic (browser + Node, no dependencies).
   Educational model only: this does not connect to AnomaPay, BNB Chain,
   any wallet, or any network. Visibility values summarise the public
   AnomaPay documentation cited in README.md. */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.PrivacyLogic = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  var FIELDS = ["sender", "receiver", "amount", "asset", "timing", "metadata"];

  /* public:   a transparent ERC-20 transfer on a public chain.
     shielded: an internal AnomaPay shielded transfer. Per AnomaPay docs,
     internal transfers are only visible to the involved users and the
     total shielded-pool balance stays public; the timing of an on-chain
     settlement/state update can still exist, hence "partial". */
  var VISIBILITY = {
    public: {
      sender: "public", receiver: "public", amount: "public",
      asset: "public", timing: "public", metadata: "public"
    },
    shielded: {
      sender: "hidden", receiver: "hidden", amount: "hidden",
      asset: "hidden", timing: "partial", metadata: "hidden"
    }
  };

  function visibilityFor(mode) {
    if (!VISIBILITY[mode]) throw new Error("unknown mode: " + mode);
    return FIELDS.map(function (field) {
      return { field: field, visibility: VISIBILITY[mode][field] };
    });
  }

  function exposureScore(mode) {
    var rows = visibilityFor(mode);
    var points = rows.reduce(function (sum, r) {
      return sum + (r.visibility === "public" ? 1 : r.visibility === "partial" ? 0.5 : 0);
    }, 0);
    return Math.round((points / FIELDS.length) * 100);
  }

  /* Synthetic demo payment. Fixed, fictional values — never real data. */
  function demoPayment() {
    return {
      sender: "Amina (demo)", receiver: "Leo (demo)",
      amount: "25.00", asset: "USDT (demo)",
      timing: "2027-01-10 14:32 UTC (demo)",
      metadata: "Invoice #DEMO-001"
    };
  }

  function maskedValue(mode, field, payment) {
    var v = VISIBILITY[mode] && VISIBILITY[mode][field];
    if (v === undefined) throw new Error("unknown mode/field");
    if (v === "public") return payment[field];
    if (v === "partial") return "•••• (settlement time may exist on-chain)";
    return "••••••";
  }

  /* Quiz: answers is an array of chosen option indexes (or null). */
  function scoreQuiz(answers, quiz) {
    if (!Array.isArray(answers) || !Array.isArray(quiz)) throw new Error("arrays required");
    var results = quiz.map(function (q, i) {
      var chosen = answers[i];
      return {
        index: i, chosen: chosen === undefined ? null : chosen,
        correct: chosen === q.answer, answer: q.answer
      };
    });
    var correct = results.filter(function (r) { return r.correct; }).length;
    return {
      correct: correct, total: quiz.length,
      percent: quiz.length ? Math.round((correct / quiz.length) * 100) : 0,
      results: results
    };
  }

  var DISCLOSURE_ITEMS = ["identity", "amount", "asset", "date", "proof", "history"];
  var AUDIENCES = ["receiver", "accountant", "employer", "public", "support"];

  /* Selective-disclosure assessment. Returns a level + warning keys
     (translated in i18n.js). Sharing full history is never minimal;
     sharing identity+amount with the public defeats shielding. */
  function assessDisclosure(audience, shares) {
    if (AUDIENCES.indexOf(audience) === -1) throw new Error("unknown audience: " + audience);
    var set = {};
    (shares || []).forEach(function (s) {
      if (DISCLOSURE_ITEMS.indexOf(s) === -1) throw new Error("unknown item: " + s);
      set[s] = true;
    });
    var warnings = [];
    if (set.history) warnings.push("warnHistory");
    if (audience === "public" && set.identity && set.amount) warnings.push("warnPublicIdentityAmount");
    if (audience === "public" && set.identity) warnings.push("warnPublicIdentity");
    if (audience === "support" && set.history) warnings.push("warnSupportHistory");
    if (!set.proof && (audience === "receiver" || audience === "accountant" || audience === "employer")) {
      warnings.push("warnNoProof");
    }
    var shared = DISCLOSURE_ITEMS.filter(function (i) { return set[i]; });
    var level = "minimal";
    if (set.history || (audience === "public" && set.identity && set.amount)) level = "high";
    else if (shared.length >= 5 || (set.identity && shared.length >= 3)) level = "medium";
    else if (shared.length === 0) level = "none";
    return { audience: audience, shared: shared, level: level, warnings: warnings };
  }

  /* Recommended minimal share set per audience (teaching defaults). */
  var RECOMMENDED = {
    receiver: ["amount", "asset", "date", "proof"],
    accountant: ["amount", "asset", "date", "proof"],
    employer: ["amount", "asset", "date", "proof"],
    public: ["proof"],
    support: ["date", "proof"]
  };

  function recommendedShares(audience) {
    if (!RECOMMENDED[audience]) throw new Error("unknown audience: " + audience);
    return RECOMMENDED[audience].slice();
  }

  return {
    FIELDS: FIELDS, VISIBILITY: VISIBILITY, visibilityFor: visibilityFor,
    exposureScore: exposureScore, demoPayment: demoPayment,
    maskedValue: maskedValue, scoreQuiz: scoreQuiz,
    DISCLOSURE_ITEMS: DISCLOSURE_ITEMS, AUDIENCES: AUDIENCES,
    assessDisclosure: assessDisclosure, recommendedShares: recommendedShares
  };
});
