/* learn course template — renderer. Fixed: skills never edit this file, they write data only.
   Reads window.COURSE (course-data.js) and, on a lesson page, window.LESSON (lessons/<id>.js).
   One page, routed by hash: #/unit/2, #/lesson/2.1.3, #/test/<id> (unit.html#2 and friends still work).
   Published as a claude.ai Artifact, it lights up runtime capabilities when the viewer grants them
   (db: test answers and questions; assets: practice photos; sample: correction and "ask your
   teacher"; comments: "Pas compris"). Opened from the folder, none of that exists and nothing changes.
   Every piece of text is escaped; icons are SVG path data checked against a whitelist pattern. */
(function () {
  "use strict";

  var UI = {
    check: "m5 12l5 5L20 7",
    play: "M7 4v16l13-8z",
    half: "M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0m9-9v18",
    circle: "M3 12a9 9 0 1 0 18 0a9 9 0 0 0-18 0",
    right: "m9 6l6 6l-6 6",
    left: "m15 6l-6 6l6 6",
    book: "M3 19a9 9 0 0 1 9 0a9 9 0 0 1 9 0M3 6a9 9 0 0 1 9 0a9 9 0 0 1 9 0M3 6v13m9-13v13m9-13v13",
    quiz: "M3.5 5.5L5 7l2.5-2.5m-4 7L5 13l2.5-2.5m-4 7L5 19l2.5-2.5M11 6h9m-9 6h9m-9 6h9",
    award: "M6 9a6 6 0 1 0 12 0A6 6 0 1 0 6 9 m12 15l3.4 5.89l1.598-3.233l3.598.232l-3.4-5.889M6.802 12l-3.4 5.89L7 17.657l1.598 3.232l3.4-5.889",
    x: "M18 6L6 18M6 6l12 12",
    bulb: "M3 12h1m8-9v1m8 8h1M5.6 5.6l.7.7m12.1-.7l-.7.7M9 16a5 5 0 1 1 6 0a3.5 3.5 0 0 0-1 3a2 2 0 0 1-4 0a3.5 3.5 0 0 0-1-3m.7 1h4.6",
    alert: "M12 9v4m-1.637-9.409L2.257 17.125a1.914 1.914 0 0 0 1.636 2.871h16.214a1.914 1.914 0 0 0 1.636-2.87L13.637 3.59a1.914 1.914 0 0 0-3.274 0zM12 16h.01",
    chat: "M8 9h8m-8 4h6m4-9a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-5l-5 3v-3H6a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3z",
    copy: "M7 9.667A2.667 2.667 0 0 1 9.667 7h8.666A2.667 2.667 0 0 1 21 9.667v8.666A2.667 2.667 0 0 1 18.333 21H9.667A2.667 2.667 0 0 1 7 18.333z M4.012 16.737A2 2 0 0 1 3 15V5c0-1.1.9-2 2-2h10c.75 0 1.158.385 1.5 1",
    checks: "M3.5 5.5L5 7l2.5-2.5m-4 7L5 13l2.5-2.5m-4 7L5 19l2.5-2.5M11 6h9m-9 6h9m-9 6h9",
    pen: "M4 20h4L18.5 9.5a2.828 2.828 0 1 0-4-4L4 16zm9.5-13.5l4 4",
    hash: "M5 9h14M5 15h14M11 4L7 20M17 4l-4 16",
    slider: "M12 6a2 2 0 1 0 4 0a2 2 0 1 0-4 0M4 6h8m4 0h4M6 12a2 2 0 1 0 4 0a2 2 0 1 0-4 0m-2 0h2m4 0h10m-5 6a2 2 0 1 0 4 0a2 2 0 1 0-4 0M4 18h11m4 0h1",
    angle: "M21 19H3l9-15m8.615 11.171h.015m-1.115-3.4h.015m-1.815-3.1h.015m-2.315-2.7h.015",
    axis: "m4 16l6-7l5 5l5-6 M14 14a1 1 0 1 0 2 0a1 1 0 1 0-2 0M9 9a1 1 0 1 0 2 0a1 1 0 1 0-2 0m-6 7a1 1 0 1 0 2 0a1 1 0 1 0-2 0m16-8a1 1 0 1 0 2 0a1 1 0 1 0-2 0",
    list: "M11 6h9m-9 6h9m-8 6h8M4 16a2 2 0 1 1 4 0c0 .591-.5 1-1 1.5L4 20h4M6 10V4L4 6",
    link: "m9 15l6-6m-4-3l.463-.536a5 5 0 0 1 7.071 7.072L18 13m-5 5l-.397.534a5.07 5.07 0 0 1-7.127 0a4.97 4.97 0 0 1 0-7.071L6 11",
    grid: "M4 4h6v6H4zm10 0h6v6h-6zM4 14h6v6H4zm10 3a3 3 0 1 0 6 0a3 3 0 1 0-6 0",
    pin: "M7.904 17.563a1.2 1.2 0 0 0 2.228.308l2.09-3.093l4.907 4.907a1.067 1.067 0 0 0 1.509 0l1.047-1.047a1.067 1.067 0 0 0 0-1.509l-4.907-4.907l3.113-2.09a1.2 1.2 0 0 0-.309-2.228L4 4z",
    bug: "M9 9V8a3 3 0 0 1 6 0v1M8 9h8a6 6 0 0 1 1 3v3a5 5 0 0 1-10 0v-3a6 6 0 0 1 1-3m-5 4h4m10 0h4m-9 7v-6m-8 5l3.35-2M20 19l-3.35-2M4 7l3.75 2.4M20 7l-3.75 2.4",
    sky: "M12 3h.393a7.5 7.5 0 0 0 7.92 12.446A9 9 0 1 1 12 2.992zm5 1a2 2 0 0 0 2 2a2 2 0 0 0-2 2a2 2 0 0 0-2-2a2 2 0 0 0 2-2m2 7h2m-1-1v2",
    hand: "M8 13V4.5a1.5 1.5 0 0 1 3 0V12m0-.5v-2a1.5 1.5 0 1 1 3 0V12m0-1.5a1.5 1.5 0 0 1 3 0V12 M17 11.5a1.5 1.5 0 0 1 3 0V16a6 6 0 0 1-6 6h-2h.208a6 6 0 0 1-5.012-2.7L7 19q-.468-.718-3.286-5.728a1.5 1.5 0 0 1 .536-2.022a1.87 1.87 0 0 1 2.28.28L8 13",
    up: "m6 15l6-6l6 6",
    down: "m6 9l6 6l6-6",
    clock: "M3 12a9 9 0 1 0 18 0a9 9 0 0 0-18 0 M12 7v5l3 3"
  };
  var STATUS = {
    acquired: { icon: UI.check, cls: "st-acquired", word: "acquise" },
    covered: { icon: UI.half, cls: "st-covered", word: "vue" },
    current: { icon: UI.play, cls: "st-current", word: "en cours" },
    todo: { icon: UI.circle, cls: "st-todo", word: "à faire" }
  };
  var PATH_OK = /^[MmLlHhVvCcSsQqTtAaZz0-9.,\s-]+$/;

  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function ico(d, extra) {
    var p = PATH_OK.test(d || "") ? d : UI.book;
    return '<svg class="ico' + (extra ? " " + extra : "") + '" viewBox="0 0 24 24" aria-hidden="true"><path d="' + p + '"></path></svg>';
  }
  function safeUrl(u) {
    u = String(u || "");
    return /^(https?:\/\/|\.?\.?\/|[\w-]+\/|[\w-]+\.[a-z0-9]+$)/i.test(u) && !/^javascript:/i.test(u) ? u : "#";
  }
  function inline(s) {
    return esc(s)
      .replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>")
      .replace(/\*([^*]+)\*/g, "<i>$1</i>")
      .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (_, t, u) { u = safeUrl(u); return '<a href="' + esc(u) + '"' + (/^https?:/i.test(u) ? ' target="_blank" rel="noopener"' : "") + ">" + t + "</a>"; });
  }
  function md(src) {
    return String(src || "").split(/\n\s*\n/).map(function (para) {
      var lines = para.split("\n");
      if (lines.every(function (l) { return /^\s*- /.test(l); })) {
        return "<ul>" + lines.map(function (l) { return "<li>" + inline(l.replace(/^\s*- /, "")) + "</li>"; }).join("") + "</ul>";
      }
      return "<p>" + inline(lines.join(" ")) + "</p>";
    }).join("");
  }
  function rosette() {
    var pts = [];
    for (var k = 0; k < 24; k++) {
      var a = Math.PI * 2 * k / 24 - Math.PI / 2, r = k % 2 ? 43 : 47;
      pts.push((50 + r * Math.cos(a)).toFixed(2) + "," + (50 + r * Math.sin(a)).toFixed(2));
    }
    return pts.join(" ");
  }
  var ROSETTE = rosette();
  function badge(unit, big) {
    var d = PATH_OK.test(unit.icon || "") ? unit.icon : UI.book;
    return '<svg class="badge' + (big ? " big" : "") + '" viewBox="0 0 100 100" role="img" aria-label="Badge de l\'unité ' + esc(unit.n) + '">' +
      '<polygon points="' + ROSETTE + '" fill="var(--tint)" stroke="var(--tint)" stroke-width="3" stroke-linejoin="round"></polygon>' +
      '<circle cx="50" cy="50" r="31" fill="none" stroke="var(--band)" stroke-width="1.4" stroke-dasharray="3 3" opacity=".55"></circle>' +
      '<g transform="translate(26 26) scale(2)" fill="none" stroke="var(--band)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="' + d + '"></path></g></svg>';
  }

  /* ---- Course model ---- */
  var C = window.COURSE;
  if (!C || !Array.isArray(C.units)) {
    document.getElementById("app").innerHTML = '<div class="wrap"><p class="missing">course-data.js est absent ou illisible. Lancez /learn:plan dans ce dossier.</p></div>';
    return;
  }
  if (C.theme === "light" || C.theme === "dark") document.documentElement.setAttribute("data-theme", C.theme);
  var ORDER = [];
  C.units.forEach(function (u) {
    (u.chapters || []).forEach(function (ch) {
      (ch.lessons || []).forEach(function (l) { ORDER.push({ unit: u, chapter: ch, lesson: l }); });
    });
  });
  function lessonStatus(l) { return l.id === C.current && l.status !== "acquired" ? "current" : (STATUS[l.status] ? l.status : "todo"); }
  function byId(id) { for (var i = 0; i < ORDER.length; i++) if (ORDER[i].lesson.id === id) return i; return -1; }
  function acquired(id) { var i = byId(id); return i >= 0 && ORDER[i].lesson.status === "acquired"; }
  function unlocked(l) { return (l.requires || []).every(acquired); }
  function resumeIndex() {
    var i = C.current ? byId(C.current) : -1;
    if (i >= 0) return i;
    for (var k = 0; k < ORDER.length; k++) {
      var o = ORDER[k];
      if (o.unit.tier !== "further" && o.lesson.status !== "acquired" && unlocked(o.lesson)) return k;
    }
    return ORDER.length ? 0 : -1;
  }
  function unitLessons(u) { return ORDER.filter(function (o) { return o.unit === u; }).map(function (o) { return o.lesson; }); }
  function unitState(u) {
    var ls = unitLessons(u), acq = ls.filter(function (l) { return l.status === "acquired"; }).length;
    var started = ls.some(function (l) { return l.status === "acquired" || l.status === "covered" || l.id === C.current; });
    if (ls.length && acq === ls.length) return { key: "done", text: "Terminée", icon: UI.check, acq: acq, total: ls.length };
    if (started) return { key: "current", text: "En cours", icon: UI.play, acq: acq, total: ls.length };
    return { key: "todo", text: u.tier === "further" ? "Après le socle" : "À venir", icon: UI.circle, acq: acq, total: ls.length };
  }
  function chapterState(ch) {
    var ls = ch.lessons || [];
    if (ls.some(function (l) { return l.id === C.current; })) return "current";
    if (ls.length && ls.every(function (l) { return l.status === "acquired"; })) return "acquired";
    if (ls.some(function (l) { return l.status === "acquired" || l.status === "covered"; })) return "covered";
    return "todo";
  }
  function pal(u) { var p = parseInt(u.palette, 10); return "pal-" + (p >= 0 && p <= 5 ? p : (u.n - 1) % 6); }
  function lessonHref(id) { return "#/lesson/" + encodeURIComponent(id); }
  function unitHref(u) { return "#/unit/" + encodeURIComponent(u.n); }
  var HOME = "#/";
  function plural(n, one, many) { return n + " " + (n > 1 ? many : one); }
  function testHref(id) { return "#/test/" + encodeURIComponent(id); }
  /* #/kind/arg on any page; a plain #arg keeps the meaning of the page it is on (lesson.html#2.1.3). */
  function route() {
    var h = location.hash || "";
    if (h.indexOf("#/") === 0) {
      var parts = h.slice(2).split("/");
      return { page: parts[0] || "course", arg: decodeURIComponent(parts.slice(1).join("/")) };
    }
    return { page: document.body.getAttribute("data-page") || "course", arg: decodeURIComponent(h.slice(1)) };
  }

  /* Runtime capabilities: null when the page is not opened as a claude.ai Artifact, or not granted. */
  var CAPS = {};
  function use(name) {
    if (!CAPS[name]) {
      var c = window.claude;
      CAPS[name] = c && typeof c.use === "function" ? Promise.resolve(c.use(name)).catch(function () { return null; }) : Promise.resolve(null);
    }
    return CAPS[name];
  }
  var MODE = { placement: "Test de positionnement", check: "Vérification", review: "Révision" };
  function testUnits(t) {
    var sc = t.scope, ids = Array.isArray(sc) ? sc : (sc == null ? [] : [String(sc)]);
    if (ids.indexOf("course") >= 0) return "course";
    var units = {};
    ids.forEach(function (x) { units[String(x).split(".")[0]] = true; });
    return Object.keys(units);
  }
  function testCards(list) {
    return list.map(function (t) {
      var done = t.status === "done";
      return '<a class="note test-card" href="' + testHref(t.id) + '"><span class="' + (done ? "st-acquired" : "st-current") + '">' + ico(done ? UI.check : UI.quiz) +
        '</span><span class="grow"><b>' + esc(t.title) + "</b><br><span class=\"muted\">" + esc(MODE[t.mode] || "Test") + (done && t.date ? " · fait le " + esc(t.date) : "") + (done && t.result ? " · " + esc(t.result) : "") + "</span></span>" +
        '<span class="go">' + (done ? "Revoir" : "Me tester") + ico(UI.right) + "</span></a>";
    }).join("");
  }
  function testsForUnit(u) {
    return (C.tests || []).filter(function (t) { var us = testUnits(t); return us !== "course" && us.indexOf(String(u.n)) >= 0; });
  }

  /* ---- Units page ---- */
  function renderCourse() {
    document.title = C.title;
    var base = ORDER.filter(function (o) { return o.unit.tier !== "further"; });
    var acq = base.filter(function (o) { return o.lesson.status === "acquired"; }).length;
    var r = resumeIndex(), resume = r >= 0 ? ORDER[r] : null;
    function card(u) {
      var s = unitState(u);
      var chapters = (u.chapters || []).map(function (ch) {
        var st = STATUS[chapterState(ch)];
        return '<li><span class="' + st.cls + '">' + ico(st.icon) + "</span>" + esc(ch.title) + "</li>";
      }).join("");
      return '<a class="card ' + pal(u) + '" href="' + unitHref(u) + '">' +
        '<div class="band">' + badge(u) + '<span class="pill ' + s.key + '">' + ico(s.icon) + esc(s.text) + "</span></div>" +
        '<div class="body"><span class="eyebrow">Unité ' + esc(u.n) + "</span><h3>" + esc(u.title) + "</h3>" +
        '<span class="meta">' + plural(s.total, "leçon", "leçons") + (u.quiz ? " · 1 quiz" : "") + " · " + s.acq + " / " + s.total + " acquises</span>" +
        (u.tier !== "further" ? '<div class="bar thin" aria-hidden="true"><i style="width:' + (s.total ? Math.round(s.acq / s.total * 100) : 0) + '%"></i></div>' : "") +
        '<ul class="chapters">' + chapters + "</ul></div></a>";
    }
    var units = C.units.filter(function (u) { return u.tier !== "further"; }).map(card).join("");
    var further = C.units.filter(function (u) { return u.tier === "further"; }).map(card).join("");
    return '<div class="wrap">' +
      '<header class="course-head"><div><span class="eyebrow">Mon parcours</span><h1 class="display">' + esc(C.title) + "</h1>" +
      (C.mission ? '<p class="lead">' + esc(C.mission) + "</p>" : "") + "</div>" +
      '<div class="progress-card"><div class="top"><span>Le socle</span><span class="num">' + acq + " / " + base.length + "</span></div>" +
      '<div class="bar" role="progressbar" aria-label="Leçons du socle acquises" aria-valuenow="' + acq + '" aria-valuemin="0" aria-valuemax="' + base.length + '"><i style="width:' + (base.length ? Math.round(acq / base.length * 100) : 0) + '%"></i></div>' +
      (resume ? '<a class="btn" href="' + lessonHref(resume.lesson.id) + '">Reprendre : ' + esc(resume.lesson.title) + ico(UI.right) + "</a>" : "") +
      "</div></header>" +
      (function () {
        var ts = (C.tests || []).filter(function (t) { return testUnits(t) === "course"; });
        return ts.length ? '<section class="block"><div class="row-head"><h2 class="section">Se tester</h2><span>Pour savoir ce que vous savez déjà, ou ce qui est resté.</span></div>' + testCards(ts) + "</section>" : "";
      })() +
      '<section class="block"><div class="row-head"><h2 class="section">Le socle</h2><span>' + esc(C.baseLine || "Ce qu'il faut savoir faire pour être autonome.") + "</span></div>" +
      '<div class="grid">' + units + "</div></section>" +
      (further ? '<section class="block"><div class="row-head"><h2 class="section">Pour aller plus loin</h2><span>' + esc(C.furtherLine || "Une fois le socle acquis.") + "</span></div>" +
        '<div class="grid">' + further + "</div></section>" : "") +
      "</div>";
  }

  /* ---- Unit page ---- */
  function renderUnit() {
    var n = route().arg || String(C.units[0].n);
    var u = C.units.filter(function (x) { return String(x.n) === n; })[0] || C.units[0];
    document.title = "Unité " + u.n + " · " + u.title;
    var s = unitState(u);
    var next = unitLessons(u).filter(function (l) { return l.status !== "acquired"; })[0];
    var goals = (u.goals || []).map(function (g) {
      return '<div class="tile"><span class="sq">' + ico(g.icon) + "</span><span>" + esc(g.text) + "</span></div>";
    }).join("");
    var before = (u.before || []).map(function (b) {
      return '<div class="note"><span class="' + (b.done ? "st-acquired" : "st-todo") + '">' + ico(b.done ? UI.check : (b.icon || UI.circle)) + "</span><span>" + inline(b.text) + "</span></div>";
    }).join("");
    var outline = (u.chapters || []).map(function (ch) {
      return '<div class="chap"><span class="eyebrow">' + esc(ch.n) + " " + esc(ch.title) + "</span>" +
        (ch.lessons || []).map(function (l) {
          var st = lessonStatus(l), S = STATUS[st];
          return '<a href="' + lessonHref(l.id) + '"' + (st === "current" ? ' class="current" aria-current="step"' : "") + '><span class="' + S.cls + '">' + ico(S.icon) +
            '</span><span class="id">' + esc(l.id) + "</span><span>" + esc(l.title) + '</span><span class="sr">' + S.word + "</span></a>";
        }).join("") + "</div>";
    }).join("");
    return '<div class="' + pal(u) + '">' +
      '<div class="hero"><div class="inner"><div class="text">' +
      '<a class="back" href="' + HOME + '">' + ico(UI.left) + "Toutes les unités</a>" +
      '<span class="eyebrow">Unité ' + esc(u.n) + " · " + (u.tier === "further" ? "Pour aller plus loin" : "Socle") + "</span>" +
      '<h1 class="display">' + esc(u.title) + "</h1>" + (u.why ? "<p>" + esc(u.why) + "</p>" : "") +
      '<div class="chips"><span>' + ico(UI.book) + plural(s.total, "leçon", "leçons") + "</span>" + (u.quiz ? "<span>" + ico(UI.quiz) + "1 quiz</span>" : "") +
      "<span>" + ico(UI.check) + s.acq + " / " + s.total + " acquises</span><span>" + ico(UI.award) + "Badge à la fin</span></div>" +
      (next ? '<a class="btn" href="' + lessonHref(next.id) + '">' + (s.acq ? "Continuer : " : "Commencer : ") + esc(next.id) + " · " + esc(next.title) + ico(UI.right) + "</a>" : "") +
      "</div>" + badge(u, true) + "</div></div>" +
      '<div class="wrap"><div class="split"><main>' +
      (goals ? '<section class="block"><h2 class="section">À la fin de l\'unité, vous saurez</h2><div class="tiles">' + goals + "</div></section>" : "") +
      (testsForUnit(u).length ? '<section class="block"><h2 class="section">Se tester</h2>' + testCards(testsForUnit(u)) + "</section>" : "") +
      (before ? '<section class="block"><h2 class="section">Avant de commencer</h2>' + before + "</section>" : "") +
      '</main><aside class="outline"><h2>Programme de l\'unité</h2>' + outline +
      (u.quiz ? '<div class="foot">' + ico(UI.quiz) + "Quiz de l'unité" + (typeof u.quiz === "string" ? " · " + esc(u.quiz) : "") + "</div>" : "") +
      "</aside></div></div></div>";
  }

  /* ---- Lesson page ---- */
  var BLOCKS = {
    text: function (b) { return '<div class="prose">' + md(b.md) + "</div>"; },
    steps: function (b) {
      return '<ol class="steps">' + (b.items || []).map(function (it, i) {
        return '<li><div class="h"><span class="sq">' + ico(it.icon) + '</span><span class="n">' + (i + 1) + "</span></div><span>" + inline(it.text) + "</span></li>";
      }).join("") + "</ol>";
    },
    compare: function (b) {
      function side(x, good) {
        if (!x) return "";
        return "<figure>" + (x.image ? '<img src="' + esc(safeUrl(x.image)) + '" alt="' + esc(x.alt || "") + '">' : "") +
          '<figcaption><span class="mark ' + (good ? "good" : "bad") + '">' + ico(good ? UI.check : UI.x) + "</span><span><b>" + (good ? "Bien" : "À éviter") + "</b> : " + inline(x.text) + "</span></figcaption></figure>";
      }
      return '<div class="compare">' + side(b.good, true) + side(b.bad, false) + "</div>";
    },
    keyfigure: function (b) { return '<div class="keyfig"><b>' + esc(b.value) + "</b><span>" + inline(b.text) + "</span></div>"; },
    callout: function (b) {
      var warn = b.kind === "warning";
      return '<div class="callout' + (warn ? " warning" : "") + '">' + ico(warn ? UI.alert : UI.bulb) + "<span>" + inline(b.text) + "</span></div>";
    },
    figure: function (b) {
      var labels = (b.labels || []).map(function (l) {
        var x = Math.max(0, Math.min(100, +l.x || 0)), y = Math.max(0, Math.min(100, +l.y || 0));
        return '<span class="pin" style="left:' + x + "%;top:" + y + '%"></span><span class="lab' + (x > 60 ? " left" : "") + '" style="left:' + x + "%;top:" + y + '%">' + esc(l.text) + "</span>";
      }).join("");
      return '<figure class="panel" style="display:flex;flex-direction:column;gap:10px"><div class="annot"><img src="' + esc(safeUrl(b.image)) + '" alt="' + esc(b.alt || "") + '">' + labels + "</div>" +
        (b.caption ? "<figcaption>" + inline(b.caption) + "</figcaption>" : "") + (b.credit ? '<span class="credit">' + inline(b.credit) + "</span>" : "") + "</figure>";
    },
    flow: function (b) {
      var nodes = (b.nodes || []).map(function (n) { return '<div class="node">' + (n.icon ? ico(n.icon) : "") + "<span>" + esc(n.text) + "</span></div>"; });
      var column = b.direction === "column" || nodes.length > 4;
      var cols = nodes.map(function () { return "minmax(0, 1fr)"; }).join(" auto ");
      return '<div class="panel"><div class="flow' + (column ? " column" : "") + '"' + (column ? "" : ' style="grid-template-columns:' + cols + '"') + ">" +
        nodes.join('<span class="arrow">' + ico(UI.right) + "</span>") + "</div>" +
        (b.caption ? '<p style="margin-top:14px;color:var(--ink-2)">' + inline(b.caption) + "</p>" : "") + "</div>";
    },
    sky: function (b) {
      return '<figure class="panel sky-fig">' + skyHolder(b.view || {}, {}) + (b.caption ? "<figcaption>" + inline(b.caption) + "</figcaption>" : "") +
        '<span class="credit">Positions calculées d\'après le catalogue d3-celestial (BSD)</span></figure>';
    },
    quiz: function (b, i) {
      return '<div class="panel quiz" data-quiz="' + i + '"><span class="eyebrow">Vérifiez</span><h2>' + esc(b.question) + '</h2><div class="opts">' +
        shuffled((b.options || []).length, false).map(function (k) { return '<button type="button" class="opt" data-k="' + k + '">' + esc(b.options[k]) + "</button>"; }).join("") +
        '</div><p class="fb" aria-live="polite"></p></div>';
    }
  };
  var TITLES = { steps: "Les gestes", compare: "Bien ou pas", figure: "En image", flow: "En un schéma", sky: "Dans le ciel" };

  function renderLessonShell(i) {
    var o = ORDER[i], u = o.unit, ch = o.chapter, l = o.lesson;
    var siblings = ch.lessons || [], pos = siblings.indexOf(l);
    var dots = siblings.map(function (x) {
      var st = x === l ? "here" : (x.status === "acquired" || x.status === "covered" ? x.status : "");
      return '<i class="' + st + '"></i>';
    }).join("");
    return '<div class="' + pal(u) + '"><div class="wrap narrow">' +
      '<header class="block"><div class="lesson-top"><a class="back" href="' + unitHref(u) + '">' + ico(UI.left) + "Unité " + esc(u.n) + " · " + esc(u.title) + "</a>" +
      '<div class="dots" aria-label="Leçon ' + (pos + 1) + " sur " + siblings.length + ' du chapitre">' + dots + "<span>" + esc(ch.n) + " " + esc(ch.title) + " · " + (pos + 1) + " / " + siblings.length + "</span></div></div>" +
      '<h1 class="display" style="font-size:clamp(32px,4.4vw,44px);line-height:1.05">' + esc(l.title) + '</h1><div id="lead"></div></header>' +
      '<div id="blocks" class="block" style="gap:36px"></div>' +
      '<div class="pager">' + (i > 0 ? '<a class="btn ghost" href="' + lessonHref(ORDER[i - 1].lesson.id) + '">' + ico(UI.left) + esc(ORDER[i - 1].lesson.id) + " · " + esc(ORDER[i - 1].lesson.title) + "</a>" : "<span></span>") +
      (i < ORDER.length - 1 ? '<a class="btn" href="' + lessonHref(ORDER[i + 1].lesson.id) + '">Leçon suivante · ' + esc(ORDER[i + 1].lesson.id) + " " + esc(ORDER[i + 1].lesson.title) + ico(UI.right) + "</a>" : "") +
      "</div></div></div>";
  }
  function fillLesson(L) {
    document.getElementById("lead").innerHTML = L.lead ? '<p class="lead" style="font-size:20px">' + esc(L.lead) + "</p>" : "";
    var html = (L.blocks || []).map(function (b, i) {
      var fn = BLOCKS[b.type];
      if (!fn) return "";
      var title = b.title || TITLES[b.type];
      return '<section class="block">' + (title && b.type !== "quiz" ? "<h2>" + esc(title) + "</h2>" : "") + fn(b, i) + "</section>";
    }).join("");
    html += '<div class="aside-row">' + (L.read ? "<span>" + ico(UI.book) + 'À lire : <a href="' + esc(safeUrl(L.read.url)) + '">' + esc(L.read.title) + "</a></span>" : "<span></span>") +
      "<span class=\"ask-hint\">" + ico(UI.chat) + "Une question ? Demandez à votre professeur dans le terminal.</span></div>";
    var root = document.getElementById("blocks");
    root.innerHTML = html;
    root.addEventListener("click", function (e) {
      var btn = e.target.closest(".opt"); if (!btn) return;
      var box = btn.closest("[data-quiz]"), b = L.blocks[+box.getAttribute("data-quiz")];
      var ok = +btn.getAttribute("data-k") === +b.answer;
      box.querySelectorAll(".opt").forEach(function (x) { x.classList.remove("ok", "ko"); });
      btn.classList.add(ok ? "ok" : "ko");
      var fb = box.querySelector(".fb"); fb.className = "fb " + (ok ? "ok" : "ko"); fb.textContent = ok ? (b.ok || "Oui.") : (b.ko || "Pas tout à fait.");
    });
    enhanceLesson(L, root);
  }
  /* Published course only: "Pas compris" on each block (comments) and "ask your teacher" (sample). */
  function enhanceLesson(L, root) {
    use("comments").then(function (cm) {
      if (!cm || typeof cm.openComposer !== "function") return;
      root.querySelectorAll(":scope > section.block").forEach(function (sec) {
        var b = document.createElement("button");
        b.type = "button"; b.className = "notclear"; b.innerHTML = ico(UI.chat) + "Pas compris";
        b.addEventListener("click", function () { Promise.resolve(cm.openComposer({ element: sec })).catch(function () {}); });
        sec.appendChild(b);
      });
    });
    use("sample").then(function (sample) {
      if (!sample) return;
      var hint = root.querySelector(".ask-hint"); if (hint) hint.hidden = true;
      var box = document.createElement("section");
      box.className = "panel ask";
      box.innerHTML = '<h2 class="section">Une question sur cette leçon ?</h2>' +
        '<textarea rows="3" maxlength="600" placeholder="Ce que vous n\'avez pas compris, un cas à vous…"></textarea>' +
        '<div class="pager"><span class="muted">La réponse utilise votre usage Claude ; votre professeur verra la question.</span><button type="button" class="btn">Demander</button></div>' +
        '<p class="answer" hidden></p>';
      root.appendChild(box);
      var ta = box.querySelector("textarea"), go = box.querySelector("button"), out = box.querySelector(".answer");
      go.addEventListener("click", function () {
        var q = ta.value.trim();
        if (!q || go.disabled) return;
        go.disabled = true; out.hidden = false; out.textContent = "…";
        var prompt = "Tu es le professeur d'un cours intitulé « " + (C.title || "") + " ». Voici la leçon " + L.id + " que l'apprenant lit, en JSON :\n" +
          JSON.stringify(L) + "\n\nSa question :\n" + q + "\n\nRéponds en français, en vouvoyant, en 120 mots au plus, en texte simple sans markdown. " +
          "Appuie-toi sur la leçon et ses exemples. Si la question sort de la leçon, réponds en deux phrases et dis que le professeur y reviendra.";
        sample(prompt, { cache: false, onText: function (e) { out.textContent = e.text || "…"; } }).then(function (res) {
          out.textContent = res.text;
          logQuestion(L.id, q, res.text);
        }, function (e) {
          var code = e && e.code;
          out.textContent = code === "not_granted" ? "Les réponses dans la page sont désactivées : posez la question à votre professeur dans le terminal." :
            code === "rate_limited" ? "Trop de questions d'un coup : réessayez dans un moment." : "La réponse n'a pas pu venir : posez la question dans le terminal.";
          logQuestion(L.id, q, "");
        }).then(function () { go.disabled = false; });
      });
    });
  }
  function logQuestion(lesson, q, answer) {
    use("db").then(function (db) {
      if (!db) return;
      db.collection("questions").add({ lesson: lesson, q: q, answer: answer, at: new Date().toISOString() }).catch(function () { /* not kept: the teacher still sees nothing broken */ });
    });
  }
  /* A missing lesson or test: the command to run, with a copy button (works in file://, on a web host and on claude.ai). */
  function missingCmd(text, cmd) {
    return '<div class="missing"><p>' + esc(text) + '</p><div class="cmd"><code class="code" data-cmd>' + esc(cmd) +
      '</code><button type="button" class="btn" data-copy-cmd>' + ico(UI.copy) + "Copier la commande</button></div></div>";
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-copy-cmd]");
    if (!b) return;
    var code = b.parentNode.querySelector("[data-cmd]");
    var done = function () { b.lastChild.textContent = "Copié"; };
    var select = function () { var r = document.createRange(); r.selectNodeContents(code); var sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(r); b.lastChild.textContent = "Sélectionné : ⌘C / Ctrl+C"; };
    if (navigator.clipboard) navigator.clipboard.writeText(code.textContent).then(done, select);
    else select();
  });
  function renderLesson(app) {
    var id = route().arg;
    var i = byId(id); if (i < 0) i = resumeIndex(); if (i < 0) { app.innerHTML = '<div class="wrap"><p class="missing">Aucune leçon dans ce cours.</p></div>'; return; }
    var l = ORDER[i].lesson;
    document.title = l.id + " · " + l.title;
    app.innerHTML = renderLessonShell(i);
    window.LESSON = null;
    var s = document.createElement("script");
    s.src = "lessons/" + encodeURIComponent(l.id) + ".js";
    s.onload = function () {
      if (window.LESSON && window.LESSON.id === l.id) { var LL = window.LESSON; if (needsSky(LL.blocks)) loadSky(function () { fillLesson(LL); }); else fillLesson(LL); }
      else document.getElementById("blocks").innerHTML = '<p class="missing">Le fichier de cette leçon ne correspond pas (id attendu : ' + esc(l.id) + ").</p>";
    };
    s.onerror = function () { document.getElementById("blocks").innerHTML = missingCmd("Cette leçon n'est pas encore écrite. Lancez cette commande dans Claude Code, depuis le dossier du cours, pour la recevoir :", "/learn:teach " + l.id); };
    document.body.appendChild(s);
  }

  /* ---- Sky views: computed from the star catalogue (assets/sky-data.js), never drawn by hand ---- */
  var SKY = null, SKYW = 1000, SKYH = 640, RAD = Math.PI / 180, SKYV = {}, SKYN = 0;
  var CARD = { N: 0, NNE: 22.5, NE: 45, ENE: 67.5, E: 90, ESE: 112.5, SE: 135, SSE: 157.5, S: 180, SSO: 202.5, SO: 225, OSO: 247.5, O: 270, ONO: 292.5, NO: 315, NNO: 337.5,
    SSW: 202.5, SW: 225, WSW: 247.5, W: 270, WNW: 292.5, NW: 315, NNW: 337.5 };
  var CARD8 = ["N", "NE", "E", "SE", "S", "SO", "O", "NO"];
  function cardinal(az) { return CARD8[Math.round((((az % 360) + 360) % 360) / 45) % 8]; }
  function needsSky(list) { return (list || []).some(function (x) { return x && (x.type === "sky" || x.view); }); }
  function loadSky(cb) {
    if (SKY || loadSky.failed) return cb();
    if (window.SKY_DATA) { buildSky(); return cb(); }
    var s = document.createElement("script");
    s.src = "assets/sky-data.js";
    s.onload = function () { if (window.SKY_DATA) buildSky(); cb(); };
    s.onerror = function () { loadSky.failed = true; cb(); };
    document.body.appendChild(s);
  }
  function buildSky() {
    var D = window.SKY_DATA, st = [], by = {};
    for (var k = 0; k + 3 < D.stars.length; k += 4) {
      var nm = D.names[D.stars[k]] || null;
      var o = { hip: D.stars[k], ra: D.stars[k + 1], dec: D.stars[k + 2], mag: D.stars[k + 3], name: nm ? nm[0] : "", label: nm ? nm[1] || nm[0] : "" };
      st.push(o);
      by["hip " + o.hip] = o;
      if (o.name) by[o.name.toLowerCase()] = o;
    }
    SKY = { stars: st, by: by, lines: D.lines || {} };
  }
  function skyStar(n) { return SKY ? SKY.by[String(n == null ? "" : n).toLowerCase()] : null; }
  function starKey(s) { return s.name || "HIP " + s.hip; }
  function lookAz(v) {
    if (typeof v === "number") return ((v % 360) + 360) % 360;
    var c = CARD[String(v || "S").toUpperCase()];
    return c == null ? 180 : c;
  }
  function skyFrame(v, shift) {
    var t = Date.parse(v.time);
    if (isNaN(t)) t = Date.now();
    var jd = (t + (shift || 0) * 3600000) / 86400000 + 2440587.5;
    var L = ((280.46061837 + 360.98564736629 * (jd - 2451545) + (+v.lon || 0)) % 360 + 360) % 360;
    var lat = (+v.lat || 0) * RAD, az0 = lookAz(v.look), alt0 = v.alt == null ? 30 : +v.alt;
    if (Math.abs(alt0) < 1) alt0 = 1;
    alt0 = Math.max(-10, Math.min(90, alt0));
    var fov = Math.max(20, Math.min(220, +v.fov || 100)), scale = (SKYW / 2) / (2 * Math.tan(fov / 4 * RAD));
    var sA = Math.sin(alt0 * RAD), cA = Math.cos(alt0 * RAD);
    function altaz(ra, dec) {
      var ha = (L - ra) * RAD, d = dec * RAD;
      var alt = Math.asin(Math.max(-1, Math.min(1, Math.sin(d) * Math.sin(lat) + Math.cos(d) * Math.cos(lat) * Math.cos(ha))));
      var az = Math.atan2(-Math.sin(ha) * Math.cos(d), Math.sin(d) * Math.cos(lat) - Math.cos(d) * Math.sin(lat) * Math.cos(ha));
      return [(az / RAD + 360) % 360, alt / RAD];
    }
    function proj(az, alt) {
      var a = alt * RAD, dz = (az - az0) * RAD;
      var c = sA * Math.sin(a) + cA * Math.cos(a) * Math.cos(dz);
      if (c < -0.95) return null;
      var k = 2 / (1 + c);
      return [SKYW / 2 + k * Math.cos(a) * Math.sin(dz) * scale, SKYH / 2 - k * (cA * Math.sin(a) - sA * Math.cos(a) * Math.cos(dz)) * scale];
    }
    function inv(X, Y) {
      var x = (X - SKYW / 2) / scale, y = (SKYH / 2 - Y) / scale, r = Math.sqrt(x * x + y * y);
      if (r < 1e-9) return [az0, alt0];
      var c = 2 * Math.atan(r / 2), sn = Math.sin(c), cs = Math.cos(c);
      var alt = Math.asin(Math.max(-1, Math.min(1, cs * sA + y * sn * cA / r)));
      var dz = Math.atan2(x * sn, r * cA * cs - y * sA * sn);
      return [((az0 + dz / RAD) % 360 + 360) % 360, alt / RAD];
    }
    return { altaz: altaz, proj: proj, inv: inv, L: L, az0: az0 };
  }
  function circ3(p, q, r) {
    if (!p || !q || !r) return null;
    var d = 2 * (p[0] * (q[1] - r[1]) + q[0] * (r[1] - p[1]) + r[0] * (p[1] - q[1]));
    if (Math.abs(d) < 1e-6) return { line: [p, r] };
    var a = p[0] * p[0] + p[1] * p[1], b = q[0] * q[0] + q[1] * q[1], c = r[0] * r[0] + r[1] * r[1];
    var x = (a * (q[1] - r[1]) + b * (r[1] - p[1]) + c * (p[1] - q[1])) / d;
    var y = (a * (r[0] - q[0]) + b * (p[0] - r[0]) + c * (q[0] - p[0])) / d;
    return { x: x, y: y, r: Math.sqrt((p[0] - x) * (p[0] - x) + (p[1] - y) * (p[1] - y)) };
  }
  function ringPath(o) {
    if (!o) return "";
    if (o.line || o.r > 2e6) {
      var p = o.line ? o.line[0] : [0, 0], q = o.line ? o.line[1] : [1, 0];
      var dx = q[0] - p[0], dy = q[1] - p[1], n = Math.sqrt(dx * dx + dy * dy) || 1;
      dx /= n; dy /= n;
      return "M" + (p[0] - dx * 1e4).toFixed(1) + " " + (p[1] - dy * 1e4).toFixed(1) + "L" + (p[0] + dx * 1e4).toFixed(1) + " " + (p[1] + dy * 1e4).toFixed(1);
    }
    return "M" + (o.x - o.r).toFixed(1) + " " + o.y.toFixed(1) + "a" + o.r.toFixed(1) + " " + o.r.toFixed(1) + " 0 1 0 " + (2 * o.r).toFixed(1) + " 0a" +
      o.r.toFixed(1) + " " + o.r.toFixed(1) + " 0 1 0 " + (-2 * o.r).toFixed(1) + " 0Z";
  }
  function inFrame(p, m) { m = m || 0; return p && p[0] >= -m && p[0] <= SKYW + m && p[1] >= -m && p[1] <= SKYH + m; }
  function f1(x) { return x.toFixed(1); }
  function skyLabel(p, t, cls) { return '<text class="' + (cls || "lab") + '" x="' + f1(p[0] + 14) + '" y="' + f1(p[1] + 6) + '">' + esc(t) + "</text>"; }
  /* o: {shift, pick: star key, pickAz, right: [names], rightAz, tol, reveal} */
  function skySvg(v, o) {
    o = o || {};
    if (!SKY) return '<p class="missing">La vue du ciel n\'a pas pu se charger (assets/sky-data.js manquant).</p>';
    var F = skyFrame(v, o.shift), g = v.guides || [], parts = [], top = [];
    var lim = v.mag == null ? 4.5 : +v.mag;
    function star(n) { var s = skyStar(n); if (!s) return null; var h = F.altaz(s.ra, s.dec); return h[1] > -1 ? F.proj(h[0], h[1]) : null; }
    if (g.indexOf("altitude") >= 0) {
      for (var h = 15; h < 90; h += 15) {
        parts.push('<path class="guide" d="' + ringPath(circ3(F.proj(F.az0 - 60, h), F.proj(F.az0, h), F.proj(F.az0 + 60, h))) + '"></path>');
        var lp = F.proj(F.az0, h);
        if (inFrame(lp)) parts.push('<text class="glab" x="' + f1(lp[0] + 6) + '" y="' + f1(lp[1] - 4) + '">' + h + "°</text>");
      }
    }
    if (g.indexOf("meridian") >= 0) parts.push('<path class="guide strong" d="' + ringPath(circ3(F.proj(0, 20), F.proj(0, 90), F.proj(180, 20))) + '"></path>');
    if (g.indexOf("equator") >= 0) {
      var e = [F.L - 90, F.L, F.L + 90].map(function (ra) { var x = F.altaz(ra, 0); return F.proj(x[0], x[1]); });
      parts.push('<path class="guide warm" d="' + ringPath(circ3(e[0], e[1], e[2])) + '"></path>');
    }
    if (v.lines) {
      Object.keys(SKY.lines).forEach(function (c) {
        if (Array.isArray(v.lines) && v.lines.indexOf(c) < 0) return;
        SKY.lines[c].forEach(function (seg) {
          var pts = seg.map(function (p) { var x = F.altaz(p[0], p[1]); return x[1] > -2 ? F.proj(x[0], x[1]) : null; });
          for (var k = 1; k < pts.length; k++) if (pts[k - 1] && pts[k]) parts.push('<path class="cline" d="M' + f1(pts[k - 1][0]) + " " + f1(pts[k - 1][1]) + "L" + f1(pts[k][0]) + " " + f1(pts[k][1]) + '"></path>');
        });
      });
    }
    (v.trails || []).forEach(function (n) {
      var s = skyStar(n); if (!s) return;
      var d = "", pen = false;
      for (var t = -12; t <= 12; t += 0.25) {
        var Fx = skyFrame(v, (o.shift || 0) + t), x = Fx.altaz(s.ra, s.dec), p = x[1] > 0 ? F.proj(x[0], x[1]) : null;
        if (p && inFrame(p, 400)) { d += (pen ? "L" : "M") + f1(p[0]) + " " + f1(p[1]); pen = true; } else pen = false;
      }
      if (d) parts.push('<path class="trail" d="' + d + '"></path>');
    });
    SKY.stars.forEach(function (s) {
      if (s.mag > lim) return;
      var x = F.altaz(s.ra, s.dec);
      if (x[1] < 0) return;
      var p = F.proj(x[0], x[1]);
      if (!inFrame(p, 8)) return;
      parts.push('<circle class="st" cx="' + f1(p[0]) + '" cy="' + f1(p[1]) + '" r="' + Math.max(1.6, (3.6 - 0.62 * s.mag) * 2.6).toFixed(1) + '"></circle>');
    });
    var hz = circ3(F.proj(F.az0 - 90, 0), F.proj(F.az0, 0), F.proj(F.az0 + 90, 0)), nadir = F.proj(F.az0, -90);
    var inside = hz && !hz.line && nadir && Math.sqrt((nadir[0] - hz.x) * (nadir[0] - hz.x) + (nadir[1] - hz.y) * (nadir[1] - hz.y)) < hz.r;
    if (hz && !hz.line) parts.push('<path class="ground" fill-rule="evenodd" d="' + (inside ? "" : "M-20 -20H" + (SKYW + 20) + "V" + (SKYH + 20) + "H-20Z ") + ringPath(hz) + '"></path>');
    parts.push('<path class="horizon" d="' + ringPath(hz) + '"></path>');
    var ticks = "";
    for (var k = 0; k < 32; k++) {
      var az = k * 11.25, big = k % 8 === 0, mid = k % 4 === 0;
      if (g.indexOf("houses") < 0 && !mid) continue;
      var a = F.proj(az, 0), b = F.proj(az, big ? 4 : mid ? 2.5 : 1.5);
      if (inFrame(a) && b) ticks += "M" + f1(a[0]) + " " + f1(a[1]) + "L" + f1(b[0]) + " " + f1(b[1]);
    }
    if (ticks) parts.push('<path class="tick" d="' + ticks + '"></path>');
    if (v.cardinals !== false) CARD8.forEach(function (c, k) {
      var p = F.proj(k * 45, -4);
      if (inFrame(p, -10)) parts.push('<text class="card" x="' + f1(p[0]) + '" y="' + f1(p[1] + 10) + '">' + c + "</text>");
    });
    if (g.indexOf("zenith") >= 0) {
      var z = F.proj(0, 90);
      if (inFrame(z)) top.push('<path class="guide strong" d="M' + f1(z[0] - 10) + " " + f1(z[1]) + "h20M" + f1(z[0]) + " " + f1(z[1] - 10) + 'v20"></path>' + skyLabel(z, "Zénith", "glab"));
    }
    (v.pointers || []).forEach(function (pt) {
      var a = star(pt.from), b = star(pt.to), n = +pt.times || 5;
      if (a && b) top.push('<path class="pointer" d="M' + f1(a[0]) + " " + f1(a[1]) + "L" + f1(a[0] + (b[0] - a[0]) * n) + " " + f1(a[1] + (b[1] - a[1]) * n) + '"></path>');
    });
    (v.marks || []).forEach(function (m) {
      var p = star(m.star), s = skyStar(m.star);
      if (p) top.push('<circle class="mark" cx="' + f1(p[0]) + '" cy="' + f1(p[1]) + '" r="16"></circle>' + skyLabel(p, m.label || (s && s.label) || m.star));
    });
    var named = v.labels === true ? SKY.stars.filter(function (s) { return s.name && s.mag <= 2; }).map(starKey) : (Array.isArray(v.labels) ? v.labels : []);
    named.forEach(function (n) { var p = star(n), s = skyStar(n); if (inFrame(p)) top.push(skyLabel(p, s.label || n)); });
    if (o.right && o.reveal) o.right.forEach(function (n) {
      var p = star(n), s = skyStar(n);
      if (p) top.push('<circle class="right" cx="' + f1(p[0]) + '" cy="' + f1(p[1]) + '" r="20"></circle>' + skyLabel([p[0] + 6, p[1]], s.label || n));
    });
    function azMark(az, cls, label) {
      var a = F.proj(az, 0), b = F.proj(az, 12);
      if (a && b) top.push('<path class="' + cls + '" d="M' + f1(a[0]) + " " + f1(a[1]) + "L" + f1(b[0]) + " " + f1(b[1]) + '"></path><circle class="' + cls + '" cx="' + f1(a[0]) + '" cy="' + f1(a[1]) + '" r="9"></circle>' +
        (label ? '<text class="glab" x="' + f1(a[0] + 12) + '" y="' + f1(a[1] - 16) + '">' + esc(label) + "</text>" : ""));
    }
    if (o.reveal && o.rightAz != null) {
      var t1 = F.proj(o.rightAz - (o.tol || 15), 0), t2 = F.proj(o.rightAz + (o.tol || 15), 0);
      if (t1 && t2) top.push('<path class="rightzone" d="M' + f1(t1[0]) + " " + f1(t1[1]) + "L" + f1(t2[0]) + " " + f1(t2[1]) + '"></path>');
      azMark(o.rightAz, "right", Math.round(o.rightAz) + "° " + cardinal(o.rightAz));
    }
    if (o.pickAz != null) azMark(o.pickAz, "pick", Math.round(o.pickAz) + "° " + cardinal(o.pickAz));
    if (o.pick) { var pp = star(o.pick); if (pp) top.push('<circle class="pick" cx="' + f1(pp[0]) + '" cy="' + f1(pp[1]) + '" r="15"></circle>'); }
    var when = new Date(Date.parse(v.time) + (o.shift || 0) * 3600000);
    var aria = "Ciel calculé vers " + cardinal(F.az0) + ", latitude " + Math.round(+v.lat || 0) + "°" + (isNaN(when) ? "" : ", " + when.toLocaleString("fr-FR", { dateStyle: "short", timeStyle: "short" }));
    return '<svg class="sky" viewBox="0 0 ' + SKYW + " " + SKYH + '" role="img" aria-label="' + esc(aria) + '">' + parts.join("") + top.join("") + "</svg>";
  }
  /* A sky view the page can redraw (clock slider, picks): returns its holder; draw it with drawSky(key). */
  function skyHolder(v, o, extraCls) {
    var key = "s" + (++SKYN);
    SKYV[key] = { v: v, o: o || {} };
    var clock = +v.clock > 0 ? '<label class="sky-clock"><span>' + ico(UI.clock) + 'Faire tourner le ciel</span><b data-clock-out="' + key + '">maintenant</b>' +
      '<input type="range" min="0" max="' + (+v.clock) + '" step="0.25" value="' + ((o && o.shift) || 0) + '" data-clock="' + key + '"></label>' : "";
    return '<div class="sky-wrap' + (extraCls ? " " + extraCls : "") + '"><div class="sky-svg" data-sky="' + key + '">' + skySvg(v, o) + "</div>" + clock + "</div>";
  }
  function clockText(h) {
    if (!h) return "maintenant";
    var m = Math.round(h * 60);
    return "+" + Math.floor(m / 60) + " h" + (m % 60 ? " " + (m % 60 < 10 ? "0" : "") + (m % 60) : "");
  }
  document.addEventListener("input", function (e) {
    var r = e.target;
    if (!r.hasAttribute || !r.hasAttribute("data-clock")) return;
    var key = r.getAttribute("data-clock"), S = SKYV[key];
    if (!S) return;
    S.o.shift = +r.value;
    var box = document.querySelector('[data-sky="' + key + '"]'), out = document.querySelector('[data-clock-out="' + key + '"]');
    if (box) box.innerHTML = skySvg(S.v, S.o);
    if (out) out.textContent = clockText(+r.value);
  });
  /* The star or horizon direction under a click on a sky view, in its own frame. */
  function skyPickAt(key, e, mode) {
    var S = SKYV[key], box = document.querySelector('[data-sky="' + key + '"] svg');
    if (!S || !box || !SKY) return null;
    var rc = box.getBoundingClientRect(), X = (e.clientX - rc.left) * SKYW / rc.width, Y = (e.clientY - rc.top) * SKYH / rc.height;
    var F = skyFrame(S.v, S.o.shift);
    if (mode === "direction") return { az: Math.round(F.inv(X, Y)[0]) % 360 };
    var best = null, bd = 34, lim = S.v.mag == null ? 4.5 : +S.v.mag;
    SKY.stars.forEach(function (s) {
      if (s.mag > lim) return;
      var x = F.altaz(s.ra, s.dec);
      if (x[1] < 0) return;
      var p = F.proj(x[0], x[1]);
      if (!p) return;
      var d = Math.sqrt((p[0] - X) * (p[0] - X) + (p[1] - Y) * (p[1] - Y)) - (3.6 - 0.62 * s.mag);
      if (d < bd) { bd = d; best = s; }
    });
    return best ? starKey(best) : null;
  }

  /* ---- Test page: one question per screen, a confidence on every answer, many kinds of input ---- */
  var VERDICT = {
    acquired: { text: "Acquise", icon: UI.check, cls: "v-acq" },
    proof: { text: "Acquise si la preuve suit", icon: UI.half, cls: "v-proof" },
    review: { text: "À revoir", icon: UI.half, cls: "v-rev" },
    learn: { text: "À apprendre", icon: UI.circle, cls: "v-learn" }
  };
  var KIND = {
    choice: ["Une réponse", UI.check], multi: ["Plusieurs réponses", UI.checks], truefalse: ["Vrai ou faux", UI.check], short: ["Réponse courte", UI.pen],
    cloze: ["Texte à trous", UI.pen], number: ["Nombre", UI.hash], range: ["Estimer", UI.slider], angle: ["Angle", UI.angle], axis: ["Placer sur un axe", UI.axis],
    order: ["Dans l'ordre", UI.list], match: ["Associer", UI.link], categorize: ["Classer", UI.grid], hotspot: ["Point sur l'image", UI.pin],
    spot: ["Repère l'erreur", UI.bug], sky: ["Dans le ciel", UI.sky], open: ["À rédiger", UI.pen], practice: ["Épreuve pratique", UI.hand]
  };
  var SLIDE = { range: 1, axis: 1, angle: 1 };
  var AUTO = { choice: 1, multi: 1, truefalse: 1, short: 1, cloze: 1, number: 1, range: 1, angle: 1, axis: 1, order: 1, match: 1, categorize: 1, hotspot: 1, spot: 1, sky: 1 };
  /* Scoring: same rules as scripts/test_result.py (norm, flatCats, correct, verdicts). Keep them in step. */
  function norm(s) {
    return String(s == null ? "" : s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[’`]/g, "'")
      .replace(/\s+/g, " ").trim().replace(/^(le |la |les |l'|un |une |des |the |a |an )/, "").replace(/[.!?;:,]+$/, "").trim();
  }
  function flatCats(it) {
    var out = [];
    (it.categories || []).forEach(function (c, k) { (c.items || []).forEach(function (x) { out.push(k); }); });
    return out;
  }
  function correct(it, a) {
    if (a == null || a === -1) return false;
    function num(x) { return typeof x === "number" && isFinite(x); }
    function circ(x, y) { var d = Math.abs(((x - y) % 360 + 360) % 360); return Math.min(d, 360 - d); }
    function seq(x, n) { if (!Array.isArray(x) || x.length !== n) return false; for (var k = 0; k < n; k++) if (x[k] !== k) return false; return true; }
    var tol = +it.tol || 0, t = it.type;
    if (t === "choice" || t === "spot") return a === it.answer;
    if (t === "multi") {
      var want = (it.answers || []).slice().sort(function (x, y) { return x - y; });
      if (!Array.isArray(a) || a.length !== want.length) return false;
      var got = a.slice().sort(function (x, y) { return x - y; });
      return want.every(function (x, k) { return got[k] === x; });
    }
    if (t === "truefalse") return Array.isArray(a) && (it.statements || []).every(function (s, k) { return a[k] === !!s.answer; });
    if (t === "short") { var n = norm(a); return typeof a === "string" && n !== "" && (it.accept || []).some(function (x) { return norm(x) === n; }); }
    if (t === "cloze") return Array.isArray(a) && (it.blanks || []).every(function (acc, k) { var m = norm(a[k]); return m !== "" && acc.some(function (x) { return norm(x) === m; }); });
    if (t === "number" || t === "range" || t === "axis") return !!a && num(a.v) && Math.abs(a.v - it.answer) <= tol + 1e-9;
    if (t === "angle") return !!a && num(a.v) && (+it.max === 360 ? circ(a.v, it.answer) : Math.abs(a.v - it.answer)) <= tol + 1e-9;
    if (t === "order") return seq(a, (it.items || []).length);
    if (t === "match") return seq(a, (it.pairs || []).length);
    if (t === "categorize") { var cats = flatCats(it); return Array.isArray(a) && a.length === cats.length && cats.every(function (c, k) { return a[k] === c; }); }
    if (t === "hotspot") { var z = it.zone || {}; return !!a && num(a.x) && num(a.y) && a.x >= z.x && a.x <= z.x + z.w && a.y >= z.y && a.y <= z.y + z.h; }
    if (t === "sky") {
      if (it.pick === "direction") return !!a && num(a.az) && circ(a.az, it.answer) <= (+it.tol || 15) + 1e-9;
      var names = [].concat(it.answer).map(function (x) { return String(x).toLowerCase(); });
      return typeof a === "string" && names.indexOf(a.toLowerCase()) >= 0;
    }
    return false;
  }
  function verdicts(T, A, C) {
    C = C || [];
    var per = {}, order = [];
    (T.items || []).forEach(function (it, i) {
      if (!per[it.lesson]) { per[it.lesson] = { ok: 0, total: 0, unsure: 0, practice: [], proven: [] }; order.push(it.lesson); }
      var p = per[it.lesson], a = A[i];
      if (it.type === "practice") {
        var crit = (it.criteria || []).length, ticked = a && a.c ? a.c.filter(Boolean).length : 0;
        var proven = !!(a && a.ev && a.rv && a.rv.ok === true && a.rv.ev === a.ev);
        p.proven.push(proven);
        p.practice.push(proven ? "full" : !a || a === -1 ? "none" : a.s === "done" && ticked === crit ? "full" : a.s === "no" ? "none" : "partial");
      } else if (it.type === "open") {
        p.proven.push(false);
        p.practice.push(typeof a === "string" && a.trim().length >= 3 ? "full" : "none");
      } else {
        p.total++;
        if (correct(it, a)) { p.ok++; if (C[i] === "u") p.unsure++; }
      }
    });
    return order.map(function (id) {
      var p = per[id], v;
      var prFull = p.practice.length && p.practice.every(function (x) { return x === "full"; });
      var prNone = !p.practice.length || p.practice.every(function (x) { return x === "none"; });
      var allOk = p.total === 0 || (p.ok === p.total && p.unsure === 0);
      if (p.total > 0 && p.ok === 0 && prNone) v = "learn";
      else if (allOk && (p.total >= 2 || p.practice.length) && (!p.practice.length || prFull)) v = p.practice.length ? "proof" : "acquired";
      else v = "review";
      if (v === "proof" && p.proven.every(Boolean)) v = "acquired";
      return { lesson: id, verdict: v, ok: p.ok, total: p.total, unsure: p.unsure };
    });
  }
  function encodeResult(T, A, C) {
    var json = JSON.stringify({ v: 2, id: T.id, a: A, c: C });
    return "LEARN-TEST " + btoa(unescape(encodeURIComponent(json)));
  }
  function shuffled(n, avoidIdentity) {
    var p = [];
    for (var k = 0; k < n; k++) p.push(k);
    for (var tries = 0; tries < 6; tries++) {
      for (var j = n - 1; j > 0; j--) { var r = Math.floor(Math.random() * (j + 1)), x = p[j]; p[j] = p[r]; p[r] = x; }
      if (!avoidIdentity || n < 2 || p.some(function (x, k) { return x !== k; })) break;
    }
    return p;
  }
  function answered(it, a) {
    if (a == null) return false;
    if (a === -1) return true;
    if (it.type === "practice") return !!a.s;
    if (it.type === "open" || it.type === "short") return typeof a === "string" && a.trim() !== "";
    if (it.type === "truefalse") return Array.isArray(a) && (it.statements || []).every(function (s, k) { return typeof a[k] === "boolean"; });
    if (it.type === "match") return Array.isArray(a) && (it.pairs || []).every(function (p, k) { return typeof a[k] === "number"; });
    if (it.type === "categorize") return Array.isArray(a) && flatCats(it).every(function (c, k) { return typeof a[k] === "number"; });
    if (it.type === "cloze") return Array.isArray(a) && (it.blanks || []).some(function (b, k) { return a[k] && String(a[k]).trim(); });
    if (it.type === "multi") return Array.isArray(a) && a.length > 0;
    return true;
  }
  function unitText(it, v) { return v + (it.unit ? (/^°/.test(it.unit) ? "" : " ") + it.unit : ""); }
  function rightText(it) {
    var t = it.type;
    if (t === "choice") return (it.options || [])[it.answer];
    if (t === "multi") return (it.answers || []).map(function (k) { return (it.options || [])[k]; }).join(" · ");
    if (t === "truefalse") return (it.statements || []).map(function (s) { return s.answer ? "Vrai" : "Faux"; }).join(" · ");
    if (t === "short") return (it.accept || [])[0];
    if (t === "cloze") return (it.blanks || []).map(function (b) { return b[0]; }).join(" · ");
    if (t === "number" || t === "range" || t === "axis") return unitText(it, it.answer) + (it.tol ? " (à " + unitText(it, it.tol) + " près)" : "");
    if (t === "angle") return it.answer + "°" + (it.tol ? " (à " + it.tol + "° près)" : "");
    if (t === "order") return (it.items || []).join(" → ");
    if (t === "match") return (it.pairs || []).map(function (p) { return p[0] + " → " + p[1]; }).join(" · ");
    if (t === "categorize") return (it.categories || []).map(function (c) { return c.name + " : " + (c.items || []).join(", "); }).join(" · ");
    if (t === "hotspot") return "la zone entourée sur l'image";
    if (t === "spot") return "ligne " + (it.answer + 1) + " : " + (it.lines || [])[it.answer];
    if (t === "sky") {
      if (it.pick === "direction") return Math.round(it.answer) + "° (" + cardinal(it.answer) + ")";
      return [].concat(it.answer).map(function (n) { var s = skyStar(n); return s ? s.label : n; }).join(" ou ");
    }
    return "";
  }

  function renderTest(app) {
    var id = route().arg;
    var meta = (C.tests || []).filter(function (t) { return t.id === id; })[0];
    var us = meta ? testUnits(meta) : "course";
    var unit = Array.isArray(us) && us.length === 1 ? C.units.filter(function (u) { return String(u.n) === us[0]; })[0] : null;
    app.innerHTML = '<div class="tp ' + (unit ? pal(unit) : "pal-0") + '" id="tp" data-unit="' + (unit ? esc(unit.n) : "") + '"></div>';
    if (!id) { document.getElementById("tp").innerHTML = '<p class="missing">Aucun test indiqué.</p>'; return; }
    window.TEST = null;
    var s = document.createElement("script");
    s.src = "tests/" + encodeURIComponent(id) + ".js";
    s.onload = function () {
      if (!(window.TEST && window.TEST.id === id)) { document.getElementById("tp").innerHTML = '<p class="missing">Le fichier de ce test ne correspond pas (id attendu : ' + esc(id) + ").</p>"; return; }
      var T = window.TEST;
      if (needsSky(T.items)) loadSky(function () { fillTest(T, meta, unit); }); else fillTest(T, meta, unit);
    };
    s.onerror = function () { document.getElementById("tp").innerHTML = missingCmd("Ce test n'existe pas encore. Lancez cette commande dans Claude Code, depuis le dossier du cours, pour en créer un :", "/learn:test-me"); };
    document.body.appendChild(s);
  }
  function fillTest(T, meta, unit) {
    var items = T.items || [], n = items.length, root = document.getElementById("tp");
    var key = "learn-test-" + T.id, A = [], CF = [], submitted = false, at = "", CUR = -1, REVIEW = false, SEL = {};
    /* Answers saved for another version of this test (items changed since) are dropped, not misread. */
    var SIG = (function () { var x = JSON.stringify(items.map(function (it) { return [it.type, it.question || it.task || ""]; })), h = 5381; for (var k = 0; k < x.length; k++) h = (h * 33 + x.charCodeAt(k)) | 0; return String(h); })();
    try {
      var saved = JSON.parse(localStorage.getItem(key) || "null");
      if (saved && Array.isArray(saved.a) && saved.sig === SIG) { A = saved.a; CF = saved.c || []; submitted = !!saved.done; at = saved.at || ""; CUR = typeof saved.cur === "number" ? saved.cur : -1; }
    } catch (e) { /* storage unavailable */ }
    /* Shuffled once per page load: the learner cannot learn the positions by heart. */
    var PERM = items.map(function (it) {
      if (it.type === "choice" || it.type === "multi") return shuffled((it.options || []).length, false);
      if (it.type === "order") return shuffled((it.items || []).length, true);
      if (it.type === "match") return shuffled((it.pairs || []).length, true);
      if (it.type === "categorize") return shuffled(flatCats(it).length, false);
      return null;
    });
    var CAP = { db: null, assets: null, sample: null, images: null }, ref = null, writing = false, again = false, timer = null;
    var BLOBS = {}, BUSY = {}, MSG = {};
    function plain(x) { var out = []; for (var k = 0; k < n; k++) out.push(x[k] == null ? null : x[k]); return out; }
    function push() {
      if (!ref) return;
      if (writing) { again = true; return; }
      writing = true;
      ref.set({ v: 2, id: T.id, a: plain(A), c: plain(CF), done: submitted, at: at, verdicts: submitted ? verdicts(T, A, CF) : [] }).catch(function () { /* the code stays the fallback */ })
        .then(function () { writing = false; if (again) { again = false; push(); } });
    }
    function save() {
      at = new Date().toISOString();
      try { localStorage.setItem(key, JSON.stringify({ a: A, c: CF, done: submitted, at: at, cur: CUR, sig: SIG })); } catch (e) { /* storage unavailable */ }
      if (ref) { clearTimeout(timer); timer = setTimeout(push, 700); }
    }
    var lessonTitle = {};
    ORDER.forEach(function (o) { lessonTitle[o.lesson.id] = o.lesson.title; });
    document.title = T.title;
    var back = unit ? '<a class="tp-back" href="' + unitHref(unit) + '">' + ico(UI.left) + "Unité " + esc(unit.n) + "</a>" : '<a class="tp-back" href="' + HOME + '">' + ico(UI.left) + "Le cours</a>";

    function progress(i) {
      var seg = "";
      for (var k = 0; k < n; k++) seg += '<i class="' + (k === i ? "here" : answered(items[k], A[k]) ? "done" : "") + '"></i>';
      return '<div class="tp-progress" aria-hidden="true" style="grid-template-columns:repeat(' + n + ',minmax(0,1fr))">' + seg + "</div>";
    }
    function illus(it) {
      if (it.type === "sky") return "";
      if (it.view) return skyHolder(it.view, {}, "illus");
      if (it.image && it.type !== "hotspot") return '<img class="tp-img" src="' + esc(safeUrl(it.image)) + '" alt="' + esc(it.alt || "") + '">';
      return "";
    }
    function stage(it, i) {
      var k = KIND[it.type] || ["Question", UI.quiz], q = it.type === "practice" ? (it.title || "Épreuve pratique") : it.question;
      var night = it.type === "sky";
      var skyStage = "";
      if (night) {
        var a = A[i], o = { shift: 0 };
        if (it.pick === "direction") { if (a && a !== -1) o.pickAz = a.az; } else if (typeof a === "string") o.pick = a;
        if (REVIEW) { o.reveal = true; if (it.pick === "direction") { o.rightAz = +it.answer; o.tol = +it.tol || 15; } else o.right = [].concat(it.answer); }
        skyStage = '<div class="tp-sky' + (REVIEW ? "" : " pickable") + '" data-skyitem="' + i + '">' + skyHolder(it.view || {}, o) + "</div>";
      }
      return '<header class="tp-stage' + (night ? " night" : "") + '">' + progress(i) +
        '<div class="tp-top">' + back + "<span>" + (i + 1) + " / " + n + "</span></div>" +
        '<div class="tp-q"><span class="tp-kind">' + ico(k[1]) + esc(k[0]) + "</span><h1>" + esc(q) + "</h1>" + illus(it) + "</div>" + skyStage + "</header>";
    }
    function dis() { return REVIEW ? " disabled" : ""; }
    function inputHtml(it, i) {
      var a = A[i], t = it.type, h = "", P = PERM[i];
      if (t === "choice" || t === "multi") {
        h = '<div class="opts">' + P.map(function (k) {
          var on = t === "choice" ? a === k : Array.isArray(a) && a.indexOf(k) >= 0, cls = "opt" + (t === "multi" ? " box" : "");
          if (REVIEW) { var good = t === "choice" ? k === it.answer : (it.answers || []).indexOf(k) >= 0; cls += good ? " ok" : on ? " ko" : ""; }
          else if (on) cls += " picked";
          return '<button type="button" class="' + cls + '" data-k="' + k + '" aria-pressed="' + on + '"' + dis() + ">" + (t === "multi" ? '<span class="tick">' + (on ? ico(UI.check) : "") + "</span>" : "") + esc(it.options[k]) + "</button>";
        }).join("") + "</div>";
      } else if (t === "truefalse") {
        h = '<ul class="tf">' + (it.statements || []).map(function (s, k) {
          var v = Array.isArray(a) ? a[k] : null;
          return "<li><span>" + esc(s.text) + '</span><span class="tf-b">' + [true, false].map(function (b) {
            var cls = "opt sm" + (REVIEW ? (b === !!s.answer ? " ok" : v === b ? " ko" : "") : v === b ? " picked" : "");
            return '<button type="button" class="' + cls + '" data-tf="' + k + ":" + (b ? 1 : 0) + '" aria-pressed="' + (v === b) + '"' + dis() + ">" + (b ? "Vrai" : "Faux") + "</button>";
          }).join("") + "</span></li>";
        }).join("") + "</ul>";
      } else if (t === "short") {
        h = '<label class="lbl" for="in-' + i + '">Ta réponse</label><input class="field" id="in-' + i + '" type="text" autocomplete="off" data-short value="' + esc(typeof a === "string" ? a : "") + '"' + dis() + ">";
      } else if (t === "cloze") {
        var parts = String(it.text || "").split("[[]]"), arr = Array.isArray(a) ? a : [];
        h = '<div class="cloze' + (it.code ? " code-like" : "") + '">' + parts.map(function (p, k) {
          return esc(p) + (k < parts.length - 1 ? '<input class="gap" type="text" autocomplete="off" aria-label="Trou ' + (k + 1) + '" data-gap="' + k + '" size="' + Math.max(4, ((it.blanks || [])[k] || [""])[0].length + 2) + '" value="' + esc(arr[k] || "") + '"' + dis() + ">" : "");
        }).join("") + "</div>";
      } else if (t === "number") {
        h = '<label class="lbl" for="in-' + i + '">Ta réponse</label><div class="numrow"><input class="field" id="in-' + i + '" type="number" step="any" inputmode="decimal" data-num value="' + (a && a !== -1 ? a.v : "") + '"' + dis() + ">" + (it.unit ? "<b>" + esc(it.unit) + "</b>" : "") + "</div>";
      } else if (t === "range" || t === "axis" || t === "angle") {
        var mn = t === "angle" ? 0 : +it.min, mx = t === "angle" ? (+it.max === 360 ? 359 : 180) : +it.max, st = +it.step || 1;
        var val = a && a !== -1 ? a.v : (t === "angle" ? 0 : Math.round((mn + mx) / 2 / st) * st);
        var vis = t === "angle" ? dial(val, it) : t === "axis" ? axisSvg(it, val) : "";
        h = vis + '<output class="big" data-out>' + (a && a !== -1 ? (t === "angle" ? val + "°" : esc(unitText(it, val))) : "—") + "</output>" +
          '<input class="rng" type="range" min="' + mn + '" max="' + mx + '" step="' + st + '" value="' + val + '" data-rng aria-label="Ta valeur"' + dis() + ">" +
          '<div class="rng-scale" aria-hidden="true"><span>' + esc(t === "angle" ? mn + "°" : unitText(it, mn)) + "</span><span>" + esc(t === "angle" ? mx + "°" : unitText(it, mx)) + "</span></div>";
      } else if (t === "order") {
        var cur = Array.isArray(a) ? a : P;
        h = '<ol class="ord">' + cur.map(function (k, pos) {
          return '<li><b>' + (pos + 1) + "</b><span>" + esc(it.items[k]) + '</span><span class="mv"><button type="button" class="ib" aria-label="Monter" data-mv="' + pos + ':-1"' + (pos === 0 || REVIEW ? " disabled" : "") + ">" + ico(UI.up) +
            '</button><button type="button" class="ib" aria-label="Descendre" data-mv="' + pos + ':1"' + (pos === cur.length - 1 || REVIEW ? " disabled" : "") + ">" + ico(UI.down) + "</button></span></li>";
        }).join("") + "</ol>" + (REVIEW ? "" : '<button type="button" class="btn ghost" data-keep>C\'est le bon ordre</button>');
      } else if (t === "match") {
        var arrm = Array.isArray(a) ? a : [];
        h = '<div class="match">' + (it.pairs || []).map(function (p, k) {
          return '<label class="mrow"><span>' + esc(p[0]) + '</span><select data-match="' + k + '"' + dis() + '><option value="">Choisir…</option>' +
            P.map(function (r) { return '<option value="' + r + '"' + (arrm[k] === r ? " selected" : "") + ">" + esc(it.pairs[r][1]) + "</option>"; }).join("") + "</select></label>";
        }).join("") + "</div>";
      } else if (t === "categorize") {
        var flat = [], arrc = Array.isArray(a) ? a : [];
        (it.categories || []).forEach(function (c) { (c.items || []).forEach(function (x) { flat.push(x); }); });
        var pool = P.filter(function (k) { return typeof arrc[k] !== "number"; }).map(function (k) { return '<button type="button" class="chip' + (SEL[i] === k ? " sel" : "") + '" data-chip="' + k + '"' + dis() + ">" + esc(flat[k]) + "</button>"; }).join("");
        h = '<div class="pool">' + (pool || '<span class="muted">Tout est rangé.</span>') + '</div><p class="hint">Touche un élément, puis sa famille.</p><div class="buckets">' +
          (it.categories || []).map(function (c, ci) {
            var inB = P.filter(function (k) { return arrc[k] === ci; }).map(function (k) { return '<button type="button" class="chip in' + (REVIEW ? (flatCats(it)[k] === ci ? " ok" : " ko") : "") + '" data-chip="' + k + '"' + dis() + ">" + esc(flat[k]) + "</button>"; }).join("");
            return '<div class="bucket"><button type="button" class="bk" data-bucket="' + ci + '"' + dis() + ">" + esc(c.name) + "</button><div>" + inB + "</div></div>";
          }).join("") + "</div>";
      } else if (t === "hotspot") {
        var z = it.zone || {};
        h = '<div class="hot" data-hot><img src="' + esc(safeUrl(it.image)) + '" alt="' + esc(it.alt || "") + '">' +
          (REVIEW ? '<span class="zone" style="left:' + z.x + "%;top:" + z.y + "%;width:" + z.w + "%;height:" + z.h + '%"></span>' : "") +
          (a && a !== -1 ? '<span class="dot" style="left:' + a.x + "%;top:" + a.y + '%"></span>' : "") + "</div>" + (REVIEW ? "" : '<p class="hint">Touche l\'image : le point se place où tu touches.</p>');
      } else if (t === "spot") {
        h = '<div class="spot' + (it.code ? " code-like" : "") + '">' + (it.lines || []).map(function (l, k) {
          var cls = "line" + (REVIEW ? (k === it.answer ? " ok" : a === k ? " ko" : "") : a === k ? " picked" : "");
          return '<button type="button" class="' + cls + '" data-spot="' + k + '"' + dis() + "><i>" + (k + 1) + "</i>" + esc(l) + "</button>";
        }).join("") + "</div>";
      } else if (t === "sky") {
        var a2 = A[i];
        h = '<p class="hint">' + (REVIEW ? "" : it.pick === "direction" ? "Touche l'horizon dans la direction choisie." : "Touche une étoile dans le ciel.") +
          (a2 && a2 !== -1 && !REVIEW ? " " + (it.pick === "direction" ? "Direction choisie : " + a2.az + "° (" + cardinal(a2.az) + ")." : "Étoile choisie. Touche une autre étoile pour changer.") : "") + "</p>";
      } else if (t === "open") {
        h = '<label class="lbl" for="in-' + i + '">Ta réponse, relue par ton professeur</label><textarea class="field" id="in-' + i + '" rows="5" data-open' + dis() + ">" + esc(typeof a === "string" ? a : "") + "</textarea>" +
          (it.criteria && it.criteria.length && REVIEW ? '<p class="hint">Ce que le professeur regardera : ' + esc(it.criteria.join(" · ")) + "</p>" : "");
      } else if (t === "practice") {
        var st2 = a && a !== -1 ? a : { s: null, c: [] };
        h = '<p class="prose">' + inline(it.task) + "</p>" + (it.criteria || []).map(function (c, k) {
          return '<label class="crit"><input type="checkbox" data-c="' + k + '"' + (st2.c && st2.c[k] ? " checked" : "") + dis() + "><span>" + inline(c) + "</span></label>";
        }).join("") + '<div class="pstate">' + [["done", "Je l'ai fait"], ["unsure", "Pas sûr"], ["no", "Pas fait"]].map(function (o) {
          return '<button type="button" class="opt' + (st2.s === o[0] ? " picked" : "") + '" data-s="' + o[0] + '"' + dis() + ">" + o[1] + "</button>";
        }).join("") + "</div>" + (it.evidence ? '<p class="muted">' + ico(UI.chat) + (CAP.assets ? " Preuve : " : " Preuve à envoyer à ton professeur : ") + esc(it.evidence) + "</p>" : "") + proofBox(it, i, st2);
      }
      return h;
    }
    function dial(v, it) {
      var full = +it.max === 360, cx = 170, cy = full ? 170 : 175, R = 140, ticks = "", labs = "";
      var span = full ? 360 : 180;
      for (var d = 0; d <= span; d += 5) {
        if (full && d === 360) break;
        var big = d % 45 === 0, ang = (full ? 90 - d : 180 - d) * RAD, r1 = R - (big ? 14 : 7);
        ticks += "M" + f1(cx + r1 * Math.cos(ang)) + " " + f1(cy - r1 * Math.sin(ang)) + "L" + f1(cx + R * Math.cos(ang)) + " " + f1(cy - R * Math.sin(ang));
        if (big) labs += '<text x="' + f1(cx + (R - 32) * Math.cos(ang)) + '" y="' + f1(cy - (R - 32) * Math.sin(ang) + 5) + '">' + d + "°</text>";
      }
      var a = (full ? 90 - v : 180 - v) * RAD;
      return '<svg class="dial" data-dial viewBox="0 0 340 ' + (full ? 340 : 200) + '" role="img" aria-label="Rapporteur, aiguille à ' + v + ' degrés">' +
        (full ? '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" class="face"></circle>' : '<path class="face" d="M' + (cx - R) + " " + cy + "A" + R + " " + R + " 0 0 1 " + (cx + R) + " " + cy + 'Z"></path>') +
        '<path class="ticks" d="' + ticks + '"></path>' + labs +
        (full ? "" : '<path class="ref" d="M' + cx + " " + cy + "L" + (cx - R) + " " + cy + '"></path>' + (it.ref ? '<text class="reflab" x="' + (cx - R) + '" y="' + (cy + 20) + '">' + esc(it.ref) + "</text>" : "")) +
        '<path class="needle" d="M' + cx + " " + cy + "L" + f1(cx + (R - 6) * Math.cos(a)) + " " + f1(cy - (R - 6) * Math.sin(a)) + '"></path>' +
        '<circle class="knob" cx="' + f1(cx + (R - 6) * Math.cos(a)) + '" cy="' + f1(cy - (R - 6) * Math.sin(a)) + '" r="12"></circle><circle class="hub" cx="' + cx + '" cy="' + cy + '" r="6"></circle></svg>';
    }
    function axisSvg(it, v) {
      var mn = +it.min, mx = +it.max, x0 = 24, x1 = 316, X = function (x) { return x0 + (x - mn) / (mx - mn) * (x1 - x0); }, ticks = "", labs = "";
      var marks = it.marks && it.marks.length ? it.marks : [mn, (mn + mx) / 2, mx];
      marks.forEach(function (m) { ticks += "M" + f1(X(m)) + " 70v12"; labs += '<text x="' + f1(X(m)) + '" y="102">' + esc(unitText(it, m)) + "</text>"; });
      var px = X(Math.max(mn, Math.min(mx, v)));
      return '<svg class="axis" viewBox="0 0 340 112" role="img" aria-label="Axe de ' + esc(unitText(it, mn)) + " à " + esc(unitText(it, mx)) + '"><path class="line" d="M' + x0 + " 76H" + x1 + '"></path><path class="ticks" d="' + ticks + '"></path>' + labs +
        '<path class="needle" d="M' + f1(px) + ' 26v50"></path><circle class="knob" cx="' + f1(px) + '" cy="24" r="12"></circle></svg>';
    }
    function confidence(it, i) {
      if (!AUTO[it.type] || REVIEW) return "";
      var a = A[i], c = a === -1 ? "idk" : CF[i] || (a != null ? "s" : "");
      return '<div class="conf"><span>À quel point es-tu sûr ?</span><div role="group" aria-label="Confiance">' +
        [["s", "Sûr"], ["u", "Hésitant"], ["idk", "Je ne sais pas"]].map(function (o) {
          return '<button type="button" data-conf="' + o[0] + '" aria-pressed="' + (c === o[0]) + '"' + (o[0] !== "idk" && (a == null || a === -1) && !SLIDE[it.type] ? " disabled" : "") + ">" + o[1] + "</button>";
        }).join("") + "</div></div>";
    }
    function feedback(it, i) {
      if (!REVIEW) return "";
      var a = A[i];
      if (it.type === "practice" || it.type === "open") return '<p class="fb dk">' + (it.type === "open" ? "Ton professeur lira ta réponse." : "Ton professeur verra ta preuve.") + (it.explain ? " " + inline(it.explain) : "") + "</p>";
      var ok = correct(it, a), cls = ok ? (CF[i] === "u" ? "rev" : "ok") : a === -1 ? "dk" : "ko";
      var head = ok ? (CF[i] === "u" ? "Juste, mais tu hésitais : à revoir." : "Juste.") : a === -1 ? "Tu ne savais pas." : "Pas tout à fait.";
      return '<div class="tp-fb ' + cls + '"><b>' + head + "</b>" + (ok ? "" : '<span>Réponse attendue : ' + esc(rightText(it)) + "</span>") + (it.explain ? "<span>" + inline(it.explain) + "</span>" : "") + "</div>";
    }
    function nav(i) {
      var last = i === n - 1, ok = answered(items[i], A[i]);
      var next = REVIEW ? (last ? '<button type="button" class="btn" data-go="bilan">Retour au bilan' + ico(UI.right) + "</button>" : '<button type="button" class="btn" data-go="' + (i + 1) + '">Suivante' + ico(UI.right) + "</button>")
        : last ? '<button type="button" class="btn" data-go="submit"' + (ok ? "" : " disabled") + ">Voir mon bilan" + ico(UI.right) + "</button>"
          : '<button type="button" class="btn" data-go="' + (i + 1) + '"' + (ok ? "" : " disabled") + ">Suivant" + ico(UI.right) + "</button>";
      var skip = !REVIEW && (items[i].type === "open") ? '<button type="button" class="btn ghost" data-skip>Passer</button>' : "";
      return '<div class="tp-nav"><button type="button" class="btn ghost ib-lg" aria-label="Question précédente" data-go="' + (i - 1) + '"' + (i === 0 ? " disabled" : "") + ">" + ico(UI.left) + "</button>" + skip + next + "</div>";
    }
    function intro() {
      var kinds = {};
      items.forEach(function (it) { kinds[(KIND[it.type] || ["Question"])[0]] = 1; });
      return '<header class="tp-stage tall"><div class="tp-top">' + back + "<span>" + esc(meta ? MODE[meta.mode] || "Test" : "Test") + '</span></div><div class="tp-q"><span class="tp-kind">' + ico(UI.quiz) + plural(n, "question", "questions") + "</span><h1>" + esc(T.title) + "</h1>" +
        (T.intro ? '<p class="lead">' + esc(T.intro) + "</p>" : "") + "</div></header>" +
        '<section class="tp-sheet"><p>' + esc(Object.keys(kinds).join(" · ")) + '</p><p class="muted">Pour chaque réponse, dis si tu es sûr ou si tu hésites. « Je ne sais pas » est une bonne réponse quand c\'est vrai : le test sert à trier, pas à noter.</p>' +
        '<div class="tp-nav"><span></span><button type="button" class="btn" data-go="0">Commencer' + ico(UI.right) + "</button></div></section>";
    }
    function bilan() {
      var vs = verdicts(T, A, CF), code = encodeResult(T, A, CF), cnt = { acquired: 0, review: 0, learn: 0, proof: 0 };
      vs.forEach(function (v) { cnt[v.verdict]++; });
      var tiles = [["acquired", "acquises"], ["review", "à revoir"], ["learn", "à apprendre"]].concat(cnt.proof ? [["proof", "preuve attendue"]] : []).map(function (x) {
        return '<div class="tile ' + VERDICT[x[0]].cls + '"><b>' + cnt[x[0]] + "</b><span>" + x[1] + "</span></div>";
      }).join("");
      var rows = vs.map(function (v) {
        var V = VERDICT[v.verdict], detail = v.total ? v.ok + " / " + v.total + " justes" + (v.unsure ? " · " + v.unsure + " en hésitant" : "") : "";
        return '<li><span class="vi ' + V.cls + '">' + ico(V.icon) + '</span><span class="grow"><span class="t">' + esc(lessonTitle[v.lesson] || v.lesson) + '</span><span class="d">' + esc(v.lesson) + (detail ? " · " + detail : "") + "</span></span><b class=\"" + V.cls + '">' + V.text + "</b></li>";
      }).join("");
      var send = ref ? '<p class="muted">Résultat enregistré : dis simplement à ton professeur « j\'ai fini le test ' + esc(T.id) + " ».</p><details><summary class=\"muted\">Code de secours</summary><pre class=\"code\" id=\"tcode\">" + esc(code) + "</pre></details>"
        : '<p class="muted">Copie ce code et colle-le dans la conversation avec ton professeur : le programme saute ce que tu sais déjà.</p><pre class="code" id="tcode">' + esc(code) + '</pre><button type="button" class="btn" id="tcopy">' + ico(UI.copy) + "Copier le code</button>";
      return '<header class="tp-stage"><div class="tp-top">' + back + "<span>" + esc(meta ? MODE[meta.mode] || "Test" : "Test") + '</span></div><div class="tp-q"><h1>Ton bilan</h1><p class="lead">' + esc(T.title) + "</p></div></header>" +
        '<section class="tp-sheet"><div class="tiles">' + tiles + '</div><ul class="vlist">' + rows + "</ul>" +
        '<button type="button" class="btn ghost" data-go="review">Voir les corrections</button>' + send +
        '<button type="button" class="btn ghost" id="treset">Recommencer</button></section>';
    }
    function draw() {
      var html;
      if (submitted && !REVIEW) html = bilan();
      else if (CUR < 0 || CUR >= n) html = intro();
      else { var it = items[CUR]; html = stage(it, CUR) + '<section class="tp-sheet" data-i="' + CUR + '">' + inputHtml(it, CUR) + feedback(it, CUR) + confidence(it, CUR) + nav(CUR) + "</section>"; }
      root.innerHTML = html;
    }
    function refreshNav() {
      if (CUR < 0 || CUR >= n) return;
      var box = root.querySelector(".tp-nav"), cf = root.querySelector(".conf");
      if (box) box.outerHTML = nav(CUR);
      if (cf) cf.outerHTML = confidence(items[CUR], CUR);
      var segs = root.querySelectorAll(".tp-progress i");
      if (segs[CUR] && answered(items[CUR], A[CUR])) segs[CUR].className = "here";
    }
    function set(i, v, redraw) {
      A[i] = v;
      if (v === -1) CF[i] = null; else if (!CF[i]) CF[i] = "s";
      save();
      if (redraw) draw(); else refreshNav();
    }
    function go(where) {
      if (where === "submit") { submitted = true; REVIEW = false; save(); draw(); window.scrollTo(0, 0); return; }
      if (where === "review") { REVIEW = true; CUR = 0; draw(); window.scrollTo(0, 0); return; }
      if (where === "bilan") { REVIEW = false; draw(); window.scrollTo(0, 0); return; }
      CUR = Math.max(0, Math.min(n - 1, +where));
      if (!submitted) save();
      draw(); window.scrollTo(0, 0);
    }
    root.addEventListener("click", function (e) {
      var b = e.target.closest("button, [data-hot], .tp-sky.pickable [data-sky]");
      if (!b) return;
      if (b.disabled) return;
      var i = CUR, it = items[i];
      if (b.id === "tcopy") {
        var txt = document.getElementById("tcode").textContent;
        var sel = function () { var r = document.createRange(); r.selectNodeContents(document.getElementById("tcode")); var s = window.getSelection(); s.removeAllRanges(); s.addRange(r); };
        if (navigator.clipboard) navigator.clipboard.writeText(txt).then(function () { b.lastChild.textContent = "Copié"; }, sel); else sel();
        return;
      }
      if (b.id === "treset") { A = []; CF = []; submitted = false; REVIEW = false; CUR = -1; save(); draw(); window.scrollTo(0, 0); return; }
      if (b.hasAttribute("data-go")) { go(b.getAttribute("data-go")); return; }
      if (b.hasAttribute("data-rv")) { checkProof(+b.getAttribute("data-rv")); return; }
      if (!it || REVIEW) return;
      if (b.hasAttribute("data-skip")) { set(i, -1, false); go(i + 1 < n ? i + 1 : "submit"); return; }
      if (b.hasAttribute("data-conf")) {
        var c = b.getAttribute("data-conf");
        if (c === "idk") { set(i, -1, true); return; }
        if ((A[i] == null || A[i] === -1) && SLIDE[it.type]) { var rg = root.querySelector("[data-rng]"); A[i] = { v: +rg.value }; var oo = root.querySelector("[data-out]"); if (oo) oo.textContent = it.type === "angle" ? rg.value + "°" : unitText(it, +rg.value); }
        CF[i] = c; save(); refreshNav();
        return;
      }
      if (b.hasAttribute("data-sky")) {
        var key = b.getAttribute("data-sky"), got = skyPickAt(key, e, it.pick);
        if (got != null) set(i, got, true);
        return;
      }
      if (b.hasAttribute("data-hot")) {
        var img = b.querySelector("img").getBoundingClientRect();
        if (!img.width || !img.height) return;
        var cl = function (x) { return Math.max(0, Math.min(100, Math.round(x * 1000) / 10)); };
        set(i, { x: cl((e.clientX - img.left) / img.width), y: cl((e.clientY - img.top) / img.height) }, true);
        return;
      }
      if (b.hasAttribute("data-k")) {
        var k = +b.getAttribute("data-k");
        if (it.type === "multi") { var m = Array.isArray(A[i]) ? A[i].slice() : [], p = m.indexOf(k); if (p >= 0) m.splice(p, 1); else m.push(k); set(i, m.length ? m : null, true); }
        else set(i, k, true);
        return;
      }
      if (b.hasAttribute("data-tf")) {
        var tf = b.getAttribute("data-tf").split(":"), arr = Array.isArray(A[i]) ? A[i].slice() : [];
        arr[+tf[0]] = tf[1] === "1";
        for (var q = 0; q < (it.statements || []).length; q++) if (arr[q] === undefined) arr[q] = null;
        set(i, arr, true);
        return;
      }
      if (b.hasAttribute("data-mv")) {
        var mv = b.getAttribute("data-mv").split(":"), cur = Array.isArray(A[i]) ? A[i].slice() : PERM[i].slice(), from = +mv[0], to = from + (+mv[1]);
        var x = cur[from]; cur[from] = cur[to]; cur[to] = x;
        set(i, cur, true);
        return;
      }
      if (b.hasAttribute("data-keep")) { set(i, Array.isArray(A[i]) ? A[i] : PERM[i].slice(), true); return; }
      if (b.hasAttribute("data-chip")) { var ch = +b.getAttribute("data-chip"), ac = Array.isArray(A[i]) ? A[i].slice() : [];
        if (typeof ac[ch] === "number") { ac[ch] = null; A[i] = ac; SEL[i] = ch; save(); draw(); } else { SEL[i] = SEL[i] === ch ? null : ch; draw(); }
        return; }
      if (b.hasAttribute("data-bucket")) {
        if (SEL[i] == null) return;
        var bc = Array.isArray(A[i]) ? A[i].slice() : [];
        for (var z = 0; z < flatCats(it).length; z++) if (bc[z] === undefined) bc[z] = null;
        bc[SEL[i]] = +b.getAttribute("data-bucket"); SEL[i] = null;
        set(i, bc, true);
        return;
      }
      if (b.hasAttribute("data-spot")) { set(i, +b.getAttribute("data-spot"), true); return; }
      if (b.hasAttribute("data-s")) { var ps = A[i] && A[i] !== -1 ? A[i] : { s: null, c: [] }; ps.s = b.getAttribute("data-s"); set(i, ps, true); return; }
    });
    root.addEventListener("input", function (e) {
      var el = e.target, i = CUR, it = items[i];
      if (!it || REVIEW) return;
      if (el.hasAttribute("data-short") || el.hasAttribute("data-open")) { set(i, el.value === "" ? null : el.value, false); return; }
      if (el.hasAttribute("data-gap")) {
        var arr = Array.isArray(A[i]) ? A[i].slice() : [];
        arr[+el.getAttribute("data-gap")] = el.value;
        for (var q = 0; q < (it.blanks || []).length; q++) if (arr[q] == null) arr[q] = "";
        set(i, arr, false); return;
      }
      if (el.hasAttribute("data-num")) { set(i, el.value === "" || isNaN(+el.value) ? null : { v: +el.value }, false); return; }
      if (el.hasAttribute("data-rng")) {
        var v = +el.value;
        A[i] = { v: v }; if (!CF[i]) CF[i] = "s"; save();
        var out = root.querySelector("[data-out]"); if (out) out.textContent = it.type === "angle" ? v + "°" : unitText(it, v);
        var vis = root.querySelector(".dial, .axis");
        if (vis) vis.outerHTML = it.type === "angle" ? dial(v, it) : axisSvg(it, v);
        refreshNav(); return;
      }
    });
    root.addEventListener("change", function (e) {
      var el = e.target, i = CUR, it = items[i];
      if (!it || REVIEW) return;
      if (el.matches("input[data-up]")) { if (el.files && el.files[0]) upload(i, el.files[0]); return; }
      if (el.hasAttribute("data-match")) {
        var arr = Array.isArray(A[i]) ? A[i].slice() : [];
        arr[+el.getAttribute("data-match")] = el.value === "" ? null : +el.value;
        for (var q = 0; q < (it.pairs || []).length; q++) if (arr[q] === undefined) arr[q] = null;
        set(i, arr, false); return;
      }
      if (el.hasAttribute("data-c")) {
        var ps = A[i] && A[i] !== -1 ? A[i] : { s: null, c: [] };
        ps.c = ps.c || []; ps.c[+el.getAttribute("data-c")] = el.checked ? 1 : 0;
        A[i] = ps; save(); return;
      }
    });
    /* The angle needle follows a finger or the mouse on the dial. */
    root.addEventListener("pointerdown", function (e) {
      var svg = e.target.closest && e.target.closest("[data-dial]");
      if (!svg || REVIEW) return;
      var it = items[CUR], full = +it.max === 360;
      function at(ev) {
        var rc = svg.getBoundingClientRect(), vb = svg.viewBox.baseVal;
        var x = (ev.clientX - rc.left) * vb.width / rc.width - 170, y = (full ? 170 : 175) - (ev.clientY - rc.top) * vb.height / rc.height;
        var d = Math.atan2(y, x) / RAD, v = full ? Math.round(((90 - d) % 360 + 360) % 360) : Math.round(Math.max(0, Math.min(180, 180 - d)));
        if (!full && y < -20) return;
        var r = root.querySelector("[data-rng]"); if (r) { r.value = v; r.dispatchEvent(new Event("input", { bubbles: true })); }
      }
      at(e);
      function mv(ev) { var s2 = root.querySelector("[data-dial]"); if (s2) svg = s2; at(ev); }
      function up() { window.removeEventListener("pointermove", mv); window.removeEventListener("pointerup", up); }
      window.addEventListener("pointermove", mv); window.addEventListener("pointerup", up);
      e.preventDefault();
    });
    function proofBox(it, i, st) {
      if (!CAP.assets) return "";
      var h = '<div class="proof">';
      if (st.ev) h += '<img src="/_blob/' + esc(st.ev) + '" alt="Ta photo de preuve">';
      h += '<div class="proof-act"><label class="btn ghost">' + (st.ev ? "Changer la photo" : "Envoyer la photo") +
        '<input type="file" accept="image/jpeg,image/png,image/webp" data-up="' + i + '" hidden></label>';
      if (st.ev && CAP.images) h += '<button type="button" class="btn" data-rv="' + i + '"' + (BUSY[i] ? " disabled" : "") + ">" + (BUSY[i] ? "Vérification…" : st.rv && st.rv.ev === st.ev ? "Vérifier à nouveau" : "Faire vérifier") + "</button>";
      h += "</div>";
      if (MSG[i]) h += '<p class="fb ko">' + esc(MSG[i]) + "</p>";
      else if (st.rv && st.rv.ev === st.ev) h += '<p class="fb ' + (st.rv.ok ? "ok" : "ko") + '">' + (st.rv.ok ? "Preuve validée. " : "Pas encore : ") + esc(st.rv.text || "") + "</p>";
      return h + "</div>";
    }
    function upload(i, file) {
      MSG[i] = "";
      CAP.assets.upload(file).then(function (res) {
        var ps = A[i] && A[i] !== -1 ? A[i] : { s: null, c: [] };
        ps.ev = res.id; delete ps.rv; A[i] = ps;
        BLOBS[i] = file;
        save(); draw();
      }, function (e) {
        var code = e && e.code;
        MSG[i] = code === "too_large" ? "Photo trop lourde (20 Mo au plus)." : code === "unsupported_type" ? "Format non pris en charge : JPEG, PNG ou WebP." :
          code === "quota_or_state" ? "Le cours ne peut plus recevoir de fichiers." : "La photo n'a pas pu être envoyée. Réessaie, ou montre-la à ton professeur dans le terminal.";
        draw();
      });
    }
    function checkProof(i) {
      var it = items[i], a = A[i];
      if (!a || !a.ev || BUSY[i] || !CAP.sample) return;
      BUSY[i] = true; MSG[i] = ""; draw();
      var ev = a.ev, crit = it.criteria || [];
      var blob = BLOBS[i] ? Promise.resolve(BLOBS[i]) : fetch("/_blob/" + ev).then(function (r) { return r.blob(); });
      blob.then(function (img) {
        var prompt = "Tu vérifies une épreuve pratique d'un cours, d'après la photo jointe.\nTâche demandée : " + it.task + "\nCritères :\n" +
          crit.map(function (c, k) { return (k + 1) + ". " + c; }).join("\n") + "\nPreuve attendue : " + (it.evidence || "une photo") +
          "\n\nPour chaque critère, dis s'il est visiblement rempli sur la photo ; s'il ne peut pas être jugé sur la photo, il ne l'est pas. " +
          "Réponds uniquement en JSON : {\"criteria\": [true ou false par critère, dans l'ordre], \"feedback\": \"deux phrases au plus, en français, en tutoyant : ce qui est réussi, ce qui manque ou quoi photographier\"}";
        return CAP.sample.json(prompt, { images: [img], cache: false });
      }).then(function (res) {
        var cs = res && Array.isArray(res.criteria) ? res.criteria : [];
        var ok = cs.length === crit.length && cs.every(function (x) { return x === true; });
        if (A[i] && A[i].ev === ev) {
          A[i].rv = { ok: ok, c: cs.map(function (x) { return x === true; }), text: String((res && res.feedback) || "").slice(0, 400), ev: ev, at: new Date().toISOString() };
          save();
        }
      }, function (e) {
        var code = e && e.code;
        MSG[i] = code === "not_granted" ? "Vérification refusée : montre la photo à ton professeur dans le terminal." :
          code === "rate_limited" ? "Trop de demandes d'un coup : réessaie dans un moment." : "La vérification n'a pas abouti. Réessaie, ou montre la photo à ton professeur.";
      }).then(function () { BUSY[i] = false; draw(); });
    }

    draw();
    Promise.all([use("db"), use("assets"), use("sample")]).then(function (got) {
      CAP.assets = got[1]; CAP.sample = got[2];
      var limits = CAP.sample && typeof CAP.sample.limits === "function" ? Promise.resolve(CAP.sample.limits()).catch(function () { return null; }) : Promise.resolve(null);
      var remote = Promise.resolve(null);
      if (got[0]) {
        try { ref = got[0].doc("answers/" + T.id); remote = ref.get().catch(function () { return null; }); } catch (e) { ref = null; }
      }
      return Promise.all([limits, remote]).then(function (r) {
        CAP.images = r[0] && r[0].images ? r[0].images : null;
        var d = r[1] && r[1].exists ? r[1].data() : null;
        if (d && Array.isArray(d.a) && d.a.length === n && String(d.at || "") > at) {
          A = JSON.parse(JSON.stringify(d.a)); CF = Array.isArray(d.c) ? d.c.slice() : []; submitted = !!d.done; at = d.at || "";
          try { localStorage.setItem(key, JSON.stringify({ a: A, c: CF, done: submitted, at: at, cur: CUR, sig: SIG })); } catch (e) { /* storage unavailable */ }
        } else if (ref && at && (!d || String(d.at || "") < at)) push();
        if (ref || CAP.assets) draw();
      });
    });
  }

  /* ---- Boot ---- */
  var app = document.getElementById("app");
  function draw() {
    var page = route().page;
    if (page === "unit") app.innerHTML = renderUnit();
    else if (page === "lesson") renderLesson(app);
    else if (page === "test") renderTest(app);
    else app.innerHTML = renderCourse();
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", draw);
  draw();
})();
