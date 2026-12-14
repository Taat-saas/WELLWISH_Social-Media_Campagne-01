// V2-S01-R1 · WELL PROBLEM · Restauration · « Les réservations perdues pendant le coup de feu »
import { SERIES, ctaV2, a, anim, scene, kinetic, captions, autoCaps, words, at, pageV2, stamp, ticker, RED, GREEN } from '../lib.mjs';
const S = SERIES.PROBLEM, W = words('V2-S01-R1'), T = p => at(W, p);
const CT = T('Chez WELLWISH'), END = W[W.length - 1].end;
export const meta = { id: 'V2-S01-R1', voice: 'voice/V2-S01-R1.mp3', total: +(END + 1.4).toFixed(2), music: '../mus/app.mp3', musicOff: 55, cover: 3.2,
  sfx: [['phone_buzz', .2, .5], ['phone_buzz', 1.4, .5], ['impact', 3.6, .45], ['whoosh', T("C'est une scène") - .1, .45], ['notif', T('Le téléphone passe'), .5],
    ['whoosh', T('Conséquence') - .1, .45], ['sigh', T('ailleurs'), .45], ['notif', T('pour demain'), .45], ['notif', T('pour un groupe'), .45],
    ['whoosh', T('Le mécanisme') - .1, .45], ['whoosh', T('La méthode') - .1, .45], ['tick', T('créneaux'), .5], ['success', T('Une confirmation'), .5], ['notif', T('un rappel'), .5],
    ['whoosh', CT - .2, .45], ['button', CT + 1.4, .5], ['notif', T('Fais le test'), .55]] };

const caps = captions(autoCaps(W, { skipUntil: 5.4, until: CT, hl: ['une table qui part', 'au pire moment', 'sortir la réservation du téléphone', 'tout seul'] }));
const station = (ic, lbl, t, x) => `<div style="position:absolute;left:${x}px;top:560px;width:270px;text-align:center;${anim(a('popIn', t, .4, 'pop'))}">
  <div style="height:220px;border-radius:30px;background:#fff;box-shadow:0 16px 40px #12152B1c;display:grid;place-items:center;font-size:110px;${anim(a('bob', t + .4, 1, 'ease-in-out', 'infinite'))}">${ic}</div>
  <b style="display:block;margin-top:16px;font:800 44px Bricolage">${lbl}</b><span style="font:600 30px Geist;color:${S.deep}">occupé·e</span></div>`;
const phone = (t, x, y, s = 1) => `<div style="position:absolute;left:${x}px;top:${y}px;transform:scale(${s});transform-origin:top left;${anim(a('popIn', t, .4, 'pop'))}">
  <div style="width:240px;height:240px;border-radius:50%;background:${S.soft};display:grid;place-items:center;font-size:120px;${anim(a('shake', t + .2, .5, 'ease-in-out', 'infinite'))}">📞</div>
  <b style="position:absolute;right:-10px;top:-10px;min-width:84px;height:84px;padding:0 14px;border-radius:42px;background:${RED};color:#fff;font:800 46px Bricolage;display:grid;place-items:center">${ticker([['1', t + .3], ['2', t + 1.6], ['3', t + 2.9], ['4', t + 4.2]])}</b></div>`;

const s0 = scene(0, T("C'est une scène") - .2, `
  <div style="position:absolute;top:330px;left:0;right:0;text-align:center;font:800 130px Bricolage;letter-spacing:-.04em;${anim(a('popIn', .1, .4, 'pop'))}">20:30</div>
  <div style="position:absolute;top:480px;left:0;right:0;text-align:center;font:600 44px Geist;color:#585C78;${anim(a('fadeUp', 1.2, .4))}">Plein service</div>
  ${phone(.3, 420, 600)}
  <div style="position:absolute;top:960px;left:0;right:0">${kinetic('Le téléphone sonne… *personne* ne décroche.', 2.2, S, { size: 96, step: .09 })}</div>`);

const s1 = scene(T("C'est une scène") - .2, T('Conséquence') - .2, `
  <div style="position:absolute;top:330px;left:0;right:0;text-align:center"><span class="stamp" style="opacity:1">Restauration</span></div>
  <div style="position:absolute;top:410px;left:0;right:0">${kinetic('En plein *coup de feu*', T('en plein coup'), S, { size: 84, step: .1 })}</div>
  ${station('🍽️', 'Salle', T("l'équipe est en salle"), 60)}${station('🔥', 'Cuisine', T('en cuisine'), 405)}${station('🛎️', 'Passe', T('au passe'), 750)}
  ${phone(T('Le téléphone passe'), 410, 1010, .8)}
  <div style="position:absolute;top:1230px;left:0;right:0;text-align:center;font:800 54px Bricolage;color:${RED};${anim(a('popIn', T('passe après'), .4, 'pop'))}">Le téléphone passe après</div>`);

const card = (txt, sub, t, x, y, ko) => `<div style="position:absolute;left:${x}px;top:${y}px;width:420px;background:#fff;border-radius:26px;padding:26px 30px;box-shadow:0 16px 40px #12152B1c;border-left:12px solid ${ko ? RED : S.a};${anim(a('slideIn', t, .45, 'pop'))}">
  <b style="font:800 42px/1.1 Bricolage">${txt}</b><p style="font:600 30px Geist;color:#585C78;margin-top:8px">${sub}</p></div>`;
