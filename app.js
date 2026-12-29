/* براجرافات أولى إعدادي — تطبيق */
(function () {
  "use strict";

  var D = window.P1;
  var STORE_KEY = "p1p.v1";

  var VIDEOS = {
    p01: { src: "p01.mp4", poster: "p01-poster.jpg" },
    p02: { src: "p02.mp4", poster: "p02-poster.jpg" },
    p03: { src: "p03.mp4", poster: "p03-poster.jpg" },
    p04: { src: "p04.mp4", poster: "p04-poster.jpg" },
    p05: { src: "p05.mp4", poster: "p05-poster.jpg" },
    p06: { src: "p06.mp4", poster: "p06-poster.jpg" },
    p07: { src: "p07.mp4", poster: "p07-poster.jpg" },
    p08: { src: "p08.mp4", poster: "p08-poster.jpg" },
    p09: { src: "p09.mp4", poster: "p09-poster.jpg" },
    p10: { src: "p10.mp4", poster: "p10-poster.jpg" },
    p11: { src: "p11.mp4", poster: "p11-poster.jpg" },
    p12: { src: "p12.mp4", poster: "p12-poster.jpg" },
    p13: { src: "p13.mp4", poster: "p13-poster.jpg" },
    p14: { src: "p14.mp4", poster: "p14-poster.jpg" },
    p15: { src: "p15.mp4", poster: "p15-poster.jpg" },
    p16: { src: "p16.mp4", poster: "p16-poster.jpg" },
    p17: { src: "p17.mp4", poster: "p17-poster.jpg" },
    p18: { src: "p18.mp4", poster: "p18-poster.jpg" },
    e01: { src: "e01.mp4", poster: "e01-poster.jpg" },
    e02: { src: "e02.mp4", poster: "e02-poster.jpg" },
    b01: { src: "b01.mp4", poster: "b01-poster.jpg" },
    b02: { src: "b02.mp4", poster: "b02-poster.jpg" }
  };

  var S = {
    view: "home",
    topicId: null,
    step: 1,
    openHint: null,
    used: {},
    tray: [],
    built: [],
    checked: false,
    showAr: false,
    speaking: false,
    q: "",
    unit: "all",
    writing: {},
    done: {},
    builds: {},
    steps: {},
    cUnit: null,
    cQ: [],
    cIdx: 0,
    cAnswers: {},
    cDone: false,
    cBest: {},
    cSeen: {},
    examId: null,
    eAns: {},
    eSelf: {},
    eMark: {},
    eConf: {},
    eShown: {},
    eSent: {},
    eSendState: {},
    studentName: "",
    eGraded: false,
    eLeft: 0,
    examTick: null,
    eBest: {},
    eShowScript: false
  };

  /* ---------- تخزين ---------- */
  function load() {
    wLoad();
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (!raw) return;
      var o = JSON.parse(raw);
      S.writing = o.writing || {};
      S.done = o.done || {};
      S.builds = o.builds || {};
      S.steps = o.steps || {};
    } catch (e) {}
    try {
      var raw2 = localStorage.getItem("p1c.v1");
      if (raw2) {
        var o2 = JSON.parse(raw2);
        S.cBest = o2.best || {};
        S.cSeen = o2.seen || {};
        S.eBest = o2.ebest || {};
        S.studentName = o2.sname || "";
      }
    } catch (e) {}
  }
  function save() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify({ writing: S.writing, done: S.done, builds: S.builds, steps: S.steps }));
    } catch (e) {}
  }
  function cSave() {
    try { localStorage.setItem("p1c.v1", JSON.stringify({ best: S.cBest, seen: S.cSeen, ebest: S.eBest })); } catch (e) {}
  }

  /* ---------- الإجابات المكتوبة: تتأكد مرة واحدة وتتقفل ---------- */
  var WKEY = "p1w.v1";
  var W = {};
  function wLoad() {
    try { W = JSON.parse(localStorage.getItem(WKEY) || "{}") || {}; } catch (e) { W = {}; }
  }
  function wSave() {
    try { localStorage.setItem(WKEY, JSON.stringify(W)); } catch (e) {}
  }
  function wRec(id, k) { var r = W[id]; return (r && r[k]) ? r[k] : null; }
  function wSet(id, k, rec) { if (!W[id]) W[id] = {}; W[id][k] = rec; wSave(); }

  /* ---------- أدوات ---------- */
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function words(t) {
    t = (t || "").trim();
    return t ? t.split(/\s+/).filter(Boolean).length : 0;
  }
  function topic() {
    for (var i = 0; i < D.topics.length; i++) if (D.topics[i].id === S.topicId) return D.topics[i];
    return null;
  }
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function modelWords(t) { return words(t.model.replace(/\n/g, " ")); }
  function arNum(n) { return String(n).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); }

  function connectorsFound(text) {
    var t = " " + text.toLowerCase() + " ";
    return D.connectors.filter(function (c) {
      if (c.indexOf(" ") > -1) return t.indexOf(" " + c) > -1;
      return new RegExp("[^a-z]" + c + "[^a-z]").test(t);
    });
  }
  function hintsFound(tp, text) {
    var t = (text || "").toLowerCase();
    return tp.hints.filter(function (h) { return t.indexOf(h.k.toLowerCase()) > -1; });
  }

  /* ---------- صوت ---------- */
  function speak(text) {
    if (!("speechSynthesis" in window)) { alert("جهازك مش بيدعم القراءة الصوتية."); return; }
    window.speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(text.replace(/\n/g, " "));
    u.lang = "en-US";
    u.rate = 0.9;
    u.pitch = 1;
    S.speaking = true;
    render();
    u.onend = function () { S.speaking = false; render(); };
    u.onerror = function () { S.speaking = false; render(); };
    window.speechSynthesis.speak(u);
  }

  /* ---------- الرئيسية ---------- */
  function visibleTopics() {
    var q = S.q.trim().toLowerCase();
    return D.topics.filter(function (t) {
      if (S.unit !== "all" && t.unit !== S.unit) return false;
      if (!q) return true;
      return (t.ar + " " + t.en + " " + t.hints.map(function (h) { return h.h; }).join(" ")).toLowerCase().indexOf(q) > -1;
    });
  }

  function topicCard(t) {
    var isDone = !!S.done[t.id];
    var label = t.kind === "email" ? "إيميل" : (t.kind === "bio" ? "سيرة / منشور" : "براجراف");
    return '<button class="tcard' + (isDone ? " done" : "") + '" data-act="open" data-id="' + t.id + '">' +
      '<span class="no">' + (isDone ? "✓" : arNum(t.n)) + "</span>" +
      '<span class="tx"><span class="ar">' + esc(t.ar) + "</span>" +
      '<span class="en">' + esc(t.en) + "</span>" +
      '<span class="meta">' + label + " · " + arNum(t.hints.length) + " أفكار</span></span>" +
      '<span class="arrow">‹</span></button>';
  }

  function renderList() {
    var el = document.getElementById("tlist");
    if (!el) return;
    var list = visibleTopics();
    el.innerHTML = list.length ? list.map(topicCard).join("") : '<div class="empty">مفيش براجراف بالاسم ده. جرب كلمة تانية.</div>';
  }

  function renderParagraphs() {
    var total = D.topics.length;
    var doneCount = Object.keys(S.done).length;
    var html = "";

    html += '<div class="topbar"><div class="topbar-row">' +
      '<button class="icon-btn" data-act="home">‹ الأقسام</button>' +
      '<div><div class="brand">Mr. Mohammed Gamal</div>' +
      '<div class="sub">براجرافات ' + esc(D.grade) + "</div></div>" +
      '<button class="icon-btn" data-act="map">🗺️ خريطة السؤال</button>' +
      "</div></div>";

    html += '<div class="hero"><h1>اكتب البراجراف بنفسك</h1>' +
      '<p>اختار البراجراف، دوس على الـ hints، رتّب جملك، قارن بالموديل، وبعدها اكتب بتاعك.</p>' +
      '<div class="stats"><span class="stat">' + arNum(total) + " موضوع</span>" +
      '<span class="stat gold">' + arNum(doneCount) + " كتبتهم</span>" +
      '<span class="stat">٤ خطوات لكل براجراف</span></div></div>';

    html += '<div class="mapcard"><h2>🗺️ خريطة السؤال</h2>' +
      "<p>٤ خطوات تحل بيها أي سؤال كتابة في الامتحان</p><ol>" +
      D.questionMap.map(function (s) {
        return '<li><span class="num">' + arNum(s.n) + "</span><span><b>" + esc(s.title) + "</b></span></li>";
      }).join("") +
      '</ol><button class="more" data-act="map">افتح الخريطة كاملة</button></div>';

    html += '<div class="filters"><div class="chips-row">' +
      D.units.map(function (u) {
        return '<button class="fchip' + (S.unit === u.id ? " on" : "") + '" data-act="unit" data-unit="' + u.id + '">' + esc(u.label) + "</button>";
      }).join("") + "</div>" +
      '<input class="search" id="search" type="search" placeholder="دوّر على براجراف… (مثال: technology)" value="' + esc(S.q) + '">' +
      "</div>";

    html += '<div class="tlist" id="tlist">' + visibleTopics().map(topicCard).join("") + "</div>";
    html += '<div class="foot">اتعمل لطلاب <b>Mr. Mohammed Gamal</b> — ' + esc(D.grade) + "</div>";

    document.getElementById("app").innerHTML = html;
    document.getElementById("bottombar").innerHTML = "";
    var inp = document.getElementById("search");
    if (inp) inp.addEventListener("input", function () { S.q = this.value; renderList(); });
  }

  /* ---------- خريطة السؤال ---------- */
  function renderMap() {
    var html = '<div class="topbar"><div class="topbar-row">' +
      '<div><div class="brand">Mr. Mohammed Gamal</div><div class="sub">خريطة السؤال</div></div>' +
      '<button class="icon-btn" data-act="home">‹ رجوع</button></div></div>';

    html += '<div class="hero"><h1>خريطة السؤال — ٤ خطوات</h1>' +
      "<p>أي سؤال كتابة في الامتحان بتحله بالخطوات دي. اتعلمها مرة واستخدمها في كل براجراف.</p></div>";

    D.questionMap.forEach(function (s) {
      html += '<div class="panel"><h3>' + arNum(s.n) + ". " + esc(s.title) + "</h3>" +
        '<p class="hintline">' + esc(s.body) + "</p>" +
        '<div class="sentencebox show" style="margin-top:0"><div class="lbl">مثال</div><div class="en" style="direction:rtl;text-align:right;font-size:13.5px">' + esc(s.tip) + "</div></div></div>";
    });

    html += '<div class="panel"><h3>كلمات الربط اللي تخلي البراجراف قوي</h3>' +
      '<div class="keywords">' + D.connectors.map(function (c) { return '<span class="kw ok">' + esc(c) + "</span>"; }).join("") + "</div>" +
      '<p class="hintline" style="margin:10px 0 0">مش لازم كلهم — ٢ أو ٣ في البراجراف كفاية.</p></div>';

    document.getElementById("app").innerHTML = html;
    document.getElementById("bottombar").innerHTML =
      '<div class="inner"><button class="btn" data-act="home">يلا نبدأ براجراف</button></div>';
  }

  /* ---------- صفحة البراجراف ---------- */
  function stepBar(tp) {
    var labels = ["الأفكار", "رتّب", "قارن", "اكتب"];
    var html = '<div class="steps">';
    for (var i = 1; i <= 4; i++) {
      var cls = "stepbtn";
      if (S.step === i) cls += " on";
      if (i === 2 && S.checked) cls += " ok";
      if (i === 4 && S.done[tp.id]) cls += " ok";
      html += '<button class="' + cls + '" data-act="step" data-step="' + i + '"><span class="sn">' + (i === 2 && S.checked ? "✓" : (i === 4 && S.done[tp.id] ? "✓" : arNum(i))) + "</span>" + labels[i - 1] + "</button>";
    }
    return html + "</div>";
  }

  function step1(tp) {
    var html = '<div class="panel"><h3>١. الـ hints — أفكار البراجراف</h3>' +
      '<p class="hintline">دوس على أي فكرة، هتطلعلك جملة كاملة جاهزة تستخدمها.</p><div class="hints">';
    tp.hints.forEach(function (h, i) {
      var cls = "hchip";
      if (S.used[i]) cls += " used";
      if (S.openHint === i) cls += " on";
      html += '<button class="' + cls + '" data-act="hint" data-i="' + i + '"><span class="dot"></span>' + esc(h.h) + "</button>";
    });
    html += "</div>";

    var hi = S.openHint;
    html += '<div class="sentencebox' + (hi !== null ? " show" : "") + '" id="sbox">';
    if (hi !== null && tp.hints[hi]) {
      html += '<div class="lbl">الجملة الجاهزة</div><div class="en">' + esc(tp.hints[hi].s) + "</div>" +
        '<div class="acts"><button class="btn" data-act="add" data-i="' + hi + '">+ ضيفها للبراجراف</button>' +
        '<button class="btn ghost sm" data-act="speakhint" data-i="' + hi + '">🔊</button></div>';
    } else {
      html += '<div class="lbl">اختار فكرة من فوق</div>';
    }
    html += "</div></div>";

    html += '<div class="panel"><h3>خطوات سريعة</h3><p class="hintline">' +
      "كل فكرة = جملة كاملة (فاعل + فعل + تكملة). لما تخلص كل الأفكار، رتّبهم في الخطوة اللي بعدها.</p>" +
      '<button class="btn ghost" data-act="addall">ضيف كل الجمل وخلّص</button></div>';
    return html;
  }

  function step2(tp) {
    var html = '<div class="panel"><h3>٢. رتّب جملك</h3>' +
      '<p class="hintline">دوس على الجملة عشان تنزل في البراجراف. استخدم الأسهم لتغيير الترتيب.</p>';

    html += '<div class="sect-lbl"><span>الجمل المتاحة</span><span>' + arNum(S.tray.length) + "</span></div><div class=\"tray\">";
    if (!S.tray.length) {
      html += '<div class="emptyhint">كل الجمل نزلت في البراجراف ✓</div>';
    } else {
      S.tray.forEach(function (i) {
        html += '<div class="sblock" data-act="tray-add" data-i="' + i + '"><span class="txt">' + esc(tp.hints[i].s) + "</span><span>＋</span></div>";
      });
    }
    html += "</div>";

    html += '<div class="sect-lbl" style="margin-top:14px"><span>براجرافك</span><span>' + arNum(S.built.length) + " جملة</span></div>";
    html += '<div class="canvas" id="canvas">';
    if (!S.built.length) {
      html += '<div class="emptyhint">لسه فاضي — نزّل الجمل من فوق بالترتيب الصح.</div>';
    } else {
      S.built.forEach(function (i, pos) {
        var cls = "cblock";
        if (S.checked) cls += (i === pos ? " right" : " wrong");
        html += '<div class="' + cls + '"><span class="idx">' + arNum(pos + 1) + '</span>' +
          '<span class="txt">' + esc(tp.hints[i].s) + "</span>" +
          '<span class="mv"><button data-act="up" data-pos="' + pos + '" aria-label="فوق">▲</button>' +
          '<button data-act="down" data-pos="' + pos + '" aria-label="تحت">▼</button></span>' +
          '<button class="mv" data-act="canvas-remove" data-pos="' + pos + '" style="border:1px solid #eee;border-radius:6px;width:24px;height:21px;background:#fff;font-size:11px;color:#a33">✕</button>' +
          "</div>";
      });
    }
    html += "</div>";

    var correct = 0;
    S.built.forEach(function (i, pos) { if (i === pos) correct++; });
    var pct = S.built.length ? Math.round((correct / tp.hints.length) * 100) : 0;
    html += '<div class="scorebar' + (S.checked ? " show " + (pct === 100 ? "good" : "mid") : "") + '">' +
      (pct === 100 ? "🎉 ترتيبك مظبوط ١٠٠٪ — كده البراجراف جاهز." : "ترتيبك صح في " + arNum(correct) + " من " + arNum(tp.hints.length) + " جملة. شوف الأماكن المعلّمة وجرب تاني.") +
      "</div>";

    html += '<div class="buildfoot">' +
      '<button class="btn ghost sm" data-act="check">✓ تحقق من الترتيب</button>' +
      '<button class="btn ghost sm" data-act="reveal">شوف الترتيب الصح</button>' +
      "</div></div>";
    return html;
  }

  function step3(tp) {
    var html = '<div class="panel"><h3>٣. قارن بالموديل</h3>' +
      '<p class="hintline">اقرأ الموديل وقارنه باللي أنت رتبته. الترجمة مخفية — دوس عشان تظهر.</p>';

    html += '<div class="modelcard"><div class="head"><div class="t">MODEL<small>' + esc(tp.en) + "</small></div>" +
      '<span style="font-size:11px;opacity:.8">' + arNum(modelWords(tp)) + " كلمة</span></div><div class=\"body\">";

    if (tp.header) {
      html += '<div class="emailhead"><b>To:</b> ' + esc(tp.header.to) + " &nbsp;|&nbsp; <b>From:</b> " + esc(tp.header.from) +
        "<br><b>Subject:</b> " + esc(tp.header.subject) + "</div>";
    }
    html += '<div class="en-text">' + esc(tp.model) + "</div>";

    if (tp.arText) {
      html += '<div id="artext" style="display:' + (S.showAr ? "block" : "none") + ';margin-top:12px;padding-top:12px;border-top:1px dashed var(--line)">' +
        '<div class="en-text ar">' + esc(tp.arText) + "</div></div>";
    }
    html += '<div class="toolsrow">';
    if (tp.arText) {
      html += '<button class="tool-btn' + (S.showAr ? " on" : "") + '" data-act="togglear">' + (S.showAr ? "🙈 اخفي الترجمة" : "🇪🇬 الترجمة") + "</button>";
    }
    html += '<button class="tool-btn' + (S.speaking ? " on" : "") + '" data-act="speak">' + (S.speaking ? "⏹ وقف" : "🔊 اسمع") + "</button>";
    html += "</div></div></div></div>";

    var correct = 0;
    S.built.forEach(function (i, pos) { if (i === pos) correct++; });
    if (S.built.length) {
      html += '<div class="panel"><h3>ترتيبك</h3><p class="hintline">' +
        (correct === tp.hints.length ? "ترتيبك مطابق للموديل ✓" : "مطابق في " + arNum(correct) + " من " + arNum(tp.hints.length)) +
        "</p>" + S.built.map(function (i, pos) {
          return '<div class="sblock" style="margin-bottom:6px;border-color:' + (i === pos ? "#a9e0c8" : "#f0c7a8") + '"><span class="txt">' + arNum(pos + 1) + ". " + esc(tp.hints[i].s) + "</span></div>";
        }).join("") + "</div>";
    }

    html += '<div class="panel"><h3>ملاحظات على الموديل</h3><p class="hintline">' +
      "الموديل ده فيه " + arNum(modelWords(tp)) + " كلمة. لاحظ: مقدمة في الأول، أفكار في النص، وخاتمة في الآخر.</p>" +
      '<button class="btn" data-act="step" data-step="4">دلوقتي اكتب بتاعك ›</button></div>';
    return html;
  }

  function step4(tp) {
    var txt = S.writing[tp.id] || "";
    var w = words(txt);
    var target = modelWords(tp);
    var hf = hintsFound(tp, txt);
    var cf = connectorsFound(txt);
    var hintOk = hf.length >= Math.max(3, Math.ceil(tp.hints.length * 0.6));
    var connOk = cf.length >= 2;
    var lenOk = w >= Math.max(25, Math.round(target * 0.6));
    var manual = S.manual || {};
    var m1 = !!manual[tp.id + ":intro"];
    var m2 = !!manual[tp.id + ":tense"];
    var kwOk = true, kwList = [];
    if (tp.keyWords) {
      kwList = tp.keyWords.map(function (k) {
        var ok = txt.toLowerCase().indexOf(k.toLowerCase()) > -1;
        if (!ok) kwOk = false;
        return { k: k, ok: ok };
      });
    }
    var allOk = hintOk && connOk && lenOk && m1 && m2 && kwOk;

    var html = '<div class="panel"><h3>٤. اكتب براجرافك</h3>' +
      '<p class="hintline">نفس الموضوع بكلامك أنت. الهدف حوالي ' + arNum(target) + " كلمة.</p>";

    html += '<div class="wcount"><span class="wpill' + (lenOk ? " good" : "") + '">كلماتك: <b>' + arNum(w) + "</b></span>" +
      '<span class="wpill">الهدف: <b>' + arNum(target) + "</b></span>" +
      '<span class="wpill' + (connOk ? " good" : "") + '">روابط: <b>' + arNum(cf.length) + "</b></span></div>";

    html += '<textarea class="warea" id="warea" placeholder="Start your paragraph here...">' + esc(txt) + "</textarea>";

    if (kwList.length) {
      html += '<div class="sect-lbl" style="margin-top:12px"><span>كلمات لازم تستخدمها</span></div><div class="keywords">' +
        kwList.map(function (o) { return '<span class="kw' + (o.ok ? " ok" : "") + '">' + esc(o.k) + "</span>"; }).join("") + "</div>";
    }

    html += '<div class="checklist">' +
      chk(hintOk, "استخدمت أفكار الـ hints", arNum(hf.length) + " من " + arNum(tp.hints.length) + " فكرة") +
      chk(connOk, "استخدمت روابط", cf.length ? cf.slice(0, 4).join(" · ") : "and / but / because / also / finally") +
      chk(lenOk, "عدد الكلمات مناسب", "أقل من " + arNum(Math.max(25, Math.round(target * 0.6))) + " كلمة؟ كمّل") +
      chk(m1, "عندي مقدمة وخاتمة", "", true, tp.id + ":intro") +
      chk(m2, "راجعت الزمن والجمع", "", true, tp.id + ":tense") +
      "</div>";

    html += '<div class="donecard' + (allOk ? " show" : "") + '">🎉 برافو! براجرافك كامل. اقروا كمان مرة بصوت عالي قبل ما تسلمه.</div>';

    html += '<div class="buildfoot"><button class="btn ghost sm" data-act="speakmine">🔊 اسمع براجرافي</button>' +
      '<button class="btn ghost sm" data-act="clear">امسح وابدأ من جديد</button></div>';
    html += "</div>";
    return html;
  }

  function chk(ok, label, small, manual, key) {
    return '<div class="chk' + (ok ? " ok" : "") + (manual ? " manual" : "") + '"' + (manual ? ' data-act="manual" data-key="' + key + '"' : "") + ">" +
      '<span class="bx">' + (ok ? "✓" : "") + "</span>" +
      '<span class="lbl">' + esc(label) + (small ? "<small>" + esc(small) + "</small>" : "") + "</span></div>";
  }

  function renderTopic() {
    var tp = topic();
    if (!tp) { S.view = "home"; renderHome(); return; }
    var html = "";

    html += '<div class="topbar"><div class="topbar-row">' +
      '<div><div class="brand">Mr. Mohammed Gamal</div><div class="sub">' + esc(D.grade) + "</div></div>" +
      '<button class="icon-btn" data-act="sec-para">‹ كل البراجرافات</button></div></div>';

    html += '<div class="backbar"><button class="back" data-act="sec-para">‹</button><div class="titlebox">' +
      '<div class="k">' + (tp.kind === "email" ? "إيميل" : tp.kind === "bio" ? "سيرة / منشور" : "براجراف " + arNum(tp.n)) + "</div>" +
      "<h1>" + esc(tp.ar) + '</h1><div class="en">' + esc(tp.en) + "</div></div></div>";

    if (VIDEOS[tp.id]) {
      html += '<div class="videobox"><video controls playsinline preload="metadata" poster="' + VIDEOS[tp.id].poster + '">' +
        '<source src="' + VIDEOS[tp.id].src + '" type="video/mp4"></video>' +
        '<div class="vcap"><b>فيديو</b> اشرح البراجراف والـ ٤ خطوات — دقيقتين</div></div>';
    }

    if (tp.unit === "email") {
      html += '<div class="panel" style="background:#fbf9f3"><h3>خطوات الإيميل غير الرسمي</h3>' +
        '<div style="font-size:13px;color:var(--ink-2);line-height:1.9">' +
        D.emailGuide.map(function (s) { return "• " + esc(s); }).join("<br>") + "</div></div>";
    }

    html += stepBar(tp);

    if (S.step === 1) html += step1(tp);
    else if (S.step === 2) html += step2(tp);
    else if (S.step === 3) html += step3(tp);
    else html += step4(tp);

    document.getElementById("app").innerHTML = html;

    // bottom bar
    var bb = "";
    if (S.step === 1) bb = '<div class="inner"><button class="btn" data-act="step" data-step="2">التالي: رتّب جملك ›</button></div>';
    else if (S.step === 2) bb = '<div class="inner"><button class="btn ghost" data-act="step" data-step="1">‹ الأفكار</button><button class="btn" data-act="step" data-step="3">قارن بالموديل ›</button></div>';
    else if (S.step === 3) bb = '<div class="inner"><button class="btn ghost" data-act="step" data-step="2">‹ رتّب</button><button class="btn" data-act="step" data-step="4">اكتب بتاعك ›</button></div>';
    else bb = '<div class="inner"><button class="btn gold" data-act="finish">خلصت — احفظ ✓</button></div>';
    document.getElementById("bottombar").innerHTML = bb;

    var ta = document.getElementById("warea");
    if (ta) {
      ta.addEventListener("input", function () {
        S.writing[tp.id] = this.value;
        save();
        liveUpdate(tp);
      });
    }
  }

  function liveUpdate(tp) {
    var txt = S.writing[tp.id] || "";
    var w = words(txt);
    var target = modelWords(tp);
    var cf = connectorsFound(txt);
    var hf = hintsFound(tp, txt);
    var lenOk = w >= Math.max(25, Math.round(target * 0.6));
    var connOk = cf.length >= 2;
    var hintOk = hf.length >= Math.max(3, Math.ceil(tp.hints.length * 0.6));
    var manual = S.manual || {};
    var m1 = !!manual[tp.id + ":intro"], m2 = !!manual[tp.id + ":tense"];
    var kwOk = true;
    if (tp.keyWords) tp.keyWords.forEach(function (k) { if (txt.toLowerCase().indexOf(k.toLowerCase()) < 0) kwOk = false; });
    var allOk = hintOk && connOk && lenOk && m1 && m2 && kwOk;

    var pills = document.querySelectorAll(".wcount .wpill");
    if (pills[0]) { pills[0].innerHTML = "كلماتك: <b>" + arNum(w) + "</b>"; pills[0].classList.toggle("good", lenOk); }
    if (pills[2]) { pills[2].innerHTML = "روابط: <b>" + arNum(cf.length) + "</b>"; pills[2].classList.toggle("good", connOk); }

    var chks = document.querySelectorAll(".checklist .chk");
    var states = [hintOk, connOk, lenOk, m1, m2];
    chks.forEach(function (el, i) {
      if (i < states.length) {
        el.classList.toggle("ok", states[i]);
        var bx = el.querySelector(".bx");
        if (bx) bx.textContent = states[i] ? "✓" : "";
      }
    });
    if (chks[0]) {
      var small = chks[0].querySelector("small");
      if (small) small.textContent = arNum(hf.length) + " من " + arNum(tp.hints.length) + " فكرة";
    }
    if (chks[1]) {
      var sm2 = chks[1].querySelector("small");
      if (sm2) sm2.textContent = cf.length ? cf.slice(0, 4).join(" · ") : "and / but / because / also / finally";
    }
    if (tp.keyWords) {
      var kws = document.querySelectorAll(".keywords .kw");
      tp.keyWords.forEach(function (k, i) {
        if (kws[i]) kws[i].classList.toggle("ok", txt.toLowerCase().indexOf(k.toLowerCase()) > -1);
      });
    }
    var dc = document.querySelector(".donecard");
    if (dc) dc.classList.toggle("show", allOk);
  }

  /* ---------- قسم الاختيار من متعدد ---------- */
  var C = window.P1C || { units: [], q: [] };

  function cQs(unit) {
    return C.q.filter(function (q) { return unit === "all" || q.u === unit; });
  }
  function unitById(id) {
    for (var i = 0; i < C.units.length; i++) if (C.units[i].id === id) return C.units[i];
    return null;
  }
  function blankHTML(t) {
    return esc(t).replace(/\.{3,}/g, '<span class="bl"></span>');
  }
  function seenCount() { return Object.keys(S.cSeen).length; }
  function pct(a, b) { return b ? Math.round((a / b) * 100) : 0; }
  function praise(p) {
    if (p >= 90) return { t: "ممتاز جدًا 🎉", d: "مستواك عالي خالص. كمّل كده وانت جاهز للامتحان.", cls: "good" };
    if (p >= 75) return { t: "شغل حلو 👏", d: "أداء قوي. راجع الغلطات اللي تحت وتبقى تمام.", cls: "good" };
    if (p >= 50) return { t: "كويس، بس محتاج شوية 💪", d: "شوف شرح الغلطات، وبعدها جرب تاني.", cls: "mid" };
    return { t: "محتاج ترجع للدرس تاني", d: "متزعلش — ذاكر الأسئلة في وضع (ذاكر) الأول وجرب بعدها.", cls: "low" };
  }
  function cBestOf(unit) {
    var b = S.cBest[unit];
    if (!b) return "";
    return arNum(b.score) + " / " + arNum(b.total);
  }

  /* --- الأقسام (الرئيسية) --- */
  function renderHome() {
    var seen = seenCount();
    var html = '<div class="topbar"><div class="topbar-row">' +
      '<div><div class="brand">Mr. Mohammed Gamal</div>' +
      '<div class="sub">مراجعة ' + esc(D.grade) + '</div></div>' +
      '</div></div>';

    html += '<div class="hero"><h1>مراجعة أولى إعدادي</h1>' +
      '<p>اختار القسم اللي عايز تذاكره. كل قسم لوحده، ونتيجتك محفوظة على جهازك.</p>' +
      '<div class="stats"><span class="stat">' + arNum(C.q.length) + ' سؤال اختيار</span>' +
      '<span class="stat gold">' + arNum(D.topics.length) + ' براجراف</span>' +
      '<span class="stat">' + arNum(seen) + ' سؤال حليته</span></div></div>';

    html += '<div class="seclist">';
    html += '<a class="seccard" href="exam-night.html" style="text-decoration:none">' +
      '<span class="sicon">🌙</span>' +
      '<span class="stx"><span class="sar">مراجعة ليلة الامتحان — Exam Night</span>' +
      '<span class="sen">Night-before revision</span>' +
      '<span class="smeta">' + arNum(185) + ' سؤال · ' + arNum(7) + ' أقسام · تصحيح فوري وشرح لكل سؤال</span></span>' +
      '<span class="arrow">‹</span></a>';
    html += '<button class="seccard" data-act="sec-choose">' +
      '<span class="sicon">📝</span>' +
      '<span class="stx"><span class="sar">اختيار من متعدد — Choose</span>' +
      '<span class="sen">Multiple choice</span>' +
      '<span class="smeta">' + arNum(C.q.length) + ' سؤال · ' + arNum(C.units.length) + ' وحدات · تصحيح فوري وشرح لكل سؤال</span></span>' +
      '<span class="arrow">‹</span></button>';
    html += '<button class="seccard" data-act="sec-para">' +
      '<span class="sicon">✍️</span>' +
      '<span class="stx"><span class="sar">البراجرافات — Writing</span>' +
      '<span class="sen">Paragraph writing</span>' +
      '<span class="smeta">' + arNum(D.topics.length) + ' موضوع · فيديو شرح + hints + موديل لكل براجراف</span></span>' +
      '<span class="arrow">‹</span></button>';
    html += '<button class="seccard" data-act="sec-exams">' +
      '<span class="sicon">📄</span>' +
      '<span class="stx"><span class="sar">الامتحانات — Exams</span>' +
      '<span class="sen">Full exam models</span>' +
      '<span class="smeta">' + arNum((window.P1E && window.P1E.models ? window.P1E.models.length : 0)) + ' موديل · امتحان كامل بتايمر وتصحيح وشرح</span></span>' +
      '<span class="arrow">‹</span></button>';
    html += '<div class="seccard soon"><span class="sicon">➕</span>' +
      '<span class="stx"><span class="sar">قسم جديد</span><span class="smeta">هيضاف قريب بأمرك يا مستر.</span></span></div>';
    html += '</div>';

    html += '<div class="foot">اتعمل لطلاب <b>Mr. Mohammed Gamal</b> — ' + esc(D.grade) + '</div>';

    document.getElementById("app").innerHTML = html;
    document.getElementById("bottombar").innerHTML = "";
  }

  /* --- قسم الـ Choose --- */
  function renderChoose() {
    var seen = seenCount();
    var html = '<div class="topbar"><div class="topbar-row">' +
      '<button class="icon-btn" data-act="home">‹ الأقسام</button>' +
      '<div><div class="brand">Mr. Mohammed Gamal</div>' +
      '<div class="sub">اختيار من متعدد — Choose</div></div>' +
      '<span style="width:34px"></span></div></div>';

    html += '<div class="hero"><h1>اختبر نفسك في الـ Choose</h1>' +
      '<p>اختار وحدة أو حل المنهج كله. تختار الإجابة، تعرف صح ولا غلط على طول، وتشوف السبب.</p>' +
      '<div class="stats"><span class="stat">' + arNum(C.q.length) + ' سؤال</span>' +
      '<span class="stat gold">' + arNum(seen) + ' حليتهم صح</span>' +
      '<span class="stat">' + arNum(C.units.length) + ' وحدات</span></div></div>';

    html += '<button class="btn bigbtn" data-act="cstart" data-u="all">اختبر نفسك في كل المنهج (' + arNum(C.q.length) + ')</button>';

    html += '<div class="ulist">';
    C.units.forEach(function (u) {
      var qs = cQs(u.id);
      var best = cBestOf(u.id);
      html += '<div class="ucard">' +
        '<div class="uhead"><span class="ubadge">' + arNum(qs.length) + '</span>' +
        '<span class="utx"><b>' + esc(u.label) + '</b><small>' + esc(u.en) + ' · أسئلة ' + esc(u.range) + '</small></span>' +
        (best ? '<span class="ubest">أحسن نتيجة ' + best + '</span>' : '') +
        '</div>' +
        '<div class="uacts"><button class="btn sm" data-act="cstart" data-u="' + u.id + '">اختبر نفسك</button>' +
        '<button class="btn ghost sm" data-act="cstudy" data-u="' + u.id + '">ذاكر الأسئلة</button></div>' +
        '</div>';
    });
    html += '</div>';

    html += '<div class="note">أسئلة الوحدة الأولى (١–١٨) هتنزل هنا أول ما توصلني.</div>';
    html += '<div class="foot">اتعمل لطلاب <b>Mr. Mohammed Gamal</b> — ' + esc(D.grade) + '</div>';

    document.getElementById("app").innerHTML = html;
    document.getElementById("bottombar").innerHTML = "";
  }

  function startQuiz(unit) {
    S.cUnit = unit;
    S.cQ = cQs(unit);
    S.cIdx = 0;
    S.cAnswers = {};
    S.cDone = false;
    S.view = "chooseQuiz";
    render();
    window.scrollTo(0, 0);
  }

  function quizScore() {
    var n = 0;
    S.cQ.forEach(function (q) { if (S.cAnswers[q.n] === q.a) n++; });
    return n;
  }

  function renderQuiz() {
    if (!S.cQ.length) { renderChoose(); return; }
    if (S.cDone) { renderQuizResult(); return; }

    var q = S.cQ[S.cIdx];
    var picked = S.cAnswers[q.n];
    var answered = picked !== undefined;
    var u = unitById(S.cUnit);
    var uName = S.cUnit === "all" ? "كل المنهج" : (u ? u.label : "");

    var html = '<div class="topbar"><div class="topbar-row">' +
      '<button class="icon-btn" data-act="cback">‹ رجوع</button>' +
      '<div><div class="brand">Mr. Mohammed Gamal</div>' +
      '<div class="sub">' + esc(uName) + ' · سؤال ' + arNum(S.cIdx + 1) + ' من ' + arNum(S.cQ.length) + '</div></div>' +
      '<span class="scorepill">✓ ' + arNum(quizScore()) + '</span></div></div>';

    html += '<div class="pbar"><span style="width:' + pct(S.cIdx + (answered ? 1 : 0), S.cQ.length) + '%"></span></div>';

    html += '<div class="qbox"><div class="qhead"><span class="qn">' + arNum(q.n) + '</span>' +
      '<span class="qlbl">اختار الإجابة الصح</span></div>' +
      '<div class="qtext">' + blankHTML(q.t) + '</div></div>';

    html += '<div class="opts">';
    var letters = ["a", "b", "c", "d"];
    q.o.forEach(function (opt, i) {
      var cls = "opt";
      var mark = "";
      if (answered) {
        if (i === q.a) { cls += " ok"; mark = "✓"; }
        else if (i === picked) { cls += " no"; mark = "✕"; }
        else cls += " dim";
      }
      html += '<button class="' + cls + '" data-act="cpick" data-i="' + i + '"' + (answered ? ' disabled' : '') + '>' +
        '<span class="lt">' + letters[i] + '</span>' +
        '<span class="ov">' + esc(opt) + '</span>' +
        '<span class="mk">' + mark + '</span></button>';
    });
    html += '</div>';

    if (answered) {
      html += '<div class="reason ' + (picked === q.a ? 'ok' : 'no') + '">' +
        '<b>' + (picked === q.a ? 'صح ✓' : 'الاجابة الصح: ' + esc(q.o[q.a])) + '</b>' +
        '<span>' + esc(q.w) + '</span></div>';
    }

    document.getElementById("app").innerHTML = html;

    var isLast = S.cIdx === S.cQ.length - 1;
    document.getElementById("bottombar").innerHTML = answered
      ? '<div class="inner"><button class="btn" data-act="cnext">' + (isLast ? 'شوف النتيجة' : 'التالي ›') + '</button></div>'
      : '<div class="inner"><button class="btn ghost" data-act="cback">‹ وقف ورجّع للوحدات</button></div>';
  }

  function renderQuizResult() {
    var score = quizScore();
    var total = S.cQ.length;
    var p = pct(score, total);
    var pr = praise(p);
    var u = unitById(S.cUnit);
    var uName = S.cUnit === "all" ? "كل المنهج" : (u ? u.label : "");

    var html = '<div class="topbar"><div class="topbar-row">' +
      '<button class="icon-btn" data-act="cback">‹ رجوع</button>' +
      '<div><div class="brand">Mr. Mohammed Gamal</div><div class="sub">نتيجتك — ' + esc(uName) + '</div></div>' +
      '<span style="width:34px"></span></div></div>';

    html += '<div class="scorehero ' + pr.cls + '">' +
      '<div class="big">' + arNum(score) + ' / ' + arNum(total) + '</div>' +
      '<div class="p">' + arNum(p) + '%</div>' +
      '<div class="t">' + pr.t + '</div><div class="d">' + pr.d + '</div></div>';

    var wrong = S.cQ.filter(function (q) { return S.cAnswers[q.n] !== q.a; });
    if (wrong.length) {
      html += '<div class="panel"><h3>راجع الغلطات (' + arNum(wrong.length) + ')</h3>' +
        '<p class="hintline">كل سؤال غلطت فيه، مع الإجابة الصح والسبب.</p><div class="wronglist">';
      wrong.forEach(function (q) {
        html += '<div class="witem"><div class="wq"><span class="qn">' + arNum(q.n) + '</span>' + blankHTML(q.t) + '</div>' +
          '<div class="wa">✓ ' + esc(q.o[q.a]) + '</div>' +
          '<div class="ww">' + esc(q.w) + '</div></div>';
      });
      html += '</div></div>';
    } else {
      html += '<div class="panel"><h3>مفيش ولا غلطة 🏆</h3><p class="hintline">كل الأسئلة صح. برافو يا بطل.</p></div>';
    }

    document.getElementById("app").innerHTML = html;
    document.getElementById("bottombar").innerHTML = '<div class="inner">' +
      '<button class="btn ghost" data-act="cstart" data-u="' + S.cUnit + '">أعد الاختبار</button>' +
      '<button class="btn" data-act="cback">الوحدات ›</button></div>';
    window.scrollTo(0, 0);
  }

  function renderStudy() {
    var qs = cQs(S.cUnit);
    var u = unitById(S.cUnit);
    var uName = S.cUnit === "all" ? "كل المنهج" : (u ? u.label : "");
    var html = '<div class="topbar"><div class="topbar-row">' +
      '<button class="icon-btn" data-act="cback">‹ رجوع</button>' +
      '<div><div class="brand">Mr. Mohammed Gamal</div><div class="sub">ذاكر — ' + esc(uName) + '</div></div>' +
      '<span style="width:34px"></span></div></div>';

    html += '<div class="hero"><h1>ذاكر الأسئلة</h1><p>الإجابة الصح ملوّنة بالأخضر ومعاها السبب. اقرأهم وبعدها ادخل اختبر نفسك.</p></div>';

    html += '<div class="studylist">';
    qs.forEach(function (q) {
      html += '<div class="sitem"><div class="wq"><span class="qn">' + arNum(q.n) + '</span>' + blankHTML(q.t) + '</div>' +
        '<div class="wa">✓ ' + esc(q.o[q.a]) + '</div>' +
        '<div class="ww">' + esc(q.w) + '</div></div>';
    });
    html += '</div>';

    document.getElementById("app").innerHTML = html;
    document.getElementById("bottombar").innerHTML = '<div class="inner"><button class="btn" data-act="cstart" data-u="' + S.cUnit + '">اختبر نفسك في ' + arNum(qs.length) + ' سؤال</button></div>';
    window.scrollTo(0, 0);
  }
  /* ---------- قسم الامتحانات ---------- */
  var E = window.P1E || { models: [] };

  function eModel(id) {
    for (var i = 0; i < E.models.length; i++) if (E.models[i].id === id) return E.models[i];
    return null;
  }
  function eItems(m) {
    var n = 0;
    m.sections.forEach(function (s) {
      if (s.t === "box" || s.t === "passage") {
        if (s.items) n += s.items.length;
        if (s.mcq) n += s.mcq.length;
        if (s.open) n += s.open.length;
      } else if (s.t === "writing") n += 0;
      else if (s.items) n += s.items.length;
    });
    return n;
  }
  /* كل سؤال بدرجة، والكتابة بتاخد باقي الـ ٣٠ درجة */
  function eWriteMark(m) {
    var w = 30 - eItems(m);
    return w < 1 ? 1 : w;
  }
  function eTotal(m) {
    return eItems(m) + eWriteMark(m);
  }
  function norm(s) {
    return String(s == null ? "" : s).toLowerCase()
      .replace(/[.,!?;:"'’‘“”()\[\]\/_]/g, " ")
      .replace(/\s+/g, " ").trim();
  }
/* مقارنة عادلة: علامات الترقيم والمسافات وحالة الحروف مش بتأثر على الدرجة */
function sqz(s){return String(s==null?"":s).toLowerCase().replace(/[\u2019\u2018\u201c\u201d`\u00b4]/g,"").replace(/[^0-9a-z\u0600-\u06FF]+/g,"")}
function sqzEq(a,b){var x=sqz(a);return !!x&&x===sqz(b)}
function pairToks(a){var o=a.slice();for(var i=0;i<a.length-1;i++)o.push(a[i]+a[i+1]);return o}
  /* الإجابة المطلوبة تُقبل لو موجودة ككلمة جوه اللي الطالب كتبه */
  function normForms(s) {
    var a = norm(s);
    return [a, a.replace(/-/g, ""), a.replace(/-/g, " ")];
  }
  function eOk(item, val) {
    if (val == null || String(val).trim() === "") return false;
    var list = item.a || [];
    var vs = normForms(val);
    for (var i = 0; i < list.length; i++) {
      if (sqzEq(val, list[i])) return true;
      var ws = normForms(list[i]);
      for (var j = 0; j < ws.length; j++) {
        var w = ws[j];
        if (!w) continue;
        for (var t = 0; t < vs.length; t++) {
          if ((" " + vs[t] + " ").indexOf(" " + w + " ") > -1) return true;
        }
      }
    }
    return false;
  }
  var STOPW = "a an the and or but to of in on at for with is are was were be been am do does did not no it its this that these those he she they we you i his her their our your my me him them us as by from about into than then so because if when while what which who whom how why where all any some more most very can could will would should must may might have has had also there here one two three his her".split(" ");
  function stemW(w) {
    w = w.toLowerCase();
    if (w.length > 5 && w.slice(-3) === "ing") return w.slice(0, -3);
    if (w.length > 4 && w.slice(-2) === "ed") return w.slice(0, -2);
    if (w.length > 4 && w.slice(-2) === "es") return w.slice(0, -2);
    if (w.length > 3 && w.slice(-1) === "s") return w.slice(0, -1);
    if (w.length > 5 && w.slice(-2) === "ly") return w.slice(0, -2);
    return w;
  }
  function wordsOf(t) {
    return (t || "").toLowerCase().replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter(Boolean);
  }
  function contentKeys(t) {
    var out = [];
    wordsOf(t).forEach(function (w) {
      if (w.length > 1 && STOPW.indexOf(w) < 0) {
        var st = stemW(w);
        if (out.indexOf(st) < 0) out.push(st);
      }
    });
    return out;
  }
  function lev(a, b) {
    if (a === b) return 0;
    if (Math.abs(a.length - b.length) > 1) return 2;
    var m = a.length, n = b.length, prev = [], cur = [], i, j;
    for (j = 0; j <= n; j++) prev[j] = j;
    for (i = 1; i <= m; i++) {
      cur[0] = i;
      for (j = 1; j <= n; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
      for (j = 0; j <= n; j++) prev[j] = cur[j];
    }
    return prev[n];
  }
  function coverage(model, val) {
    var keys = contentKeys(model), ans = pairToks(wordsOf(val).map(stemW));
    if (!keys.length) return 1;
    var hits = keys.map(function (k) {
      for (var i = 0; i < ans.length; i++) {
        if (ans[i] === k || (k.length > 4 && Math.abs(ans[i].length - k.length) <= 1 && lev(ans[i], k) <= 1)) return true;
      }
      return false;
    });
    /* كلمة واحدة في النموذج اتكتبت كلمتين عند الطالب، أو العكس */
    for (var j = 0; j < keys.length - 1; j++) {
      if (!hits[j] && !hits[j + 1] && ans.indexOf(keys[j] + keys[j + 1]) > -1) { hits[j] = true; hits[j + 1] = true; }
    }
    var hit = hits.filter(function (x) { return x; }).length;
    return hit / keys.length;
  }
  function scoreWritten(item, val, kind, maxM) {
    var wc = wordsOf(val).length;
    var cov = coverage(item.model || "", val);
    var got = 0;
    if (kind === "writing") {
      if (wc >= 70) got++;
      if (cov >= 0.25) got++;
      if (cov >= 0.45) got++;
      if (wc > 200) got = Math.max(0, got - 1);
      return { got: Math.min(got, maxM), max: maxM, cov: cov, wc: wc };
    }
    if (sqzEq(val, item.model || "")) return { got: maxM, max: maxM, cov: 1, wc: wc };
    if (wc < 2) return { got: 0, max: maxM, cov: cov, wc: wc };
    var need = (kind === "rewrite" || kind === "dialogue") ? 0.7 : 0.35;
    if (kind === "rewrite" || kind === "dialogue") { if (wc < 3) return { got: 0, max: maxM, cov: cov, wc: wc }; }
    got = cov >= need ? maxM : 0;
    return { got: got, max: maxM, cov: cov, wc: wc };
  }

  function eBestOf(id) {
    var b = S.eBest[id];
    if (!b) return "";
    return arNum(b.score) + " / " + arNum(b.total);
  }
  function eBlankHTML(t) {
    return esc(t).replace(/\{(\d+)\}/g, '<span class="bl"></span>');
  }

  var SHEET_URL = "https://script.google.com/macros/s/AKfycbwyuEGhNrFz7PuFVILlJcGFFuEYo_sLfN5asFd0AwU1Zb5JP3kc1un-961nI1Ykayvj/exec";  /* يتحدد بعد نشر سكربت النتائج */
  var SITE_NAME = "Prep 1 - Model Exams";

  function postResult(payload) {
    if (!SHEET_URL) return Promise.resolve("nosheet");
    payload.site = SITE_NAME;
    return fetch(SHEET_URL, { method: "POST", mode: "cors", redirect: "follow", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(payload) })
      .then(function (r) {
        return r.text().then(function (t) {
          if (!r.ok) return "rejected";
          var j = null;
          try { j = JSON.parse(t); } catch (e) {}
          if (j && typeof j === "object") { if (j.ok === false || j.error) return "rejected"; return "sent"; }
          if (/<html|<body|script function not found/i.test(t || "")) return "rejected";
          return "unclear";
        });
      }, function () { return navigator.onLine === false ? "offline" : "unclear"; });
  }

  function renderExams() {
    var total = E.models.length;
    var done = Object.keys(S.eBest).length;
    var html = '<div class="topbar"><div class="topbar-row">' +
      '<button class="icon-btn" data-act="home">‹ الأقسام</button>' +
      '<div><div class="brand">Mr. Mohammed Gamal</div>' +
      '<div class="sub">امتحانات أولى إعدادي — الترم الأول</div></div>' +
      '<span style="width:34px"></span></div></div>';

    html += '<div class="hero"><h1>الامتحانات</h1>' +
      '<p>كل موديل امتحان كامل زي الورقة: استماع، اختيار، قطعة، قصة، تحويل، حوار، وكتابة. حل، وصحح، وشوف الدرجة والشرح.</p>' +
      '<div class="stats"><span class="stat">' + arNum(total) + ' موديل</span>' +
      '<span class="stat gold">' + arNum(done) + ' خلصتهم</span>' +
      '<span class="stat">تصحيح فوري + شرح</span></div></div>';

    html += '<div class="namebox"><label>اسمك (بيوصل لمستر محمد مع درجتك)</label>' +
      '<input class="einput" id="sname" type="text" value="' + esc(S.studentName || "") + '" placeholder="اكتب اسمك الثلاثي"></div>';
    html += '<div class="ulist">';
    E.models.forEach(function (m) {
      var best = eBestOf(m.id);
      html += '<div class="ucard"><div class="uhead">' +
        '<span class="ubadge">' + arNum(m.n) + '</span>' +
        '<span class="utx"><b>موديل ' + arNum(m.n) + '</b><small>' + arNum(eTotal(m)) + ' درجة · ' + arNum(eItems(m)) + ' سؤال · ' + arNum(m.minutes) + ' دقيقة</small></span>' +
        (best ? '<span class="ubest">أحسن ' + best + '</span>' : '') + '</div>' +
        '<div class="uacts"><button class="btn sm" data-act="eopen" data-id="' + m.id + '">ابدأ الامتحان</button></div></div>';
    });
    html += '</div>';
    html += '<div class="foot">اتعمل لطلاب <b>Mr. Mohammed Gamal</b> — ' + esc(D.grade) + '</div>';
    document.getElementById("app").innerHTML = html;
    document.getElementById("bottombar").innerHTML = "";
    var nm = document.getElementById("sname");
    if (nm) nm.addEventListener("input", function () { S.studentName = this.value; save(); });
  }

  function openExam(id) {
    var m = eModel(id);
    if (!m) { renderExams(); return; }
    S.examId = id;
    S.eAns = {};
    S.eSelf = {};
    S.eMark = {};
    S.eConf = {};
    S.eShown = {};
    var savedW = W[id] || {};
    Object.keys(savedW).forEach(function (wk) {
      var wr = savedW[wk];
      S.eAns[wk] = (wr.v === undefined || wr.v === null) ? "" : wr.v;
      S.eMark[wk] = { got: wr.got || 0, max: wr.max || 1, cov: wr.cov || 0, wc: wr.wc || 0 };
      S.eSelf[wk] = wr.self === 1 || wr.self === true;
      S.eConf[wk] = true;
      S.eShown[wk] = !!wr.shown;
    });
    S.eSent = {};
    S.eSendState = {};
    S.eGraded = false;
    S.eLeft = m.minutes * 60;
    S.view = "exam";
    stopTimer();
    startTimer();
    render();
    window.scrollTo(0, 0);
  }
  function stopTimer() {
    if (S.examTick) { clearInterval(S.examTick); S.examTick = null; }
  }
  function startTimer() {
    S.examTick = setInterval(function () {
      if (S.view !== "exam") { stopTimer(); return; }
      if (S.eGraded) { stopTimer(); return; }
      S.eLeft--;
      if (S.eLeft <= 0) { S.eLeft = 0; stopTimer(); gradeExam(); return; }
      var el = document.getElementById("etimer");
      if (el) el.textContent = fmtTime(S.eLeft);
    }, 1000);
  }
  function fmtTime(s) {
    var m = Math.floor(s / 60), r = s % 60;
    return arNum(m) + ":" + (r < 10 ? "٠" : "") + arNum(r);
  }

  function eKey(si, ii) { return si + ":" + ii; }

  function eItemByKey(sk) {
    var mm = eModel(S.examId);
    if (!mm) return null;
    var found = null;
    mm.sections.forEach(function (sec, si) {
      if (sec.t === "writing" && sk === si + ":0") found = { model: sec.model, why: sec.why };
      if (sec.items) sec.items.forEach(function (it, ii) { if (sk === si + ":" + ii) found = it; });
      if (sec.open) sec.open.forEach(function (it, ii) { if (sk === si + ":o" + ii) found = it; });
    });
    return found;
  }
  function eConfirmItem(key, item, kind, maxM) {
    if (S.eConf[key]) return;
    var val = (S.eAns[key] || "").trim();
    var mk;
    if (kind === "listen") mk = { got: eOk(item, val) ? maxM : 0, max: maxM, cov: 0, wc: wordsOf(val).length };
    else mk = scoreWritten(item, val, kind, maxM);
    S.eMark[key] = mk;
    S.eConf[key] = true;
    wSet(S.examId, key, { v: val, got: mk.got, max: mk.max, cov: mk.cov, wc: mk.wc, shown: !!S.eShown[key], self: S.eSelf[key] ? 1 : 0 });
  }
  function confirmAllWritten() {
    var m = eModel(S.examId);
    if (!m) return;
    m.sections.forEach(function (s, si) {
      if (s.t === "listen") s.items.forEach(function (it, ii) { eConfirmItem(eKey(si, ii), it, "listen", 1); });
      else if (s.t === "passage") (s.open || []).forEach(function (it, ii) { eConfirmItem(eKey(si, "o" + ii), it, "open", 1); });
      else if (s.t === "open" || s.t === "rewrite") s.items.forEach(function (it, ii) { eConfirmItem(eKey(si, ii), it, s.t === "rewrite" ? "rewrite" : "open", 1); });
      else if (s.t === "dialogue") s.items.forEach(function (it, ii) { eConfirmItem(eKey(si, ii), it, "dialogue", 1); });
      else if (s.t === "writing") eConfirmItem(eKey(si, 0), { model: s.model, why: s.why }, "writing", eWriteMark(m));
    });
  }

  /* زرار الطالب: إجابتي صح — احسبهالي */
  function eSelfRow(k) {
    return '<div class="emrow" style="background:#fffdf5;border:1.5px dashed #e0b83c;border-radius:12px;padding:8px 10px">' +
      '<button class="btn gold sm" data-act="eself" data-ek="' + k + '">إجابتي صح — احسبهالي</button>' +
      '<span class="ehint">قارن إجابتك بالإجابة النموذجية. لو شايفها صح اضغط الزرار وهتتحسبلك.</span></div>';
  }
  /* مربع إجابة مكتوبة: لابل عربي + بلايس هولدر إنجليزي + تأكيد بيقفل الصندوق */
  function eWritten(si, ii, item, kind, maxM, opts) {
    opts = opts || {};
    var k = eKey(si, ii);
    var v = S.eAns[k] || "";
    var conf = !!S.eConf[k];
    var shown = !!S.eShown[k];
    var h = '<div class="eansbox">';
    h += '<div class="eanslabel">اكتب إجابتك هنا:</div>';
    if (opts.input) {
      h += '<input class="einput eansinput' + (conf ? " locked" : "") + '" data-ek="' + k + '" value="' + esc(v) + '" placeholder="Write your answer here"' + (conf ? " readonly" : "") + '>';
    } else {
      h += '<textarea class="earea ' + (kind === "writing" ? "tall" : "short") + (conf ? " locked" : "") + '" data-ek="' + k + '" placeholder="Write your answer here"' + (conf ? " readonly" : "") + '>' + esc(v) + '</textarea>';
    }
    if (conf) {
      var mk = S.eMark[k];
      h += '<div class="elocked">🔒 إجابتك متأكدة ومحفوظة — مينفعش تعدلها</div>';
      if (mk) {
        var cls = mk.got >= mk.max ? "ok" : (mk.got > 0 ? "part" : "no");
        var lbl = mk.got >= mk.max ? "✓ درجة كاملة" : (mk.got > 0 ? "نص الدرجة: " + arNum(mk.got) + " من " + arNum(mk.max) : "✗ مفيش درجة");
        if (kind === "writing") lbl += " · " + arNum(mk.wc) + " كلمة";
        h += '<div class="emarkline ' + cls + '">' + lbl + '</div>';
      }
      h += '<div class="emrow"><button class="btn ghost sm" data-act="eshow" data-ek="' + k + '">شوف الإجابة</button></div>';
    } else {
      h += '<div class="econfrow"><button class="btn sm" data-act="econfirm" data-ek="' + k + '" data-kind="' + kind + '" data-max="' + maxM + '">تأكيد الإجابة</button>' +
        '<span class="ehint">اكتب إجابتك الأول، وبعد ما تأكدها مش هتقدر تعدلها.</span></div>' +
        '<div class="eerr" data-err="' + k + '" style="display:none"></div>' +
        '<div class="emrow"><button class="btn ghost sm" data-act="eshow" data-ek="' + k + '" disabled>شوف الإجابة</button>' +
        '<span class="ehint">متاح بعد ما تكتب إجابتك وتأكدها.</span></div>';
    }
    if (shown && conf) {
      h += '<div class="emodel"><b>الإجابة النموذجية</b><span>' + esc(item.model || (item.a && item.a.length ? item.a[0] : "")) + '</span></div>';
      if (item.why) h += '<div class="ewhy"><span>' + esc(item.why) + '</span></div>';
      var mkS = S.eMark[k];
      if (S.eSelf[k] === true) h += '<div class="emarkline ok">✓ محسوبة صح بتقييمك — إنت اللي قارنت إجابتك بالنموذج</div>';
      else if (mkS && mkS.got < mkS.max) h += eSelfRow(k);
    }
    h += '</div>';
    return h;
  }
  function eFill(si, ii, item, graded) {
    return eWritten(si, ii, item, "listen", 1, { input: true });
  }
  function eWhy(item, graded) {
    if (!graded) return "";
    var ans = item.a && item.a.length ? item.a[0] : (item.model || "");
    return '<div class="ewhy"><b>الإجابة: ' + esc(ans) + '</b>' + (item.why ? '<span>' + esc(item.why) + '</span>' : "") + '</div>';
  }

  function renderExam() {
    var m = eModel(S.examId);
    if (!m) { renderExams(); return; }
    var graded = S.eGraded;

    var html = '<div class="topbar"><div class="topbar-row">' +
      '<button class="icon-btn" data-act="eclose">‹ رجوع</button>' +
      '<div><div class="brand">Mr. Mohammed Gamal</div><div class="sub">موديل ' + arNum(m.n) + '</div></div>' +
      '<span class="timerpill" id="etimer">' + fmtTime(S.eLeft) + '</span></div></div>';

    if (graded) html += eResultPanel(m);

    m.sections.forEach(function (s, si) {
      html += '<div class="panel esec"><h3>' + arNum(si + 1) + '. ' + esc(s.title) + '</h3>';
      if (s.t === "listen") {
        html += '<div class="audiobox"><button class="btn sm" data-act="eplay">▶ اسمع</button>' +
          '<button class="btn ghost sm" data-act="escript">شوف السكريبت</button></div>';
        if (S.eShowScript) html += '<div class="scriptbox">' + esc(m.script) + '</div>';
        s.items.forEach(function (it, ii) {
          html += '<div class="eitem"><div class="eq">' + arNum(ii + 1) + ". " + eBlankHTML(it.q) + '</div>' + eFill(si, ii, it, graded) + eWhy(it, graded) + '</div>';
        });
      } else if (s.t === "mcq") {
        s.items.forEach(function (it, ii) {
          html += '<div class="eitem"><div class="eq">' + arNum(ii + 1) + ". " + eBlankHTML(it.q) + '</div>' +
            '<div class="opts">';
          var letters = ["a", "b", "c", "d"];
          it.o.forEach(function (opt, oi) {
            var cls = "opt";
            var mk = "";
            var picked = S.eAns[eKey(si, ii)] === oi;
            if (graded) {
              if (oi === it.a) { cls += " ok"; mk = "✓"; }
              else if (picked) { cls += " no"; mk = "✕"; }
              else cls += " dim";
            } else if (picked) { cls += " picked"; }
            var done1 = graded || (S.eAns[eKey(si, ii)] !== undefined && S.eAns[eKey(si, ii)] !== "");
            html += '<button class="' + cls + '" data-act="emcq" data-ek="' + eKey(si, ii) + '" data-i="' + oi + '"' + (done1 ? " disabled" : "") + '>' +
              '<span class="lt">' + letters[oi] + '</span><span class="ov">' + esc(opt) + '</span><span class="mk">' + mk + '</span></button>';
          });
          html += '</div>' + eWhy(it, graded) + '</div>';
        });
      } else if (s.t === "box") {
        html += '<div class="wordbox">' + s.box.map(function (w) { return '<span class="kw">' + esc(w) + '</span>'; }).join("") + '</div>';
        html += '<div class="passage">';
        var parts = s.text.split(/(\{\d+\})/);
        var n = 0;
        parts.forEach(function (p) {
          if (/^\{\d+\}$/.test(p)) {
            var ii = n++;
            var v = S.eAns[eKey(si, ii)] || "";
            var ok = eOk(s.items[ii], v);
            var cls = graded ? (ok ? " ok" : " no") : "";
            html += '<input class="einput inline' + cls + '" data-ek="' + eKey(si, ii) + '" value="' + esc(v) + '"' + (graded ? " disabled" : "") + '>';
          } else html += esc(p);
        });
        html += '</div>';
        if (graded) {
          s.items.forEach(function (it, ii) {
            var bk = eKey(si, ii);
            html += '<div class="ewhy"><b>' + arNum(ii + 1) + ". " + esc(it.a[0]) + '</b><span>' + esc(it.why) + '</span></div>';
            if (S.eSelf[bk] === true) html += '<div class="emarkline ok">✓ محسوبة صح بتقييمك</div>';
            else if (!eOk(it, S.eAns[bk])) html += eSelfRow(bk);
          });
        }
      } else if (s.t === "passage") {
        html += '<div class="passage">' + esc(s.text) + '</div>';
        (s.mcq || []).forEach(function (it, ii) {
          var key = eKey(si, "m" + ii);
          html += '<div class="eitem"><div class="eq">' + esc(it.q) + '</div><div class="opts">';
          var letters = ["a", "b", "c", "d"];
          it.o.forEach(function (opt, oi) {
            var cls = "opt", mk = "";
            var picked = S.eAns[key] === oi;
            if (graded) {
              if (oi === it.a) { cls += " ok"; mk = "✓"; }
              else if (picked) { cls += " no"; mk = "✕"; }
              else cls += " dim";
            } else if (picked) { cls += " picked"; }
            var done2 = graded || (S.eAns[key] !== undefined && S.eAns[key] !== "");
            html += '<button class="' + cls + '" data-act="emcq" data-ek="' + key + '" data-i="' + oi + '"' + (done2 ? " disabled" : "") + '>' +
              '<span class="lt">' + letters[oi] + '</span><span class="ov">' + esc(opt) + '</span><span class="mk">' + mk + '</span></button>';
          });
          html += '</div>' + eWhy(it, graded) + '</div>';
        });
        (s.open || []).forEach(function (it, ii) {
          var key = eKey(si, "o" + ii);
          html += '<div class="eitem"><div class="eq">' + esc(it.q) + '</div>' +
            eWritten(si, "o" + ii, it, "open", 1) + '</div>';
        });
      } else if (s.t === "open" || s.t === "rewrite") {
        s.items.forEach(function (it, ii) {
          var key = eKey(si, ii);
          html += '<div class="eitem"><div class="eq">' + arNum(ii + 1) + ". " + esc(it.q) + '</div>' +
            eWritten(si, ii, it, s.t === "rewrite" ? "rewrite" : "open", 1) + '</div>';
        });
      } else if (s.t === "dialogue") {
        if (s.intro) html += '<p class="hintline">' + esc(s.intro) + '</p>';
        html += '<div class="dlg">';
        var di = 0;
        s.lines.forEach(function (ln) {
          var who = ln[0], txt = ln[1];
          if (/\{\d+\}/.test(txt)) {
            var ii = di++;
            var it = s.items[ii];
            html += '<div class="dline"><span class="who">' + esc(who) + ':</span><div class="dtx">' +
              eWritten(si, ii, it, "dialogue", 1) +
              '</div></div>';
          } else {
            html += '<div class="dline"><span class="who">' + esc(who) + ':</span><div class="dtx">' + esc(txt) + '</div></div>';
          }
        });
        html += '</div>';
      } else if (s.t === "writing") {
        html += '<p class="hintline">' + esc(s.prompt || "") + '</p>';
        if (s.to) html += '<div class="emailhead">To: <b>' + esc(s.to) + '</b> — From: <b>' + esc(s.from) + '</b></div>';
        html += eWritten(si, 0, { model: s.model, why: s.why }, "writing", eWriteMark(m));
      }
      html += '</div>';
    });

    document.getElementById("app").innerHTML = html;
    document.getElementById("bottombar").innerHTML = graded
      ? '<div class="inner"><button class="btn" data-act="eclose">كل الامتحانات ›</button>' +
        '<button class="btn ghost" data-act="eagain" data-id="' + m.id + '">أعد الامتحان</button></div>'
      : '<div class="inner"><button class="btn gold" data-act="egrade">خلص الامتحان وشوف النتيجة ✓</button></div>';
  }

  function eScore(m) {
    var total = 0, got = 0;
    m.sections.forEach(function (s, si) {
      function add(item, key, self) {
        total++;
        if (S.eSelf[key] === true || eOk(item, S.eAns[key])) got++;
      }
      if (s.t === "mcq") {
        s.items.forEach(function (it, ii) { total++; if (S.eAns[eKey(si, ii)] === it.a) got++; });
      } else if (s.t === "listen") {
        s.items.forEach(function (it, ii) { add(it, eKey(si, ii), false); });
      } else if (s.t === "rewrite" || s.t === "open") {
        s.items.forEach(function (it, ii) { total++; var mk2 = S.eMark[eKey(si, ii)]; if (mk2) got += (S.eSelf[eKey(si, ii)] === true ? mk2.max : mk2.got); });
      } else if (s.t === "box") {
        s.items.forEach(function (it, ii) { add(it, eKey(si, ii), false); });
      } else if (s.t === "passage") {
        (s.mcq || []).forEach(function (it, ii) { total++; if (S.eAns[eKey(si, "m" + ii)] === it.a) got++; });
        (s.open || []).forEach(function (it, ii) { total++; var mk3 = S.eMark[eKey(si, "o" + ii)]; if (mk3) got += (S.eSelf[eKey(si, "o" + ii)] === true ? mk3.max : mk3.got); });
      } else if (s.t === "dialogue") {
        s.items.forEach(function (it, ii) { total++; var mk4 = S.eMark[eKey(si, ii)]; if (mk4) got += (S.eSelf[eKey(si, ii)] === true ? mk4.max : mk4.got); });
      } else if (s.t === "writing") {
        total += eWriteMark(m);
        var mkw = S.eMark[eKey(si, 0)];
        if (mkw) got += (S.eSelf[eKey(si, 0)] === true ? mkw.max : mkw.got);
      }
    });
    return { got: got, total: total };
  }

  function fitCert() {
    var el = document.getElementById("cert");
    var box = document.getElementById("certbox");
    if (!el || !box) return;
    var vw = document.documentElement.clientWidth || window.innerWidth || 390;
    var w = Math.min(vw - 24, 1123), k = w / 1123;
    el.style.transform = "scale(" + k + ")";
    box.style.width = (1123 * k) + "px";
    box.style.height = (794 * k) + "px";
  }
  function bandMsg(p) {
    if (p >= 90) return "Excellent work!";
    if (p >= 75) return "Good job!";
    if (p >= 50) return "Well done, keep going!";
    return "Keep practising, you will get there!";
  }
  function showCert() {
    var m = eModel(S.examId);
    if (!m) return;
    var sc = eScore(m);
    var p = pct(sc.got, sc.total);
    var ov = document.getElementById("certov");
    if (!ov) return;
    document.getElementById("cname").textContent = (S.studentName || "").trim() || "Student";
    document.getElementById("cscore").textContent = "Score: " + sc.got + " / " + sc.total + "  (" + p + "%)";
    document.getElementById("ctmsg").textContent = bandMsg(p);
    var d = new Date();
    document.getElementById("cdate").textContent = "Date: " + d.getDate() + " " + ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][d.getMonth()] + " " + d.getFullYear();
    ov.style.display = "block";
    fitCert();
    setTimeout(fitCert, 250);
    window.scrollTo(0, 0);
  }

  function eSendLine() {
    var st = S.eSendState[S.examId];
    if (!SHEET_URL) return "";
    if (st === "sent") return "تم إرسال اسمك ودرجتك لمستر محمد ✓ —";
    if (st === "rejected" || st === "unclear") return "النتيجة متسجلتش عند مستر محمد، جرب تبعت تاني —";
    return "";
  }

  function eResultPanel(m) {
    var sc = eScore(m);
    var p = pct(sc.got, sc.total);
    var pr = praise(p);
    return '<div class="scorehero ' + pr.cls + '"><div class="big">' + arNum(sc.got) + ' / ' + arNum(sc.total) + '</div>' +
      '<div class="p">' + arNum(p) + '%</div><div class="t">' + pr.t + '</div><div class="d">' + pr.d + '</div></div>' +
      '<div class="inner" style="margin-top:12px"><button class="btn" data-act="ecert">🎖️ شوف الشهادة</button></div>' +
      '<div class="note">' + eSendLine() + ' كل سؤال بيتصحح أول ما تجاوب عليه. الأسئلة المكتوبة بتتصحح على أفكار الإجابة النموذجية، فاكتب أفكارك بالكلمات اللي درستها.</div>';
  }

  function gradeExam() {
    S.eGraded = true;
    stopTimer();
    confirmAllWritten();
    var m = eModel(S.examId);
    var sc = eScore(m);
    var prev = S.eBest[m.id];
    if (!prev || sc.got > prev.score) { S.eBest[m.id] = { score: sc.got, total: sc.total }; cSave(); }
    var nm2 = (S.studentName || "").trim();
    if (nm2.length >= 2 && !S.eSent[S.examId]) {
      S.eSent[S.examId] = true;
      postResult({ name: nm2, model: "موديل " + m.n, score: sc.got, out: sc.total, percent: pct(sc.got, sc.total), date: new Date().toISOString() })
        .then(function (st) { S.eSendState[S.examId] = st; render(); });
    }
    render();
    window.scrollTo(0, 0);
  }

  /* ---------- الرندر ---------- */
  function render() {
    if (S.view === "home") renderHome();
    else if (S.view === "paragraphs") renderParagraphs();
    else if (S.view === "map") renderMap();
    else if (S.view === "choose") renderChoose();
    else if (S.view === "chooseQuiz") renderQuiz();
    else if (S.view === "chooseStudy") renderStudy();
    else if (S.view === "exams") renderExams();
    else if (S.view === "exam") renderExam();
    else renderTopic();
  }

  function syncBuild(tp) {
    S.builds[tp.id] = S.built.slice();
    save();
  }

  function openTopic(id) {
    S.topicId = id;
    S.view = "topic";
    var tp = topic();
    S.step = S.steps[id] || 1;
    S.openHint = null;
    S.used = {};
    S.built = (S.builds[id] || []).filter(function (i) { return i < tp.hints.length; });
    S.checked = false;
    S.showAr = false;
    S.speaking = false;
    var rest = tp.hints.map(function (_, i) { return i; }).filter(function (i) { return S.built.indexOf(i) < 0; });
    S.tray = shuffle(rest);
    render();
    window.scrollTo(0, 0);
  }

  function route() {
    var h = (location.hash || "").replace(/^#\/?/, "");
    var parts = h.split("/");
    if (parts[0] === "map") { S.view = "map"; render(); return; }
    if (parts[0] === "paragraphs") { S.view = "paragraphs"; render(); return; }
    if (parts[0] === "exams") { stopTimer(); S.view = "exams"; render(); return; }
    if (parts[0] === "exam" && parts[1]) {
      if (S.view !== "exam" || S.examId !== parts[1]) { openExam(parts[1]); return; }
      S.view = "exam"; render(); return;
    }
    if (parts[0] === "choose") {
      if (parts[1] === "q" && parts[2]) {
        var uq = parts[2];
        if (S.view !== "chooseQuiz" || S.cUnit !== uq) { startQuiz(uq); return; }
        S.view = "chooseQuiz"; render(); return;
      }
      if (parts[1] === "s" && parts[2]) {
        S.cUnit = parts[2];
        S.view = "chooseStudy"; render(); return;
      }
      S.view = "choose"; render(); return;
    }
    if (parts[0] === "t" && parts[1]) {
      var id = parts[1];
      var step = parseInt(parts[2] || "0", 10);
      openTopic(id);
      if (step >= 1 && step <= 4) { S.step = step; render(); }
      return;
    }
    S.view = "home"; render();
  }

  /* ---------- الأحداث ---------- */
  document.addEventListener("click", function (e) {
    var el = e.target.closest("[data-act]");
    if (!el) return;
    var act = el.getAttribute("data-act");
    var tp = topic();

    if (act === "home") { location.hash = ""; S.view = "home"; render(); window.scrollTo(0, 0); return; }
    if (act === "sec-choose") { location.hash = "#/choose"; return; }
    if (act === "sec-exams") { location.hash = "#/exams"; return; }
    if (act === "eopen") { location.hash = "#/exam/" + el.getAttribute("data-id"); openExam(el.getAttribute("data-id")); return; }
    if (act === "ecert") { showCert(); return; }
    if (act === "ecertclose") { var ov = document.getElementById("certov"); if (ov) ov.style.display = "none"; return; }
    if (act === "eclose") { stopTimer(); location.hash = "#/exams"; return; }
    if (act === "eagain") { openExam(el.getAttribute("data-id")); return; }
    if (act === "egrade") { gradeExam(); return; }
    if (act === "emcq") {
      if (S.eGraded) return;
      var ek2 = el.getAttribute("data-ek");
      var prev = S.eAns[ek2];
      if (prev !== undefined && prev !== null && prev !== "") return;
      var oi2 = parseInt(el.getAttribute("data-i"), 10);
      S.eAns[ek2] = oi2;
      wSet(S.examId, ek2, { v: oi2, got: 0, max: 1, cov: 0, wc: 0 });
      render();
      return;
    }
    if (act === "econfirm") {
      var sk = el.getAttribute("data-ek");
      var val = (S.eAns[sk] || "").trim();
      if (!val) {
        var errEl = document.querySelector('[data-err="' + sk + '"]');
        if (errEl) { errEl.textContent = "اكتب إجابتك الأول قبل ما تأكدها."; errEl.style.display = "block"; }
        var bx = document.querySelector('[data-ek="' + sk + '"]');
        if (bx && bx.focus) bx.focus();
        return;
      }
      if (S.eConf[sk]) return;
      var kind = el.getAttribute("data-kind") || "open";
      var maxM = parseInt(el.getAttribute("data-max") || "1", 10);
      var item2 = eItemByKey(sk);
      if (!item2) return;
      S.eAns[sk] = val;
      eConfirmItem(sk, item2, kind, maxM);
      render();
      return;
    }
    if (act === "eself") {
      var sk3 = el.getAttribute("data-ek");
      S.eSelf[sk3] = true;
      var rec3 = wRec(S.examId, sk3) || { v: S.eAns[sk3] || "" };
      if (S.eMark[sk3]) { S.eMark[sk3].got = S.eMark[sk3].max; rec3.got = S.eMark[sk3].max; rec3.max = S.eMark[sk3].max; }
      else { rec3.got = 1; rec3.max = 1; }
      rec3.self = 1;
      wSet(S.examId, sk3, rec3);
      render();
      return;
    }
    if (act === "eshow") {
      var sk2 = el.getAttribute("data-ek");
      if (!S.eConf[sk2]) return;
      S.eShown[sk2] = true;
      var rec2 = wRec(S.examId, sk2);
      if (rec2) { rec2.shown = true; wSet(S.examId, sk2, rec2); }
      render();
      return;
    }
    if (act === "escript") { S.eShowScript = !S.eShowScript; render(); return; }
    if (act === "eplay") {
      var mm = eModel(S.examId);
      if (!mm) return;
      var src = mm.audio || ("audio/m" + String(mm.n).padStart(2, "0") + ".mp3");
      try {
        var au = new Audio(src);
        au.addEventListener("error", function () { if (mm.script) speak(mm.script); });
        au.play().catch(function () { if (mm.script) speak(mm.script); });
      } catch (err) {
        if (mm.script) speak(mm.script);
      }
      return;
    }
    if (act === "sec-para") { location.hash = "#/paragraphs"; return; }
    if (act === "cstart") {
      var uq = el.getAttribute("data-u") || "all";
      location.hash = "#/choose/q/" + uq;
      startQuiz(uq);
      return;
    }
    if (act === "cstudy") { location.hash = "#/choose/s/" + (el.getAttribute("data-u") || "all"); return; }
    if (act === "cpick") {
      var qi = parseInt(el.getAttribute("data-i"), 10);
      var qq = S.cQ[S.cIdx];
      if (!qq || S.cAnswers[qq.n] !== undefined) return;
      S.cAnswers[qq.n] = qi;
      if (qi === qq.a) {
        S.cSeen[qq.n] = true;
        cSave();
      }
      render();
      return;
    }
    if (act === "cnext") {
      if (S.cIdx < S.cQ.length - 1) { S.cIdx++; render(); window.scrollTo(0, 0); return; }
      S.cDone = true;
      var sc = quizScore();
      var prev = S.cBest[S.cUnit];
      if (!prev || sc > prev.score) { S.cBest[S.cUnit] = { score: sc, total: S.cQ.length }; cSave(); }
      render();
      return;
    }
    if (act === "cback") { location.hash = "#/choose"; return; }
    if (act === "map") { location.hash = "#/map"; S.view = "map"; render(); window.scrollTo(0, 0); return; }
    if (act === "open") { location.hash = "#/t/" + el.getAttribute("data-id") + "/1"; openTopic(el.getAttribute("data-id")); return; }
    if (act === "unit") {
      S.unit = el.getAttribute("data-unit");
      renderParagraphs();
      return;
    }
    if (act === "step") {
      var st = parseInt(el.getAttribute("data-step"), 10);
      S.step = st;
      if (S.topicId) { S.steps[S.topicId] = st; save(); }
      if (st === 3) S.showAr = false;
      if (S.topicId) location.hash = "#/t/" + S.topicId + "/" + st;
      render();
      window.scrollTo(0, 0);
      return;
    }

    if (!tp) return;

    if (act === "hint") {
      var i = parseInt(el.getAttribute("data-i"), 10);
      S.openHint = (S.openHint === i) ? null : i;
      S.used[i] = true;
      render();
      return;
    }
    if (act === "add") {
      var j = parseInt(el.getAttribute("data-i"), 10);
      if (S.built.indexOf(j) < 0) S.built.push(j);
      S.tray = S.tray.filter(function (x) { return x !== j; });
      S.checked = false;
      S.openHint = null;
      syncBuild(tp);
      render();
      return;
    }
    if (act === "addall") {
      S.built = tp.hints.map(function (_, k) { return k; });
      S.tray = [];
      S.checked = false;
      S.step = 2;
      syncBuild(tp);
      render();
      window.scrollTo(0, 0);
      return;
    }
    if (act === "tray-add") {
      var k2 = parseInt(el.getAttribute("data-i"), 10);
      if (S.built.indexOf(k2) < 0) S.built.push(k2);
      S.tray = S.tray.filter(function (x) { return x !== k2; });
      S.checked = false;
      syncBuild(tp);
      render();
      return;
    }
    if (act === "canvas-remove") {
      var p = parseInt(el.getAttribute("data-pos"), 10);
      var v = S.built.splice(p, 1)[0];
      if (v !== undefined) S.tray.push(v);
      S.checked = false;
      syncBuild(tp);
      render();
      return;
    }
    if (act === "up" || act === "down") {
      var pos = parseInt(el.getAttribute("data-pos"), 10);
      var to = act === "up" ? pos - 1 : pos + 1;
      if (to < 0 || to >= S.built.length) return;
      var tmp = S.built[pos]; S.built[pos] = S.built[to]; S.built[to] = tmp;
      S.checked = false;
      syncBuild(tp);
      render();
      return;
    }
    if (act === "check") { S.checked = true; render(); return; }
    if (act === "reveal") {
      S.built = tp.hints.map(function (_, k) { return k; });
      S.tray = [];
      S.checked = true;
      syncBuild(tp);
      render();
      return;
    }
    if (act === "togglear") { S.showAr = !S.showAr; render(); return; }
    if (act === "speak") {
      if (S.speaking && window.speechSynthesis) { window.speechSynthesis.cancel(); S.speaking = false; render(); return; }
      speak(tp.model);
      return;
    }
    if (act === "speakhint") {
      var hi = parseInt(el.getAttribute("data-i"), 10);
      speak(tp.hints[hi].s);
      return;
    }
    if (act === "speakmine") {
      var mine = (S.writing[tp.id] || "").trim();
      if (!mine) { alert("اكتب براجرافك الأول."); return; }
      speak(mine);
      return;
    }
    if (act === "manual") {
      var key = el.getAttribute("data-key");
      S.manual = S.manual || {};
      S.manual[key] = !S.manual[key];
      render();
      return;
    }
    if (act === "clear") {
      if (!confirm("تمسح براجرافك وتبدأ من جديد؟")) return;
      S.writing[tp.id] = "";
      save();
      render();
      return;
    }
    if (act === "finish") {
      var t = (S.writing[tp.id] || "").trim();
      if (words(t) < 15) { alert("اكتب على الأقل ١٥ كلمة قبل ما تحفظ."); return; }
      S.done[tp.id] = true;
      save();
      alert("تم الحفظ ✓ برافو يا بطل. تقدر ترجع للبراجراف في أي وقت.");
      location.hash = "#/paragraphs";
      return;
    }
  });

  document.addEventListener("input", function (e) {
    var el = e.target;
    if (!el || !el.getAttribute) return;
    var k = el.getAttribute("data-ek");
    if (!k) return;
    S.eAns[k] = el.value;
  });

  /* ---------- بداية ---------- */
  load();
  route();
  window.addEventListener("hashchange", route);
})();
