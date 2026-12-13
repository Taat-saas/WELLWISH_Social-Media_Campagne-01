// R1-1 · « Excel n'est pas un logiciel de gestion » — Pilier 01 (bleu électrique)
// Timings calés sur voice/R1-1.mp3 (silences détectés).
import { G, PILIERS, CSS, a, anim, scene, pillarTag, kinetic, captions, sheetIcon, fileCard, pill, character, bubble, crossedIcon, appWindow, dataFlow, checklist, verdict, signoff, RED } from '../lib.mjs';
const P = PILIERS[1];
export const meta = { id: 'R1-1', voice: 'voice/R1-1.mp3', total: 38.2, music: '../mus/app.mp3', musicOff: 16, cover: 3.4 };

const S = [0, 3.8, 10.1, 17.0, 24.4, 31.66, 35.3, 38.2];
const caps = captions([
  ['Au début, un tableau suffit.', 3.8, 5.35],
  ['Puis arrivent les clients, les devis, le planning…', 5.4, 8.3],
  ['… et <span>un fichier par sujet</span>.', 8.35, 9.95],
  ['Résultat : des versions qui se contredisent,', 10.1, 12.2],
  ['des infos ressaisies <span>trois fois</span>,', 12.2, 14.05],
  ['et une question qui revient :', 14.1, 15.3],
  ['« C\'est lequel, le bon fichier ? »', 15.32, 16.9],
  ['C\'est qu\'un tableur <span>ne relie rien</span> :', 18.95, 20.5],
  ['il ne prévient pas,', 20.55, 21.6],
  ['il ne vérifie pas,', 21.6, 22.6],
  ['il ne partage pas en temps réel.', 22.65, 24.3],
  ['Le bon réflexe :', 24.4, 25.35],
  ['repère les <span>3 tâches</span> que tu refais chaque semaine.', 25.38, 27.85],
  ['Si elles passent par plusieurs fichiers,', 27.9, 29.4],
  ['réunis-les dans <span>un seul outil</span>.', 29.45, 31.5],
  ['Excel reste un excellent outil d\'<span>analyse</span>.', 31.66, 33.85],
  ['Pas un système de gestion.', 33.9, 35.25],
]);

// S0 — Hook : icône tableur qui tremble + titre
const s0 = scene(S[0], S[1], `
  <div style="position:absolute;top:330px;left:0;right:0;display:flex;justify-content:center">
    <div style="position:relative;${anim(a('popIn', .05, .5, 'pop'), a('shake', .7, .6, 'ease-in-out', '2 both'))}">${sheetIcon(300)}
      <span style="position:absolute;right:-30px;top:-20px;width:110px;height:110px;border-radius:50%;background:${RED};color:#fff;font:800 50px Bricolage;display:grid;place-items:center;${anim(a('popIn', 1.9, .45, 'pop'))}">€?</span></div></div>
  <div style="position:absolute;top:760px;left:0;right:0">${kinetic('Ton entreprise tourne sur *Excel* ?', .15, P, { size: 108, step: .1 })}</div>
  <div style="position:absolute;top:1150px;left:0;right:0">${kinetic('Voilà ce que ça te coûte *vraiment.*', 1.9, P, { size: 76, step: .08 })}</div>`);

// S1 — Problème : un fichier devient six
const files = [
  ['clients_v3_FINAL.xlsx', 60, 360, -4], ['devis_2026_bis.xlsx', 560, 420, 3], ['planning_OK_v2.xlsx', 110, 600, 2],
  ['factures_mars.xlsx', 590, 660, -3], ['contacts (1).xlsx', 70, 840, -2], ['suivi_NEW.xlsx', 600, 900, 4]];
const s1 = scene(S[1], S[2], `
  <div style="position:absolute;top:300px;left:0;right:0;text-align:center;${anim(a('fadeUp', 3.9, .4), a('scOut', 5.3, .3, 'in', 'forwards'))}">
    <div style="display:inline-block;${anim(a('popIn', 3.9, .5, 'pop'))}">${sheetIcon(260)}</div>
    <p class="mark" style="margin-top:20px">1 tableau · tout va bien</p></div>
  ${files.map(([n, x, y, r], i) => fileCard(n, 5.5 + i * .42, { x, y, rot: r, warn: i % 2 === 1 })).join('')}
  <div style="position:absolute;top:1130px;left:0;right:0;text-align:center;font:800 64px Bricolage;letter-spacing:-.03em;${anim(a('popIn', 8.5, .5, 'pop'))}">6 fichiers, <span style="background:${G(P)};-webkit-background-clip:text;color:transparent">0 vue d'ensemble</span></div>`);

