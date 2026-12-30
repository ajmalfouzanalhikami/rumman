/* One lesson page, rendered from the band's lesson file.
   ?b=3-4  ?i=5 (the lesson number in the band)  ?from=<where to go back>
   The body is pre-rendered at build time by the desk's own words, so nothing is
   re-parsed here and no sentence can be lost on the way to the screen. */
(function () {
  'use strict';
  var q = new URLSearchParams(location.search);
  var band = q.get('b') || '3-4';
  var i = parseInt(q.get('i') || '1', 10);
  var root = document.getElementById('lsn');
  if (!root) return;

  function fail(msg) {
    document.getElementById('lsn-ttl').textContent = 'പാഠം കിട്ടിയില്ല';
    document.getElementById('lsn-body').innerHTML =
      '<p>' + msg + '</p><p><a class="btn green" href="/lessons/">പാഠങ്ങളിലേക്ക്</a></p>';
  }

  fetch('/assets/ladder/' + band + '-lessons.json', { cache: 'force-cache' })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (j) {
      if (!j || !j.lessons || !j.lessons.length) return fail('ഈ പ്രായത്തിന്റെ പാഠങ്ങൾ ഇനി വരും.');
      var L = null;
      for (var k = 0; k < j.lessons.length; k++) if (j.lessons[k].n === i) { L = j.lessons[k]; break; }
      if (!L) L = j.lessons[0];

      document.title = L.title + ' · Rumman റുമ്മാൻ';
      document.getElementById('lsn-num').textContent = 'പാഠം ' + L.n;
      document.getElementById('lsn-blk').textContent = 'ബ്ലോക്ക് ' + L.block + ' · ' + L.blockTitle;
      document.getElementById('lsn-ttl').textContent = L.title;
      document.getElementById('lsn-body').innerHTML = L.html;

      if (L.parent) {
        document.getElementById('lsn-parent-t').textContent = L.parent;
        document.getElementById('lsn-parent').hidden = false;
      }

      /* the next lesson, and the one before it, so a child can keep going */
      var idx = j.lessons.indexOf(L);
      var prev = j.lessons[idx - 1], next = j.lessons[idx + 1];
      var nav = document.createElement('div');
      nav.className = 'lsn-nav';
      var fwd = q.get('from') || ('/path/' + band + '/');
      if (!prev) nav.className += ' one-next';
      if (!next) nav.className += ' one-prev';
      nav.innerHTML =
        (prev ? '<a class="lsn-side" href="/lessons/lesson/?b=' + band + '&i=' + prev.n + '&n=' + encodeURIComponent(prev.title) + '&from=' + encodeURIComponent(fwd) + '">← ' + prev.title + '</a>' : '') +
        (next ? '<a class="lsn-side nxt" href="/lessons/lesson/?b=' + band + '&i=' + next.n + '&n=' + encodeURIComponent(next.title) + '&from=' + encodeURIComponent(fwd) + '">' + next.title + ' →</a>' : '');
      root.insertBefore(nav, document.getElementById('lsn-parent'));

      var back = document.querySelector('.p-top a.back');
      if (back) back.href = fwd;
    })
    ['catch'](function () { fail('പാഠം തുറക്കാനായില്ല. ഒന്നു കൂടി ശ്രമിക്കൂ.'); });
})();
