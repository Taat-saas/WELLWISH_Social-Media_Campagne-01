// R1-2 · « Combien de temps perds-tu à ressaisir ? » — Pilier 01
import { PILIERS, ctaEnd, appWindow, a, anim, scene, kinetic, captions, checklist, signoff, page, typed, ticker, stamp, big, dataFlow, RED, G } from '../lib.mjs';
const P = PILIERS[1];
export const meta = { id: 'R1-2', voice: 'voice/R1-2.mp3', total: 39.3, cta: { t: 32.2, file: 'voice/cta/R1-2.mp3' }, sfx: [['whoosh',.05,.5],['typing',3.5,.35],['typing',5.4,.35],['whoosh',8.85,.45],['tick',10.8,.6],['tick',12.3,.6],['tick',13.3,.6],['impact',14.6,.5],['notif',17.1,.5],['whoosh',18.35,.45],['success',22.2,.5],['tick',25.1,.6],['tick',26.4,.6],['whoosh',27.85,.45],['whoosh',32.0,.45],['button',33.6,.5],['notif',36.3,.55]], music: '../mus/app.mp3', musicOff: 40, cover: 2.4 };
const S = [0, 3.1, 8.9, 18.4, 24.0, 27.9, 32.0];

const caps = captions([
  ['Un devis, puis la facture,', 3.24, 4.98], ['puis le CRM, puis le planning.', 5.08, 6.9],
  ['Même info, <span>quatre saisies</span>.', 7.1, 8.8],
  ['Faisons le calcul sur une simulation :', 9.01, 10.65], ['5 minutes par dossier,', 10.77, 12.15],
  ['4 saisies, 20 dossiers par semaine.', 12.24, 14.45], ['Ça fait plus de <span>6 heures</span>…', 14.57, 15.95],
  ['… chaque semaine.', 16.02, 16.95], ['Sans compter les fautes de frappe.', 17.05, 18.35],
  ['La règle d\'or :', 18.55, 19.45], ['une donnée ne devrait être saisie', 19.55, 21.1], ['<span>qu\'une seule fois</span>.', 21.21, 21.95],
  ['Ensuite, elle doit circuler toute seule.', 22.02, 23.9],
  ['Comment ?', 24.09, 24.5], ['En connectant tes outils,', 24.58, 25.75], ['ou en les réunissant dans <span>une seule application</span>.', 25.85, 27.85],
  ['Ce que tu gagnes, ce n\'est pas que du temps.', 28.08, 29.85], ['C\'est des <span>données justes</span>, partout.', 29.95, 31.7],
]);

const win = (lbl, x, y, t, txt = 'Martin & Fils') => `<div class="file" style="left:${x}px;top:${y}px;width:440px;flex-direction:column;align-items:flex-start;gap:12px;--r:0deg;${anim(a('dropIn', t, .45, 'pop'))}">
  <span class="mark" style="color:${P.deep}">${lbl}</span><div style="font:600 34px Geist;width:100%;border-bottom:3px solid #E3E7EF;padding-bottom:8px">Client : ${typed(txt, t + .3, 20)}</div></div>`;

const s0 = scene(S[0], S[1], `
  <div style="position:absolute;top:360px;left:0;right:0;text-align:center">${big('×4', .1, P, 260)}</div>
  <div style="position:absolute;top:720px;left:0;right:0">${kinetic('Tu tapes le même nom de client *combien* de fois ?', .15, P, { size: 92, step: .09 })}</div>`);

const s1 = scene(S[1], S[2], `
  ${win('Devis', 70, 330, 3.2)}${win('Facture', 570, 470, 4.05)}${win('CRM', 70, 640, 5.1)}${win('Planning', 570, 790, 6.2)}
  <div style="position:absolute;top:1090px;left:0;right:0;text-align:center;font:800 70px Bricolage;letter-spacing:-.03em;${anim(a('popIn', 7.15, .45, 'pop'))}">1 info = <span style="color:${RED}">4 saisies</span></div>`);

