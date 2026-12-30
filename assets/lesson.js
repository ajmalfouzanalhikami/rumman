/* Inside a lesson: record the visit, and give the child one clear way back to their path. */
(function () {
  var q = new URLSearchParams(location.search);
  var band = q.get('b'), slug = q.get('n'), from = q.get('from');
  if (!band || !slug) return;
  var KEY = 'rumman-path-v1';
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } }
  function today() { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth()+1) + '-' + d.getDate(); }
  var all = load();
  all.lessons = all.lessons || {};          /* one counter per lesson, the same one the path reads */
  all.bands = all.bands || {};
  var b = all.bands[band] = all.bands[band] || { streak:{} };
  b.streak = b.streak || { last:'', days:0, goalDay:'', starsToday:0 };
  var n = all.lessons[slug] = all.lessons[slug] || { read:0, done:0 };
  var t = today();
  if (b.streak.goalDay !== t) { b.streak.goalDay = t; b.streak.starsToday = 0; }
  if (!n.read) { n.read = 1; b.streak.starsToday += 1; }
  try { localStorage.setItem(KEY, JSON.stringify(all)); } catch (e) {}

  var pathHref = from || ('/path/' + band + '/');
  var back = document.querySelector('article a.back');
  if (back) { back.href = pathHref; back.textContent = '← എന്റെ വഴിയിലേക്ക്'; }

  /* the lesson's own "next lesson" button becomes the finish control */
  var next = document.querySelector('article a.btn.green') || document.querySelector('article a.btn');
  if (next) {
    next.href = pathHref + (pathHref.indexOf('?') >= 0 ? '&' : '?') + 'done=' + slug;
    next.textContent = 'പാഠം കഴിഞ്ഞു ⭐';
  }

  /* one clear action, always reachable, at the bottom of the screen */
  var bar = document.createElement('div');
  bar.setAttribute('style', 'position:fixed;left:10px;right:10px;bottom:78px;z-index:997;display:flex;gap:.5rem');
  bar.innerHTML = '<a href="' + pathHref + (pathHref.indexOf('?') >= 0 ? '&' : '?') + 'done=' + slug + '" style="flex:1;display:flex;align-items:center;justify-content:center;min-height:60px;border-radius:22px;background:linear-gradient(140deg,#a4133c,#c9184a);color:#fff;font-weight:800;text-decoration:none;box-shadow:0 12px 26px rgba(164,19,60,.3);font-size:1.05rem">പാഠം കഴിഞ്ഞു ⭐</a>';
  document.body.style.paddingBottom='160px';
  document.body.appendChild(bar);
})();
