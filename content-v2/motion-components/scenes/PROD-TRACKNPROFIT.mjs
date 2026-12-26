// PROD-TRACKNPROFIT · Nos réalisations · Tracknprofit — du besoin au produit. Écrans réels incrustés par ffmpeg (prod/comp.sh).
import { SERIES, a, anim, scene, kinetic, captions, autoCaps, words, at, pageV2, BRAND, G, RED, GREEN } from '../lib.mjs';
import { centerIcon } from './_w1.mjs';
const S = SERIES.LAB, W = words('PROD-TRACKNPROFIT'), T = (p, n) => at(W, p, n);
const END = W[W.length - 1].end, CT = T('Tu veux');
export const PHONE = { x: 566, y: 400, w: 480, h: 868 };
const P0 = T('Tracknprofit') - .2;
export const CLIPS = [['tA', P0, T('Un tableau')], ['tB', T('Un tableau'), T('surtout')], ['tC', T('surtout'), T('On sait')], ['tD', T('On sait'), CT - .25]];
export const meta = { id: 'PROD-TRACKNPROFIT', voice: 'voice/PROD-TRACKNPROFIT.mp3', total: +(END + 1.6).toFixed(2), music: '../mus/ecom.mp3', musicOff: 40, cover: 1.2,
  sfx: [['riser', .02, .35], ['cash', T('chiffre'), .4], ['sigh', T('moins'), .4], ['tick', T('Commissions'), .4], ['tick', T('frais'), .4], ['tick', T('retours'), .4], ['tick', T('publicité'), .4],
    ['whoosh', T('C\'est') - .1, .45], ['impact', T('Tracknprofit') + .1, .5], ['whoosh', T('Un tableau') - .1, .4], ['button', T('ventes'), .4], ['button', T('performance'), .4], ['success', T('profit', 2), .5],
    ['whoosh', T('On sait') - .1, .4], ['whoosh', CT - .2, .45], ['notif', T('Écris-nous'), .55]] };
const caps = captions(autoCaps(W, { skipUntil: 0, until: CT, hl: ['son profit net réel.'] }));
const TC = '#7C5CFF';
const logo = (t, size = 1) => `<div style="display:inline-flex;align-items:center;gap:${22 * size}px;${anim(a('popIn', t, .5, 'pop'))}"><b style="width:${110 * size}px;height:${110 * size}px;border-radius:${30 * size}px;background:#fff;display:grid;place-items:center;font-size:${64 * size}px">📈</b><b style="font:800 ${92 * size}px Bricolage;color:#fff;letter-spacing:-.03em">TracknProfit</b></div>`;
const phoneFrame = (t0, t1) => scene(t0 - .25, t1 + .05, `<div style="position:absolute;left:${PHONE.x - 16}px;top:${PHONE.y - 16}px;width:${PHONE.w + 32}px;height:${PHONE.h + 32}px;border-radius:62px;background:#0B0E24;border:3px solid #3A4170;box-shadow:0 40px 90px #000a,0 0 0 10px ${TC}22;${anim(a('zoomIn', t0 - .25, .4, 'pop'))}"><div style="position:absolute;inset:16px;border-radius:46px;background:#fff"></div></div>`);
const chip = (txt, t, x, y, c = S.a) => `<div style="position:absolute;left:${x}px;top:${y}px;max-width:470px;background:#fff;color:#12152B;border-radius:999px;padding:16px 26px;font:800 32px Geist;box-shadow:6px 6px 0 ${c},0 14px 30px #0006;line-height:1.2;${anim(a('popIn', t, .4, 'pop'))}">${txt}</div>`;
const L = (items) => items.map(([txt, t, c], k) => chip(txt, t, 40, 520 + k * 150, c)).join('');
const big = (txt, t, y, c = '#fff', s = 64) => `<div style="position:absolute;top:${y}px;left:60px;right:60px;text-align:center;font:800 ${s}px/1.1 Bricolage;color:${c};${anim(a('popIn', t, .4, 'pop'))}">${txt}</div>`;
// 1 · Le besoin
const s0 = scene(0, T('Le vrai') - .2, `<div style="position:absolute;top:360px;left:0;right:0">${kinetic('Tu vends sur *plusieurs* marketplaces ?', .05, S, { size: 90, step: .1 })}</div>
  ${centerIcon('🛒', .6, 700, 170)}${big('Le chiffre d\'affaires : visible tous les jours ✓', T('chiffre'), 960, '#B9F5C9', 50)}`);
