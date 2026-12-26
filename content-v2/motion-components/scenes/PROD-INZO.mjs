// PROD-INZO · Nos réalisations · inzo — gestion locative. Écrans réels incrustés par ffmpeg (prod/comp.sh) ; montants floutés, aucun nom de locataire.
import { SERIES, a, anim, scene, kinetic, captions, autoCaps, words, at, pageV2, BRAND, G, RED, GREEN } from '../lib.mjs';
import { centerIcon } from './_w1.mjs';
const S = SERIES.LAB, W = words('PROD-INZO'), T = (p, n) => at(W, p, n);
const END = W[W.length - 1].end, CT = T('Tu as');
export const PHONE = { x: 566, y: 400, w: 480, h: 868 }, DESK = { x: 90, y: 640, w: 900, h: 540 };
const P0 = T('inzo') - .1, D0 = T('ordinateur') - .3;
export const CLIPS = [['iA', P0, D0 - .25, 'P'], ['sB', D0, T('Pour'), 'D'], ['sC', T('Pour'), CT - .25, 'D']];
export const meta = { id: 'PROD-INZO', voice: 'voice/PROD-INZO.mp3', total: +(END + 1.6).toFixed(2), music: '../mus/app.mp3', musicOff: 60, cover: 1.2,
  sfx: [['riser', .02, .35], ['tick', T('tableur'), .4], ['notif', T('messages'), .4], ['tick', T('loyers'), .4], ['sigh', T('un.'), .4],
    ['whoosh', T('C\'est', 2) - .1, .45], ['impact', T('inzo') + .1, .5], ['button', T('biens'), .4], ['button', T('encaissés'), .4], ['button', T('suivi'), .4],
    ['whoosh', D0 - .1, .45], ['success', T('simplement'), .5], ['whoosh', CT - .2, .45], ['notif', T('Écris-nous'), .55]] };
const caps = captions(autoCaps(W, { skipUntil: 0, until: CT, hl: ['au même endroit,'] }));
const IC = '#C8662B';
const logo = (t, size = 1) => `<div style="display:inline-flex;align-items:baseline;${anim(a('popIn', t, .5, 'pop'))}"><b style="font:800 ${120 * size}px Bricolage;color:#fff;letter-spacing:-.04em">inzo</b><i style="width:${26 * size}px;height:${26 * size}px;border-radius:50%;background:${IC};margin-left:${6 * size}px"></i></div>`;
const phoneFrame = (t0, t1) => scene(t0 - .25, t1 + .05, `<div style="position:absolute;left:${PHONE.x - 16}px;top:${PHONE.y - 16}px;width:${PHONE.w + 32}px;height:${PHONE.h + 32}px;border-radius:62px;background:#0B0E24;border:3px solid #3A4170;box-shadow:0 40px 90px #000a,0 0 0 10px ${IC}22;${anim(a('zoomIn', t0 - .25, .4, 'pop'))}"><div style="position:absolute;inset:16px;border-radius:46px;background:#fff"></div></div>`);
const deskFrame = (t0, t1) => scene(t0 - .25, t1 + .05, `<div style="position:absolute;left:${DESK.x - 14}px;top:${DESK.y - 58}px;width:${DESK.w + 28}px;height:${DESK.h + 72}px;border-radius:30px;background:#0B0E24;border:3px solid #3A4170;box-shadow:0 40px 90px #000a;${anim(a('zoomIn', t0 - .25, .4, 'pop'))}">
  <div style="height:44px;display:flex;align-items:center;gap:10px;padding:0 22px"><i style="width:13px;height:13px;border-radius:50%;background:#F04438"></i><i style="width:13px;height:13px;border-radius:50%;background:#FFC83D"></i><i style="width:13px;height:13px;border-radius:50%;background:#12B76A"></i><span style="margin-left:16px;font:500 22px GeistMono;color:#B9C2E8">inzo-immo.com</span></div>
  <div style="position:absolute;left:14px;top:58px;width:${DESK.w}px;height:${DESK.h}px;border-radius:16px;background:#fff"></div></div>`);
