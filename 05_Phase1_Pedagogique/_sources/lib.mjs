// WELLWISH — bibliothèque de composants animés pour les contenus pédagogiques (phase 1).
// Chaque composant renvoie du HTML/SVG. Les animations sont des animations CSS à délai absolu
// (en secondes depuis le début de la vidéo) : le moteur de rendu fige toutes les animations
// à l'instant t, image par image. Aucun composant ne dépend d'une bibliothèque externe.

export const PILIERS = {
  1: { n: '01', nom: 'Performance opérationnelle', a: '#315CFF', b: '#7C3AED', soft: '#F2EEFF', deep: '#5B21B6', ink: '#fff' },
  2: { n: '02', nom: 'Sites internet & conversion', a: '#FF6B1A', soft: '#FFF0E6', deep: '#C2470A', ink: '#fff' },
  3: { n: '03', nom: 'Référencement & visibilité', a: '#12B76A', soft: '#E6F8EF', deep: '#0B7A47', ink: '#fff' },
  4: { n: '04', nom: 'Marketing digital & contenu', a: '#8B3DFF', soft: '#F1E9FF', deep: '#5E1FC7', ink: '#fff' },
  5: { n: '05', nom: 'E-commerce & marques', a: '#FFC300', soft: '#FFF7D6', deep: '#8A6A00', ink: '#12152B' },
};
export const G = P => P.b ? `linear-gradient(120deg,${P.a} 0%,${P.b} 100%)` : P.a;
export const NAVY = '#12152B', RED = '#F04438', GREEN = '#12B76A', BG = '#FCFAF8';

// animation helper : a('pop', 1.2, .5) → "pop .5s cubic-bezier(...) 1.2s both"
const EASE = { pop: 'cubic-bezier(.34,1.56,.64,1)', in: 'cubic-bezier(.16,1,.3,1)', lin: 'linear' };
export const a = (name, t, d = .5, e = 'in', extra = '') => `${name} ${d}s ${EASE[e] || e} ${t}s ${extra || 'both'}`;
export const anim = (...xs) => `animation:${xs.join(',')};`;

// Scène : visible de t0 à t1, entrée/sortie en fondu-glissé
export const scene = (t0, t1, inner, cls = '') =>
  `<section class="sc ${cls}" style="${anim(a('scIn', t0, .45), a('scOut', t1 - .3, .3, 'in', 'forwards'))}">${inner}</section>`;

// Étiquette de pilier, en haut
export const pillarTag = (P, t = 0) =>
  `<div class="ptag" style="${anim(a('fadeDown', t + .1, .5))}"><b style="background:${G(P)};color:${P.ink}">PILIER ${P.n}</b><span>${P.nom}</span></div>`;

// Titre cinétique : mots révélés un à un ; *mot* = mot surligné à la couleur du pilier
export const kinetic = (txt, t, P, { size = 112, step = .09, cls = '' } = {}) => {
  const words = txt.split(' ').reduce((acc, w) => (/^[?!:;»]$/.test(w) && acc.length ? (acc[acc.length - 1] += '\u00a0' + w) : acc.push(w), acc), []);
  return `<h1 class="kin ${cls}" style="font-size:${size}px">${words.map((w, i) => {
    const hi = w.startsWith('*'), m = w.match(/^\*?([^*]*)\*?(.*)$/), ww = m[1], tail = m[2];
    return `<span class="w" style="${anim(a('wordUp', t + i * step, .5))}${hi ? `--hl:${P.a};` : ''}"${hi ? ' data-hl' : ''}>${hi ? `<i style="${anim(a('hlBar', t + i * step + .25, .45))}background:${G(P)}"></i>` : ''}<em style="${hi && P.ink === '#fff' ? anim(a('toWhite', t + i * step + .3, .35)) : ''}">${ww}</em>${tail ? `<em>${tail}</em>` : ''}</span>`;
  }).join(' ')}</h1>`;
};

// Sous-titres incrustés (lisible sans le son) : liste de [texte, début, fin]
export const captions = (list) => `<div class="caps">${list.map(([txt, t0, t1]) =>
  `<p style="${anim(a('capIn', t0, .2), a('capOut', t1 - .12, .12, 'lin', 'forwards'))}"><span class="ct">${txt}</span></p>`).join('')}</div>`;

