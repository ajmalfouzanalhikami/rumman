// റുമ്മാൻ കളികൾ - ഹോം, പഠനക്കാർഡ്, കളി, നക്ഷത്രം.
const KEY = 'rumman-games-v1';
const State = { learn: {}, play: {}, home: {}, voice: true, open: false, best: {}, badges: {}, clean: 0 };
try { Object.assign(State, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch { /* തുടക്കം മുതൽ */ }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(State)); } catch { /* private mode */ } };

const app = document.getElementById('app');
const $ = s => app.querySelector(s);
let toastT;
function toast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg; t.classList.add('on');
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 5000);
}

let leaving = null;
let t0 = 0, tick = null;
const stopClock = () => { clearInterval(tick); tick = null; };
function screen(html) {
  leaving?.(); leaving = null;
  stopClock();
  Sound.stop();
  app.innerHTML = html;
  scrollTo(0, 0);
  app.focus({ preventScroll: true });
}

/* ഓരോ തെറ്റും ഇവിടെ എണ്ണും - കളിയിൽ ചുവപ്പോ ശകാരമോ ഇല്ല, വെറുതെ എണ്ണം. */
const RG = { misses: 0, miss() { RG.misses++; } };
window.RG = RG;
/* വഴിക്ക് (path) വേണ്ടി: ഏതു കളിയുടെ നക്ഷത്രവും വേഗവും ഇവിടെ നിന്ന് വായിക്കാം. */
window.RG.progress = id => ({
  learned: !!State.learn[id], played: !!State.play[id], home: !!State.home[id],
  stars: [State.learn[id], State.play[id], State.home[id]].filter(Boolean).length,
  bestSeconds: State.best[id] || null,
});
window.RG.badges = () => Object.keys(State.badges);
window.RG.games = () => GAMES.map(g => ({ id: g.id, title: g.title, href: `#/g${g.id}` }));

/* നേരം: കളി തുടങ്ങിയാൽ ഒരു ചെറിയ ഘടികാരം, പരമാവധി വേഗം സൂക്ഷിക്കും. */
const mmss = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
const bestOf = id => State.best[id] || 0;

/* ബാഡ്ജ് ചുവരിൽ എത്തുന്നവ */
const BADGES = [
  { id: 'first', ml: 'ആദ്യ കളി' },
  { id: 'clean', ml: 'തെറ്റില്ലാതെ' },
  { id: 'fast', ml: 'വേഗത്തിൽ' },
  { id: 'five', ml: 'അഞ്ചു കളി' },
  { id: 'ten', ml: 'പത്തു കളി' },
  { id: 'streak3', ml: 'മൂന്നു തുടർച്ച' },
  { id: 'all', ml: 'എല്ലാം കഴിഞ്ഞു' },
];
function earn(secs, clean) {
  const got = [];
  const add = (id) => { if (!State.badges[id]) { State.badges[id] = 1; got.push(BADGES.find(b => b.id === id).ml); } };
  const done = Object.keys(State.play).length;
  add('first');
  if (clean) add('clean');
  if (secs <= 90) add('fast');
  if (done >= 5) add('five');
  if (done >= 10) add('ten');
  if (State.clean >= 3) add('streak3');
  if (GAMES.every(x => State.play[x.id])) add('all');
  return got;
}

/* അപൂർവ്വമായ ഒരു നേരം: പത്തിൽ ഒരു പ്രാവശ്യം ഒരു പൊൻ വിളക്ക്. ഒരു ജീവിയുമില്ല, ഒരു നഷ്ടവുമില്ല. */
let surpriseRolled = false;
function surprise() {
  if (surpriseRolled) return '';
  surpriseRolled = true;
  if (Math.random() > 0.1) return '';
  State.surprise = (State.surprise || 0) + 1; save();
  return `<p class="surprise">${Art.lanternIcon(true)}<span>ഒരു പൊൻ വിളക്ക്! ഇന്ന് കൊള്ളാം.</span></p>`;
}

/* അറബി ശബ്ദം ഇല്ലെങ്കിൽ ഒരു വരി - ടോസ്റ്റല്ല, ബട്ടണിനെ മൂടില്ല. */
const voiceLine = () => Sound.noArabic
  ? '<p class="voicenote">ഈ ഉപകരണത്തിൽ അറബി ശബ്ദം ഇല്ല. ഒരു മുതിർന്നയാൾ വായിച്ചു കേൾപ്പിക്കാം.</p>' : '';
