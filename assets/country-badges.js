// Badges des sites par pays (BE, CH, QC, UK). Calculés à partir des scores déjà enregistrés sur l'appareil
// (clés <préfixe>Series, <préfixe>ThemeStats, <préfixe>DailyQ, <préfixe>Best…). Rien n'est envoyé.
(function () {
  var host = document.getElementById("badges");
  if (!host) return;
  var P = host.dataset.prefix, PASS = +host.dataset.pass, NS = +host.dataset.series, EN = host.dataset.lang === "en";
  function get(k, f) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : f; } catch (e) { return f; } }
  var ts = get(P + "ThemeStats", {}), ser = get(P + "Series", {}), dq = get(P + "DailyQ", null);
  var answered = 0, strong = 0, mastered = 0;
  Object.keys(ts).forEach(function (k) {
    var c = ts[k][0] || 0, n = ts[k][1] || 0;
    answered += n;
    if (n >= 5 && c / n >= 0.7) strong += 1;
    if (n >= 10 && c / n >= 0.8) mastered += 1;
  });
  var passed = 0;
  for (var i = 1; i <= NS; i++) if (ser[i] && ser[i].best >= PASS) passed += 1;
  var played = 0;
  ["SimBest", "BestExpress", "BestMemory", "BestSort", "BestTF", "BestMock", "BestHazard"].forEach(function (s) {
    if (get(P + s, null) !== null) played += 1;
  });
  var streak = dq && dq.streak ? dq.streak : 0;
  var T = EN ? {
    h: "Your badges", sub: "Earned from your scores on this device. Nothing is sent.", of: " of ", done: "Earned", todo: "To earn",
    b: [["🌱", "First steps", "Answer your first question", answered >= 1], ["📘", "Getting going", "Answer 50 questions", answered >= 50],
      ["📚", "Regular", "Answer 200 questions", answered >= 200], ["✅", "First pass", "Pass a mock exam", passed >= 1],
      ["🏆", "All passed", "Pass all " + NS + " mock exams", passed >= NS], ["🧠", "Topic master", "Score 80% or more on a topic (10+ answers)", mastered >= 1],
      ["🎯", "All-rounder", "Reach 70% on 5 different topics", strong >= 5], ["🔥", "On a roll", "3 days in a row on the daily question", streak >= 3],
      ["⚡", "Week streak", "7 days in a row on the daily question", streak >= 7], ["🎮", "Player", "Play 3 different games", played >= 3]]
  } : {
    h: "Tes badges", sub: "Gagnés d'après tes scores sur cet appareil. Rien n'est envoyé.", of: " sur ", done: "Gagné", todo: "À gagner",
    b: [["🌱", "Premiers pas", "Répondre à ta première question", answered >= 1], ["📘", "Bien parti", "Répondre à 50 questions", answered >= 50],
      ["📚", "Assidu", "Répondre à 200 questions", answered >= 200], ["✅", "Premier examen réussi", "Réussir un examen blanc", passed >= 1],
      ["🏆", "Tous réussis", "Réussir les " + NS + " examens blancs", passed >= NS], ["🧠", "Maître d'un thème", "Avoir 80 % ou plus sur un thème (10 réponses ou plus)", mastered >= 1],
      ["🎯", "Polyvalent", "Atteindre 70 % sur 5 thèmes différents", strong >= 5], ["🔥", "En série", "3 jours de suite à la question du jour", streak >= 3],
      ["⚡", "Semaine parfaite", "7 jours de suite à la question du jour", streak >= 7], ["🎮", "Joueur", "Jouer à 3 jeux différents", played >= 3]]
  };
  var got = T.b.filter(function (x) { return x[3]; }).length;
  var html = '<h2 style="margin-top:32px">' + T.h + '</h2><p class="hm-sub">' + got + T.of + T.b.length + ' · ' + T.sub + '</p><div class="hm-grid prog-grid">';
  T.b.forEach(function (x) {
    html += '<div class="hm-stat prog-stat" style="' + (x[3] ? '' : 'background:#f6f7f9;filter:grayscale(1)') + '" title="' + x[2] + '"><strong style="font-size:1.8rem">' + x[0] + '</strong><span><b>' + x[1] + '</b><br>' + x[2] + '<br><em>' + (x[3] ? T.done + ' ✅' : T.todo) + '</em></span></div>';
  });
  host.innerHTML = html + '</div>';
})();