// Icône de tableur
export const sheetIcon = (size = 220, extra = '') => `<svg width="${size}" height="${size}" viewBox="0 0 100 100" style="${extra}">
  <rect x="14" y="6" width="72" height="88" rx="10" fill="#1D8F4E"/><rect x="24" y="22" width="52" height="56" rx="4" fill="#fff"/>
  <g stroke="#1D8F4E" stroke-width="3"><line x1="24" y1="36" x2="76" y2="36"/><line x1="24" y1="50" x2="76" y2="50"/><line x1="24" y1="64" x2="76" y2="64"/><line x1="44" y1="22" x2="44" y2="78"/></g></svg>`;

// Carte « fichier »
export const fileCard = (name, t, { x = 0, y = 0, rot = 0, warn = false } = {}) =>
  `<div class="file" style="left:${x}px;top:${y}px;--r:${rot}deg;${anim(a('dropIn', t, .55, 'pop'))}">
    <div class="fi">${sheetIcon(64)}</div><div class="fn">${name}</div>${warn ? `<span class="fw" style="${anim(a('popIn', t + .5, .35, 'pop'))}">!</span>` : ''}</div>`;

// Pastille d'alerte / de validation
export const pill = (txt, t, { ok = false, icon } = {}) =>
  `<div class="pill ${ok ? 'ok' : 'ko'}" style="${anim(a('slideIn', t, .5, 'pop'))}"><span class="pi">${icon || (ok ? '✓' : '✕')}</span>${txt}</div>`;

// Personnage illustré (buste vectoriel) — mood : 'doute' | 'content'
export const character = (t, { mood = 'doute', skin = '#F2C7A5', hair = '#2B1D14', top = '#315CFF', size = 420 } = {}) => {
  const mouth = mood === 'content' ? '<path d="M86 132 Q100 146 114 132" stroke="#5A2E1E" stroke-width="4" fill="none" stroke-linecap="round"/>'
    : '<path d="M88 138 Q100 130 112 138" stroke="#5A2E1E" stroke-width="4" fill="none" stroke-linecap="round"/>';
  const brows = mood === 'content' ? '<path d="M72 92 Q80 86 88 92M112 92 Q120 86 128 92" stroke="#2B1D14" stroke-width="4" fill="none" stroke-linecap="round"/>'
    : '<path d="M72 90 L88 94M112 94 L128 88" stroke="#2B1D14" stroke-width="4" fill="none" stroke-linecap="round"/>';
  return `<svg class="char" width="${size}" height="${size * 1.1}" viewBox="0 0 200 220" style="${anim(a('popIn', t, .6, 'pop'), a('bob', t + .6, 2.4, 'ease-in-out', 'infinite'))}">
    <path d="M30 220 Q30 160 100 158 Q170 160 170 220Z" fill="${top}"/>
    <rect x="88" y="140" width="24" height="26" rx="8" fill="${skin}"/>
    <ellipse cx="100" cy="104" rx="46" ry="52" fill="${skin}"/>
    <path d="M54 100 Q50 48 100 46 Q152 48 146 100 Q140 70 100 68 Q66 68 54 100Z" fill="${hair}"/>
    <circle cx="82" cy="106" r="5" fill="#2B1D14"/><circle cx="118" cy="106" r="5" fill="#2B1D14"/>${brows}${mouth}
    ${mood === 'doute' ? `<g style="${anim(a('scratch', t + .8, .8, 'ease-in-out', '3 both'))};transform-origin:150px 80px"><ellipse cx="152" cy="74" rx="14" ry="12" fill="${skin}"/></g>` : ''}
  </svg>`;
};

// Bulle de pensée / dialogue
export const bubble = (txt, t, { x = 0, y = 0, w = 560 } = {}) =>
  `<div class="bub" style="left:${x}px;top:${y}px;width:${w}px;${anim(a('popIn', t, .5, 'pop'))}">${txt}</div>`;