window.voiceNoteChanged = () => { if (document.querySelector('.voicenote') === null) {
  const host = document.querySelector('.les .row') || document.querySelector('.win');
  if (host) host.insertAdjacentHTML(host.classList.contains('win') ? 'beforeend' : 'beforebegin', voiceLine());
} };

/* മൂന്നു നക്ഷത്രം: പഠിച്ചു, കളിച്ചു, വീട്ടിൽ ചെയ്തു */
const starsOf = g => [State.learn[g.id], State.play[g.id], State.home[g.id]];
const starRow = g => {
  const n = starsOf(g).filter(Boolean).length;
  return `<span class="stars" role="img" aria-label="${n} / 3 നക്ഷത്രം">${starsOf(g).map(s => Art.star(!!s)).join('')}</span>`;
};
const totalStars = () => GAMES.reduce((n, g) => n + starsOf(g).filter(Boolean).length, 0);
const isOpen = g => State.open || g.id === 1 || State.play[g.id - 1];

/* ഓരോ കളിക്കും സ്വന്തം വിലാസം: #/g7 എന്നത് ഏഴാം കളി നേരിട്ട് തുറക്കും.
   വഴി (path) ഇവിടെയില്ല - കളി ഒറ്റയ്ക്ക് നിൽക്കണം. */
const gameFromHash = () => {
  const m = /^#\/g(\d{1,2})$/.exec(location.hash);
  return m ? GAMES.find(g => g.id === +m[1]) : null;
};
const goGame = (g, replace) => {
  const h = `#/g${g.id}`;
  if (replace) history.replaceState(null, '', h); else history.pushState(null, '', h);
  learn(g, true);
};

const still = matchMedia('(prefers-reduced-motion: reduce)');
function burst(el) {
  if (still.matches || !el?.isConnected) return;
  const r = el.getBoundingClientRect();
  const x = r.left + r.width / 2, y = r.top + r.height / 2;
  for (let i = 0; i < 8; i++) {
    const s = document.createElement('span');
    s.innerHTML = Art.star(true);
    s.style.cssText = `position:fixed;left:${x}px;top:${y}px;width:20px;pointer-events:none;z-index:30`;
    document.body.append(s);
    const a = i / 8 * Math.PI * 2, d = 50 + Math.random() * 40;
    s.firstChild.style.width = '20px';
    s.animate([
      { transform: 'translate(-50%,-50%) scale(.4)', opacity: 1 },
      { transform: `translate(calc(${Math.cos(a) * d}px - 50%),calc(${Math.sin(a) * d - 18}px - 50%)) scale(1)`, opacity: 1, offset: .7 },
      { transform: `translate(calc(${Math.cos(a) * d * 1.2}px - 50%),calc(${Math.sin(a) * d}px - 50%)) scale(.5)`, opacity: 0 },
    ], { duration: 760, easing: 'ease-out', fill: 'both' }).onfinish = () => s.remove();
  }
}

/* മുതിർന്നയാളുടെ പരിശോധന - കുട്ടി ഒറ്റയ്ക്ക് റെക്കോർഡ് ചെയ്യാതിരിക്കാൻ */
const gate = document.getElementById('gate');
let gateThen = null, gateAns = 0;
function askGrownUp(fn) {
  const a = 6 + Math.floor(Math.random() * 4), b = 6 + Math.floor(Math.random() * 4);
  gateThen = fn; gateAns = a * b;
  document.getElementById('gate-q').textContent = `${a} × ${b} എത്ര?`;
  document.getElementById('gate-a').value = '';
  document.getElementById('gate-e').textContent = '';
  gate.showModal();
  document.getElementById('gate-a').focus();
}
document.getElementById('gate-x').onclick = () => gate.close();
document.getElementById('gate-form').onsubmit = e => {
  e.preventDefault();
  if (+document.getElementById('gate-a').value !== gateAns) {
    document.getElementById('gate-e').textContent = 'ശരിയായില്ല. ഒരു മുതിർന്നയാളെ വിളിക്കൂ.';
    return;
  }
  gate.close();
  gateThen?.();
};

const header = () => `<div class="top"><div class="brand">${Art.logo()}<b>റുമ്മാൻ<span>കളികൾ</span></b></div>
  <span class="pill">${Art.star(true)}${totalStars()} / ${GAMES.length * 3}</span></div>`;

