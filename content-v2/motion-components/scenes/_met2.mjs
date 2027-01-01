// Fabrique de la série « Métiers » — variante secteurs B2B (situation → vrai problème → 3 leviers → WhatsApp → résultat) (d'après le pilote MET-BEAUTE validé le 01/01/2027)
import { SERIES, ctaV2, a, anim, scene, captions, autoCaps, words, at, pageV2, G, BRAND, RED, GREEN } from '../lib.mjs';
export const build = (C) => {
const S = SERIES.LAB, W = words(C.id), T = (p, n) => at(W, p, n);
const CT = T('Chez', C.chezN || 2), END = W[W.length - 1].end;
const meta = { id: C.id, voice: `voice/${C.id}.mp3`, total: +(END + 1.6).toFixed(2), music: '../mus/brand.mp3', musicOff: 30, cover: 1.0,
  sfx: [['whoosh', .05, .4], ['whoosh', T('Aujourd\'hui') - .15, .35], ...C.rows.map(r => ['tick', T(r[2], r[3] || 1), .35]), ['whoosh', T('vrai') - .15, .4], ['sigh', T(...C.probA), .45],
    ...[0, 1, 2].flatMap(i => [['whoosh', [T('Alors'), T('Ensuite'), T('Puis', C.puisN || 1)][i] - .15, .35], ...C.lev[i][2].map(b => ['button', T(b[2], b[3] || 1), .35])]),
    ['whoosh', T(...C.waStart) - .45, .35], ['notif', T('WhatsApp') + .35, .45], ['whoosh', T('résultat') - .3, .35], ['success', T(C.res[0][2], C.res[0][3] || 1), .5],
    ['whoosh', CT - .2, .45], ['button', CT + 1.4, .5], ['notif', T('Dis-nous'), .55]] };
const caps = captions(autoCaps(W, { until: CT, hl: C.hl || [] }));
const ROSE = C.pal[2], PLUM = C.pal[0], CREAM = C.pal[3], MID = C.pal[1];
// ---- décor : écran d'ordinateur avec le « futur site » de l'institut + téléphone au premier plan
const laptop = `<div style="position:absolute;left:50px;right:50px;top:430px;height:620px;border-radius:26px 26px 0 0;background:#0B0E24;border:3px solid #3A4170;padding:16px;${anim(a('fadeIn', 0, .4))}">
  <div style="position:relative;width:100%;height:100%;border-radius:12px;overflow:hidden;background:linear-gradient(135deg,${PLUM},#8E4A6E 55%,${ROSE})">
   <div style="position:absolute;top:0;left:0;right:0;height:34px;background:#ffffffe6;display:flex;align-items:center;gap:8px;padding:0 14px"><i style="width:10px;height:10px;border-radius:50%;background:#F04438"></i><i style="width:10px;height:10px;border-radius:50%;background:#FFC83D"></i><i style="width:10px;height:10px;border-radius:50%;background:#12B76A"></i><span style="margin-left:10px;font:500 15px GeistMono;color:#585C78">${C.url}</span></div>
   <div style="position:absolute;left:36px;top:120px;width:220px;white-space:nowrap;overflow:hidden;font:italic 500 26px Georgia,serif;color:${CREAM}">${C.heroKick}</div>
   <div style="position:absolute;left:36px;top:160px;font:800 ${Math.min(60, Math.floor(216 / (0.64 * Math.max(...C.heroTitle.split('<br>').map(w => w.length)))))}px/1.05 Bricolage;color:#fff;letter-spacing:-.02em">${C.heroTitle}</div>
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
const S2 = slide(T('Aujourd\'hui'), T('vrai') - .15, h('AUJOURD\'HUI', 'Ta situation', T('Aujourd\'hui')) + C.rows.map((r, i) => row(r[0], r[1], i ? T(r[2], r[3] || 1) : Math.min(T(r[2], r[3] || 1), T('Aujourd\'hui') + .45), 1)).join(''));
const S2b = slide(T('vrai') - .15, T('Alors'), `<div style="text-align:center;margin-top:110px"><div style="font-size:110px;${anim(a('popIn', T('vrai'), .4, 'pop'))}">${C.probIc}</div><p style="font:600 18px GeistMono;letter-spacing:.14em;color:#8A8FA8;margin-top:30px">LE VRAI PROBLÈME</p>
  <h3 style="font:800 46px/1.08 Bricolage;color:${RED};margin-top:12px;${anim(a('popIn', T(...C.probA), .4, 'pop'))}">${C.probTitle}</h3><p style="font:600 21px/1.35 Geist;color:#585C78;margin-top:20px;${anim(a('fadeUp', T(...C.probA) + .3, .35))}">${C.probSub}</p></div>`);
const LS = [T('Alors'), T('Ensuite'), T('Puis', C.puisN || 1), T(...C.waStart) - .35];
const lev = (i) => slide(LS[i], LS[i + 1], h(`CE QU'ON TE PROPOSE · ${i + 1}`, C.lev[i][0], LS[i] + .05) + `<div style="margin-top:22px;font-size:86px;text-align:center;${anim(a('popIn', LS[i] + .25, .4, 'pop'))}">${C.lev[i][1]}</div>` + C.lev[i][2].map((b, j) => row(b[0], b[1], j ? T(b[2], b[3] || 1) : Math.min(T(b[2], b[3] || 1), LS[i] + .7))).join(''));
const WAG = '#25D366';
const SW = slide(LS[3], T('résultat') - .3, h('ET EN PLUS', 'Relié à WhatsApp', LS[3] + .05) + `<div style="margin:26px auto 0;width:96px;height:96px;border-radius:50%;background:${WAG};display:grid;place-items:center;box-shadow:0 12px 30px #25D36680;${anim(a('popIn', T('WhatsApp'), .4, 'pop'))}"><svg width="52" height="52" viewBox="0 0 24 24" fill="#fff"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5 0a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4 5.2 5.2 0 0 0 3.2.7 2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z"/></svg></div>
  <div style="margin-top:26px;border-radius:18px;background:#ECE5DD;padding:14px;box-shadow:0 14px 30px #0003;${anim(a('popIn', T('WhatsApp') + .35, .4, 'pop'))}"><p style="font:800 15px Geist;color:#075E54">WhatsApp · ${C.biz}</p><div style="margin-top:10px;display:inline-block;max-width:92%;padding:10px 13px;border-radius:0 12px 12px 12px;background:#fff;font:600 18px/1.3 Geist;color:#111">${C.waMsg}</div>
  <div style="text-align:right;margin-top:10px"><span style="padding:6px 12px;border-radius:999px;background:${WAG};color:#fff;font:800 15px Geist;${anim(a('popIn', T('clic'), .35, 'pop'))}">🤝 Proximité</span></div></div>`);
const S8 = slide(T('résultat') - .3, CT - .25, h('LE RÉSULTAT', C.resTitle, T('résultat') - .2) + C.res.map((r, j) => row(r[0], r[1], j ? T(r[2], r[3] || 1) : Math.min(T(r[2], r[3] || 1), T('résultat') + .5))).join(''));
const phone = scene(PX ? 0 : 0, CT - .25, `<div style="position:absolute;left:${PX}px;top:${PY}px;width:${PW}px;height:${PH}px;border-radius:64px;background:#0B0E24;padding:14px;box-shadow:0 50px 100px #000c;${anim(a('zoomIn', .15, .5, 'pop'))}">
  <div style="position:relative;width:100%;height:100%;border-radius:52px;overflow:hidden;background:#fff"><i style="position:absolute;top:14px;left:50%;translate:-50% 0;width:120px;height:32px;border-radius:20px;background:#0B0E24;z-index:2"></i>${S1}${S2}${S2b}${lev(0)}${lev(1)}${lev(2)}${SW}${S8}</div></div>`);
const OUT = 'drop-shadow(5px 0 0 #fff) drop-shadow(-5px 0 0 #fff) drop-shadow(0 5px 0 #fff) drop-shadow(0 -5px 0 #fff) drop-shadow(0 18px 30px #0008)';
const sophie = scene(T('Aujourd\'hui') - .2, CT - .25, `<div style="position:absolute;left:18px;top:1075px;width:300px;z-index:5;${anim(a('popIn', T('Aujourd\'hui') - .2, .45, 'pop'))}"><img src="${C.img}" style="width:300px;display:block;filter:${OUT};transform:rotate(-4deg)">
  <div style="position:absolute;left:30px;bottom:-14px;padding:8px 18px;border-radius:999px;background:#fff;font:800 24px Bricolage;color:${PLUM};transform:rotate(-4deg);box-shadow:0 8px 20px #0004;white-space:nowrap">${C.name} <span style="font:600 16px Geist;color:#8A8FA8">· ${C.biz}</span></div></div>`);
const bg = scene(0, CT - .25, laptop);
const cta = ctaV2(CT, S, 'accompagner *ton métier* de A à Z', ['💬', 'Dis-nous ton métier en commentaire'], T('Dis-nous') - CT, END);
const html = () => pageV2('LAB', `Métiers · ${C.sector}`, `${bg}${phone}${sophie}${hook}${cta}${caps}`, `.ty{display:inline-block;overflow:hidden;white-space:nowrap;width:0}@keyframes tyW{from{width:0}to{width:292px}}.car{animation:blink .8s steps(2) infinite}@keyframes blink{50%{opacity:0}}`);

return { meta, html };
};