// Icône barrée (cloche, coche, personnes) avec libellé
const ICONS = {
  bell: '<path d="M50 18c-14 0-24 10-24 26v16l-8 10h64l-8-10V44c0-16-10-26-24-26zM42 76a8 8 0 0016 0" fill="none" stroke="currentColor" stroke-width="7" stroke-linejoin="round"/>',
  check: '<circle cx="50" cy="50" r="34" fill="none" stroke="currentColor" stroke-width="7"/><path d="M34 51l11 11 22-24" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>',
  users: '<circle cx="36" cy="38" r="12" fill="none" stroke="currentColor" stroke-width="7"/><circle cx="66" cy="38" r="12" fill="none" stroke="currentColor" stroke-width="7"/><path d="M14 80c2-14 12-20 22-20s20 6 22 20M44 80c2-14 12-20 22-20s20 6 22 20" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round"/>',
  repeat: '<path d="M24 42a26 26 0 0146-14l6-6v20H56l7-7a17 17 0 00-30 7M76 58a26 26 0 01-46 14l-6 6V58h20l-7 7a17 17 0 0030-7" fill="currentColor"/>',
};
export const crossedIcon = (name, label, t, P) =>
  `<div class="xi" style="${anim(a('popIn', t, .45, 'pop'))}"><div class="xic" style="color:${P.b || P.a}"><svg viewBox="0 0 100 100" width="150" height="150">${ICONS[name]}</svg>
   <svg class="xbar" viewBox="0 0 100 100" width="150" height="150"><line x1="16" y1="84" x2="84" y2="16" stroke="${RED}" stroke-width="9" stroke-linecap="round" pathLength="1" style="stroke-dasharray:1;${anim(a('draw', t + .45, .35))}"/></svg></div><span>${label}</span></div>`;

// Fenêtre de logiciel / application métier avec tableau de bord
export const appWindow = (t, P, { title = 'Mon application', x = 0, y = 0, w = 760, h = 640 } = {}) => {
  const bars = [62, 88, 54, 96, 74];
  return `<div class="appw" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${anim(a('zoomIn', t, .6, 'pop'))}">
    <div class="abar"><i></i><i></i><i></i><span>${title}</span></div>
    <div class="abody"><nav style="background:${P.soft}">${['Clients', 'Devis', 'Planning', 'Factures'].map((n, i) => `<b style="${anim(a('fadeRight', t + .4 + i * .1, .35))}${i === 0 ? `background:${G(P)};color:#fff` : ''}">${n}</b>`).join('')}</nav>
    <main><div class="kpis">${['Dossiers', 'À relancer', 'Cette semaine'].map((k, i) => `<div style="${anim(a('popIn', t + .7 + i * .12, .4, 'pop'))}"><small>${k}</small><b style="color:${P.a}">●</b></div>`).join('')}</div>
    <div class="chart">${bars.map((v, i) => `<span style="height:${v}%;background:${i === 3 ? `linear-gradient(${P.b || P.a},${P.a})` : P.soft};${anim(a('grow', t + 1 + i * .08, .5))}"></span>`).join('')}</div>
    <div class="alert" style="${anim(a('slideIn', t + 1.8, .45, 'pop'))}"><b style="background:${G(P)}">🔔</b>Devis à relancer aujourd'hui · <em>exemple illustratif</em></div></main></div></div>`;
};

// Flux de données : points qui circulent le long de chemins SVG vers un centre
export const dataFlow = (t, P, paths, { dur = 1.4, n = 3, w = 1080, h = 900 } = {}) =>
  `<svg class="flow" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${paths.map((d, i) => `
    <path d="${d}" fill="none" stroke="${P.a}" stroke-opacity=".35" stroke-width="6" stroke-dasharray="14 12" pathLength="1" style="stroke-dasharray:1;${anim(a('draw', t + i * .12, .6))}"/>
    ${Array.from({ length: n }, (_, k) => `<circle r="11" fill="${P.a}" style="offset-path:path('${d}');${anim(a('fadeIn', t + .6, .2), a('travel', t + .6 + k * dur / n + i * .1, dur, 'ease-in-out', 'infinite'))}"/>`).join('')}`).join('')}</svg>`;

// Liste à cocher
export const checklist = (items, t, P, step = 1.1) => `<ul class="chk">${items.map((it, i) =>
  `<li style="${anim(a('fadeRight', t + i * step, .45))}"><b style="border-color:${P.a};${anim(a('fillBox', t + i * step + .5, .3))}--c:${P.b || P.a}"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" pathLength="1" style="stroke-dasharray:1;${anim(a('draw', t + i * step + .6, .3))}"/></svg></b>${it}</li>`).join('')}</ul>`;

// Comparatif « oui / non » de conclusion
export const verdict = (rows, t, P) => `<div class="verd">${rows.map(([lbl, ok], i) =>
  `<div class="vr ${ok ? 'ok' : 'ko'}" style="${anim(a('slideIn', t + i * .5, .5, 'pop'))}"><span>${lbl}</span><b>${ok ? '✓' : '✕'}</b></div>`).join('')}</div>`;

// Signature discrète de fin
export const signoff = (t, P, cta) => `<div class="sign" style="${anim(a('fadeUp', t, .5))}">
  <p class="cta" style="background:${G(P)};color:${P.ink}">${cta}</p>
  <div class="sl"><img src="../../assets/logo/WELLWISH_logo-horizontal_gradient.svg"/></div></div>`;

