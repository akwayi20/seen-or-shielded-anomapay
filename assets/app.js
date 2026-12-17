/* Seen or Shielded? — UI wiring. No network calls, no storage of
   personal data, no wallet. Language choice is kept in memory only. */
(function () {
  "use strict";
  var L = window.PrivacyLogic, I = window.PrivacyI18n;
  var lang = "en", mode = "public";
  var $ = function (s) { return document.querySelector(s); };
  var t = function (k) { return I.STRINGS[lang][k] || k; };
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function renderStatic() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    $("#lang-en").setAttribute("aria-pressed", String(lang === "en"));
    $("#lang-fr").setAttribute("aria-pressed", String(lang === "fr"));
  }

  function renderSim() {
    $("#mode-public").setAttribute("aria-pressed", String(mode === "public"));
    $("#mode-shielded").setAttribute("aria-pressed", String(mode === "shielded"));
    var payment = L.demoPayment();
    $("#sim-rows").innerHTML = L.visibilityFor(mode).map(function (r) {
      return "<li><span>" + esc(t("field_" + r.field)) + "</span>" +
        '<span class="val">' + esc(L.maskedValue(mode, r.field, payment)) + "</span>" +
        '<span class="pill pill-' + r.visibility + '">' + esc(t("vis_" + r.visibility)) + "</span></li>";
    }).join("");
    var score = L.exposureScore(mode);
    $("#exposure-score").textContent = score + "%";
    $("#exposure-bar").style.width = score + "%";
  }

  function renderMatrix() {
    var head = "<tr><th>" + esc(t("colField")) + "</th><th>" + esc(t("colPublic")) +
      "</th><th>" + esc(t("colShielded")) + "</th></tr>";
    var rows = L.FIELDS.map(function (f) {
      var p = L.VISIBILITY.public[f], s = L.VISIBILITY.shielded[f];
      return "<tr><td>" + esc(t("field_" + f)) + '</td><td><span class="pill pill-' + p + '">' +
        esc(t("vis_" + p)) + '</span></td><td><span class="pill pill-' + s + '">' +
        esc(t("vis_" + s)) + "</span></td></tr>";
    }).join("");
    $("#matrix-table").innerHTML = head + rows;
  }

  function renderDisclosure() {
    var aud = $("#audience");
    var current = aud.value || "receiver";
    aud.innerHTML = L.AUDIENCES.map(function (a) {
      return '<option value="' + a + '">' + esc(t("aud_" + a)) + "</option>";
    }).join("");
    aud.value = current;
    var checked = {};
    document.querySelectorAll("#share-items input:checked").forEach(function (i) { checked[i.value] = true; });
    if (!document.querySelector("#share-items input")) {
      L.recommendedShares(current).forEach(function (s) { checked[s] = true; });
    }
    $("#share-items").innerHTML = L.DISCLOSURE_ITEMS.map(function (item) {
      return '<label><input type="checkbox" value="' + item + '"' +
        (checked[item] ? " checked" : "") + "> " + esc(t("item_" + item)) + "</label>";
    }).join("");
    document.querySelectorAll("#share-items input").forEach(function (i) {
      i.addEventListener("change", assess);
    });
    assess();
  }

  function assess() {
    var shares = [];
    document.querySelectorAll("#share-items input:checked").forEach(function (i) { shares.push(i.value); });
    var r = L.assessDisclosure($("#audience").value, shares);
    $("#disc-level").textContent = t("level_" + r.level) +
      (r.shared.length ? " — " + r.shared.map(function (s) { return t("item_" + s); }).join(", ") : "");
    $("#disc-warnings").innerHTML = (r.warnings.length ? r.warnings : ["discOk"]).map(function (w) {
      return "<li>" + esc(t(w)) + "</li>";
    }).join("");
  }

  function renderQuiz() {
    $("#quiz-items").innerHTML = I.QUIZ.map(function (q, qi) {
      var opts = q.options.map(function (o, oi) {
        return '<label><input type="radio" name="q' + qi + '" value="' + oi + '"> ' + esc(o[lang]) + "</label>";
      }).join("");
      return '<fieldset class="quiz-q"><legend>' + (qi + 1) + ". " + esc(q.q[lang]) + "</legend>" +
        opts + '<p class="why" id="why-' + qi + '" hidden></p></fieldset>';
    }).join("");
    $("#quiz-result").innerHTML = "";
  }

  function renderLists() {
    $("#scam-list").innerHTML = I.SCAMS.map(function (s) { return "<li>" + esc(s[lang]) + "</li>"; }).join("");
    $("#glossary-list").innerHTML = I.GLOSSARY.map(function (g) {
      return "<dt>" + esc(g.term[lang]) + "</dt><dd>" + esc(g.def[lang]) + "</dd>";
    }).join("");
  }

  function renderAll() { renderStatic(); renderSim(); renderMatrix(); renderDisclosure(); renderQuiz(); renderLists(); }

  $("#lang-en").addEventListener("click", function () { lang = "en"; renderAll(); });
  $("#lang-fr").addEventListener("click", function () { lang = "fr"; renderAll(); });
  $("#mode-public").addEventListener("click", function () { mode = "public"; renderSim(); });
  $("#mode-shielded").addEventListener("click", function () { mode = "shielded"; renderSim(); });
  $("#audience").addEventListener("change", assess);
  $("#disc-recommend").addEventListener("click", function () {
    var rec = L.recommendedShares($("#audience").value);
    document.querySelectorAll("#share-items input").forEach(function (i) {
      i.checked = rec.indexOf(i.value) !== -1;
    });
    assess();
  });
  $("#quiz-reset").addEventListener("click", renderQuiz);
  $("#quiz-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var answers = I.QUIZ.map(function (_, qi) {
      var sel = document.querySelector('input[name="q' + qi + '"]:checked');
      return sel ? Number(sel.value) : null;
    });
    if (answers.indexOf(null) !== -1) {
      $("#quiz-result").innerHTML = "<p>" + esc(t("quizUnanswered")) + "</p>";
      return;
    }
    var r = L.scoreQuiz(answers, I.QUIZ);
    r.results.forEach(function (res) {
      var why = $("#why-" + res.index);
      why.hidden = false;
      why.innerHTML = '<span class="' + (res.correct ? "correct" : "wrong") + '">' +
        esc(res.correct ? t("quizCorrect") : t("quizWrong")) + "</span> — " +
        esc(I.QUIZ[res.index].why[lang]);
    });
    $("#quiz-result").innerHTML = "<p><strong>" + esc(t("quizScore")) + ": " +
      r.correct + "/" + r.total + " (" + r.percent + "%)</strong></p>";
  });

  renderAll();
})();