const s1 = scene(T('Le vrai') - .2, T('C\'est') - .2, `${big('Le vrai profit ?', T('Le vrai'), 300, '#FF7A6B', 92)}
  <div style="position:absolute;top:470px;left:0;right:0;text-align:center;display:flex;flex-wrap:wrap;justify-content:center;gap:18px;padding:0 80px">
  ${[['💸 Commissions', 'Commissions'], ['🧾 Frais', 'frais'], ['↩️ Retours', 'retours'], ['📣 Publicité', 'publicité']].map(([x, w]) => `<span style="background:#fff;color:#12152B;border-radius:999px;padding:20px 34px;font:800 44px Geist;box-shadow:6px 6px 0 ${RED};${anim(a('popIn', T(w), .4, 'pop'))}">${x}</span>`).join('')}</div>
  ${big('Tout est éparpillé d\'une plateforme à l\'autre', T('éparpillé'), 860, '#fff', 54)}`);
// 2 · La solution (écrans réels à droite, arguments à gauche)
const s2 = scene(T('C\'est') - .2, CT - .25, `<div style="position:absolute;top:262px;left:0;right:0;text-align:center">${logo(T('Tracknprofit') - .2, .62)}</div>`)
  + scene(T('C\'est') - .2, T('Un tableau'), `<div style="position:absolute;top:470px;left:40px;width:490px;font:800 50px/1.15 Bricolage;color:#fff;${anim(a('fadeUp', T('C\'est'), .4))}">Né d'un <span style="color:${S.a}">besoin réel</span></div>
    <div style="position:absolute;top:640px;left:40px;width:490px;font:600 36px/1.3 Geist;color:#B9C2E8;${anim(a('fadeUp', T('solution'), .4))}">une solution développée par<br><img src="../assets_v2/logo_gradient_mot_blanc.svg" style="height:54px;margin-top:16px"/></div>`)
  + scene(T('Un tableau'), T('On sait'), L([['📊 Un tableau de bord', T('tableau')], ['🛍️ Tes ventes', T('ventes')], ['📈 Ta performance', T('performance')], ['💶 Ton profit net réel', T('profit', 2), GREEN]]))
  + scene(T('On sait'), CT - .25, L([['✓ Ce que chaque vente', T('On sait'), GREEN], ['rapporte vraiment', T('rapporte'), GREEN]]));
const s2b = phoneFrame(P0, CT - .25);
// 3 · Fin
const s3 = scene(CT - .25, END + 2, `<div style="position:absolute;top:360px;left:0;right:0;text-align:center">${logo(CT - .2, 1)}</div>
  <div style="position:absolute;top:520px;left:0;right:0;text-align:center;font:600 44px Geist;color:#B9C2E8;${anim(a('fadeUp', CT, .4))}">une création <img src="../assets_v2/logo_gradient_mot_blanc.svg" style="height:46px;vertical-align:-8px"/></div>
  <div style="position:absolute;top:720px;left:70px;right:70px;display:flex;justify-content:center"><div style="display:flex;align-items:center;gap:20px;background:#fff;color:#12152B;border:4px solid #12152B;border-radius:999px;padding:20px 38px 20px 22px;font:700 40px Geist;box-shadow:8px 8px 0 ${S.a};${anim(a('slideIn', T('outil'), .5, 'pop'))}"><b style="width:70px;height:70px;border-radius:50%;background:${G(BRAND)};display:grid;place-items:center;font-size:36px">💬</b>Ton besoin → ton outil ? Écris-nous</div></div>
  <div style="position:absolute;top:880px;left:0;right:0;text-align:center;font:700 36px Geist;color:#fff;${anim(a('fadeUp', T('Écris-nous'), .4))}">wellwish.fr · lien en bio</div>`);
export const html = () => pageV2('LAB', 'Nos réalisations · Tracknprofit', `${s0}${s1}${s2}${s2b}${s3}${caps}`);
