/* റുമ്മാൻ വഴി - the pathway. One page per age band, courses and games kept apart. */
(function () {
  var KEY = 'rumman-path-v1';
  var GKEY = 'rumman-games-v1';

  var LESSONS = [
    { s:'anju-karyangal', i:1, ic:'🏠', t:'ഇസ്ലാമിന്റെ അഞ്ച് കാര്യങ്ങൾ', l:'ശഹാദ · നമസ്കാരം · സകാത്ത് · നോമ്പ് · ഹജ്ജ്', r:[1,3] },
    { s:'allahu', i:2, ic:'🌙', t:'അല്ലാഹു ആരാണ്?', l:'ഏകനാണ്. എല്ലാം അവൻ ഉണ്ടാക്കി, അവൻ കാണുന്നു.', r:[1,3] },
    { s:'nabiyodu', i:3, ic:'🌹', t:'നമ്മുടെ പ്രവാചകൻ', l:'മുഹമ്മദ് നബി ﷺ: ബാല്യം, സത്യസന്ധത, ആദ്യ വഹ്യ്.', r:[1,3] },
    { s:'quran', i:4, ic:'📖', t:'ഖുർആൻ', l:'എന്താണ്, എങ്ങനെ വന്നു, എങ്ങനെ കൈകാര്യം ചെയ്യണം.', r:[4,8] },
    { s:'namaskaram', i:5, ic:'🧎', t:'നമസ്കാരം', l:'വുദൂ, ഖിബ്ല, നിയ്യത്ത്, റുകൂഅ്, സുജൂദ്.', r:[4,8] },
    { s:'arabi', i:6, ic:'🔤', t:'അറബി അക്ഷരങ്ങൾ', l:'വലത്തുനിന്ന് ഇടത്തോട്ട്, അക്ഷരങ്ങൾ, ചെറിയ സ്വരങ്ങൾ.', r:[4,8] },
    { s:'wudu', i:7, ic:'💧', t:'വുദൂ ചെയ്യാം', l:'ഏത് വെള്ളം, ഏത് ക്രമം, എത്ര തവണ.', r:[6,14] },
    { s:'nomb', i:8, ic:'🌙', t:'നോമ്പ്', l:'എന്തിന് നോമ്പ്, റമളാൻ, ഈദ്.', r:[6,14] },
    { s:'swabhavam', i:9, ic:'😊', t:'നല്ല സ്വഭാവം', l:'സത്യം, വാക്ക് പാലിക്കൽ, മാതാപിതാക്കളെ സഹായിക്കൽ.', r:[4,8] },
    { s:'dua', i:10, ic:'🤲', t:'എന്റെ ദുആകൾ', l:'ദിവസത്തിലെ ചെറിയ ദുആകൾ.', r:[4,8] },
    { s:'kalima', i:11, ic:'☝️', t:'കലിമകൾ', l:'ഏറ്റവും ചെറിയ വാക്കുകളിൽ ഈമാൻ.', r:[6,14] },
    { s:'masjid', i:12, ic:'🕌', t:'പള്ളിയിലെ അദബ്', l:'പള്ളിയിൽ എങ്ങനെ നിൽക്കണം, എന്ത് പറയണം.', r:[6,14] },
    { s:'mathapithakkal', i:13, ic:'❤️', t:'ഉമ്മയും ഉപ്പയും', l:'അവരോട് എങ്ങനെ പെരുമാറണം.', r:[1,8] },
    { s:'nooh', i:14, ic:'🚢', t:'നൂഹ് നബി (അ)യുടെ കഥ', l:'കപ്പൽ, മഴ, കാത്തിരിപ്പ്.', r:[4,8] }
  ];

  /* youngest age each game works for, from the games desk */
  var GAMES = [
    { id:1, t:'അക്ഷരം വരയ്ക്കാം', em:'✍️', min:4 },
    { id:2, t:'കലിമ ചേർക്കാം', em:'🧩', min:6 },
    { id:3, t:'പള്ളിയിലെ അദബ്', em:'🕌', min:5 },
    { id:4, t:'ഏതു ദുആ?', em:'🚪', min:5 },
    { id:5, t:'നോമ്പിന്റെ ദിവസം', em:'🌙', min:5 },
    { id:6, t:'വുദൂ ക്രമം', em:'💧', min:6 },
    { id:7, t:'നമസ്കാരം', em:'🧎', min:6 },
    { id:8, t:'അറബി അക്കങ്ങൾ', em:'١٢٣', min:4 },
    { id:9, t:'ഹിജ്റ മാസങ്ങൾ', em:'🗓️', min:7 },
    { id:10, t:'ആഴ്ചയിലെ ദിവസങ്ങൾ', em:'📅', min:6 },
    { id:11, t:'ഇസ്ലാമിന്റെ അഞ്ചു തൂണുകൾ', em:'🕋', min:7 },
    { id:12, t:'ഈമാനിന്റെ ആറു കാര്യങ്ങൾ', em:'⭐', min:7 },
    { id:13, t:'ചെറിയ സൂറകൾ', em:'📖', min:6 },
    { id:14, t:'നല്ല സ്വഭാവം', em:'😊', min:5 },
    { id:15, t:'ദുആയുടെ നേരം', em:'🤲', min:5 }
  ];

  var BANDS = [ {id:'3-4',a:3,b:4}, {id:'5-6',a:5,b:6}, {id:'7-8',a:7,b:8}, {id:'9-10',a:9,b:10}, {id:'11-12',a:11,b:12} ];

  function loadAll() { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } }
  function saveAll(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }
  function bandState(all, id) {
    all.bands = all.bands || {};
    var b = all.bands[id] || (all.bands[id] = { nodes:{}, units:{}, streak:{ last:'', days:0, goalDay:'', starsToday:0 } });
    b.nodes = b.nodes || {}; b.units = b.units || {};
    b.streak = b.streak || { last:'', days:0, goalDay:'', starsToday:0 };
    return b;
  }
  function today() { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth()+1) + '-' + d.getDate(); }
  function nodeOf(b, s) { return b.nodes[s] || (b.nodes[s] = { read:0, done:0, home:0 }); }
  function starsOf(n) { return (n.read?1:0) + (n.done?1:0); }

  function bandInfo(id) { for (var k=0;k<BANDS.length;k++) if (BANDS[k].id===id) return BANDS[k]; return BANDS[1]; }
  function lessonsFor(band) {
    var out = [];
    for (var k=0;k<LESSONS.length;k++) { var L=LESSONS[k]; if (L.r[0] <= band.b && L.r[1] >= band.a) out.push(L); }
    return out;
  }
  function gamesFor(band) {
    var out = [];
    for (var k=0;k<GAMES.length;k++) if (GAMES[k].min <= band.b) out.push(GAMES[k]);
    return out;
  }
  function unitsFor(list) {
    var units = [], size = 3;
    for (var i=0;i<list.length;i+=size) units.push(list.slice(i, i+size));
    return units;
  }

  var starSVG = function (on) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3-5.8 3 1.1-6.5L2.6 9.4l6.5-.9z" fill="' + (on ? '#e9b44c' : '#efe0cd') + '" stroke="' + (on ? '#c98f1e' : '#dcc9b2') + '" stroke-width="1.2"/></svg>';
  };
  var starRow = function (n, total) {
    var h = ''; for (var i=0;i<(total||2);i++) h += starSVG(i < n); return h;
  };

  function gamesState() { try { return JSON.parse(localStorage.getItem(GKEY) || '{}') || {}; } catch (e) { return {}; } }
  function gameStars(gs, id) {
    var n = 0;
    if (gs.learn && gs.learn[id]) n++;
    if (gs.play && gs.play[id]) n++;
    if (gs.home && gs.home[id]) n++;
    return n;
  }

  function award(bandId, slug, kind, amount) {
    var all = loadAll(), b = bandState(all, bandId), n = nodeOf(b, slug);
    if (kind && n[kind]) return;              /* already earned */
    if (kind) n[kind] = 1;
    var add = amount == null ? (kind ? 1 : 0) : amount;
    var t = today();
    if (b.streak.goalDay !== t) { b.streak.goalDay = t; b.streak.starsToday = 0; }
    b.streak.starsToday += add;
    if (b.streak.starsToday >= 3) {
      if (b.streak.last !== t) {
        var y = new Date(); y.setDate(y.getDate() - 1);
        var yk = y.getFullYear() + '-' + (y.getMonth()+1) + '-' + y.getDate();
        b.streak.days = (b.streak.last === yk) ? (b.streak.days + 1) : 1;
        b.streak.last = t;
      }
    }
    saveAll(all);
  }

  function pathURL(bandId) { return '/path/' + bandId + '/'; }
  function lessonURL(bandId, L, courseId) { return '/lessons/' + L.s + '/?b=' + bandId + '&n=' + L.s + (courseId ? '&c=' + encodeURIComponent(courseId) : ''); }

  /* ---------- page ---------- */
  var body = document.body;
  var MODE = body.getAttribute('data-mode') || 'band';      /* 'band' = the age path, 'courses' = the subject courses */
  var bandId = body.getAttribute('data-band') || '5-6';
  var band = bandInfo(bandId);
  var root = document.getElementById('path-root');
  var qs = new URLSearchParams(location.search);

  var BLOCK_SIZE = 10, PASS_MARK = 8;

  var all = loadAll();
  all.lessons = all.lessons || {};     /* one counter per lesson, shared by the age path and the courses */
  all.exams = all.exams || {};
  var b = bandState(all, bandId);
  saveAll(all);

  /* A lesson is the same lesson wherever it is reached from, so its progress is keyed by the
     lesson, not by the page it was opened from. */
  function pageExists(slug) {
    if (!slug) return false;
    for (var k=0;k<LESSONS.length;k++) if (LESSONS[k].s === slug) return true;
    return false;
  }
  function keyOf(L) {
    if (L.slug && pageExists(L.slug)) return L.slug;
    if (pageExists(L.s)) return L.s;
    return 'l' + String(L.t || L.s || '').replace(/[\s\u200b\u200c\u200d.,:;!?'"()\[\]\-–—_/]+/g, '');
  }
  function prog(L) { var k = keyOf(L); return all.lessons[k] || (all.lessons[k] = { read:0, done:0 }); }
  function pstars(L) { var n = prog(L); return (n.read ? 1 : 0) + (n.done ? 1 : 0); }
  function bumpStreak() {
    var t = today();
    if (b.streak.goalDay !== t) { b.streak.goalDay = t; b.streak.starsToday = 0; }
    b.streak.starsToday += 1;
    if (b.streak.starsToday >= 3 && b.streak.last !== t) {
      var y = new Date(); y.setDate(y.getDate() - 1);
      var yk = y.getFullYear() + '-' + (y.getMonth() + 1) + '-' + y.getDate();
      b.streak.days = (b.streak.last === yk) ? (b.streak.days + 1) : 1;
      b.streak.last = t;
    }
  }
  function markRead(L) { var n = prog(L); if (!n.read) { n.read = 1; saveAll(all); } }
  function markDone(L) { var n = prog(L); n.read = 1; if (!n.done) { n.done = 1; bumpStreak(); countCompletion(); } saveAll(all); }

  /* ---------- ten lessons a day ----------
     Only finishing counts, not opening. The count is kept per calendar day in the child's own
     timezone, and never cleared, so moving the clock forward and back does not hand out a fresh ten. */
  var DAILY_CAP = 10;
  all.cap = all.cap || { byDate:{} };
  function dayKey(d) { d = d || new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  function doneToday() { return all.cap.byDate[dayKey()] || 0; }
  function capReached() { return doneToday() >= DAILY_CAP; }
  function countCompletion() { var k = dayKey(); all.cap.byDate[k] = (all.cap.byDate[k] || 0) + 1; }
  function msToMidnight() {
    var n = new Date();
    var m = new Date(n.getFullYear(), n.getMonth(), n.getDate() + 1, 0, 0, 0, 0);
    return Math.max(0, m.getTime() - n.getTime());
  }
  function waitText() {
    var ms = msToMidnight(), mins = Math.floor(ms / 60000), h = Math.floor(mins / 60), m = mins % 60;
    return (h ? h + ' മണിക്കൂർ ' : '') + m + ' മിനിറ്റ്';
  }
  function capBanner() {
    return '<div class="capwait" id="capwait"><b>ഇന്നത്തെ പത്ത് പാഠം കഴിഞ്ഞു</b>' +
      '<span>നാളെ വരെ കാത്തിരിക്കൂ · ബാക്കി <i id="capleft">' + waitText() + '</i></span></div>';
  }

  /* a ladder lesson has a page when the desk has sent its body, or when its slug
     matches one of the older topic pages */
  var BODIES = {};                       /* band -> { 'b1l5': lesson }, filled by loadBandLadder */
  var EXAMS = {};                        /* band -> [{ block, exam }]: the desk's paper for each block */
  function bodyOf(L) { var m = BODIES[bandId]; return (L && m && m[L.s]) ? m[L.s] : null; }
  function hasPage(L) {
    if (!L) return false;
    return !!bodyOf(L) || pageExists(L.slug) || pageExists(L.s);
  }

  /* ---------- data ---------- */
  function normLesson(it, bi, li) {
    if (typeof it === 'string') it = { t: it };
    it = it || {};
    return { s: it.slug || it.s || ('b' + (bi + 1) + 'l' + (li + 1)), n: it.n || (bi * BLOCK_SIZE + li + 1), t: it.t || it.title || '', ic: it.ic || '', l: it.l || '', slug: it.slug || it.s || null };
  }
  function normBlocks(raw) {
    var out = [], total = (raw && raw.length) || 0;
    for (var i=0;i<total;i++) {
      var blk = raw[i];
      if (!blk || !blk.lessons || !blk.lessons.length) continue;
      var ls = [];
      for (var j=0;j<blk.lessons.length;j++) ls.push(normLesson(blk.lessons[j], i, j));
      var exam = blk.exam || null;
      if (typeof exam === 'string') exam = { title: blk.title ? (blk.title + ' പരീക്ഷ') : ('ബ്ലോക്ക് ' + (i + 1) + ' പരീക്ഷ'), brief: exam, questions: [] };
      out.push({ n:i+1, title: blk.title || ('ബ്ലോക്ക് ' + (i + 1)), lessons: ls, exam: exam });
    }
    return out;
  }
  function blocksFromLessons() {
    var list = lessonsFor(band), out = [], n = Math.max(1, Math.ceil(list.length / BLOCK_SIZE));
    for (var i=0;i<n;i++) out.push({ n:i+1, title:'ബ്ലോക്ക് ' + (i + 1), lessons:list.slice(i*BLOCK_SIZE, (i+1)*BLOCK_SIZE), exam:null });
    return out;
  }

  /* ---------- gates ---------- */
  function blockHasPages(blocks, bi) {
    var blk = blocks[bi];
    if (!blk) return false;
    for (var i=0;i<blk.lessons.length;i++) if (hasPage(blk.lessons[i])) return true;
    return false;
  }
  function anyPages(blocks) {
    for (var i=0;i<blocks.length;i++) if (blockHasPages(blocks, i)) return true;
    return false;
  }
  function examOf(blocks, bi) { return (blocks[bi] && blocks[bi].exam) || null; }
  function examKey(scope, bi) { return scope + ':b' + (bi + 1); }
  function examResult(scope, bi) { return all.exams[examKey(scope, bi)] || null; }
  function examAvailable(blocks, bi) {
    var e = examOf(blocks, bi);
    return !!(e && ((e.questions && e.questions.length) || e.brief));
  }
  function examPassed(scope, bi) { var r = examResult(scope, bi); return !!(r && r.passed); }

  function allRead(blocks, bi) {
    var blk = blocks[bi], n = 0;
    if (!blk) return false;
    for (var j=0;j<blk.lessons.length;j++) if (hasPage(blk.lessons[j])) { n++; if (!prog(blk.lessons[j]).read) return false; }
    return n > 0;
  }
  function allDone(blocks, bi) {
    var blk = blocks[bi], n = 0;
    if (!blk) return false;
    for (var j=0;j<blk.lessons.length;j++) if (hasPage(blk.lessons[j])) { n++; if (!prog(blk.lessons[j]).done) return false; }
    return n > 0;
  }
  function examUnlocked(blocks, scope, bi) { return examAvailable(blocks, bi) && allDone(blocks, bi); }

  /* a lesson opens the next the moment it is opened; an exam needs its ten lessons finished */
  function lessonOpen(blocks, scope, bi, li) {
    if (capReached()) return prog(blocks[bi].lessons[li]).read ? true : false;   /* today's ten are done */
    if (bi === 0 && li === 0) return true;
    for (var k=0;k<bi;k++) {
      if (!allRead(blocks, k)) return false;
      if (examAvailable(blocks, k) && !examPassed(scope, k)) return false;
    }
    var blk = blocks[bi];
    if (!blk || li >= blk.lessons.length) return false;
    for (var i=0;i<li;i++) if (hasPage(blk.lessons[i]) && !prog(blk.lessons[i]).read) return false;
    return true;
  }

  function firstUnfinishedBlock(blocks) {
    for (var bi=0;bi<blocks.length;bi++) for (var i=0;i<blocks[bi].lessons.length;i++) {
      var L = blocks[bi].lessons[i];
      if (hasPage(L) && !prog(L).done) return bi;
    }
    return 0;
  }

  function nextThing(blocks, scope) {
    if (capReached()) return { kind:'cap' };
    for (var bi=0;bi<blocks.length;bi++) {
      var blk = blocks[bi];
      for (var i=0;i<blk.lessons.length;i++) {
        var L = blk.lessons[i];
        if (!hasPage(L)) continue;
        var n = prog(L);
        if (!n.done) return { kind:'lesson', block:bi, L:L, started: !!n.read };
      }
      if (examAvailable(blocks, bi) && !examPassed(scope, bi) && allDone(blocks, bi)) return { kind:'exam', block:bi };
    }
    return { kind:'done' };
  }

  function blockScore(blocks, bi) {
    var got = 0;
    for (var i=0;i<blocks[bi].lessons.length;i++) got += pstars(blocks[bi].lessons[i]);
    return { got:got, tot:blocks[bi].lessons.length * 2 };
  }
  function pathProgress(blocks) {
    var got = 0, tot = 0, done = 0, lessons = 0;
    for (var bi=0;bi<blocks.length;bi++) for (var i=0;i<blocks[bi].lessons.length;i++) {
      var L = blocks[bi].lessons[i]; lessons++;
      if (!hasPage(L)) continue;
      tot += 2; got += pstars(L); if (prog(L).done) done++;
    }
    return { got:got, tot:tot, done:done, lessons:lessons };
  }

  /* ---------- chrome ---------- */
  function statsBar() {
    var streak = b.streak, t = today();
    if (streak.goalDay !== t) { streak.goalDay = t; streak.starsToday = 0; saveAll(all); }
    var pct = Math.min(100, Math.round((streak.starsToday / 3) * 100));
    return '<div class="p-stats">' +
      '<div class="pill"><b>🔥 ' + (streak.days || 0) + '</b><span>തുടർച്ച</span></div>' +
      '<div class="pill"><b>⭐ ' + (streak.starsToday || 0) + ' / 3</b><span>ഇന്നത്തെ ലക്ഷ്യം</span></div>' +
      '</div><div class="p-goal"><i style="width:' + pct + '%"></i></div>';
  }
  function continueBtn(label, sub, href) {
    return '<a class="p-continue" href="' + href + '"><b class="lbl">' + label + '</b><span class="sub">' + sub + '</span></a>';
  }
  function gamesSection() {
    var gl = gamesFor(band), gs = gamesState(), h = '';
    h += '<div class="games-sec" id="games"><h2>🎮 കളികൾ</h2><p class="hint">' +
      (gl.length ? 'പാഠങ്ങൾ കഴിഞ്ഞാൽ ഇവിടെ കളിക്കാം. ' + gl.length + ' കളി.' : 'ഈ പ്രായത്തിന് ഇപ്പോൾ കളി ഇല്ല. പാഠങ്ങൾ കഴിഞ്ഞാൽ പുതിയത് വരും.') + '</p>';
    if (gl.length) {
      for (var g=0;g<gl.length;g++) {
        var G = gl[g], gst = gameStars(gs, G.id);
        h += '<a class="gcard" href="/games/five/#/g' + G.id + '"><span class="em">' + G.em + '</span>' +
          '<span><b>' + G.t + '</b><small>' + (gst ? 'നക്ഷത്രം ' + gst + ' / 3' : 'ഇനിയും കളിച്ചിട്ടില്ല') + '</small></span>' +
          '<span class="st">' + starRow(gst) + '</span></a>';
      }
    } else h += '<div class="gempty">ഈ പ്രായത്തിന് ഒരു കളിയും ഇപ്പോൾ ഇല്ല. പാഠങ്ങൾ കഴിഞ്ഞോളൂ.</div>';
    return h + '</div>';
  }

  /* ---------- the path itself ---------- */
  var openBlock = -1;
  var view = null;      /* {blocks, scope, backHref, backLabel, title} */

  function nodeRow(blocks, scope, bi, li) {
    var L = blocks[bi].lessons[li];
    if (!hasPage(L)) {
      return '<li><div class="node soon"><span class="ic num">' + (li + 1) + '</span><span class="tx"><b>' + L.t + '</b></span></div></li>';
    }
    var n = prog(L), open = lessonOpen(blocks, scope, bi, li), st = pstars(L), nx = nextThing(blocks, scope);
    var isNow = open && !n.done && nx.kind === 'lesson' && nx.L.s === L.s;
    var tomorrow = capReached() && !n.read;
    var cls = 'node' + (open ? '' : (tomorrow ? ' tomorrow' : ' locked')) + (n.done ? ' done' : '') + (isNow ? ' now' : '');
    if (tomorrow) {
      return '<li><div class="' + cls + '" aria-disabled="true"><span class="ic">' + (L.ic || '📖') + '</span>' +
        '<span class="tx"><b>' + L.t + '</b><small>' + (L.l || '') + '</small></span>' +
        '<span class="st"><span class="tag tomorrow">നാളെ</span></span></div></li>';
    }
    var inner = '<span class="ic">' + (open ? (L.ic || '📖') : '🔒') + '</span>' +
      '<span class="tx"><b>' + L.t + '</b><small>' + (L.l || '') + '</small></span>' +
      '<span class="st">' + (open ? starRow(st) : '') + '</span>' + (isNow ? '<span class="here">ഇവിടെ</span>' : '');
    return '<li>' + (open ? '<a class="' + cls + '" href="' + lessonHref(L) + '">' + inner + '</a>'
                         : '<div class="' + cls + '" aria-disabled="true">' + inner + '</div>') + '</li>';
  }

  function examRow(blocks, scope, bi) {
    var e = examOf(blocks, bi);
    if (!e) return '';                      /* a course with no exam line shows no exam node at all */
    var res = examResult(scope, bi);
    var label = (e && e.title) || ('ബ്ലോക്ക് ' + (bi + 1) + ' പരീക്ഷ');
    var pass = (e && e.pass) || PASS_MARK;
    var base = viewHref();
    var isPaper = !(e && e.questions && e.questions.length) && !!(e && e.brief);
    if (!examAvailable(blocks, bi)) {
      return '<li class="exli"><div class="node exam coming"><span class="ic">📝</span><span class="tx"><b>' + label + '</b><small>ഇനി വരും</small></span><span class="tag">പരീക്ഷ</span></div></li>';
    }
    if (examPassed(scope, bi)) {
      var passedSub = isPaper ? 'കഴിഞ്ഞു' : ('കഴിഞ്ഞു · ' + (res.best || 0) + '/' + e.questions.length);
      return '<li class="exli"><a class="node exam passed" href="' + base + '&result=' + (bi + 1) + '"><span class="ic">✅</span><span class="tx"><b>' + label + '</b><small>' + passedSub + '</small></span><span class="tag">പരീക്ഷ</span></a></li>';
    }
    if (capReached() && !examPassed(scope, bi)) {
      return '<li class="exli"><div class="node exam locked"><span class="ic">📝</span><span class="tx"><b>' + label + '</b><small>നാളെ തുറക്കും</small></span><span class="tag">പരീക്ഷ</span></div></li>';
    }
    if (!examUnlocked(blocks, scope, bi)) {
      return '<li class="exli"><div class="node exam locked"><span class="ic">🔒</span><span class="tx"><b>' + label + '</b><small>പത്തു പാഠവും കഴിഞ്ഞാൽ</small></span><span class="tag">പരീക്ഷ</span></div></li>';
    }
    var readySub = isPaper ? 'തുടങ്ങാം · മുതിർന്നയാൾ ചോദിക്കും' : ('തുടങ്ങാം · ' + pass + '/' + e.questions.length + ' വേണം');
    return '<li class="exli"><a class="node exam ready" href="' + base + '&exam=' + (bi + 1) + '"><span class="ic">📝</span><span class="tx"><b>' + label + '</b><small>' + readySub + '</small></span><span class="tag">പരീക്ഷ</span></a></li>';
  }

  function renderPath() {
    var blocks = view.blocks, scope = view.scope, nx = nextThing(blocks, scope);
    var label = 'തുടങ്ങൂ', sub = 'ആദ്യ പാഠം', href = '#';
    if (nx.kind === 'cap') { label = 'നാളെ'; sub = 'ഇന്നത്തെ പത്ത് പാഠം കഴിഞ്ഞു'; href = '#capwait'; }
    else if (nx.kind === 'lesson') { label = nx.started ? 'തുടരൂ' : 'അടുത്തത്'; sub = nx.L.t; href = lessonHref(nx.L); }
    else if (nx.kind === 'exam') { label = 'പരീക്ഷ'; sub = (examOf(blocks, nx.block) && examOf(blocks, nx.block).title) || 'ബ്ലോക്ക് പരീക്ഷ'; href = viewHref() + '&exam=' + (nx.block + 1); }
    else if (anyPages(blocks)) { label = 'കഴിഞ്ഞു'; sub = 'എല്ലാ പാഠവും കഴിഞ്ഞു'; href = '#games'; }
    else { label = 'ഇനി വരും'; sub = 'പാഠങ്ങൾ തയ്യാറാകുന്നു'; href = '#games'; }

    var h = '';
    if (view.head) h += view.head;
    h += continueBtn(label, sub, href);
    if (capReached()) h += capBanner();

    var cur = (nx.kind === 'lesson' || nx.kind === 'exam') ? nx.block : (nx.kind === 'cap' ? firstUnfinishedBlock(blocks) : 0);
    for (var bi=0;bi<blocks.length;bi++) {
      var blk = blocks[bi], sc = blockScore(blocks, bi);
      var open = (openBlock === -2) ? false : ((openBlock >= 0) ? openBlock === bi : bi === cur);
      var mark = examPassed(scope, bi) ? '✅' : (blockHasPages(blocks, bi) ? (open ? '▾' : '▸') : '·');
      h += '<div class="blk' + (open ? ' open' : '') + '">' +
        '<button class="blk-h" type="button" data-blk="' + bi + '" aria-expanded="' + (open ? 'true' : 'false') + '">' +
        '<span class="bn">' + (bi + 1) + '</span><span class="bt">' + blk.title + '</span>' +
        '<span class="bs">' + (blockHasPages(blocks, bi) ? starSVG(sc.got > 0) + ' ' + sc.got + ' / ' + sc.tot : 'ഇനി വരും') + '</span>' +
        '<span class="bm">' + mark + '</span></button>';
      if (open) {
        h += '<ul class="path">';
        if (!blockHasPages(blocks, bi)) h += '<li class="soonnote">പാഠങ്ങൾ ഇനി തയ്യാറാകുന്നു</li>';
        for (var i=0;i<blk.lessons.length;i++) h += nodeRow(blocks, scope, bi, i);
        h += examRow(blocks, scope, bi) + '</ul>';
      }
      h += '</div>';
    }
    if (MODE === 'band') h += gamesSection();     /* games stay on the age page, never on a course */
    root.innerHTML = h;
  }

  function jumpToPlace() {
    var el = root.querySelector('.node.now') || root.querySelector('.blk.open');
    if (!el || !el.scrollIntoView) return;
    var r = el.getBoundingClientRect();
    if (r.top > 0 && r.bottom < window.innerHeight * 0.8) return;
    try { el.scrollIntoView({ block:'center' }); } catch (e) { el.scrollIntoView(); }
  }

  function viewHref() { return view.href; }
  function lessonHref(L) {
    if (bodyOf(L)) return '/lessons/lesson/?b=' + bandId + '&i=' + L.n + '&n=' + encodeURIComponent(keyOf(L)) + '&from=' + encodeURIComponent(view.href);
    var slug = (L.slug && pageExists(L.slug)) ? L.slug : L.s;
    return '/lessons/' + slug + '/?b=' + (L.band || bandId) + '&n=' + slug + '&from=' + encodeURIComponent(view.href);
  }

  /* ---------- exam runner ---------- */
  var ex = null;
  function startExam(bi) {
    var blocks = view.blocks;
    if (!examAvailable(blocks, bi) || !examUnlocked(blocks, view.scope, bi)) { renderPath(); return; }
    var e = examOf(blocks, bi);
    if (!e.questions || !e.questions.length) { renderPaper(bi); return; }
    ex = { bi:bi, i:0, right:0, wrong:[] };
    renderQuestion();
  }

  /* A block whose exam the desk wrote as a paper, not as tick-box questions: the
     grown-up asks it, the child answers, and the block is marked done here. */
  function renderPaper(bi) {
    var e = examOf(view.blocks, bi), blk = view.blocks[bi];
    root.innerHTML = '<div class="ex">' +
      '<div class="ex-top"><a href="' + viewHref() + '" class="ex-x">✕</a>' +
      '<span class="ex-name">' + (e.title || 'പരീക്ഷ') + '</span></div>' +
      '<div class="paper"><p class="paper-h">' + (blk.title || '') + '</p>' +
      '<p class="paper-b">' + e.brief + '</p></div>' +
      '<p class="paper-note">ഈ ചോദ്യങ്ങൾ കുട്ടിയോട് നേരിട്ട് ചോദിക്കൂ. കുട്ടി ചെയ്താൽ താഴെ അമർത്തൂ.</p>' +
      '<button type="button" class="p-continue" id="paper-ok"><b class="lbl">കുട്ടി ചെയ്തു ✅</b>' +
      '<span class="sub">ഈ ബ്ലോക്ക് പൂർത്തിയാകും</span></button>' +
      '<p style="text-align:center;margin-top:.9rem"><a href="' + viewHref() + '" style="color:#0b5a43;font-weight:800">← ' + (view.backLabel || 'എന്റെ വഴി') + '</a></p></div>';
    var ok = document.getElementById('paper-ok');
    if (ok) ok.onclick = function () { passPaper(bi); };
    window.scrollTo(0, 0);
  }
  function passPaper(bi) {
    var k = examKey(view.scope, bi), prev = all.exams[k] || { tries:0 };
    all.exams[k] = { best:1, tries:(prev.tries || 0) + 1, passed:true,
                     last:{ paper:true, passed:true, score:0, total:0, pass:0, wrong:[] } };
    saveAll(all);
    location.replace(viewHref() + '&result=' + (bi + 1));
  }
  function renderQuestion() {
    var e = examOf(view.blocks, ex.bi), q = e.questions[ex.i], n = e.questions.length;
    root.innerHTML = '<div class="ex">' +
      '<div class="ex-top"><a href="' + viewHref() + '" class="ex-x">✕</a>' +
      '<span class="ex-prog">' + (ex.i + 1) + ' / ' + n + '</span>' +
      '<span class="ex-name">' + (e.title || 'പരീക്ഷ') + '</span></div>' +
      '<div class="ex-bar"><i style="width:' + Math.round((ex.i / n) * 100) + '%"></i></div>' +
      '<div class="ex-q"><b>' + q.q + '</b></div><div class="ex-opts">' +
      (function () { var s = ''; for (var k=0;k<q.options.length;k++) s += '<button type="button" class="ex-opt" data-opt="' + k + '">' + q.options[k] + '</button>'; return s; })() +
      '</div></div>';
  }
  function answerExam(k) {
    var e = examOf(view.blocks, ex.bi), q = e.questions[ex.i];
    if (k === q.answer) ex.right++;
    else if (q.lesson && ex.wrong.indexOf(q.lesson) < 0) ex.wrong.push(q.lesson);
    ex.i++;
    if (ex.i < e.questions.length) renderQuestion(); else finishExam();
  }
  function finishExam() {
    var e = examOf(view.blocks, ex.bi), total = e.questions.length, pass = e.pass || PASS_MARK;
    var passed = ex.right >= pass, k = examKey(view.scope, ex.bi);
    var prev = all.exams[k] || { best:0, tries:0, passed:false };
    all.exams[k] = { best: Math.max(prev.best || 0, ex.right), tries: (prev.tries || 0) + 1, passed: !!(prev.passed || passed),
                     last: { score: ex.right, total: total, pass: pass, passed: passed, wrong: ex.wrong.slice(0) } };
    saveAll(all);
    location.replace(viewHref() + '&result=' + (ex.bi + 1));
  }
  function renderResult(bi) {
    var blocks = view.blocks, r = examResult(view.scope, bi);
    if (!r || !r.last) { renderPath(); return; }
    var right = r.last.score, total = r.last.total, pass = r.last.pass || PASS_MARK, passed = !!r.passed, wrong = r.last.wrong || [];
    var titles = [];
    for (var i=0;i<wrong.length;i++) for (var j=0;j<blocks[bi].lessons.length;j++) if (blocks[bi].lessons[j].s === wrong[i] || keyOf(blocks[bi].lessons[j]) === wrong[i]) titles.push(blocks[bi].lessons[j]);
    var paper = !!(r.last && r.last.paper);
    var h = '<div class="res' + (passed ? ' ok' : ' no') + '">' +
      '<div class="res-em">' + (passed ? '🎉' : '💪') + '</div>' +
      '<div class="res-big">' + (passed ? 'പരീക്ഷ കഴിഞ്ഞു!' : 'ഇനിയും ഒന്ന്') + '</div>' +
      (paper ? '' : '<div class="res-score">' + right + ' / ' + total + '</div>') +
      '<p class="res-line">' + (passed ? 'ഈ ബ്ലോക്ക് പൂർത്തിയായി. അടുത്ത ബ്ലോക്ക് തുറന്നു.' : 'കഴിയാൻ ' + pass + ' ശരി വേണം. താഴെയുള്ള പാഠങ്ങൾ ഒന്നുകൂടി നോക്കൂ, വീണ്ടും ശ്രമിക്കാം.') + '</p>';
    if (!passed && titles.length) {
      h += '<div class="res-rev"><b>ഇത് വീണ്ടും വായിക്കൂ</b><ul>';
      for (var t=0;t<titles.length;t++) h += '<li><a href="' + lessonHref(titles[t]) + '">' + titles[t].t + '</a></li>';
      h += '</ul></div>';
    }
    if (!paper) h += '<a class="btn" href="' + viewHref() + '&exam=' + (bi + 1) + '">' + (passed ? 'ഒന്നുകൂടി' : 'വീണ്ടും ശ്രമിക്കാം') + '</a>';
      '<p style="margin-top:1rem"><a href="' + viewHref() + '" style="color:#0b5a43;font-weight:800">← ' + (view.backLabel || 'എന്റെ വഴി') + '</a></p></div>';
    root.innerHTML = h;
    window.scrollTo(0, 0);
  }

  /* ---------- lesson finished ---------- */
  function finishScreen(slug) {
    var L = null;
    for (var k=0;k<LESSONS.length;k++) if (LESSONS[k].s === slug) L = LESSONS[k];
    if (!L) for (var bi0=0;bi0<view.blocks.length;bi0++) for (var i0=0;i0<view.blocks[bi0].lessons.length;i0++) if (view.blocks[bi0].lessons[i0].s === slug) L = view.blocks[bi0].lessons[i0];
    if (!L) { location.replace(viewHref()); return; }
    markDone(L);
    var nx = nextThing(view.blocks, view.scope);
    var nextLabel = nx.kind === 'lesson' ? nx.L.t : (nx.kind === 'exam' ? 'ബ്ലോക്ക് പരീക്ഷ' : 'കളികൾ');
    var nextHref = nx.kind === 'lesson' ? lessonHref(nx.L) : (nx.kind === 'exam' ? viewHref() + '&exam=' + (nx.block + 1) : '#games');
    var st = pstars(L);
    root.innerHTML = '<div class="finish">' +
      '<div style="font-size:3rem;line-height:1">🎉</div><div class="big">പാഠം കഴിഞ്ഞു!</div>' +
      '<div class="starline">' + starRow(st) + '</div>' +
      '<p style="color:#5d6d66;margin:.2rem 0 0">' + (st >= 2 ? 'രണ്ടു നക്ഷത്രം! പാഠം നന്നായി കഴിഞ്ഞു.' : 'ഒരു നക്ഷത്രം. പാഠം മുഴുവൻ വായിച്ചാൽ അടുത്തതും.') + '</p>' +
      '<div class="learned"><b>ഇതിൽ പഠിച്ചത്</b>' + (L.l || '') + '</div>' +
      '<div class="next">അടുത്തത്: ' + nextLabel + '</div>' +
      '<a class="btn" href="' + nextHref + '">തുടരാം →</a>' +
      '<p style="margin-top:1rem"><a href="' + viewHref() + '" style="color:#0b5a43;font-weight:800">← ' + (view.backLabel || 'എന്റെ വഴി') + '</a></p></div>';
  }

  /* ---------- the age path ---------- */
  function setBandView() {
    view = {
      blocks: blocksFromLessons(),
      scope: 'band:' + bandId,
      href: pathURL(bandId),
      backLabel: 'എന്റെ വഴി',
      head: statsBar() + '<div class="p-sec"><h2>📚 പാഠങ്ങൾ</h2>' +
        '<p class="hint">ഒന്നിനു ശേഷം ഒന്ന്. ഓരോ പാഠവും തുറന്നാൽ അടുത്തത് തുറക്കും.</p>'
    };
  }
  function loadBandLadder(done) {
    if (!window.fetch) return;
    /* the bodies travel beside the ladder; a band without them keeps its dashed rows */
    fetch('/assets/ladder/' + bandId + '-lessons.json', { cache:'force-cache' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (b) {
        if (b && b.lessons) {
          var m = {};
          for (var i=0;i<b.lessons.length;i++) {
            var L = b.lessons[i];
            m['b' + L.block + 'l' + L.ln] = L;
          }
          BODIES[bandId] = m;
          EXAMS[bandId] = b.exams || null;
        }
      })['catch'](function () {})
      .then(function () {
        fetch('/assets/ladder/' + bandId + '.json', { cache:'force-cache' }).then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) {
        if (!j) return;
        var blocks = normBlocks(j.blocks);
        /* the desk's lesson file is the newer word: where a title differs from the
           ladder, the lesson file wins, so the row and the lesson say the same thing */
        if (BODIES[bandId]) {
          for (var bi=0;bi<blocks.length;bi++) for (var li=0;li<blocks[bi].lessons.length;li++) {
            var BB = BODIES[bandId]['b' + (bi + 1) + 'l' + (li + 1)];
            if (BB && BB.title) blocks[bi].lessons[li].t = BB.title;
          }
        }
        /* the exam paper is the desk's too, so a block is examined on the words it taught */
        if (EXAMS[bandId]) for (var ei=0;ei<EXAMS[bandId].length;ei++) {
          var E = EXAMS[bandId][ei], blk = blocks[E.block - 1];
          if (!blk || !E.exam) continue;
          blk.exam = blk.exam || { title:(blk.title || ('ബ്ലോക്ക് ' + E.block)) + ' പരീക്ഷ', questions:[] };
          blk.exam.brief = E.exam;
        }
        var has = false;
        for (var i=0;i<blocks.length;i++) if (blocks[i].lessons.length) has = true;
        if (!has) return;
        view.blocks = blocks;
        var lab = document.getElementById('band-label');
        if (lab && j.band_label_ml) { lab.textContent = j.band_label_ml; lab.hidden = false; }
        if (done) done();
      })['catch'](function () {});
      })['catch'](function () {});
  }

  /* ---------- the subject courses ---------- */
  var BAND_ORDER = ['3-4', '5-6', '7-8', '9-10', '11-12'];
  var courseList = [];

  /* one course = one subject, its lessons in order (easiest band first, as the desk ordered them),
     ten to a block for reading. These files carry no exam lines, so a course shows no exam node. */
  var COURSE_CODES = ['sr', 'tk', 'fq', 'qr', 'hd', 'aq', 'ak', 'ar', 'du'];

  function buildCourses(files) {
    var out = [];
    for (var i=0;i<COURSE_CODES.length;i++) {
      var code = COURSE_CODES[i], f = files[code];
      if (!f || !f.lessons || !f.lessons.length) continue;
      var ls = [], blocks = [];
      for (var j=0;j<f.lessons.length;j++) {
        var it = f.lessons[j] || {};
        ls.push({ s: it.slug || it.s || ('l' + (it.n || (j + 1))), t: it.title || '', ic: it.ic || '', l: it.l || '',
                  slug: it.slug || null, band: it.band || '' });
      }
      for (var k=0;k<ls.length;k+=BLOCK_SIZE) {
        blocks.push({ n: blocks.length + 1, title: 'ബ്ലോക്ക് ' + (blocks.length + 1), lessons: ls.slice(k, k + BLOCK_SIZE), exam: null });
      }
      out.push({ id: f.code || code, title: f.name || code, blocks: blocks, lessons: ls.length });
    }
    return out;
  }

  function courseCard(c) {
    var pr = pathProgress(c.blocks), total = c.lessons || pr.lessons;
    var state, cls;
    if (!anyPages(c.blocks)) { state = 'ഇനി വരും'; cls = ' soon'; }
    else if (total && pr.done >= total) { state = 'കഴിഞ്ഞു'; cls = ' done'; }
    else if (pr.done > 0 || pr.got > 0) { state = 'തുടരൂ'; cls = ' now'; }
    else { state = 'തുടങ്ങൂ'; cls = ''; }
    var pct = total ? Math.round((pr.done / total) * 100) : 0;
    return '<a class="ccard' + cls + '" href="/courses/?c=' + encodeURIComponent(c.id) + '">' +
      '<span class="c-ttl">' + c.title + '</span>' +
      '<span class="c-meta"><span class="c-done">' + (anyPages(c.blocks) ? pr.done + ' / ' + total + ' പാഠം' : total + ' പാഠം') + '</span>' +
      '<span class="c-st">' + (anyPages(c.blocks) && pr.got ? starSVG(true) + ' ' + pr.got : '') + '</span>' +
      '<span class="c-go">' + state + ' ›</span></span>' +
      '<span class="c-bar"><i style="width:' + pct + '%"></i></span></a>';
  }

  function renderCourses() {
    var h = statsBar() +
      '<div class="p-sec"><h2>📚 കോഴ്സുകൾ</h2><p class="hint">വയസ്സിന്റെ പരിധിയില്ല. ഏത് കോഴ്സിലും എപ്പോൾ വേണമെങ്കിലും തുടങ്ങാം. പാഠങ്ങൾ ഒരുങ്ങുമ്പോൾ ഓരോ കോഴ്സും ഒന്നൊന്നായി തുറക്കും.</p>';
    for (var i=0;i<courseList.length;i++) h += courseCard(courseList[i]);
    h += '</div>';
    root.innerHTML = h;
  }

  function loadCourses(done) {
    if (!window.fetch) { done(); return; }
    var files = {}, left = COURSE_CODES.length;
    for (var i=0;i<COURSE_CODES.length;i++) (function (code) {
      fetch('/assets/courses/' + code + '.json', { cache:'force-cache' }).then(function (r) { return r.ok ? r.json() : null; })
        .then(function (j) { files[code] = j; })
        ['catch'](function () { files[code] = null; })
        .then(function () { if (--left === 0) { courseList = buildCourses(files); done(); } });
    })(COURSE_CODES[i]);
  }

  /* ---------- wire up ---------- */
  root.addEventListener('click', function (ev) {
    var h = ev.target.closest ? ev.target.closest('.blk-h') : null;
    if (h && view) {
      var bi = parseInt(h.getAttribute('data-blk'), 10);
      var cur = (function () { var nx = nextThing(view.blocks, view.scope); return (nx.kind === 'lesson' || nx.kind === 'exam') ? nx.block : 0; })();
      var isOpen = (openBlock === bi) || (openBlock === -1 && bi === cur);
      openBlock = isOpen ? -2 : bi;
      renderPath();
      return;
    }
    var o = ev.target.closest ? ev.target.closest('.ex-opt') : null;
    if (o) { answerExam(parseInt(o.getAttribute('data-opt'), 10)); return; }
  });

  function route() {
    var exBlock = qs.get('exam'), resBlock = qs.get('result'), doneSlug = qs.get('done');

    if (MODE === 'courses') {
      var code = qs.get('c');
      if (!courseList) courseList = [];
      if (code) {
        var c = null;
        for (var i=0;i<courseList.length;i++) if (courseList[i].id === code) c = courseList[i];
        if (c) {
          view = { blocks:c.blocks, scope:'course:' + c.id, href:'/courses/?c=' + encodeURIComponent(c.id), backLabel:'കോഴ്സുകൾ',
                   head:'<div class="c-head"><a class="c-back" href="/courses/">← കോഴ്സുകൾ</a><b class="c-name">' + c.title + '</b>' +
                        '<span class="c-score">' + c.lessons + ' പാഠം</span></div>' + statsBar() };
          if (exBlock) startExam(parseInt(exBlock, 10) - 1);
          else if (resBlock) renderResult(parseInt(resBlock, 10) - 1);
          else if (doneSlug) finishScreen(doneSlug);
          else { renderPath(); jumpToPlace(); }
          return;
        }
      }
      renderCourses();
      return;
    }

    /* the age path */
    if (!view) setBandView();
    if (exBlock) startExam(parseInt(exBlock, 10) - 1);
    else if (resBlock) renderResult(parseInt(resBlock, 10) - 1);
    else if (doneSlug) finishScreen(doneSlug);
    else { renderPath(); jumpToPlace(); }
  }

  setInterval(function () {
    var el = document.getElementById('capleft');
    if (el) el.textContent = waitText();
  }, 60000);
  (function midnightCheck() {
    var now = new Date();
    var next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 5, 0);
    setTimeout(function () { route(); midnightCheck(); }, Math.max(1000, next.getTime() - now.getTime()));
  })();

  if (MODE === 'courses') {
    setBandView();                 /* so the games filter and the streak have a band to work from */
    renderCourses();
    loadCourses(function () { route(); });
  } else {
    setBandView();
    route();
    /* the ladder arrives after the first route, so an exam or a result opened by URL
       has to be routed again once the blocks are in hand */
    loadBandLadder(function () { route(); });
  }
})();
