// എല്ലാ ചിത്രവും ഇവിടെ, SVG ആയി. ഫോട്ടോയില്ല, ഡൗൺലോഡില്ല.
// മുഖം വരയ്ക്കുന്നില്ല. മൃഗങ്ങളെ വരയ്ക്കുന്നില്ല.
const Art = (() => {
  const MAROON = '#a4133c', ROSE = '#e33d5f', GREEN = '#0b5a43', MINT = '#e4f2ec', GREY = '#7d8f88',
        GOLD = '#e9b44c', CREAM = '#fff8ec', INK = '#263238', SOFT = '#c9b8a8';

  const logo = () => `<svg viewBox="0 0 64 64" aria-hidden="true">
    <circle cx="32" cy="37" r="21" fill="${ROSE}"/>
    <path d="M32 17 25 7h14z" fill="${GREEN}"/>
    <circle cx="25" cy="31" r="2.6" fill="#fff" opacity=".55"/>
    <circle cx="33" cy="29" r="2.6" fill="#fff" opacity=".55"/>
    <circle cx="41" cy="33" r="2.6" fill="#fff" opacity=".55"/>
    <circle cx="27" cy="40" r="2.6" fill="#fff" opacity=".55"/>
    <circle cx="37" cy="42" r="2.6" fill="#fff" opacity=".55"/>
  </svg>`;

  const star = on => `<svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.4 6.2 20.5l1.1-6.5L2.6 9.4l6.5-.9z"
      fill="${on ? GOLD : 'none'}" stroke="${on ? '#c8912b' : SOFT}" stroke-width="1.7" stroke-linejoin="round"/></svg>`;

  const speaker = `<svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M4 9h3l4-4v14l-4-4H4z" fill="${GREEN}"/>
    <path d="M15 8.5a5 5 0 010 7M18 6a8.5 8.5 0 010 12" fill="none" stroke="${GREEN}"
      stroke-width="2" stroke-linecap="round"/></svg>`;

  const mosque = (x = 0, y = 0, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="10" y="34" width="80" height="34" rx="4" fill="${GREEN}"/>
    <path d="M50 10c14 8 22 15 22 24H28c0-9 8-16 22-24z" fill="${GREEN}"/>
    <path d="M50 4v6" stroke="${GOLD}" stroke-width="3" stroke-linecap="round"/>
    <rect x="16" y="18" width="8" height="50" rx="3" fill="${GREEN}"/>
    <path d="M16 14a4 4 0 018 0z" fill="${GOLD}"/>
    <rect x="76" y="18" width="8" height="50" rx="3" fill="${GREEN}"/>
    <path d="M76 14a4 4 0 018 0z" fill="${GOLD}"/>
    <path d="M44 68V50a6 6 0 0112 0v18z" fill="${CREAM}"/>
    <path d="M50 30c5 4 8 7 8 11H42c0-4 3-7 8-11z" fill="${GOLD}" opacity=".5"/>
  </g>`;

  const lantern = (x, y, s = 1, lit = true) => `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M0-14v6" stroke="${SOFT}" stroke-width="2"/>
    <path d="M-11-8h22l-3 5h-16z" fill="${GOLD}"/>
    <path d="M-10-2h20l3 18h-26z" fill="${lit ? GOLD : '#efe3cf'}" opacity=".9"/>
    <path d="M-6 20h12l-2 4h-8z" fill="${GOLD}"/>
    <circle cx="0" cy="8" r="4" fill="${CREAM}" opacity="${lit ? '.9' : '.4'}"/>
  </g>`;

  const pencil = (x, y, s = 1, rot = -35) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
    <rect x="-5" y="-30" width="10" height="44" rx="2" fill="${ROSE}"/>
    <rect x="-5" y="-30" width="10" height="8" rx="2" fill="${MAROON}"/>
    <path d="M-5 14h10l-5 12z" fill="#e8cfa8"/>
    <path d="M-2 22h4l-2 4z" fill="${INK}"/>
  </g>`;

  // രണ്ടു കൈപ്പത്തികൾ ചേർത്തു പിടിച്ചിരിക്കുന്നു - വിരലുകളുടെ വരകളോടെ, മുഖമില്ലാതെ.
  const hands = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-4 34C-20 34-30 22-30 6c0-16 8-28 16-28s10 14 10 30v26z" fill="${GREEN}"/>
    <path d="M4 34C20 34 30 22 30 6c0-16-8-28-16-28s-10 14-10 30v26z" fill="${GREEN}"/>
    <path d="M-13 12v18M-22 14v16M13 12v18M22 14v16" stroke="${MINT}" stroke-width="2.2"
      stroke-linecap="round" opacity=".55"/>
    <path d="M-18 40h36" stroke="${GREEN}" stroke-width="7" stroke-linecap="round"/>
  </g>`;

  const crescent = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M12 -22C-12 -14 -12 14 12 22C-2 12 -2 -12 12 -22Z" fill="${GOLD}"/></g>`;

  const icons = {
    trace: `<svg viewBox="0 0 64 64" aria-hidden="true">
      <rect x="4" y="4" width="56" height="56" rx="14" fill="${CREAM}"/>
      <path d="M32 14v26" stroke="${GREEN}" stroke-width="6" stroke-linecap="round" stroke-dasharray="6 6"/>
      ${pencil(48, 46, .8)}</svg>`,
    kalima: `<svg viewBox="0 0 64 64" aria-hidden="true">
      <rect x="4" y="4" width="56" height="56" rx="14" fill="${CREAM}"/>
      <rect x="12" y="16" width="40" height="10" rx="5" fill="${ROSE}"/>
      <rect x="12" y="30" width="30" height="10" rx="5" fill="${GOLD}"/>
      <rect x="12" y="44" width="22" height="8" rx="4" fill="${GREEN}" opacity=".7"/></svg>`,
    adab: `<svg viewBox="0 0 64 64" aria-hidden="true">
      <rect x="4" y="4" width="56" height="56" rx="14" fill="${CREAM}"/>
      <g transform="translate(2 6) scale(.6)">${mosque()}</g></svg>`,
    dua: `<svg viewBox="0 0 64 64" aria-hidden="true">
      <rect x="4" y="4" width="56" height="56" rx="14" fill="${CREAM}"/>
      ${lantern(32, 32, 1.15, true)}</svg>`,
    fast: `<svg viewBox="0 0 64 64" aria-hidden="true">
      <rect x="4" y="4" width="56" height="56" rx="14" fill="${CREAM}"/>
      ${crescent(34, 25, .9)}
      <path d="M12 46h40" stroke="${GREEN}" stroke-width="3" stroke-linecap="round" opacity=".5"/></svg>`,
    wudu: `<svg viewBox="0 0 64 64" aria-hidden="true">
      <rect x="4" y="4" width="56" height="56" rx="14" fill="${CREAM}"/>
      <path d="M20 16h16l-2 12H22z" fill="${GREEN}"/>
      <path d="M28 16V10" stroke="${GREEN}" stroke-width="4" stroke-linecap="round"/>
      <path d="M36 34c5 7 7 10 7 13a7 7 0 01-14 0c0-3 2-6 7-13z" fill="${GOLD}"/>
      <path d="M16 40c3 5 4 7 4 9" stroke="${GREY}" stroke-width="3" stroke-linecap="round" fill="none"/></svg>`,
    salah: `<svg viewBox="0 0 64 64" aria-hidden="true">
      <rect x="4" y="4" width="56" height="56" rx="14" fill="${CREAM}"/>
      <path d="M14 52V30c0-10 8-16 18-16s18 6 18 16v22z" fill="${GREEN}"/>
      <path d="M26 52V38c0-4 3-7 6-7s6 3 6 7v14z" fill="${CREAM}"/>
      <path d="M14 52h36" stroke="${GOLD}" stroke-width="4"/></svg>`,
    numbers: `<svg viewBox="0 0 64 64" aria-hidden="true">
      <rect x="4" y="4" width="56" height="56" rx="14" fill="${CREAM}"/>
      <text x="32" y="44" text-anchor="middle" font-size="30" font-family="Amiri,serif" fill="${GREEN}">١٢٣</text></svg>`,
    months: `<svg viewBox="0 0 64 64" aria-hidden="true">
      <rect x="4" y="4" width="56" height="56" rx="14" fill="${CREAM}"/>
      <rect x="14" y="16" width="36" height="34" rx="6" fill="#fff" stroke="${GREEN}" stroke-width="3"/>
      <path d="M14 26h36" stroke="${GREEN}" stroke-width="3"/>
      <path d="M22 12v8M42 12v8" stroke="${GREEN}" stroke-width="3" stroke-linecap="round"/>
      <circle cx="24" cy="36" r="3" fill="${GOLD}"/><circle cx="32" cy="36" r="3" fill="${GOLD}"/>
      <circle cx="40" cy="36" r="3" fill="${GOLD}"/></svg>`,
    week: `<svg viewBox="0 0 64 64" aria-hidden="true">
      <rect x="4" y="4" width="56" height="56" rx="14" fill="${CREAM}"/>
      <circle cx="14" cy="32" r="4" fill="${GOLD}"/><circle cx="24" cy="32" r="4" fill="${GREEN}"/>
      <circle cx="34" cy="32" r="4" fill="${GREEN}"/><circle cx="44" cy="32" r="4" fill="${GREEN}"/>
      <circle cx="52" cy="32" r="4" fill="${GREEN}"/></svg>`,
    pillars: `<svg viewBox="0 0 64 64" aria-hidden="true">
      <rect x="4" y="4" width="56" height="56" rx="14" fill="${CREAM}"/>
      <path d="M12 52h40" stroke="${GREEN}" stroke-width="4" stroke-linecap="round"/>
      <rect x="16" y="22" width="7" height="26" rx="3" fill="${GREEN}"/>
      <rect x="28.5" y="22" width="7" height="26" rx="3" fill="${GREEN}"/>
      <rect x="41" y="22" width="7" height="26" rx="3" fill="${GREEN}"/>
      <path d="M12 20h40l-6-6H18z" fill="${GOLD}"/></svg>`,
    iman: `<svg viewBox="0 0 64 64" aria-hidden="true">
      <rect x="4" y="4" width="56" height="56" rx="14" fill="${CREAM}"/>
      ${crescent(34, 30, .75)}
      <path d="M18 46h28" stroke="${GREEN}" stroke-width="3" stroke-linecap="round" opacity=".5"/>
      <circle cx="22" cy="54" r="2.6" fill="${GOLD}"/><circle cx="32" cy="54" r="2.6" fill="${GOLD}"/>
      <circle cx="42" cy="54" r="2.6" fill="${GOLD}"/></svg>`,
    quran: `<svg viewBox="0 0 64 64" aria-hidden="true">
      <rect x="4" y="4" width="56" height="56" rx="14" fill="${CREAM}"/>
      <path d="M32 20c-7-4-14-5-22-3v28c8-2 15-1 22 3z" fill="#fff" stroke="${GREEN}" stroke-width="3"/>
      <path d="M32 20c7-4 14-5 22-3v28c-8-2-15-1-22 3z" fill="#fff" stroke="${GREEN}" stroke-width="3"/>
      <path d="M32 20v28" stroke="${GREEN}" stroke-width="3"/>
      <path d="M16 28h10M16 35h8M38 28h10M38 35h8" stroke="${GOLD}" stroke-width="2.5" stroke-linecap="round"/></svg>`,
    nobin: `<svg viewBox="0 0 64 64" aria-hidden="true">
      <rect x="4" y="4" width="56" height="56" rx="14" fill="${CREAM}"/>
      <rect x="18" y="29" width="30" height="24" rx="10" fill="none" stroke="${GREY}" stroke-width="5"/>
      <path d="M25 31V17M32 31V12M39 31V17" fill="none" stroke="${GREY}" stroke-width="5" stroke-linecap="round"/>
      <path d="M18 36 12 30" fill="none" stroke="${GREY}" stroke-width="5" stroke-linecap="round"/></svg>`,
    grown: `<svg viewBox="0 0 64 64" aria-hidden="true">
      <rect x="4" y="4" width="56" height="56" rx="14" fill="${CREAM}"/>
      <rect x="18" y="28" width="28" height="22" rx="6" fill="${GREEN}"/>
      <path d="M24 28v-6a8 8 0 0116 0v6" fill="none" stroke="${GREEN}" stroke-width="5"/>
      <circle cx="32" cy="38" r="3.5" fill="${GOLD}"/></svg>`,
  };

  const scenes = {
    trace: () => `<svg viewBox="0 0 240 200" aria-hidden="true">
      <rect x="10" y="10" width="220" height="180" rx="24" fill="${MINT}"/>
      <path d="M120 40v110" stroke="${SOFT}" stroke-width="16" stroke-linecap="round"/>
      <path d="M120 40v110" stroke="${GREEN}" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 14"/>
      ${pencil(190, 160, 1.2)}</svg>`,
    kalima: () => `<svg viewBox="0 0 240 200" aria-hidden="true">
      <rect x="10" y="10" width="220" height="180" rx="24" fill="${MINT}"/>
      <rect x="42" y="46" width="156" height="30" rx="15" fill="${ROSE}"/>
      <rect x="42" y="86" width="120" height="30" rx="15" fill="${GOLD}"/>
      <rect x="42" y="126" width="86" height="26" rx="13" fill="${GREEN}" opacity=".7"/></svg>`,
    pillars: () => `<svg viewBox="0 0 240 200" aria-hidden="true">
      <rect x="10" y="10" width="220" height="180" rx="24" fill="${MINT}"/>
      <path d="M34 168h172" stroke="${GREEN}" stroke-width="6" stroke-linecap="round"/>
      <path d="M40 64h160l-18-20H58z" fill="${GOLD}"/>
      ${[0, 1, 2, 3, 4].map(k => `<rect x="${48 + k * 32}" y="66" width="14" height="100" rx="6" fill="${GREEN}" ${k % 2 ? 'opacity=".78"' : ''}/>`).join('')}
      <path d="M40 64h160" stroke="${GREEN}" stroke-width="5" stroke-linecap="round"/></svg>`,
    adab: () => `<svg viewBox="0 0 240 200" aria-hidden="true">
      <rect x="10" y="10" width="220" height="180" rx="24" fill="${MINT}"/>
      <g transform="translate(24 20) scale(1.6)">${mosque()}</g>
      ${lantern(206, 62, .9, true)}</svg>`,
    dua: () => `<svg viewBox="0 0 240 200" aria-hidden="true">
      <rect x="10" y="10" width="220" height="180" rx="24" fill="${MINT}"/>
      <circle cx="120" cy="112" r="58" fill="${GOLD}" opacity=".16"/>
      ${lantern(120, 104, 2.1, true)}
      <circle cx="58" cy="52" r="4" fill="${GOLD}"/><circle cx="186" cy="66" r="3" fill="${GOLD}"/>
      <circle cx="74" cy="164" r="3" fill="${GOLD}"/><circle cx="176" cy="150" r="4" fill="${GOLD}"/></svg>`,
    fast: () => `<svg viewBox="0 0 240 200" aria-hidden="true">
      <rect x="10" y="10" width="220" height="180" rx="24" fill="${MINT}"/>
      <path d="M28 150Q120 40 212 150" fill="none" stroke="${SOFT}" stroke-width="4" stroke-dasharray="2 10"/>
      <path d="M28 150h184" stroke="${GREEN}" stroke-width="4" opacity=".4"/>
      <circle cx="120" cy="96" r="20" fill="${GOLD}"/></svg>`,
    nobin: () => `<svg viewBox="0 0 240 200" aria-hidden="true">
      <rect x="10" y="10" width="220" height="180" rx="24" fill="${MINT}"/>
      <rect x="86" y="104" width="68" height="62" rx="22" fill="none" stroke="${GREY}" stroke-width="12"/>
      <path d="M104 108V68M120 108V52M136 108V72" fill="none" stroke="${GREY}" stroke-width="12" stroke-linecap="round"/></svg>`,
    morning: () => `<svg viewBox="0 0 240 200" aria-hidden="true">
      <rect x="10" y="10" width="220" height="180" rx="24" fill="${MINT}"/>
      <rect x="150" y="26" width="58" height="58" rx="10" fill="${CREAM}" stroke="${GREEN}" stroke-width="4"/>
      <path d="M179 26v58M150 55h58" stroke="${GREEN}" stroke-width="4"/>
      <circle cx="196" cy="42" r="11" fill="${GOLD}"/>
      <rect x="26" y="104" width="188" height="44" rx="12" fill="${GREEN}"/>
      <rect x="26" y="96" width="188" height="16" rx="8" fill="${CREAM}"/>
      <rect x="34" y="86" width="52" height="16" rx="8" fill="${GOLD}"/>
      <path d="M132 96v52" stroke="${CREAM}" stroke-width="4" opacity=".5"/>
    </svg>`,
    plate: () => `<svg viewBox="0 0 240 200" aria-hidden="true">
      <rect x="10" y="10" width="220" height="180" rx="24" fill="${MINT}"/>
      <ellipse cx="120" cy="150" rx="82" ry="16" fill="${CREAM}"/>
      <ellipse cx="120" cy="146" rx="58" ry="11" fill="#fff" stroke="${GREEN}" stroke-width="3"/>
      <path d="M78 118a42 30 0 0084 0z" fill="${GOLD}"/>
      <path d="M78 118h84" stroke="${GREEN}" stroke-width="4" stroke-linecap="round"/>
      <circle cx="120" cy="96" r="6" fill="${GOLD}"/>
    </svg>`,
    'mosque-door': () => `<svg viewBox="0 0 240 200" aria-hidden="true">
      <rect x="10" y="10" width="220" height="180" rx="24" fill="${MINT}"/>
      <path d="M60 168V96c0-24 20-40 46-40s46 16 46 40v72z" fill="${GREEN}"/>
      <path d="M106 168v-52c0-12 8-20 18-20s18 8 18 20v52z" fill="${CREAM}"/>
      <path d="M124 96v72" stroke="${GREEN}" stroke-width="3"/>
      <circle cx="150" cy="132" r="3.5" fill="${GOLD}"/>
      <circle cx="124" cy="44" r="7" fill="${GOLD}"/>
      <path d="M60 168h92" stroke="${GOLD}" stroke-width="4"/>
    </svg>`,
    night: () => `<svg viewBox="0 0 240 200" aria-hidden="true">
      <rect x="10" y="10" width="220" height="180" rx="24" fill="#e8eef3"/>
      <path d="M196 40a20 20 0 11-16 32 16 16 0 1016-32z" fill="${GOLD}"/>
      <circle cx="52" cy="44" r="3" fill="${GREEN}" opacity=".5"/>
      <circle cx="78" cy="30" r="2.5" fill="${GREEN}" opacity=".4"/>
      <rect x="26" y="112" width="188" height="44" rx="12" fill="${GREEN}"/>
      <rect x="26" y="104" width="188" height="16" rx="8" fill="${CREAM}"/>
      <rect x="34" y="94" width="52" height="16" rx="8" fill="${GOLD}"/>
      <path d="M132 104v52" stroke="${CREAM}" stroke-width="4" opacity=".5"/>
    </svg>`,
    book: () => `<svg viewBox="0 0 240 200" aria-hidden="true">
      <rect x="10" y="10" width="220" height="180" rx="24" fill="${MINT}"/>
      <path d="M120 66c-16-10-36-12-58-8v78c22-4 42-2 58 8z" fill="${CREAM}" stroke="${GREEN}" stroke-width="4"/>
      <path d="M120 66c16-10 36-12 58-8v78c-22-4-42-2-58 8z" fill="#fff" stroke="${GREEN}" stroke-width="4"/>
      <path d="M120 66v78" stroke="${GREEN}" stroke-width="4"/>
      <path d="M76 84h28M76 100h24M76 116h20M136 84h28M136 100h24" stroke="${GREY}" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
    grown: () => `<svg viewBox="0 0 240 200" aria-hidden="true">
      <rect x="10" y="10" width="220" height="180" rx="24" fill="${MINT}"/>
      <rect x="88" y="96" width="64" height="56" rx="12" fill="${GREEN}"/>
      <path d="M100 96V80a20 20 0 0140 0v16" fill="none" stroke="${GREEN}" stroke-width="10"/>
      <circle cx="120" cy="120" r="7" fill="${GOLD}"/></svg>`,
  };

  const icon = n => icons[n] || icons.dua;
  const scene = n => (scenes[n] || scenes.book)();
  // വിളക്ക് ഒറ്റയ്ക്ക് - ഹോമിലെ കൂട്ടുകാരൻ. മുഖമില്ല, ജീവിയല്ല.
  const lanternIcon = (lit = true) =>
    `<svg class="lamp" viewBox="-18 -20 36 52" aria-hidden="true">${lantern(0, 0, 1, lit)}</svg>`;

  return { logo, star, speaker, icon, scene, mosque, lantern, lanternIcon, pencil, hands, crescent };
})();
