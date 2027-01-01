// Fabrique de la série « Métiers » (d'après le pilote MET-BEAUTE validé le 01/01/2027)
import { SERIES, ctaV2, a, anim, scene, captions, autoCaps, words, at, pageV2, G, BRAND, RED, GREEN } from '../lib.mjs';
export const build = (C) => {
const S = SERIES.LAB, W = words(C.id), T = (p, n) => at(W, p, n);
const CT = T('Chez', 2), END = W[W.length - 1].end;
const meta = { id: C.id, voice: `voice/${C.id}.mp3`, total: +(END + 1.6).toFixed(2), music: '../mus/brand.mp3', musicOff: 30, cover: 1.0,
  sfx: [['whoosh', .05, .4], ['whoosh', T('Aujourd\'hui') - .15, .35], ...C.rows.map(r => [r[4] ? 'sigh' : 'tick', T(r[2], r[3] || 1), .35]), ['clicks', T('cherche'), .4], ['clicks', T('cherche') + .6, .35], ['sigh', T('Google') + .25, .45],
    ['whoosh', T('vrai') - .15, .4], ['sigh', T('visibilité'), .45], ['whoosh', T('Alors') - .15, .35], ['button', T('logo'), .4], ['button', T('couleurs'), .4], ['button', T('typographie'), .4], ['whoosh', T('Ensuite') - .15, .35],
    ...C.supports.map(x => ['clicks', T(x[2], x[3] || 1), .35]), ['whoosh', T('Puis') - .15, .35], ['button', T(...C.resA), .4],
    ['whoosh', T('fiche') - .2, .35], ['notif', T('avis'), .4], ['whoosh', T('contenus') - .3, .35], ['whoosh', T('résultat') - .3, .35], ['success', T('cohérente'), .5], ['notif', T(C.res3[1]), .45],
    ['whoosh', CT - .2, .45], ['button', CT + 1.4, .5], ['notif', T('Dis-nous'), .55]] };
const caps = captions(autoCaps(W, { until: CT, hl: ['ta visibilité.', 'une image cohérente partout,'] }));
const ROSE = C.pal[2], PLUM = C.pal[0], CREAM = C.pal[3], MID = C.pal[1];
// ---- décor : écran d'ordinateur avec le « futur site » de l'institut + téléphone au premier plan
const laptop = `<div style="position:absolute;left:50px;right:50px;top:430px;height:620px;border-radius:26px 26px 0 0;background:#0B0E24;border:3px solid #3A4170;padding:16px;${anim(a('fadeIn', 0, .4))}">
  <div style="position:relative;width:100%;height:100%;border-radius:12px;overflow:hidden;background:linear-gradient(135deg,${PLUM},#8E4A6E 55%,${ROSE})">
   <div style="position:absolute;top:0;left:0;right:0;height:34px;background:#ffffffe6;display:flex;align-items:center;gap:8px;padding:0 14px"><i style="width:10px;height:10px;border-radius:50%;background:#F04438"></i><i style="width:10px;height:10px;border-radius:50%;background:#FFC83D"></i><i style="width:10px;height:10px;border-radius:50%;background:#12B76A"></i><span style="margin-left:10px;font:500 15px GeistMono;color:#585C78">${C.url}</span></div>
   <div style="position:absolute;left:36px;top:120px;font:italic 500 30px Georgia,serif;color:${CREAM}">${C.heroKick}</div>
   <div style="position:absolute;left:36px;top:160px;font:800 64px/1 Bricolage;color:#fff;letter-spacing:-.02em">${C.heroTitle}</div>
   <div style="position:absolute;left:36px;top:330px;padding:12px 22px;border-radius:999px;background:${CREAM};font:700 20px Geist;color:${PLUM}">${C.siteBtn}</div>
   <div style="position:absolute;right:30px;top:60px;width:260px;height:480px;border-radius:200px 200px 20px 20px;background:radial-gradient(circle at 50% 30%,#ffffffaa,${ROSE} 60%,${MID})"></div>
  </div></div>
  <div style="position:absolute;left:10px;right:10px;top:1050px;height:34px;border-radius:0 0 30px 30px;background:linear-gradient(#C9CCD8,#8E93A8)"></div>
  <div style="position:absolute;left:70px;top:390px;padding:10px 20px;border-radius:999px;background:#ffffff14;border:2px solid #ffffff33;font:700 22px GeistMono;letter-spacing:.12em;color:#fff;${anim(a('fadeIn', .3, .4))}">EXEMPLE ILLUSTRATIF</div>`;
const hook = scene(0, CT - .25, `<div style="position:absolute;top:255px;left:60px;right:60px;text-align:center"><span style="display:inline;font:800 50px/1.35 Bricolage;color:#fff;background:#12152B;box-decoration-break:clone;-webkit-box-decoration-break:clone;padding:4px 16px;border-radius:12px">${C.hook}</span></div>`);
const PX = 330, PY = 520, PW = 420, PH = 860;
const slide = (t0, t1, inner) => `<div style="position:absolute;inset:0;padding:70px 30px 30px;${anim(a('slideIn', Math.max(0, t0 - .12), .4, 'pop'), a('scOut', t1 - .25, .25, 'in', 'forwards'))}">${inner}</div>`;
const h = (kick, title, t) => `<p style="font:600 17px GeistMono;letter-spacing:.14em;color:#8A8FA8;${anim(a('fadeUp', t, .35))}">${kick}</p><h3 style="font:800 40px/1.05 Bricolage;color:#12152B;margin-top:8px;${anim(a('fadeUp', t + .05, .35))}">${title}</h3>`;
const row = (ic, txt, t, ko) => `<div style="display:flex;align-items:center;gap:14px;margin-top:16px;padding:14px 16px;border-radius:16px;background:${ko ? '#FFF1EF' : CREAM};border:2px solid ${ko ? '#FFD2CB' : '#F2DCD5'};font:700 21px/1.2 Geist;color:#12152B;${anim(a('popIn', t, .35, 'pop'))}"><span style="font-size:28px">${ic}</span>${txt}</div>`;
const sw = (c, t) => `<i style="width:62px;height:62px;border-radius:50%;background:${c};box-shadow:0 6px 14px #0002;${anim(a('popIn', t, .3, 'pop'))}"></i>`;
const card = (txt, sub, t, bg, fg, rot, top, left, w = 230, hh = 140) => `<div style="position:absolute;top:${top}px;left:${left}px;width:${w}px;height:${hh}px;border-radius:14px;background:${bg};color:${fg};padding:16px;box-shadow:0 14px 30px #0003;transform:rotate(${rot}deg);${anim(a('dropIn', t, .45, 'pop'))};--r:${rot}deg"><b style="font:800 20px Bricolage;display:block">${txt}</b><span style="font:600 14px Geist;opacity:.8">${sub}</span></div>`;
const S1 = slide(0, T('Aujourd\'hui'), `<div style="text-align:center;margin-top:60px"><div style="width:190px;height:190px;margin:0 auto;border-radius:50%;background:${CREAM} url(${C.img}) center 8% / 118% auto no-repeat;border:5px solid ${ROSE};${anim(a('popIn', .3, .4, 'pop'))}"></div>
  <p style="font:600 18px GeistMono;letter-spacing:.14em;color:#8A8FA8;margin-top:36px">PROPOSITION WELLWISH</p><h3 style="font:800 46px/1.05 Bricolage;color:#12152B;margin-top:10px">Pour ${C.name}</h3>
  <p style="font:600 22px Geist;color:#585C78;margin-top:14px">${C.biz} · ${C.sector}</p></div>`);
const S2 = slide(T('Aujourd\'hui'), T('Et'), h('AUJOURD\'HUI', 'Ta situation', T('Aujourd\'hui')) + C.rows.map(r => row(r[0], r[1], T(r[2], r[3] || 1), 1)).join(''));
const res = (n, d, t) => `<div style="display:flex;gap:12px;align-items:center;padding:12px 4px;border-bottom:1px solid #EEF0F5;${anim(a('fadeUp', t, .3))}"><span style="width:46px;height:46px;border-radius:10px;background:#EEE6F0;display:grid;place-items:center;font-size:22px">📍</span><div><b style="font:700 18px Geist;color:#1A0DAB">${n}</b><p style="font:600 14px Geist;color:#FBBC04;margin-top:2px">★★★★★ <span style="color:#70757A">· ${d}</span></p></div></div>`;
const S2g = slide(T('Et'), T('vrai') - .15, `<div style="text-align:center;margin-top:6px;font:700 40px Geist;letter-spacing:-.02em"><span style="color:#4285F4">G</span><span style="color:#EA4335">o</span><span style="color:#FBBC05">o</span><span style="color:#4285F4">g</span><span style="color:#34A853">l</span><span style="color:#EA4335">e</span></div>
  <div style="margin-top:16px;display:flex;align-items:center;gap:10px;padding:12px 16px;border-radius:999px;border:2px solid #DFE1E5;box-shadow:0 2px 8px #0001"><span style="font-size:20px">🔍</span><span class="ty" style="font:600 17px Geist;color:#202124;animation:tyW 1.3s steps(30) ${(T('cherche')).toFixed(2)}s both">${C.query}</span><i class="car" style="width:2px;height:22px;background:#202124"></i></div>
  <p style="margin-top:16px;font:700 15px GeistMono;color:#70757A;${anim(a('fadeUp', T('près'), .3))}">RÉSULTATS À PROXIMITÉ</p>
  ${res(C.comps[0][0], C.comps[0][1], T('près') + .1)}${res(C.comps[1][0], C.comps[1][1], T('chez') + .1)}${res(C.comps[2][0], C.comps[2][1], T('Google') - .2)}
  <div style="margin-top:16px;padding:14px;border-radius:16px;background:#FFF1EF;border:2px dashed ${RED};text-align:center;font:800 20px Geist;color:${RED};${anim(a('popIn', T('Google') + .25, .4, 'pop'))}">✗ ${C.biz} : introuvable</div>
  <p style="margin-top:10px;text-align:center;font:600 12px GeistMono;color:#A0A4B8">NOMS FICTIFS · EXEMPLE ILLUSTRATIF</p>`);
const S2b = slide(T('vrai') - .15, T('Alors'), `<div style="text-align:center;margin-top:120px"><div style="font-size:110px;${anim(a('popIn', T('vrai'), .4, 'pop'))}">🔍</div><p style="font:600 18px GeistMono;letter-spacing:.14em;color:#8A8FA8;margin-top:30px">LE VRAI PROBLÈME</p>
  <h3 style="font:800 58px/1.05 Bricolage;color:${RED};margin-top:12px;${anim(a('popIn', T('visibilité'), .4, 'pop'))}">Ta visibilité</h3><p style="font:600 21px/1.35 Geist;color:#585C78;margin-top:20px;${anim(a('fadeUp', T('visibilité') + .3, .35))}">${C.probSub}</p></div>`);
const S3 = slide(T('Alors'), T('Ensuite'), h('CE QU\'ON TE PROPOSE · 1', 'Ton identité', T('Alors')) +
  `<div style="margin-top:28px;display:grid;place-items:center;height:170px;border-radius:20px;background:${CREAM};${anim(a('popIn', T('logo'), .4, 'pop'))}"><div style="display:flex;align-items:center;gap:14px"><span style="width:76px;height:76px;border-radius:50%;background:${PLUM};display:grid;place-items:center;font:italic 700 42px Georgia,serif;color:${CREAM}">${C.mono}</span><span style="font:italic 600 38px Georgia,serif;color:${PLUM}">${C.logoWord}</span></div></div>
  <div style="display:flex;justify-content:center;gap:16px;margin-top:26px">${[PLUM, MID, ROSE, CREAM].map((c, i) => sw(c, T('couleurs') + i * .08)).join('')}</div>
  <div style="display:flex;justify-content:center;gap:24px;margin-top:26px;${anim(a('fadeUp', T('typographie'), .35))}"><span style="font:italic 500 56px Georgia,serif;color:#12152B">Aa</span><span style="font:800 56px Geist;color:#12152B">Aa</span></div>`);
const S4 = slide(T('Ensuite'), T('Puis'), h('CE QU\'ON TE PROPOSE · 2', 'Tes supports', T('Ensuite')) +
  `<div style="position:relative;height:520px">${card(C.supports[0][0], C.supports[0][1], T(C.supports[0][2], C.supports[0][3] || 1), PLUM, CREAM, -6, 40, 10)}${card(C.supports[1][0], C.supports[1][1], T(C.supports[1][2], C.supports[1][3] || 1), CREAM, PLUM, 5, 190, 110)}${card(C.supports[2][0], C.supports[2][1], T(C.supports[2][2], C.supports[2][3] || 1), ROSE, PLUM, -3, 330, 20, 260, 170)}</div>`);
const phoneSite = `<div style="margin:22px auto 0;width:230px;height:420px;border-radius:30px;border:6px solid #12152B;overflow:hidden;background:#fff;${anim(a('popIn', T(...C.siteA), .4, 'pop'))}">
  <div style="height:150px;background:linear-gradient(135deg,${PLUM},${ROSE});padding:20px 16px;color:#fff;font:800 24px/1 Bricolage">${C.heroTitle}</div>
  ${C.items.map((x, i) => `<div style="margin:10px 12px 0;padding:10px 12px;border-radius:12px;background:${CREAM};font:700 15px Geist;color:#12152B;${anim(a('fadeUp', T(...C.itemsA) + i * .12, .3))}">${x}</div>`).join('')}
  <div style="margin:14px 12px 0;padding:12px;border-radius:999px;background:${PLUM};text-align:center;font:800 16px Geist;color:#fff;${anim(a('popIn', T(...C.resA), .35, 'pop'))}">${C.siteBtnShort}</div></div>
  <div style="display:flex;justify-content:center;gap:6px;margin-top:14px">${C.steps.map((x, i) => `<span style="padding:6px 9px;border-radius:999px;background:#12152B;color:#fff;font:700 13px Geist;white-space:nowrap;${anim(a('popIn', T('trois') + i * .15, .3, 'pop'))}">${x}</span>`).join('')}</div>`;
const S5 = slide(T('Puis'), T('fiche') - .2, h('CE QU\'ON TE PROPOSE · 3', 'Ton site', T('Puis')) + phoneSite);
const S6 = slide(T('fiche') - .2, T('contenus') - .3, h('CE QU\'ON TE PROPOSE · 4', 'Ta fiche Google', T('fiche') - .3) +
  `<div style="margin-top:24px;border-radius:18px;border:2px solid #E3E6EE;padding:18px;${anim(a('popIn', T('fiche') + .1, .35, 'pop'))}"><b style="font:800 26px Bricolage;color:#12152B">${C.biz}</b><p style="font:600 16px Geist;color:#585C78;margin-top:4px">${C.gCat}</p>
  <div style="margin-top:16px;display:flex;gap:10px">${['Appeler', 'Itinéraire', 'Site'].map(x => `<span style="padding:8px 12px;border-radius:999px;border:2px solid #315CFF;color:#315CFF;font:700 14px Geist">${x}</span>`).join('')}</div>
  <p style="margin-top:16px;font:700 18px Geist;color:#12B76A;${anim(a('fadeUp', T('horaires'), .3))}">🕘 Horaires à jour</p><p style="margin-top:10px;font:700 18px Geist;color:#12152B;${anim(a('fadeUp', T('avis'), .3))}">💬 Tes avis, avec une réponse à chacun</p></div>`);
const tiles = Array.from({ length: 9 }, (_, i) => `<i style="aspect-ratio:1;border-radius:10px;background:${[PLUM, ROSE, CREAM, MID, CREAM, PLUM, ROSE, MID, CREAM][i]};${anim(a('popIn', T('contenus') + i * .06, .3, 'pop'))}"></i>`).join('');
const S7 = slide(T('contenus') - .3, T('résultat') - .3, h('CE QU\'ON TE PROPOSE · 5', 'Tes contenus', T('contenus') - .2) + `<div style="margin-top:24px;display:grid;grid-template-columns:repeat(3,1fr);gap:8px">${tiles}</div><p style="margin-top:20px;text-align:center;font:800 22px Geist;color:${PLUM};${anim(a('fadeUp', T('chaque'), .3))}">📅 Chaque semaine</p>`);
const S8 = slide(T('résultat') - .3, CT - .25, h('LE RÉSULTAT', 'Une image cohérente, partout', T('résultat') - .2) +
  row('🎨', 'La même identité sur tous tes supports', T('cohérente')) + row('🌐', 'Site, Google et réseaux alignés', T('partout')) + row('📅', C.res3[0], T(C.res3[1])));
const phone = scene(PX ? 0 : 0, CT - .25, `<div style="position:absolute;left:${PX}px;top:${PY}px;width:${PW}px;height:${PH}px;border-radius:64px;background:#0B0E24;padding:14px;box-shadow:0 50px 100px #000c;${anim(a('zoomIn', .15, .5, 'pop'))}">
  <div style="position:relative;width:100%;height:100%;border-radius:52px;overflow:hidden;background:#fff"><i style="position:absolute;top:14px;left:50%;translate:-50% 0;width:120px;height:32px;border-radius:20px;background:#0B0E24;z-index:2"></i>${S1}${S2}${S2g}${S2b}${S3}${S4}${S5}${S6}${S7}${S8}</div></div>`);
const OUT = 'drop-shadow(5px 0 0 #fff) drop-shadow(-5px 0 0 #fff) drop-shadow(0 5px 0 #fff) drop-shadow(0 -5px 0 #fff) drop-shadow(0 18px 30px #0008)';
const sophie = scene(T('Aujourd\'hui') - .2, CT - .25, `<div style="position:absolute;left:18px;top:1075px;width:300px;z-index:5;${anim(a('popIn', T('Aujourd\'hui') - .2, .45, 'pop'))}"><img src="${C.img}" style="width:300px;display:block;filter:${OUT};transform:rotate(-4deg)">
  <div style="position:absolute;left:30px;bottom:-14px;padding:8px 18px;border-radius:999px;background:#fff;font:800 24px Bricolage;color:${PLUM};transform:rotate(-4deg);box-shadow:0 8px 20px #0004">${C.name} <span style="font:600 16px Geist;color:#8A8FA8">· ${C.biz}</span></div></div>`);
const bg = scene(0, CT - .25, laptop);
const cta = ctaV2(CT, S, 'accompagner *ton métier* de A à Z', ['💬', 'Dis-nous ton métier en commentaire'], T('Dis-nous') - CT, END);
const html = () => pageV2('LAB', `Métiers · ${C.sector}`, `${bg}${phone}${sophie}${hook}${cta}${caps}`, `.ty{display:inline-block;overflow:hidden;white-space:nowrap;width:0}@keyframes tyW{from{width:0}to{width:292px}}.car{animation:blink .8s steps(2) infinite}@keyframes blink{50%{opacity:0}}`);

return { meta, html };
};