// S2 — Conséquences : pastilles + personnage qui doute
const s2 = scene(S[2], S[3], `
  <div style="position:absolute;top:290px;left:90px;right:90px;display:flex;flex-direction:column;gap:26px">
    ${pill('Versions contradictoires', 10.3)}${pill('Infos ressaisies 3 fois', 12.3, { icon: '×3' })}</div>
  ${character(14.0, { size: 400, top: P.b })}
  <style>.sc .char{left:90px;top:780px}</style>
  ${bubble('C\'est lequel, le bon fichier ?', 15.3, { x: 430, y: 690, w: 560 })}`);

// S3 — Éducation : pourquoi ? 3 icônes barrées
const s3 = scene(S[3], S[4], `
  <div style="position:absolute;top:300px;left:0;right:0">${kinetic('Le vrai problème, ce n\'est *pas* Excel.', 17.05, P, { size: 84, step: .08 })}</div>
  <div style="position:absolute;top:560px;left:0;right:0;text-align:center;${anim(a('popIn', 19.0, .5, 'pop'))}">
    <span style="display:inline-block;font:800 64px Bricolage;letter-spacing:-.03em;background:${P.soft};color:${P.deep};padding:14px 34px;border-radius:24px">Un tableur ne relie rien</span></div>
  <div style="position:absolute;top:820px;left:40px;right:40px;display:flex;justify-content:space-between">
    ${crossedIcon('bell', 'ne prévient pas', 20.55, P)}${crossedIcon('check', 'ne vérifie pas', 21.6, P)}${crossedIcon('users', 'ne partage pas en temps réel', 22.65, P)}</div>`);

// S4 — Solution : checklist puis les fichiers convergent vers une application
const fl = [[120, 430], [960, 430], [120, 800], [960, 800]];
const s4 = scene(S[4], S[5], `
  <div style="position:absolute;top:300px;left:90px;right:60px;${anim(a('scOut', 28.0, .35, 'in', 'forwards'))}">
    <p class="mark" style="margin-bottom:34px;color:${P.deep}">Le bon réflexe</p>
    ${checklist(['Note tes 3 tâches répétitives', 'Compte les fichiers qu\'elles traversent', 'Plus d\'un ? Centralise.'], 25.0, P, .95)}</div>
  <div style="position:absolute;inset:0;${anim(a('fadeIn', 28.1, .3))}">
    ${dataFlow(28.3, P, fl.map(([x, y]) => `M${x} ${y} C ${x} ${(y + 700) / 2}, 540 ${y < 600 ? 520 : 1000}, 540 760`), { n: 3, dur: 1.5, h: 1300 })}
    ${fl.map(([x, y], i) => `<div style="position:absolute;left:${x - 50}px;top:${y - 50}px;${anim(a('popIn', 28.1 + i * .08, .35, 'pop'), `suck .7s cubic-bezier(.6,0,.4,1) ${29.6 + i * .1}s forwards`)};--tx:${540 - x}px;--ty:${760 - y}px">${sheetIcon(100)}</div>`).join('')}
    ${appWindow(30.1, P, { title: 'Ton application métier', x: 160, y: 470, w: 760, h: 620 })}</div>`);

// S5 — Conclusion
const s5 = scene(S[5], S[7] + 1, `
  <div style="position:absolute;top:330px;left:0;right:0;display:flex;justify-content:center;${anim(a('popIn', 31.7, .4, 'pop'))}">${sheetIcon(170)}</div>
  <div style="position:absolute;top:600px;left:0;right:0;display:flex;justify-content:center">${verdict([['Outil d\'analyse', true], ['Système de gestion', false]], 32.2, P)}</div>
  ${signoff(35.4, P, 'Fais le test des 3 tâches · enregistre ce Reel')}`);

export const html = () => `<!doctype html><html><head><meta charset="utf-8"><style>${CSS(P)}</style></head><body>
<div class="bgdots"></div>
<div class="blob" style="width:900px;height:900px;left:-420px;top:-380px;background:${P.soft}"></div>
<div class="blob" style="width:700px;height:700px;right:-360px;bottom:-200px;background:#E8EEFF"></div>
${pillarTag(P, 0)}${s0}${s1}${s2}${s3}${s4}${s5}${caps}</body></html>`;