export const CSS = (P) => `
@import url(../../src/ds.css);
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1080px;height:1920px;overflow:hidden;background:${BG};font-family:Geist,sans-serif;color:${NAVY}}
.bgdots{position:absolute;inset:0;background-image:radial-gradient(${P.b || P.a}22 2px,transparent 2.5px);background-size:44px 44px;mask-image:linear-gradient(#000,transparent 70%)}
.blob{position:absolute;border-radius:50%;filter:blur(0);opacity:.55}
.sc{position:absolute;inset:0;opacity:0}
.ptag{position:absolute;top:120px;left:0;right:0;display:flex;justify-content:center;gap:16px;align-items:center;font:500 26px GeistMono;letter-spacing:.12em;text-transform:uppercase;z-index:20}
.ptag b{padding:10px 18px;border-radius:999px;font-weight:500}
.ptag span{color:${NAVY}B0}
.kin{font-family:Bricolage;font-weight:800;line-height:1.02;letter-spacing:-.035em;text-align:center;padding:0 70px}
.kin .w{display:inline-block;position:relative;opacity:0}
.kin .w i{position:absolute;left:-8px;right:-8px;top:8%;bottom:2%;border-radius:14px;transform-origin:left;z-index:0}
.kin .w em{position:relative;z-index:1;font-style:normal}
.caps{position:absolute;left:60px;right:60px;top:1440px;height:260px;z-index:30}
.caps p{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;text-align:center;font:700 50px/1.18 Geist;letter-spacing:-.01em;opacity:0;padding:0 20px}
.caps p .ct{display:block}.caps p .ct span{background:${G(P)};color:#fff;padding:2px 14px;border-radius:10px;box-decoration-break:clone;-webkit-box-decoration-break:clone}
.file{position:absolute;width:420px;display:flex;align-items:center;gap:18px;background:#fff;border-radius:22px;padding:18px 24px;box-shadow:0 18px 40px #12152B1f,0 2px 0 #12152B10;transform:rotate(var(--r));opacity:0}
.fn{font:500 27px GeistMono;letter-spacing:-.02em;white-space:nowrap}
.fw{position:absolute;right:-16px;top:-16px;width:52px;height:52px;border-radius:50%;background:${RED};color:#fff;font:800 32px Bricolage;display:grid;place-items:center;opacity:0}
.pill{display:flex;align-items:center;gap:22px;font:700 46px Geist;padding:24px 34px;border-radius:24px;background:#fff;box-shadow:0 14px 34px #12152B18;opacity:0}
.pill .pi{width:62px;height:62px;border-radius:50%;display:grid;place-items:center;color:#fff;font:800 34px Bricolage;flex:none}
.pill.ko .pi{background:${RED}}.pill.ok .pi{background:${GREEN}}
.bub{position:absolute;background:#fff;border:4px solid ${NAVY};border-radius:36px;padding:30px 36px;font:700 48px/1.15 Geist;text-align:center;opacity:0;box-shadow:10px 10px 0 ${P.b || P.a}}
.bub:after{content:"";position:absolute;left:70px;bottom:-34px;width:40px;height:40px;background:#fff;border:4px solid ${NAVY};border-top:0;border-left:0;transform:rotate(45deg) skew(12deg,12deg)}
.char{position:absolute;opacity:0}
.xi{display:flex;flex-direction:column;align-items:center;gap:18px;opacity:0;font:700 36px Geist;text-align:center;width:300px}
.xic{position:relative;width:200px;height:200px;border-radius:44px;background:#fff;display:grid;place-items:center;box-shadow:0 14px 34px #12152B18}
.xbar{position:absolute;left:25px;top:25px}
.appw{position:absolute;background:#fff;border-radius:30px;box-shadow:0 30px 80px #12152B2e;overflow:hidden;opacity:0;display:flex;flex-direction:column}
.abar{height:64px;background:${NAVY};display:flex;align-items:center;gap:12px;padding:0 24px}
.abar i{width:16px;height:16px;border-radius:50%;background:#ffffff55}
.abar span{color:#fff;font:500 24px GeistMono;margin-left:14px}
.abody{flex:1;display:flex}
.abody nav{width:200px;padding:22px 14px;display:flex;flex-direction:column;gap:12px}
.abody nav b{font:600 25px Geist;padding:14px 16px;border-radius:14px;opacity:0}
.abody main{flex:1;padding:26px;display:flex;flex-direction:column;gap:24px}
.kpis{display:flex;gap:14px}.kpis div{flex:1;border-radius:18px;background:#F4F6FA;padding:16px;opacity:0}
.kpis small{font:500 20px Geist;color:#12152B99;display:block}.kpis b{font-size:30px}
.chart{height:250px;display:flex;align-items:flex-end;gap:18px;padding:0 10px;border-bottom:3px solid #E3E7EF}
.chart span{flex:1;border-radius:12px 12px 0 0;transform-origin:bottom}
.alert{display:flex;align-items:center;gap:14px;background:#F4F6FA;border-radius:18px;padding:16px;font:600 23px Geist;opacity:0}
.alert b{width:46px;height:46px;border-radius:12px;display:grid;place-items:center;font-size:22px}
.alert em{font:400 18px Geist;color:#12152B88}
.flow{position:absolute;left:0;top:0}
.flow circle{opacity:0;offset-rotate:0deg}
.chk{list-style:none;display:flex;flex-direction:column;gap:30px}
.chk li{display:flex;align-items:center;gap:28px;font:700 50px/1.1 Geist;opacity:0}
.chk li b{width:74px;height:74px;border-radius:20px;border:6px solid;display:grid;place-items:center;flex:none}
.chk svg{width:50px;height:50px;fill:none;stroke:#fff;stroke-width:3.4;stroke-linecap:round;stroke-linejoin:round}
.verd{display:flex;flex-direction:column;gap:26px;width:820px}
.vr{display:flex;justify-content:space-between;align-items:center;background:#fff;border-radius:28px;padding:30px 40px;font:700 52px Geist;box-shadow:0 14px 34px #12152B18;opacity:0}
.vr b{width:84px;height:84px;border-radius:50%;display:grid;place-items:center;color:#fff;font:800 46px Bricolage}
.vr.ok b{background:${GREEN}}.vr.ko b{background:${RED}}
.sign{position:absolute;left:0;right:0;top:1180px;display:flex;flex-direction:column;align-items:center;gap:40px;opacity:0}
.sign .cta{font:700 46px Geist;padding:26px 44px;border-radius:999px}
.sign img{height:58px}
.mark{font:500 22px GeistMono;letter-spacing:.1em;text-transform:uppercase;color:#12152B88}
@keyframes scIn{from{opacity:0;transform:translateY(40px)}to{opacity:1;transform:none}}
@keyframes scOut{from{opacity:1}to{opacity:0;transform:translateY(-30px)}}
@keyframes fadeDown{from{opacity:0;transform:translateY(-20px)}to{opacity:1;transform:none}}
@keyframes fadeUp{from{opacity:0;transform:translateY(30px)}to{opacity:1;transform:none}}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
@keyframes fadeRight{from{opacity:0;transform:translateX(-40px)}to{opacity:1;transform:none}}
@keyframes wordUp{from{opacity:0;transform:translateY(60%) rotate(4deg)}to{opacity:1;transform:none}}
@keyframes toWhite{from{color:#12152B}to{color:#fff}}
@keyframes hlBar{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@keyframes capIn{from{opacity:0;transform:scale(.94)}to{opacity:1;transform:none}}
@keyframes capOut{from{opacity:1}to{opacity:0}}
@keyframes dropIn{from{opacity:0;transform:translateY(-160px) rotate(calc(var(--r) * -2)) scale(.8)}to{opacity:1;transform:rotate(var(--r))}}
@keyframes popIn{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:none}}
@keyframes zoomIn{from{opacity:0;transform:scale(.7) translateY(80px)}to{opacity:1;transform:none}}
@keyframes slideIn{from{opacity:0;transform:translateX(120px)}to{opacity:1;transform:none}}
@keyframes bob{0%,100%{translate:0 0}50%{translate:0 -10px}}
@keyframes scratch{0%,100%{transform:rotate(0)}50%{transform:rotate(-14deg) translateY(-6px)}}
@keyframes shake{0%,100%{transform:rotate(0)}20%{transform:rotate(-6deg)}40%{transform:rotate(6deg)}60%{transform:rotate(-4deg)}80%{transform:rotate(3deg)}}
@keyframes draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
@keyframes grow{from{transform:scaleY(0)}to{transform:scaleY(1)}}
@keyframes travel{0%{offset-distance:0%;opacity:0}12%{opacity:1}88%{opacity:1}100%{offset-distance:100%;opacity:0}}
@keyframes fillBox{from{background:transparent}to{background:var(--c)}}
@keyframes suck{to{opacity:0;transform:translate(var(--tx),var(--ty)) scale(.2) rotate(0)}}
@keyframes pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}
`;