const row = (lbl, val, t) => `<div style="display:flex;justify-content:space-between;align-items:center;font:700 52px Geist;padding:18px 0;border-bottom:3px solid #E3E7EF;${anim(a('fadeRight', t, .4))}"><span>${lbl}</span><b style="color:${P.a};font-family:Bricolage;font-size:64px">${val}</b></div>`;
const s2 = scene(S[2], S[3], `
  <div style="position:absolute;top:310px;left:0;right:0;text-align:center">${stamp('Simulation', 9.1)}</div>
  <div style="position:absolute;top:400px;left:110px;right:110px">
    ${row('Minutes par dossier', '5', 10.8)}${row('Saisies', '× 4', 12.3)}${row('Dossiers / semaine', '× 20', 13.3)}</div>
  <div style="position:absolute;top:830px;left:0;right:0;text-align:center;font:800 150px Bricolage;letter-spacing:-.04em;${anim(a('popIn', 14.6, .45, 'pop'))}">
    ${ticker([['0 h', 14.6], ['2 h', 14.75], ['4 h', 14.9], ['6 h 40', 15.05]])}</div>
  <div style="position:absolute;top:1010px;left:0;right:0;text-align:center;font:700 46px Geist;${anim(a('fadeUp', 16.0, .4))}">par semaine</div>
  <div style="position:absolute;top:1120px;left:0;right:0;text-align:center;font:600 44px GeistMono;${anim(a('popIn', 17.1, .4, 'pop'))}">Client : Ma<span style="background:#FDE2E0;color:${RED};border-radius:8px;padding:0 4px">tr</span>in & Fils <b style="color:${RED}">✕</b></div>`);

const outs = [['Devis', 140, 980], ['Facture', 400, 1080], ['CRM', 680, 1080], ['Planning', 940, 980]];
const s3 = scene(S[3], S[4], `
  <div style="position:absolute;top:310px;left:0;right:0">${kinetic('Une donnée, *une* saisie.', 18.6, P, { size: 104, step: .12 })}</div>
  <div style="position:absolute;left:290px;top:560px;width:500px;text-align:center;background:#fff;border-radius:26px;padding:26px;font:700 42px Geist;box-shadow:0 18px 40px #12152B1f;${anim(a('popIn', 19.6, .45, 'pop'))}">Martin & Fils <span style="color:#12B76A">✓</span></div>
  ${dataFlow(22.0, P, outs.map(([, x, y]) => `M540 680 C 540 820, ${x} 820, ${x} ${y - 40}`), { n: 2, dur: 1.2, h: 1300 })}
  ${outs.map(([l, x, y], i) => `<div style="position:absolute;left:${x - 110}px;top:${y - 30}px;width:220px;text-align:center;background:${P.soft};color:${P.deep};border-radius:18px;padding:16px 0;font:700 34px Geist;${anim(a('popIn', 22.2 + i * .15, .4, 'pop'))}">${l}</div>`).join('')}`);

const s4 = scene(S[4], S[5], `
  <div style="position:absolute;top:330px;left:100px;right:80px"><p class="mark" style="margin-bottom:34px;color:${P.deep}">2 façons de faire</p>
  ${checklist(['Connecter tes outils entre eux', 'Ou les réunir dans une seule application'], 24.6, P, 1.3)}</div>
  ${appWindow(26.0, P, { title: 'Une seule application', x: 200, y: 700, w: 680, h: 560 })}`);

const s5 = scene(S[5], S[6], `
  <div style="position:absolute;top:420px;left:0;right:0">${kinetic('Du temps gagné. Des données *justes.*', 28.1, P, { size: 100, step: .1 })}</div>`);
const s6 = ctaEnd(32.2, P, 'connecter tes outils et *automatiser* tes saisies', 4.35, 38.2);

export const html = () => page(P, `${s0}${s1}${s2}${s3}${s4}${s5}${s6}${caps}`);