/* വിളക്ക് ഒരു കൂട്ടുകാരൻ - മുഖമില്ല, ജീവിയല്ല. ഓരോ ദിവസവും ഒരു വരി. */
function guideLine() {
  const next = GAMES.find(g => !State.play[g.id] && isOpen(g));
  if (!next) return 'എല്ലാ കളിയും കഴിഞ്ഞു. ഇന്ന് ഒരു കളി വീണ്ടും കളിച്ചാലോ?';
  if (!Object.keys(State.play).length) return 'ഇന്ന് ഒന്നാമത്തെ കളി നോക്കൂ. വിളക്ക് കൂടെയുണ്ട്.';
  return `ഇനി നോക്കാം: ${next.title}.`;
}

function home() {
  if (location.hash && location.hash !== '#/') history.replaceState(null, '', '#/');
  screen(`${header()}
  <div class="hero"><h1>കളിച്ചു പഠിക്കാം</h1>
    <p>${GAMES.length} കളി. ഓരോന്നിലും പഠിക്കാം, കളിക്കാം, മൂന്നു നക്ഷത്രം വരെ നേടാം.</p>
    <div class="guide">${Art.lanternIcon()}<p>${guideLine()}</p></div></div>
  <div class="wall" aria-label="ബാഡ്ജുകൾ">${BADGES.map(b => `<span class="badge${State.badges[b.id] ? ' got' : ''}">${Art.star(!!State.badges[b.id])}<small>${b.ml}</small></span>`).join('')}</div>
  <div class="cards">${GAMES.map(g => `<button class="card" data-g="${g.id}" ${isOpen(g) ? '' : 'aria-disabled="true"'}>
      <span class="pic">${Art.icon(g.icon)}</span>
      <span><b>${g.title}</b><small>${isOpen(g) ? g.sub : 'ആദ്യം മുൻപത്തെ കളി കളിക്കൂ'}</small></span>
      <span class="st">${starRow(g)}</span>
    </button>`).join('')}</div>
  <div class="cards" style="grid-template-columns:1fr">
    <button class="card" id="grown"><span class="pic">${Art.icon('grown')}</span>
      <span><b>മാതാപിതാക്കൾക്ക്</b><small>ക്രമീകരണങ്ങളും ഒരു കുറിപ്പും</small></span></button>
  </div>`);
  app.querySelectorAll('[data-g]').forEach(b => b.onclick = () => {
    const g = GAMES.find(x => x.id === +b.dataset.g);
    isOpen(g) ? goGame(g) : toast(`${g.id - 1} -ാം കളി കഴിഞ്ഞിട്ട് ഇതു തുറക്കും.`);
  });
  $('#grown').onclick = () => askGrownUp(parents);
}

const bar = (title, pct, back, clock) => `<div class="bar">
  <button class="bare" data-back="${back}">← പുറകോട്ട്</button>
  <h1>${title}</h1>${clock ? '<span class="clock" id="clock" aria-hidden="true">0:00</span>' : '<span style="width:84px"></span>'}</div>
  <div class="dots"><i style="width:${pct}%"></i></div>`;

function learn(g, direct) {
  const a = g.learn.q ? QURAN[g.learn.q] : g.learn.ar;
  screen(`<div class="stage">${bar(g.title, 15, 'home')}
    <div class="les">
      <div class="art">${Art.scene(g.icon)}</div>
      <h2>${g.learn.t}</h2><p>${g.learn.x}</p>
      ${voiceLine()}
      ${a ? `<div class="say"><p class="ar" lang="ar">${a.ar}</p><p class="tr">${a.tr}</p><p>${a.ml || ''}</p></div>` : ''}
      <div class="row end">
        ${a ? `<button class="sun" id="hear">${Art.speaker}കേൾക്കാം</button>` : ''}
        <button class="go" id="next">കളിക്കാം</button>
      </div>
    </div></div>`);
  app.querySelector('[data-back]').onclick = () => { history.replaceState(null, '', '#/'); home(); };
  if (a) $('#hear').onclick = () => Sound.say(g.learn.q ? { q: g.learn.q } : { ar: g.learn.ar.ar });
  $('#next').onclick = () => {
    State.learn[g.id] = 1; save();
    play(g, direct);
  };
}

