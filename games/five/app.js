// റുമ്മാൻ കളികൾ - ഹോം, പഠനക്കാർഡ്, കളി, നക്ഷത്രം.
const KEY = 'rumman-games-v1';
const State = { learn: {}, play: {}, home: {}, voice: true, open: false };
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
function screen(html) {
  leaving?.(); leaving = null;
  Sound.stop();
  app.innerHTML = html;
  scrollTo(0, 0);
  app.focus({ preventScroll: true });
}

/* മൂന്നു നക്ഷത്രം: പഠിച്ചു, കളിച്ചു, വീട്ടിൽ ചെയ്തു */
const starsOf = g => [State.learn[g.id], State.play[g.id], State.home[g.id]];
const starRow = g => {
  const n = starsOf(g).filter(Boolean).length;
  return `<span class="stars" role="img" aria-label="${n} / 3 നക്ഷത്രം">${starsOf(g).map(s => Art.star(!!s)).join('')}</span>`;
};
const totalStars = () => GAMES.reduce((n, g) => n + starsOf(g).filter(Boolean).length, 0);
const isOpen = g => State.open || g.id === 1 || State.play[g.id - 1];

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

function home() {
  screen(`${header()}
  <div class="hero"><h1>കളിച്ചു പഠിക്കാം</h1>
    <p>അഞ്ചു കളി. ഓരോന്നിലും പഠിക്കാം, കളിക്കാം, മൂന്നു നക്ഷത്രം വരെ നേടാം.</p></div>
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
    isOpen(g) ? learn(g) : toast(`${g.id - 1} -ാം കളി കഴിഞ്ഞിട്ട് ഇതു തുറക്കും.`);
  });
  $('#grown').onclick = () => askGrownUp(parents);
}

const bar = (title, pct, back) => `<div class="bar">
  <button class="bare" data-back="${back}">← പുറകോട്ട്</button>
  <h1>${title}</h1><span style="width:84px"></span></div>
  <div class="dots"><i style="width:${pct}%"></i></div>`;

function learn(g) {
  const a = g.learn.q ? QURAN[g.learn.q] : g.learn.ar;
  screen(`<div class="stage">${bar(g.title, 15, 'home')}
    <div class="les">
      <div class="art">${Art.scene(g.icon)}</div>
      <h2>${g.learn.t}</h2><p>${g.learn.x}</p>
      ${a ? `<div class="say"><p class="ar" lang="ar">${a.ar}</p><p class="tr">${a.tr}</p><p>${a.ml || ''}</p></div>` : ''}
      <div class="row end">
        ${a ? `<button class="sun" id="hear">${Art.speaker}കേൾക്കാം</button>` : ''}
        <button class="go" id="next">കളിക്കാം</button>
      </div>
    </div></div>`);
  app.querySelector('[data-back]').onclick = home;
  if (a) $('#hear').onclick = () => Sound.say(g.learn.q ? { q: g.learn.q } : { ar: g.learn.ar.ar });
  $('#next').onclick = () => {
    State.learn[g.id] = 1; save();
    play(g);
  };
}

function play(g) {
  screen(`<div class="stage">${bar(g.title, 40, 'home')}<div class="play"></div></div>`);
  app.querySelector('[data-back]').onclick = home; // a child can always leave a game
  Games[g.type]($('.play'), g.cfg, () => win(g));
}

function win(g) {
  State.play[g.id] = 1; save();
  const next = GAMES[g.id];
  const allDone = GAMES.every(x => State.play[x.id]) && GAMES.length >= TOTAL_GAMES;
  screen(`<div class="win">
    <div class="big">${Art.scene(g.icon)}</div>
    <h1>${allDone ? 'എല്ലാ കളിയും കഴിഞ്ഞു!' : 'മാഷാ അല്ലാഹ്, കൊള്ളാം!'}</h1>
    ${starRow(g)}
    <div class="card2"><h2>വീട്ടിൽ ചെയ്തു നോക്കൂ</h2><p>${g.home}</p>
      ${State.home[g.id] ? '<p><b>ഒരു മുതിർന്നയാൾ കണ്ടു. ⭐</b></p>'
        : '<button class="quiet" id="did">ഞങ്ങൾ ഒരുമിച്ചു ചെയ്തു</button>'}</div>
    <div class="row" style="justify-content:center">
      ${next ? `<button class="go green" id="next">അടുത്തത്: ${next.title}</button>` : ''}
      <button class="quiet" id="map">എല്ലാ കളികളും</button></div></div>`);
  $('#map').onclick = home;
  if (next) $('#next').onclick = () => learn(next);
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
        ${GAMES.map(g => `<p><b>${g.title}</b> — ${g.teach}<br><small>ഇല്ലാത്തത്: ${g.notTeach}</small></p>`).join('')}
      </section>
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
    State.learn = {}; State.play = {}; State.home = {}; save(); parents(); toast('നക്ഷത്രങ്ങൾ മായ്ച്ചു.');
  };
}

home();

// ഓഫ്ലൈനായി കളിക്കാൻ: ഒരു പ്രാവശ്യം തുറന്നാൽ എല്ലാം ഈ ഉപകരണത്തിൽ സൂക്ഷിക്കും.
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => { /* offline caching is optional */ });
