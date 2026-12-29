// ഓരോ കളിയും ഒരു ഫങ്ക്ഷൻ: Games[type](root, cfg, done).
// തെറ്റ് ഒരിക്കലും ശകാരമല്ല - ഒരു ചെറിയ ഇളക്കം, മൃദുവായ ചൈം, എന്നിട്ട് ഒരു സൂചന.
const Games = (() => {
  const shuffle = a => {
    a = [...a];
    for (let i = a.length; i > 1;) { const j = Math.floor(Math.random() * i--); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };

  // ഓരോ കളിക്കും ഒരേ തലക്കെട്ടും ഒരു വരി സന്ദേശവും
  const frame = (root, ask, html) => {
    root.innerHTML = `<h2>${ask}</h2><p class="tell" role="status" aria-live="polite"></p>${html}`;
    const t = root.querySelector('.tell');
    return msg => { t.textContent = msg; };
  };

  // മൃദുവായ "ഒന്നു കൂടി നോക്കൂ": ഇളക്കം + താഴ്ന്ന ചൈം. ചുവപ്പില്ല, ശകാരമില്ല.
  const wobble = el => {
    window.RG?.miss();
    el.classList.remove('no'); void el.offsetWidth; el.classList.add('no');
    Sound.chime(false);
  };

  // കാലതാമസത്തിനിടയിൽ കുട്ടി മറ്റൊരു സ്ക്രീനിലേക്ക് പോയാൽ ഒന്നും സംഭവിക്കരുത്
  const later = (root, fn, ms) => {
    const mark = root.firstChild;
    setTimeout(() => { if (root.isConnected && root.firstChild === mark) fn(); }, ms);
  };

  /* ============ 1. അക്ഷരം വരയ്ക്കാം ============
     വിരൽ കൊണ്ട് അക്ഷരത്തിന്റെ വരയുടെ മേലെ നീക്കൂ. 200x200 കളം. */
  function trace(root, cfg, done) {
    const letters = cfg.letters.map(id => LETTERS.find(l => l.id === id)).filter(Boolean);
    let i = 0, tries = 0, helped = false;

    const round = () => {
      const L = letters[i];
      const tell = frame(root, `${L.name} വരയ്ക്കൂ`, `
        <div class="tracebox">
          <svg viewBox="0 0 200 200" role="img" aria-label="${L.name} എന്ന അക്ഷരത്തിന്റെ വര">
            <path class="guide" d="${L.path}" fill="none" stroke="#e8f1ed" stroke-width="24"
              stroke-linecap="round" stroke-linejoin="round"/>
            <path class="dash" d="${L.path}" fill="none" stroke="#0b5a43" stroke-width="4"
              stroke-linecap="round" stroke-dasharray="1 13" opacity=".55"/>
            ${L.dots.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#0b5a43"/>`).join('')}
            <path class="ink" d="" fill="none" stroke="#c9184a" stroke-width="16"
              stroke-linecap="round" stroke-linejoin="round"/>
            <circle class="bead" cx="0" cy="0" r="9" fill="#e9b44c" opacity="0"/>
            <path class="probe" d="${L.path}" fill="none" stroke="none"/>
          </svg>
        </div>
        <p class="ltr" lang="ar">${L.ar}</p>
        <div class="row" style="justify-content:center">
          <button class="quiet" id="show">കാണിച്ചു തരൂ</button>
          <button class="quiet" id="again">വീണ്ടും</button>
        </div>`);

      const svg = root.querySelector('svg');
      const ink = root.querySelector('.ink');
      const guide = root.querySelector('.guide');
      const bead = root.querySelector('.bead');
      const probe = root.querySelector('.probe');
      let pts = [], drawing = false, spent = false;

      // വരയുടെ മേലെ ഉള്ള പരിശോധനാ പുള്ളികൾ
      const total = probe.getTotalLength();
      const samples = [];
      for (let k = 0; k <= 40; k++) { const pt = probe.getPointAtLength(total * k / 40); samples.push([pt.x, pt.y]); }

      const toLocal = e => {
        const r = svg.getBoundingClientRect();
        return [(e.clientX - r.left) / r.width * 200, (e.clientY - r.top) / r.height * 200];
      };
      const add = (x, y) => {
        const last = pts[pts.length - 1];
        if (last && Math.hypot(last[0] - x, last[1] - y) < 2.2) return;
        pts.push([x, y]);
        ink.setAttribute('d', 'M' + pts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L'));
      };

      // എത്ര ഭാഗം വരച്ചു
      const covered = () => {
        const near = helped ? 34 : 26;
        let hit = 0;
        for (const [sx, sy] of samples) {
          for (const [px, py] of pts) {
            if (Math.hypot(px - sx, py - sy) < near) { hit++; break; }
          }
        }
        return hit / samples.length;
      };

      const finish = () => {
        spent = true;
        guide.style.opacity = '.35';
        ink.setAttribute('stroke', '#0b5a43');
        Sound.chime();
        tell(i + 1 < letters.length ? 'കൊള്ളാം! അടുത്ത അക്ഷരം.' : 'നാലു അക്ഷരവും വരച്ചു!');
        later(root, () => {
          i++;
          if (i < letters.length) round(); else done();
        }, 1200);
      };

      const check = () => {
        if (spent) return;
        const c = covered();
        if (c >= (helped ? .55 : .68)) return finish();
        if (c > .12) {
          wobble(svg);
          tell(tries++ ? `വരയുടെ മേലെ തന്നെ വിരൽ നീക്കൂ. "${L.tip}"` : 'ഒരു പ്രാവശ്യം കൂടി നോക്കൂ!');
          if (tries > 1) showIt();
        }
      };

      const showIt = () => {
        helped = true;
        tell('ഈ പുള്ളി പോകുന്ന വഴിയേ നീങ്ങൂ.');
        const t0 = performance.now(), ms = 1600;
        bead.setAttribute('opacity', '1');
        const step = now => {
          if (!bead.isConnected || spent) return;
          const p = Math.min(1, (now - t0) / ms);
          const pt = probe.getPointAtLength(total * p);
          bead.setAttribute('cx', pt.x); bead.setAttribute('cy', pt.y);
          if (p < 1) requestAnimationFrame(step);
          else setTimeout(() => bead.isConnected && bead.setAttribute('opacity', '0'), 400);
        };
        requestAnimationFrame(step);
      };

      svg.onpointerdown = e => {
        if (spent) return;
        drawing = true; pts = [];
        svg.setPointerCapture(e.pointerId);
        const [x, y] = toLocal(e); add(x, y);
      };
      svg.onpointermove = e => {
        if (!drawing || spent) return;
        const [x, y] = toLocal(e); add(x, y);
      };
      svg.onpointerup = e => {
        if (!drawing) return;
        drawing = false;
        try { svg.releasePointerCapture(e.pointerId); } catch { /* already released */ }
        check();
      };

      root.querySelector('#show').onclick = showIt;
      root.querySelector('#again').onclick = () => { pts = []; ink.setAttribute('d', ''); ink.setAttribute('stroke', '#c9184a'); };
      tell(L.tip);
      Sound.say({ p: L.id, ar: L.ar });
    };

    round();
  }


  /* ============ 2. കലിമ ചേർക്കാം ============
     കലിമയുടെ കഷണങ്ങൾ ക്രമത്തിൽ അമർത്തി ചേർക്കുന്നു. */
  function build(root, cfg, done) {
    const list = cfg.kalimas.map(id => KALIMAS.find(k => k.id === id)).filter(Boolean);
    let k = 0;

    const round = () => {
      const K = list[k];
      let i = 0, miss = 0;
      const tell = frame(root, K.name, `
        <div class="slots">${K.chunks.map((_, n) =>
          `<div class="slot" data-s="${n}"><i>${n + 1}</i></div>`).join('')}</div>
        <div class="bank">${shuffle(K.chunks.map((c, n) => [c, n])).map(([c, n]) =>
          `<button class="tile wide" data-k="${n}"><span class="ar" lang="ar">${c.ar}</span><span class="ml">${c.ml}</span></button>`).join('')}</div>`);

      tell('ആദ്യം വരുന്ന വാക്ക് അമർത്തൂ.');

      const tileOf = n => root.querySelector(`.bank [data-k="${n}"]`);
      const slotOf = n => root.querySelector(`.slot[data-s="${n}"]`);

      root.querySelectorAll('.bank [data-k]').forEach(b => b.onclick = () => {
        if (b.classList.contains('done')) return;
        const n = +b.dataset.k;
        if (n !== i) {
          wobble(b);
          tell(miss++ ? `ഇത് വരേണ്ടത് ${i + 1} -ാം സ്ഥാനത്താണ്. "${K.chunks[i].ml}" എന്നത് ആദ്യം.` : 'ഒരു പ്രാവശ്യം കൂടി നോക്കൂ!');
          if (miss > 1) { tileOf(i)?.classList.add('hint'); }
          return;
        }
        b.remove();
        const slot = slotOf(i);
        slot.classList.add('filled');
        slot.innerHTML = `<p class="ar" lang="ar">${K.chunks[i].ar}</p>`;
        Sound.say({ p: K.id + (i + 1), ar: K.chunks[i].ar });
        i++;
        tell(i < K.chunks.length ? 'കൊള്ളാം! അടുത്തത്?' : 'കലിമ പൂർത്തിയായി!');
        if (i === K.chunks.length) {
          const full = document.createElement('div');
          full.className = 'full';
          full.innerHTML = `<p class="ar" lang="ar">${K.full}</p><p>${K.ml}</p>`;
          root.append(full);
          Sound.chime();
          later(root, () => Sound.say({ p: K.id + '-full', ar: K.full }), 700);
          later(root, () => { k++; if (k < list.length) round(); else done(); }, 2600);
        }
      });
    };

    round();
  }


  /* ============ 3. പള്ളിയിലെ അദബ് ============
     ഓരോ ശീലവും അമർത്തി, ഏതു വശത്ത് ചേരും എന്ന് തിരഞ്ഞെടുക്കുന്നു. */
  function sort(root, cfg, done) {
    const items = cfg.items.map(id => ADAB.find(a => a.id === id)).filter(Boolean);
    let left = items.length, picked = null, miss = 0;

    const tell = frame(root, 'എവിടെ ചേരും?', `
      <div class="bins">
        <button class="bin" data-b="do">${Art.icon('adab')}<b>${cfg.bins.do}</b></button>
        <button class="bin" data-b="no">${Art.icon('nobin')}<b>${cfg.bins.no}</b></button>
      </div>
      <div class="items">${shuffle(items).map(it =>
        `<button class="item" data-id="${it.id}">${it.t}</button>`).join('')}</div>`);

    tell(`ഓരോ കാര്യവും അമർത്തി, ഏതു വശത്ത് ചേരും എന്ന് നോക്കൂ. ബാക്കി ${left}.`);

    root.querySelectorAll('.item').forEach(b => b.onclick = () => {
      if (b.classList.contains('gone')) return;
      root.querySelectorAll('.item.sel').forEach(x => x.classList.remove('sel'));
      b.classList.add('sel');
      picked = b;
      tell('ഇനി ഒരു വശം അമർത്തൂ.');
    });

    root.querySelectorAll('.bin').forEach(bin => bin.onclick = () => {
      if (!picked) { tell('ആദ്യം ഒരു കാര്യം അമർത്തൂ.'); return; }
      const it = items.find(a => a.id === picked.dataset.id);
      if (bin.dataset.b !== it.bin) {
        wobble(picked);
        miss++;
        tell(miss > 1
          ? `ഒന്നു കൂടി ആലോചിക്കൂ: ഇത് "${cfg.bins[it.bin]}" എന്ന വശത്താണ്.`
          : 'ഒരു പ്രാവശ്യം കൂടി നോക്കൂ!');
        if (miss > 1) {
          const right = root.querySelector(`.bin[data-b="${it.bin}"]`);
          right.classList.add('hint');
          setTimeout(() => right.classList.remove('hint'), 2200);
        }
        return;
      }
      const el = picked;
      el.classList.remove('sel');
      el.classList.add('gone');
      el.disabled = true;
      picked = null; miss = 0;
      Sound.chime();
      left--;
      tell(left ? `ശരി! ബാക്കി ${left}.` : 'ഏഴും ശരിയായി!');
      if (!left) later(root, done, 1200);
    });
  }


  /* ============ 4. ഏതു ദുആ? ============
     രംഗം നോക്കി, അതിന് ചേരുന്ന ദുആ തിരഞ്ഞെടുക്കുന്നു. ഖുർആൻ വാക്യം ഖാരിയുടെ വായനയിൽ. */
  const duaPool = () => [
    ...Object.entries(PHRASES).map(([id, p]) => ({ id, ar: p.ar, ml: p.ml })),
    ...Object.entries(QURAN).map(([ref, q]) => ({ id: 'q' + ref, ar: q.ar, ml: q.ml, q: ref })),
  ];

  function dua(root, cfg, done) {
    const moments = cfg.moments.map(id => MOMENTS.find(m => m.id === id)).filter(Boolean);
    let i = 0, miss = 0;

    const round = () => {
      const M = moments[i];
      const pool = duaPool();
      const right = pool.find(p => p.id === M.right);
      const others = shuffle(pool.filter(p => p.id !== M.right)).slice(0, 2);
      const opts = shuffle([right, ...others]);
      const tell = frame(root, M.ask, `
        <div class="scene">${Art.scene(M.scene)}</div>
        <div class="bank">${opts.map((o, n) =>
          `<button class="tile wide" data-o="${n}"><span class="ar" lang="ar">${o.ar}</span><span class="ml">${o.ml}</span></button>`).join('')}</div>`);

      tell('ഈ രംഗത്തിന് ഏതാണ് ചേരുക?');

      root.querySelectorAll('[data-o]').forEach(b => b.onclick = () => {
        if (b.classList.contains('done')) return;
        const o = opts[+b.dataset.o];
        if (o.id !== M.right) {
          wobble(b);
          tell(miss++ ? `ഇതല്ല. ഇതിന്റെ അർത്ഥം: "${right.ml}"` : 'ഒരു പ്രാവശ്യം കൂടി നോക്കൂ!');
          if (miss > 1) root.querySelector(`[data-o="${opts.indexOf(right)}"]`)?.classList.add('hint');
          return;
        }
        b.classList.add('done');
        b.classList.remove('hint');
        Sound.say(right.q ? { q: right.q } : { p: right.id, ar: right.ar });
        tell('ശരി! ' + right.ml);
        later(root, () => {
          i++; miss = 0;
          if (i < moments.length) round(); else done();
        }, 2100);
      });
    };

    round();
  }


  /* ============ 5. നോമ്പിന്റെ ദിവസം ============
     സൂര്യനെ വളവിലൂടെ നീക്കി ഓരോ നേരവും കണ്ടെത്തുന്നു. 0 = പുലർച്ചെ, 1 = രാത്രി. */
  function day(root, cfg, done) {
    const marks = cfg.marks.map(id => FASTING.find(f => f.id === id)).filter(Boolean);
    const W = 240, H = 200;
    const A = [26, 146], C = [120, 24], B = [214, 146];
    const pointAt = t => {
      const u = 1 - t;
      return [u * u * A[0] + 2 * u * t * C[0] + t * t * B[0],
              u * u * A[1] + 2 * u * t * C[1] + t * t * B[1]];
    };
    // ആകാശത്തിന്റെ നിറം ദിവസത്തിലൂടെ മാറുന്നു
    const SKY = [[0, '#2f3f63'], [.14, '#7b6a9c'], [.22, '#f4b27a'], [.32, '#bfe3f2'],
                 [.62, '#a9dcf0'], [.72, '#f7a86a'], [.82, '#c9705f'], [.92, '#3b4a6b'], [1, '#25314b']];
    const skyAt = t => {
      for (let k = 1; k < SKY.length; k++) {
        if (t <= SKY[k][0]) {
          const [t0, c0] = SKY[k - 1], [t1, c1] = SKY[k];
          const f = (t - t0) / (t1 - t0 || 1);
          const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
          const a = hex(c0), b = hex(c1);
          return '#' + a.map((v, i) => Math.round(v + (b[i] - v) * f).toString(16).padStart(2, '0')).join('');
        }
      }
      return SKY[SKY.length - 1][1];
    };

    let i = 0, t = 0.02, miss = 0, dragging = false;

    const tell = frame(root, 'സൂര്യനെ നീക്കൂ', `
      <div class="daybox">
        <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="ഒരു ദിവസത്തിന്റെ വളവ്">
          <rect class="sky" x="0" y="0" width="${W}" height="${H}" rx="22" fill="${skyAt(t)}"/>
          <path d="M${A[0]} ${A[1]}Q${C[0]} ${C[1]} ${B[0]} ${B[1]}" fill="none"
            stroke="#ffffff" stroke-width="3" stroke-dasharray="3 9" opacity=".55"/>
          <path d="M10 150h220" stroke="#ffffff" stroke-width="3" opacity=".3"/>
          ${marks.map((m, n) => {
            const [x, y] = pointAt(m.at);
            const w = 12 + [...m.name].length * 10, ly = n % 2 ? 180 : 160;
            return `<g class="mark" data-m="${n}"><circle cx="${x}" cy="${y}" r="6"
              fill="#ffffff" opacity=".55"/><rect x="${Math.min(W - w - 2, Math.max(2, x - w / 2))}" y="${ly}"
              width="${w}" height="16" rx="8" fill="#263238" opacity=".42"/><text
              x="${Math.min(W - w / 2 - 2, Math.max(w / 2 + 2, x))}" y="${ly + 12}" text-anchor="middle"
              font-size="11" font-weight="700" fill="#ffffff">${m.name}</text></g>`;
          }).join('')}
          <circle class="sun" cx="${pointAt(t)[0]}" cy="${pointAt(t)[1]}" r="11" fill="#e9b44c"/>
        </svg>
      </div>
      <div class="row" style="justify-content:center">
        <button class="quiet" id="left" aria-label="പുറകോട്ട്">◀</button>
        <button class="quiet" id="right" aria-label="മുൻപോട്ട്">▶</button>
      </div>`);

    const svg = root.querySelector('svg');
    const sun = root.querySelector('.sun');
    const sky = root.querySelector('.sky');

    const draw = () => {
      const [x, y] = pointAt(t);
      sun.setAttribute('cx', x); sun.setAttribute('cy', y);
      sky.setAttribute('fill', skyAt(t));
      root.querySelectorAll('.mark circle').forEach((c, n) => {
        c.setAttribute('opacity', marks[n].at <= t ? '.95' : '.55');
        c.setAttribute('r', marks[n].at <= t ? '7' : '6');
        c.setAttribute('fill', marks[n].at <= t ? '#e9b44c' : '#ffffff');
      });
    };

    const ask = () => {
      const m = marks[i];
      tell(`${m.name} എപ്പോൾ? സൂര്യനെ ആ വഴിയിലേക്ക് നീക്കൂ.`);
      root.querySelectorAll('.mark circle').forEach((c, n) => c.classList.toggle('now', n === i));
    };

    const test = () => {
      const m = marks[i];
      if (Math.abs(t - m.at) <= .07) {
        Sound.chime();
        tell(`ശരി! ${m.note}`);
        i++; miss = 0;
        root.querySelectorAll('.mark circle').forEach(c => c.classList.remove('now'));
        if (i < marks.length) later(root, ask, 900);
        else later(root, done, 1100);
      } else if (Math.abs(t - m.at) < .2) {
        tell('വളരെ അടുത്തു!');
      } else {
        wobble(svg);
        miss++;
        tell(miss > 1 ? `${m.note} അത് ${m.name} എന്ന നേരത്താണ്.` : 'ഒരു പ്രാവശ്യം കൂടി നോക്കൂ!');
        if (miss > 1) root.querySelector(`.mark[data-m="${i}"]`)?.classList.add('hint');
      }
    };

    const fromEvent = e => {
      const r = svg.getBoundingClientRect();
      t = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
      draw();
    };
    svg.onpointerdown = e => { dragging = true; svg.setPointerCapture(e.pointerId); fromEvent(e); };
    svg.onpointermove = e => { if (dragging) fromEvent(e); };
    svg.onpointerup = e => {
      if (!dragging) return;
      dragging = false;
      try { svg.releasePointerCapture(e.pointerId); } catch { /* released */ }
      fromEvent(e);
      test();
    };
    root.querySelector('#left').onclick = () => { t = Math.max(0, t - .05); draw(); test(); };
    root.querySelector('#right').onclick = () => { t = Math.min(1, t + .05); draw(); test(); };

    draw(); ask();
  }


  /* ============ 6, 7, 10. ക്രമം - വലിച്ചിട്ടോ അമർത്തിയോ കളത്തിൽ വെക്കുന്നു ============ */
  function sequence(root, cfg, done) {
    const items = cfg.items;
    let i = 0, miss = 0, sel = null, ghost = null, moved = false, from = null;

    const tell = frame(root, cfg.ask, `
      <div class="slots${items.length > 5 ? ' tight' : ''}">${items.map((_, n) => `<div class="slot drop" data-s="${n}"><i>${n + 1}</i></div>`).join('')}</div>
      <div class="bank${items.length > 5 ? ' two' : ''}">${shuffle(items.map((it, n) => [it, n])).map(([it, n]) =>
        `<button class="tile wide drag" data-k="${n}">${it.ar ? `<span class="ar" lang="ar">${it.ar}</span>` : ''}<span class="big">${it.t || it.ml}</span></button>`).join('')}</div>`);
    tell(cfg.start || 'ആദ്യം വരുന്നത് അമർത്തൂ.');

    const tileOf = n => root.querySelector(`.bank [data-k="${n}"]`);
    const slotOf = n => root.querySelector(`.slot[data-s="${n}"]`);

    const place = (n, s) => {
      const b = tileOf(n);
      if (n === i && s === i) {
        b?.remove();
        const slot = slotOf(i);
        slot.classList.add('filled');
        slot.innerHTML = (items[i].ar ? `<p class="ar" lang="ar">${items[i].ar}</p>` : '') +
          `<p>${items[i].t || items[i].ml}</p>`;
        if (items[i].sound) Sound.say({ p: items[i].sound });
        Sound.chime();
        i++; miss = 0; sel = null;
        tell(i < items.length ? 'കൊള്ളാം! അടുത്തത്?' : 'ക്രമം ശരിയായി!');
        if (i === items.length) later(root, done, 1200);
        return;
      }
      if (b) wobble(b);
      miss++;
      tell(miss > 1 ? `ഇത് ${i + 1} -ാം സ്ഥാനത്താണ് വരേണ്ടത്.` : 'ഒരു പ്രാവശ്യം കൂടി നോക്കൂ!');
      if (miss > 1) slotOf(i)?.classList.add('hint');
      sel = null;
      root.querySelectorAll('.drag.sel').forEach(x => x.classList.remove('sel'));
    };

    root.querySelectorAll('.drag').forEach(b => {
      b.onpointerdown = e => {
        from = [e.clientX, e.clientY]; moved = false; sel = b;
        try { b.setPointerCapture(e.pointerId); } catch { /* ignore */ }
      };
      b.onpointermove = e => {
        if (sel !== b) return;
        if (!moved && Math.hypot(e.clientX - from[0], e.clientY - from[1]) > 8) {
          moved = true;
          ghost = b.cloneNode(true);
          ghost.className = 'tile wide ghost';
          document.body.append(ghost);
          b.classList.add('gone');
        }
        if (moved && ghost) {
          ghost.style.left = e.clientX + 'px';
          ghost.style.top = e.clientY + 'px';
        }
      };
      b.onpointerup = e => {
        if (sel !== b) return;
        try { b.releasePointerCapture(e.pointerId); } catch { /* ignore */ }
        if (moved) {
          ghost?.remove(); ghost = null;
          const under = document.elementFromPoint(e.clientX, e.clientY)?.closest('.slot');
          b.classList.remove('gone');
          moved = false;
          if (under) place(+b.dataset.k, +under.dataset.s);
          else { tell('ഒരു കളത്തിലേക്ക് വിടൂ.'); sel = null; }
        } else {
          root.querySelectorAll('.drag.sel').forEach(x => x.classList.remove('sel'));
          b.classList.add('sel');
          tell('ഇനി അതിന്റെ സ്ഥാനത്ത് അമർത്തൂ.');
        }
      };
    });

    root.querySelectorAll('.slot').forEach(sl => sl.onclick = () => {
      if (!sel) { tell('ആദ്യം ഒരു കാര്യം അമർത്തൂ.'); return; }
      place(+sel.dataset.k, +sl.dataset.s);
    });
  }

  /* ============ 7. നമസ്കാരം - ക്രമം, പിന്നെ റക്അത്ത് എണ്ണം ============ */
  function salah(root, cfg, done) {
    let i = 0, miss = 0;
    const rakats = () => {
      const R = RAKAH[i];
      const tell = frame(root, `${R.name} എത്ര റക്അത്ത്?`, `<div class="tiles three">${
        [2, 3, 4].map(n => `<button class="tile big-n" data-n="${n}">${n}</button>`).join('')}</div>`);
      tell('ഫർള്‍ റക്അത്ത് മാത്രം.');
      root.querySelectorAll('[data-n]').forEach(b => b.onclick = () => {
        if (+b.dataset.n !== R.n) {
          wobble(b);
          tell(miss++ ? `${R.name} ${R.n} റക്അത്താണ്.` : 'ഒരു പ്രാവശ്യം കൂടി നോക്കൂ!');
          return;
        }
        b.classList.add('done');
        Sound.chime();
        i++; miss = 0;
        tell(`${R.name} ${R.n} റക്അത്ത്. ശരി!`);
        later(root, () => { if (i < RAKAH.length) rakats(); else done(); }, 900);
      });
    };
    sequence(root, { ask: 'ഒരു റക്അത്തിന്റെ ക്രമം', items: SALAH_RUKN, start: 'ആദ്യം വരുന്നത് അമർത്തൂ.' },
      () => later(root, () => sequence(root, { ask: 'നമസ്കാരം അവസാനിക്കുന്നു', items: SALAH_END, start: 'അവസാനം വരുന്നത്?' },
        () => later(root, rakats, 300)), 200));
  }

  /* ============ 8. അറബി അക്കങ്ങൾ - അക്കത്തിനൊപ്പം എണ്ണം ============ */
  const dotGrid = n => `<span class="dots-grid">${Array.from({ length: n }, () => '<i></i>').join('')}</span>`;
  function numbers(root, cfg, done) {
    const pool = shuffle(NUMERALS).slice(0, cfg.rounds || 6);
    let i = 0, miss = 0;
    const round = () => {
      const N = pool[i];
      const wrong = shuffle(NUMERALS.map(x => x.n).filter(n => n !== N.n)).slice(0, 2);
      const opts = shuffle([N.n, ...wrong]);
      const tell = frame(root, 'എത്രയാണ്?', `<p class="big-ar" lang="ar">${N.ar}</p>
        <div class="tiles three">${opts.map(c => `<button class="tile" data-c="${c}">${dotGrid(c)}</button>`).join('')}</div>`);
      tell('ഈ അക്കം എത്രയെന്ന് നോക്കൂ.');
      root.querySelectorAll('[data-c]').forEach(b => b.onclick = () => {
        if (+b.dataset.c !== N.n) {
          wobble(b);
          tell(miss++ ? `ഇത് ${N.ar} അല്ല. എണ്ണി നോക്കൂ.` : 'ഒരു പ്രാവശ്യം കൂടി നോക്കൂ!');
          return;
        }
        b.classList.add('done');
        Sound.chime();
        i++; miss = 0;
        tell(`ശരി! ${N.ar} = ${N.n}`);
        later(root, () => { if (i < pool.length) round(); else done(); }, 1000);
      });
    };
    round();
  }

  /* ============ 9. ഹിജ്റ മാസങ്ങൾ - അടുത്തത് ഏത് ============ */
  function chain(root, cfg, done) {
    const list = cfg.list;
    let i = 0, miss = 0;
    const round = () => {
      if (i >= list.length - 1) return done();
      const right = list[i + 1];
      const opts = shuffle([right, ...shuffle(list.filter(x => x !== right && x !== list[i])).slice(0, 2)]);
      const tell = frame(root, 'അടുത്തത് ഏത്?', `<p class="now">${list[i]}</p>
        <div class="tiles">${opts.map((o, n) => `<button class="tile" data-o="${n}">${o}</button>`).join('')}</div>`);
      tell(`ചോദ്യം ${i + 1} / ${list.length - 1}`);
      root.querySelectorAll('[data-o]').forEach(b => b.onclick = () => {
        if (opts[+b.dataset.o] !== right) {
          wobble(b);
          tell(miss++ ? `അടുത്തത് "${right}" ആണ്.` : 'ഒരു പ്രാവശ്യം കൂടി നോക്കൂ!');
          return;
        }
        b.classList.add('done');
        Sound.chime();
        i++; miss = 0;
        tell(`ശരി! അടുത്തത് ${right}.`);
        later(root, round, 800);
      });
    };
    round();
  }


  /* ============ 11, 12. കണ്ടെത്തൂ - ശരിയായവ മാത്രം അമർത്തുന്നു ============ */
  function pick(root, cfg, done) {
    const pool = shuffle(cfg.items);
    const need = cfg.items.filter(i => i.ok).length;
    let found = 0, miss = 0;
    const tell = frame(root, cfg.ask, `<div class="tiles">${pool.map((it, n) =>
      `<button class="tile wide" data-n="${n}"><span class="big">${it.t}</span></button>`).join('')}</div>`);
    tell(`ഇതിൽ ${need} എണ്ണം ഇവിടെ ഉണ്ട്. എല്ലാം കണ്ടെത്തൂ.`);

    root.querySelectorAll('[data-n]').forEach(b => b.onclick = () => {
      if (b.classList.contains('done')) return;
      const it = pool[+b.dataset.n];
      if (!it.ok) {
        wobble(b);
        tell(miss++ ? `"${it.t}" നല്ല കാര്യമാണ്, പക്ഷേ ഇവയിൽ ഒന്നല്ല.` : 'ഒരു പ്രാവശ്യം കൂടി നോക്കൂ!');
        return;
      }
      b.classList.add('done');
      Sound.chime();
      found++; miss = 0;
      tell(found < need ? `ശരി! ഇനി ${need - found} ബാക്കി.` : 'എല്ലാം കണ്ടെത്തി!');
      if (found === need) later(root, done, 1200);
    });
  }

  /* ============ 13. ചെറിയ സൂറകൾ - ആദ്യ വാക്യം നോക്കി പേര് ============ */
  function surah(root, cfg, done) {
    const list = cfg.list.map(id => SURAHS.find(s => s.id === id)).filter(Boolean);
    let i = 0, miss = 0;
    const round = () => {
      const S = list[i];
      const opts = shuffle([S, ...shuffle(SURAHS.filter(x => x.id !== S.id)).slice(0, 2)]);
      const tell = frame(root, 'ഏതു സൂറ?', `<p class="ayah" lang="ar">${S.ar}</p>
        <div class="tiles three">${opts.map((o, n) => `<button class="tile" data-o="${n}">${o.ml}</button>`).join('')}</div>`);
      tell('ഈ ആദ്യ വാക്യം ഏതു സൂറയുടേതാണ്?');
      root.querySelectorAll('[data-o]').forEach(b => b.onclick = () => {
        if (b.classList.contains('done')) return;
        if (opts[+b.dataset.o].id !== S.id) {
          wobble(b);
          tell(miss++ ? `ഇത് ${S.ml} അല്ല.` : 'ഒരു പ്രാവശ്യം കൂടി നോക്കൂ!');
          return;
        }
        b.classList.add('done');
        Sound.say({ q: S.q });
        tell(`ശരി! ${S.ml}`);
        i++; miss = 0;
        later(root, () => { if (i < list.length) round(); else done(); }, 2400);
      });
    };
    round();
  }


  /* ============ 14. നല്ല സ്വഭാവം - രംഗത്തിന് ചേരുന്ന അദബ് ============ */
  function adab(root, cfg, done) {
    const rounds = cfg.rounds;
    let i = 0, miss = 0;
    const round = () => {
      const R = rounds[i];
      const opts = shuffle([R.ok, ...R.no]);
      const tell = frame(root, 'ഏതാണ് നല്ലത്?', `<p class="scenario">${R.ask}</p>
        <div class="tiles">${opts.map((o, n) => `<button class="tile wide" data-o="${n}"><span class="big">${o}</span></button>`).join('')}</div>`);
      tell('നബി ﷺ പഠിപ്പിച്ചത് ഏതാണ്?');
      root.querySelectorAll('[data-o]').forEach(b => b.onclick = () => {
        if (b.classList.contains('done')) return;
        if (opts[+b.dataset.o] !== R.ok) {
          wobble(b);
          tell(miss++ ? 'അതല്ല. നബി ﷺ പഠിപ്പിച്ചത് നന്മയാണ്.' : 'ഒരു പ്രാവശ്യം കൂടി നോക്കൂ!');
          return;
        }
        b.classList.add('done');
        Sound.chime();
        tell('ശരി! ഇത് ദാനമാണ്.');
        i++; miss = 0;
        later(root, () => { if (i < rounds.length) round(); else if (cfg.wrong) spot(cfg.wrong); else done(); }, 1200);
      });
    };

    // ഒരു കളി തലകീഴായി: മൂന്നിൽ രണ്ട് നല്ലത്, ഒന്ന് നബി ﷺ പഠിപ്പിച്ചതല്ല.
    // ശരിയായ ഉത്തരം "തെറ്റായത്" ആണ് - അതുകൊണ്ട് ഇവിടെ ചുവപ്പോ ക്രോസോ ഇല്ല, ഇളക്കം മാത്രം.
    function spot(W) {
      const opts = shuffle([W.bad, ...W.good]);
      const tell = frame(root, 'ഒന്ന് ശരിയല്ല',
        `<div class="tiles">${opts.map((o, n) => `<button class="tile wide" data-o="${n}"><span class="big">${o}</span></button>`).join('')}</div>`);
      tell(W.ask);
      root.querySelectorAll('[data-o]').forEach(b => b.onclick = () => {
        if (b.classList.contains('done')) return;
        if (opts[+b.dataset.o] !== W.bad) {
          wobble(b);
          tell('ഇത് നബി ﷺ പഠിപ്പിച്ചതാണ്. ഒന്നു കൂടി നോക്കൂ!');
          return;
        }
        b.classList.add('done');
        Sound.chime();
        tell(W.tell);
        later(root, done, 1600);
      });
    }

    round();
  }

  /* ============ 15. ദുആയുടെ നേരം - നേരവും ദുആയും ചേർക്കുന്നു ============ */
  function pair(root, cfg, done) {
    const pairs = cfg.pairs;
    let left = pairs.length, sel = null, miss = 0;
    // ദുആകളുടെ ക്രമം ഒരിക്കലും നേരത്തിന്റെ ക്രമത്തോട് ഒത്തുപോകരുത്
    let order = shuffle(pairs);
    for (let k = 0; k < 12 && order.some((p, n) => p.id === pairs[n].id); k++) order = shuffle(pairs);
    const tell = frame(root, 'നേരവും ദുആയും ചേർക്കൂ', `
      <p class="blocklabel">ഒന്നാമത്: നേരം</p>
      <div class="moments">${pairs.map(p => `<button class="moment" data-m="${p.id}">${p.ml}</button>`).join('')}</div>
      <p class="blocklabel">എന്നിട്ട്: അതിന്റെ ദുആ</p>
      <div class="duas">${order.map(p => `<button class="duacard" data-d="${p.id}">
        <span class="ar" lang="ar">${PHRASES[p.id].ar}</span></button>`).join('')}</div>`);
    tell('ഒരു നേരം അമർത്തൂ, പിന്നെ അതിന്റെ ദുആ.');

    root.querySelectorAll('.moment').forEach(b => b.onclick = () => {
      if (b.classList.contains('done')) return;
      root.querySelectorAll('.moment.sel').forEach(x => x.classList.remove('sel'));
      b.classList.add('sel');
      sel = b.dataset.m;
      tell('ഇനി അതിന്റെ ദുആ അമർത്തൂ.');
    });

    root.querySelectorAll('.duacard').forEach(b => b.onclick = () => {
      if (b.classList.contains('done')) return;
      if (!sel) { tell('ആദ്യം ഒരു നേരം അമർത്തൂ.'); return; }
      if (b.dataset.d !== sel) {
        wobble(b);
        tell(miss++ ? 'അതല്ല. ഈ ദുആ മറ്റൊരു നേരത്തേതാണ്.' : 'ഒരു പ്രാവശ്യം കൂടി നോക്കൂ!');
        return;
      }
      b.classList.add('done');
      const m = root.querySelector(`.moment[data-m="${sel}"]`);
      m.classList.remove('sel');
      m.classList.add('done');
      Sound.say({ p: sel });
      left--; miss = 0; sel = null;
      tell(left ? `ശരി! ബാക്കി ${left}.` : 'നാലും ചേർത്തു!');
      if (!left) later(root, done, 1200);
    });
  }

  return { trace, build, sort, dua, day, sequence, salah, numbers, chain, pick, surah, adab, pair };
})();