function play(g) {
  screen(`<div class="stage">${bar(g.title, 40, 'home', true)}<div class="play"></div></div>`);
  app.querySelector('[data-back]').onclick = () => { history.replaceState(null, '', '#/'); home(); }; // a child can always leave a game
  RG.misses = 0;
  surpriseRolled = false;
  t0 = Date.now();
  const chip = $('#clock');
  tick = setInterval(() => { if (chip.isConnected) chip.textContent = mmss(Math.floor((Date.now() - t0) / 1000)); }, 1000);
  Games[g.type]($('.play'), g.cfg, () => win(g));
}

function win(g) {
  stopClock();
  State.play[g.id] = 1;
  const secs = Math.max(1, Math.round((Date.now() - t0) / 1000));
  const clean = RG.misses === 0;
  const prev = bestOf(g.id);
  const better = !prev || secs < prev;
  if (better) State.best[g.id] = secs;
  State.clean = clean ? (State.clean || 0) + 1 : 0;
  save();
  const got = earn(secs, clean); save();
  const next = GAMES[g.id];
  const allDone = GAMES.every(x => State.play[x.id]) && GAMES.length >= TOTAL_GAMES;
  screen(`<div class="win">
    <div class="big">${Art.scene(g.icon)}</div>
    <h1>${allDone ? 'എല്ലാ കളിയും കഴിഞ്ഞു!' : 'മാഷാ അല്ലാഹ്, കൊള്ളാം!'}</h1>
    ${starRow(g)}
    ${surprise()}
    <p class="time">നേരം ${mmss(secs)}${better ? ' · പുതിയ വേഗം!' : ` · മുൻപ് ${mmss(prev)}`}${State.clean > 1 ? ` · ${State.clean} കളി തുടർച്ച` : ''}</p>
    ${got.length ? `<p class="badgenew">പുതിയ ബാഡ്ജ്: ${got.join(', ')}</p>` : ''}
    ${voiceLine()}
    <div class="card2"><h2>വീട്ടിൽ ചെയ്തു നോക്കൂ</h2><p>${g.home}</p>
      ${State.home[g.id] ? '<p><b>ഒരു മുതിർന്നയാൾ കണ്ടു. ⭐</b></p>'
        : '<button class="quiet" id="did">ഞങ്ങൾ ഒരുമിച്ചു ചെയ്തു</button>'}</div>
    <div class="row" style="justify-content:center">
      ${next ? `<button class="go green" id="next">അടുത്തത്: ${next.title}</button>` : ''}
      <button class="quiet" id="map">എല്ലാ കളികളും</button></div></div>`);
  $('#map').onclick = () => { history.replaceState(null, '', '#/'); home(); };
  if (next) $('#next').onclick = () => goGame(next);
  if ($('#did')) $('#did').onclick = () => askGrownUp(() => { State.home[g.id] = 1; save(); win(g); });
  Sound.chime();
  burst($('.win .big'));
}