const chip = (txt, t, x, y, c = S.a) => `<div style="position:absolute;left:${x}px;top:${y}px;max-width:470px;background:#fff;color:#12152B;border-radius:999px;padding:16px 26px;font:800 32px Geist;box-shadow:6px 6px 0 ${c},0 14px 30px #0006;line-height:1.2;${anim(a('popIn', t, .4, 'pop'))}">${txt}</div>`;
const L = (items) => items.map(([txt, t, c], k) => chip(txt, t, 40, 560 + k * 150, c)).join('');
// 1 · Le besoin
const s0 = scene(0, T('C\'est', 2) - .2, `<div style="position:absolute;top:320px;left:0;right:0">${kinetic('Gérer ses locations *soi-même* ?', .05, S, { size: 92, step: .1 })}</div>
  ${centerIcon('🏠', .5, 560, 150)}
  ${[['📊 Un tableur', 'tableur'], ['💬 Des messages éparpillés', 'messages'], ['🔍 Des loyers vérifiés un par un', 'loyers']].map(([x, w], k) => `<div style="position:absolute;left:150px;right:150px;top:${790 + k * 140}px;text-align:center"><span style="display:inline-block;background:#fff;color:#12152B;border-radius:999px;padding:20px 34px;font:800 42px Geist;box-shadow:6px 6px 0 ${RED};${anim(a('popIn', T(w), .4, 'pop'))}">${x}</span></div>`).join('')}`);
// 2 · La solution
const s1 = scene(T('C\'est', 2) - .2, CT - .25, `<div style="position:absolute;top:250px;left:0;right:0;text-align:center">${logo(T('inzo') - .1, .62)}</div>`)
  + scene(T('C\'est', 2) - .2, T('Les'), `<div style="position:absolute;top:520px;left:40px;width:490px;font:800 50px/1.15 Bricolage;color:#fff;${anim(a('fadeUp', T('C\'est', 2), .4))}">La gestion locative,<br><span style="color:${S.a}">en direct</span></div>
    <div style="position:absolute;top:720px;left:40px;width:490px;font:600 36px/1.3 Geist;color:#B9C2E8;${anim(a('fadeUp', T('développée'), .4))}">une solution développée par<br><img src="../assets_v2/logo_gradient_mot_blanc.svg" style="height:54px;margin-top:16px"/></div>`)
  + scene(T('Les'), D0 - .25, L([['🏘️ Les biens', T('biens')], ['💶 Les loyers encaissés', T('encaissés')], ['📋 Le suivi', T('suivi')], ['✓ Au même endroit', T('même'), GREEN]]))
  + scene(D0 - .25, CT - .25, `<div style="position:absolute;top:410px;left:0;right:0;text-align:center;font:800 56px/1.15 Bricolage;color:#fff;${anim(a('fadeUp', D0, .4))}">💻 Sur ordinateur <span style="color:${S.a}">comme</span> sur 📱 mobile</div>
    <div style="position:absolute;top:1300px;left:0;right:0;text-align:center;font:800 58px Bricolage;color:#B9F5C9;${anim(a('popIn', T('simplement'), .4, 'pop'))}">Gérer en direct, simplement ✓</div>`);
const s1b = phoneFrame(P0, D0 - .25) + deskFrame(D0, CT - .25);
// 3 · Fin
const s2 = scene(CT - .25, END + 2, `<div style="position:absolute;top:340px;left:0;right:0;text-align:center">${logo(CT - .2, 1)}</div>
  <div style="position:absolute;top:520px;left:0;right:0;text-align:center;font:600 44px Geist;color:#B9C2E8;${anim(a('fadeUp', CT, .4))}">une création <img src="../assets_v2/logo_gradient_mot_blanc.svg" style="height:46px;vertical-align:-8px"/></div>
  <div style="position:absolute;top:720px;left:60px;right:60px;display:flex;justify-content:center"><div style="display:flex;align-items:center;gap:20px;background:#fff;color:#12152B;border:4px solid #12152B;border-radius:999px;padding:20px 38px 20px 22px;font:700 38px Geist;box-shadow:8px 8px 0 ${S.a};${anim(a('slideIn', T('métier'), .5, 'pop'))}"><b style="width:70px;height:70px;border-radius:50%;background:${G(BRAND)};display:grid;place-items:center;font-size:36px">💬</b>Un besoin métier ? Écris-nous</div></div>
  <div style="position:absolute;top:880px;left:0;right:0;text-align:center;font:700 36px Geist;color:#fff;${anim(a('fadeUp', T('Écris-nous'), .4))}">wellwish.fr · lien en bio</div>`);
export const html = () => pageV2('LAB', 'Nos réalisations · inzo', `${s0}${s1}${s1b}${s2}${caps}`);