const s2 = scene(T('Conséquence') - .2, T('Le mécanisme') - .2, `
  ${card('📵 Appel manqué', '20 h 34 · 2 personnes', T('un appel manqué'), 80, 360, true)}
  <div style="position:absolute;left:520px;top:400px;font:800 90px Bricolage;color:${S.a};${anim(a('fadeRight', T('une table'), .4))}">→</div>
  ${card('🏃 Table ailleurs', 'chez le voisin', T('part ailleurs'), 600, 470, true)}
  ${card('📅 Demain, 4 pers.', '→ messagerie', T('pour demain'), 80, 760)}${card('👥 Groupe, 12 pers.', '→ messagerie', T('pour un groupe'), 580, 860)}
  <div style="position:absolute;top:1140px;left:0;right:0;text-align:center;font:800 64px Bricolage;${anim(a('popIn', T('messagerie'), .4, 'pop'))}">📮 Messagerie pleine</div>`);

const s3 = scene(T('Le mécanisme') - .2, T('La méthode') - .2, `
  <div style="position:absolute;top:330px;left:0;right:0">${kinetic('Le *mécanisme*', T('Le mécanisme'), S, { size: 96, step: .12 })}</div>
  <div style="position:absolute;top:560px;left:110px;right:110px;display:flex;align-items:center;justify-content:space-between">
    <div style="display:flex;flex-direction:column;gap:18px">${['📞', '📞', '📞', '📞'].map((p, i) => `<span style="font-size:76px;${anim(a('fadeRight', T('quand la réservation') + i * .15, .35))}">${p}</span>`).join('')}</div>
    <svg width="360" height="420" viewBox="0 0 360 420" style="${anim(a('fadeIn', T('dépend'), .4))}"><path d="M0 0 L360 160 L360 260 L0 420 Z" fill="${S.soft}" stroke="${S.a}" stroke-width="6"/></svg>
    <div style="text-align:center;${anim(a('popIn', T("d'une seule personne"), .4, 'pop'))}"><span style="font-size:140px">🧑‍🍳</span><b style="display:block;font:800 40px Bricolage">1 personne</b></div></div>
  <div style="position:absolute;top:1100px;left:80px;right:80px;text-align:center;font:800 60px/1.1 Bricolage;${anim(a('popIn', T('elle se perd'), .45, 'pop'))}">Elle se perd <span style="color:${RED}">au pire moment</span></div>`);

const slot = (h, t, on) => `<span style="flex:1;text-align:center;padding:18px 0;border-radius:16px;font:700 32px Geist;background:${on ? S.a : '#F0F1F6'};color:${on ? '#fff' : '#12152B'};${anim(a('popIn', t, .3, 'pop'))}">${h}</span>`;
const notif = (ic, txt, t, y) => `<div style="position:absolute;left:150px;right:150px;top:${y}px;display:flex;align-items:center;gap:20px;background:#fff;border-radius:24px;padding:20px 26px;box-shadow:0 18px 40px #12152B26;font:700 34px Geist;${anim(a('slideIn', t, .45, 'pop'))}"><b style="width:64px;height:64px;border-radius:18px;background:${GREEN};display:grid;place-items:center;font-size:34px;flex:none">${ic}</b>${txt}</div>`;
const s4 = scene(T('La méthode') - .2, CT - .25, `
  <div style="position:absolute;top:320px;left:0;right:0">${kinetic('Sortir la réservation du *téléphone*', T('La méthode'), S, { size: 80, step: .09 })}</div>
  <div style="position:absolute;top:530px;left:190px;width:700px;background:#fff;border-radius:34px;box-shadow:0 30px 70px #12152B2a;padding:36px;${anim(a('zoomIn', T('Un module'), .5, 'pop'))}">
    <div style="display:flex;justify-content:space-between;align-items:center"><b style="font:800 44px Bricolage">Réserver une table</b><span class="stamp" style="opacity:1;font-size:18px">Exemple illustratif</span></div>
    <p style="font:600 30px Geist;color:#585C78;margin:18px 0 12px">Vendredi · ${'2 personnes'}</p>
    <div style="display:flex;gap:12px">${slot('19:30', T('avec les créneaux'), false)}${slot('20:00', T('avec les créneaux') + .15, true)}${slot('20:30', T('avec les créneaux') + .3, false)}${slot('21:00', T('avec les créneaux') + .45, false)}</div>
    <p style="font:600 28px Geist;color:#585C78;margin-top:18px;${anim(a('fadeUp', T('les couverts'), .4))}">🍽️ 6 couverts disponibles</p>
    <div style="display:flex;gap:14px;margin-top:22px;${anim(a('fadeUp', T('sur ton site'), .4))}"><span style="font:600 26px Geist;background:#F0F1F6;border-radius:999px;padding:10px 20px">🌐 Site</span><span style="font:600 26px Geist;background:#F0F1F6;border-radius:999px;padding:10px 20px">📍 Fiche Google</span></div></div>
  ${notif('✓', 'Réservation confirmée · ven. 20:00', T('Une confirmation'), 1080)}${notif('⏰', 'Rappel : c\'est demain soir !', T('un rappel'), 1190)}
  <div style="position:absolute;top:1310px;left:0;right:0;text-align:center;font:800 50px Bricolage;${anim(a('popIn', T('Le reste se fait'), .4, 'pop'))}">Même pendant le service ✓</div>`);

const s5 = ctaV2(CT, S, 'mettre en place des réservations qui *tournent toutes seules*', ['📞', 'Ce soir : compte tes appels manqués'], T('Fais le test') - CT, END);
export const html = () => pageV2('PROBLEM', 'Restauration · WebApps & automatisation', `${s0}${s1}${s2}${s3}${s4}${s5}${caps}`);