function parents() {
  screen(`<div class="stage">${bar('മാതാപിതാക്കൾക്ക്', 100, 'home')}
    <div class="par">
      <section><h2>എങ്ങനെ ഉപയോഗിക്കാം</h2>
        <p>ഓരോ കളിക്കും മൂന്നു നക്ഷത്രം: പഠിച്ചു, കളിച്ചു, വീട്ടിൽ ഒരു മുതിർന്നയാളോടൊപ്പം ചെയ്തു. മൂന്നാമത്തെ നക്ഷത്രം ചേർക്കാൻ ഒരു മുതിർന്നയാളുടെ പരിശോധന വേണം.</p>
        <div class="row"><button class="quiet" id="open">${State.open ? 'ക്രമത്തിൽ തുറക്കൂ' : 'എല്ലാ കളിയും തുറക്കൂ'}</button>
        <button class="quiet" id="reset">നക്ഷത്രം മായ്ക്കൂ</button></div></section>
      <section><h2>ഓരോ കളിയും എന്ത് പഠിപ്പിക്കുന്നു</h2>
        ${GAMES.map(g => `<p><b>${g.title}</b> — ${g.teach}<br><small>ഇല്ലാത്തത്: ${g.notTeach}</small>${g.source ? `<br><small class="src">അടിസ്ഥാനം: ${g.source}</small>` : ''}</p>`).join('')}
      </section>
      <section><h2>നേരവും ബാഡ്ജും</h2>
        <p>ഓരോ കളിയിലും ഒരു ചെറിയ ഘടികാരം ഓടും. ഏറ്റവും വേഗത്തിലുള്ള നേരം ഓർത്തുവയ്ക്കും, പക്ഷേ അത് ഒരു ലക്ഷ്യമല്ല - കളി കഴിഞ്ഞാൽ മതി. ബാഡ്ജുകൾ ശ്രമത്തിനാണ്, വേഗത്തിനല്ല: തെറ്റില്ലാതെ കളിച്ചാൽ, അഞ്ചും പത്തും കളി കഴിഞ്ഞാൽ, മൂന്നു കളി തുടർച്ചയായി കളിച്ചാൽ. ഒരു ബാഡ്ജും എടുത്തുപോകില്ല.</p></section>
      <section><h2>ശബ്ദം</h2>
        <p>അറബി വാക്കുകൾ ഉപകരണത്തിന്റെ സ്വന്തം അറബി ശബ്ദത്തിൽ കേൾക്കും. ഖുർആൻ എപ്പോഴും മഹ്മൂദ് ഖലീൽ അൽ-ഹുസരി വായിക്കുന്നതു തന്നെ; അതിന് ഇന്റർനെറ്റ് വേണം. ചൈം മാത്രം കേൾക്കേണ്ടതില്ലെങ്കിൽ ഇവിടെ നിർത്താം.</p>
        <button class="quiet" id="voice" aria-pressed="${State.voice}">${State.voice ? 'ശബ്ദം ഓൺ' : 'ശബ്ദം ഓഫ്'}</button></section>
      <section><h2>ഒരു കുറിപ്പ്</h2>
        <p>പരസ്യമില്ല, ചാറ്റില്ല. നക്ഷത്രങ്ങൾ ഈ ഉപകരണത്തിൽ തന്നെ സൂക്ഷിക്കും. പാഠങ്ങളും വാക്കുകളും <b>levels.js</b> എന്ന ഒറ്റ ഫയലിലുണ്ട് - ഒരു അധ്യാപകന് കോഡ് തൊടാതെ തിരുത്താം. ഉള്ളടക്കം ഒരു അധ്യാപകനെക്കൊണ്ട് ഒന്ന് നോക്കിച്ചിട്ട് കുട്ടിക്ക് കൊടുക്കുന്നത് നല്ലതാണ്.</p></section>
      <section><h2>റുമ്മാനിലേക്ക്</h2>
        <p>ഈ കളികൾ റുമ്മാന്റെ ഭാഗമാണ്. തിരികെ സൈറ്റിലേക്ക് പോകാൻ താഴെ അമർത്തൂ.</p>
        <a class="quiet" href="https://rumman-kids.pages.dev/" style="display:inline-flex;align-items:center;text-decoration:none">റുമ്മാൻ സൈറ്റ്</a></section>
    </div></div>`);
  app.querySelector('[data-back]').onclick = home;
  $('#open').onclick = () => { State.open = !State.open; save(); parents(); };
  $('#voice').onclick = () => { State.voice = !State.voice; save(); if (!State.voice) Sound.stop(); parents(); };
  $('#reset').onclick = e => {
    if (!e.target.dataset.sure) { e.target.dataset.sure = '1'; e.target.textContent = 'ഉറപ്പാണോ? വീണ്ടും അമർത്തൂ'; return; }
    State.learn = {}; State.play = {}; State.home = {}; State.best = {}; State.badges = {}; State.clean = 0; save(); parents(); toast('നക്ഷത്രങ്ങളും ബാഡ്ജും മായ്ച്ചു.');
  };
}

const bootGame = gameFromHash();
bootGame ? learn(bootGame, true) : home();

// പിന്നോട്ടും മുന്നോട്ടും അമർത്തിയാൽ വിലാസം അനുസരിച്ച് തുറക്കണം
addEventListener('hashchange', () => {
  const g = gameFromHash();
  if (g) { if ($('.play') === null) learn(g, true); }
  else if (!app.querySelector('.win')) home();
});

// ഓഫ്ലൈനായി കളിക്കാൻ: ഒരു പ്രാവശ്യം തുറന്നാൽ എല്ലാം ഈ ഉപകരണത്തിൽ സൂക്ഷിക്കും.
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').then(r => r.update()).catch(() => { /* offline caching is optional */ });
  // പുതിയ പതിപ്പ് എത്തിയാൽ അടുത്ത തവണ തുറക്കുമ്പോൾ തന്നെ അത് കിട്ടും.
  navigator.serviceWorker.addEventListener('controllerchange', () => { /* no reload: the games hold no long state */ });
}
