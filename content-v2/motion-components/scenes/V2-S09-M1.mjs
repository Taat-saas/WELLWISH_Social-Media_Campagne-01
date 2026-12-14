// V2-S09-M1 · WELL TRANSFORM · « Avant/après : un post illisible devenu clair » — Motion Post sans voix (exemple fictif)
import { SERIES, ctaV2, a, anim, scene, kinetic, pageV2, stamp, captions, autoCaps, words, at } from '../lib.mjs';
const S = SERIES.TRANSFORM, Wd = words('V2-S09-M1'), T = (p, n) => at(Wd, p, n);
const CT = T('Chez WELLWISH'), END = Wd[Wd.length - 1].end, WIPE = T('Après') - .2;
export const meta = { id: 'V2-S09-M1', voice: 'voice/V2-S09-M1.mp3', total: +(END + 1.4).toFixed(2), music: '../mus/brand.mp3', musicOff: 30, cover: 9.0,
  sfx: [['whoosh', .1, .45], ['tick', T('trois'), .45], ['tick', T('cinq'), .45], ['sigh', T("L'œil"), .4], ['whoosh', WIPE, .5], ['tick', T('une police'), .5], ['tick', T('un message'), .5], ['tick', T('une action'), .5], ['success', T('on la lit'), .45], ['whoosh', CT - .2, .45], ['button', CT + 1.4, .5], ['notif', T('Partage'), .55]] };
const caps = captions(autoCaps(Wd, { until: CT, hl: ['une police, un message, une action.'] }));
const W = 820, H = 930, X = 130, Y = 420;
const before = `<div style="position:absolute;inset:0;background:#F6E7FF;padding:46px;font-family:Geist">
  <div style="font:400 44px 'Comic Sans MS',cursive;color:#E11D48;transform:rotate(-3deg)">SUPER PROMO !!!</div>
  <div style="font:700 30px Georgia,serif;color:#0EA5E9;margin-top:18px">Venez découvrir notre nouvelle carte d'automne et nos offres exceptionnelles</div>
  <div style="font:300 24px Geist;color:#8A8FA8;margin-top:18px;line-height:1.3">Ouvert du mardi au samedi de 9h à 19h sauf jours fériés, réservation conseillée, places limitées, paiement CB accepté, parking à proximité, suivez-nous pour plus d'infos et n'oubliez pas de partager !</div>
  <div style="display:flex;gap:10px;margin-top:24px">${['#FDE047', '#86EFAC', '#FDA4AF', '#93C5FD'].map(c => `<span style="flex:1;height:150px;background:${c};border-radius:8px"></span>`).join('')}</div>
  <div style="font:800 34px Bricolage;color:#7C3AED;margin-top:22px;transform:rotate(2deg)">-15% • -20% • -30% ??</div>
  <div style="font:500 22px GeistMono;color:#F97316;margin-top:20px">#promo #offre #new #automne #food #bonplan #local #shopping #deal</div></div>`;
const after = `<div style="position:absolute;inset:0;background:#fff;padding:60px;display:flex;flex-direction:column">
  <span style="font:600 26px GeistMono;letter-spacing:.14em;color:#0B7A47">NOUVELLE CARTE</span>
  <b style="font:800 92px/1 Bricolage;letter-spacing:-.04em;margin-top:22px">La carte d'automne est arrivée</b>
  <div style="flex:1;margin:40px 0;border-radius:24px;background:linear-gradient(135deg,#FCD9A8,#F59E0B 60%,#B45309);display:grid;place-items:center;font-size:160px">🍂</div>
  <div style="display:flex;justify-content:space-between;align-items:center"><span style="font:600 32px Geist;color:#585C78">Du mardi au samedi</span><span style="background:#12B76A;color:#fff;font:700 34px Geist;padding:18px 32px;border-radius:999px">Réserver →</span></div></div>`;
const frame = `<div style="position:absolute;left:${X}px;top:${Y}px;width:${W}px;height:${H}px;border-radius:34px;overflow:hidden;box-shadow:0 30px 70px #12152B2a;${anim(a('popIn', .3, .5, 'pop'))}">
  ${before}
  <div style="position:absolute;inset:0;clip-path:inset(0 0 0 100%);${anim(`wipe 1.6s cubic-bezier(.65,0,.35,1) ${WIPE}s both`)}">${after}</div>
  <div style="position:absolute;top:0;bottom:0;width:8px;background:#12152B;left:100%;${anim(`bar 1.6s cubic-bezier(.65,0,.35,1) ${WIPE}s both`)}"><b style="position:absolute;top:50%;left:-34px;width:76px;height:76px;margin-top:-38px;border-radius:50%;background:#12152B;color:#fff;display:grid;place-items:center;font:800 34px Geist">⇄</b></div></div>
  <style>@keyframes wipe{from{clip-path:inset(0 0 0 100%)}to{clip-path:inset(0 0 0 0)}}@keyframes bar{from{left:100%}to{left:0%}}</style>`;
const lbl = (txt, t, c, bg, x) => `<span style="position:absolute;top:${Y - 70}px;left:${x}px;font:800 34px Bricolage;letter-spacing:.06em;color:${c};background:${bg};padding:8px 22px;border-radius:12px;${anim(a('popIn', t, .35, 'pop'))}">${txt}</span>`;
const s0 = scene(0, CT - .25, `
  <div style="position:absolute;top:255px;left:0;right:0;text-align:center">${stamp('Exemple fictif', .3)}</div>
  ${frame}${lbl('AVANT', .4, '#fff', '#8A8FA8', X)}${lbl('APRÈS', WIPE + 1.4, '#fff', S.a, X + W - 190)}
  <div style="position:absolute;top:1372px;left:60px;right:60px;display:flex;justify-content:center;gap:16px;font:700 34px Geist;z-index:31;${anim(a('scOut', T('Même info') - .1, .3, 'in', 'forwards'))}">
    ${[['1 police', T('une police')], ['1 message', T('un message')], ['1 action', T('une action')]].map(([l, t]) => `<span style="background:${S.soft};color:${S.deep};padding:14px 26px;border-radius:999px;${anim(a('popIn', t, .35, 'pop'))}">✓ ${l}</span>`).join('')}</div>`);
const s1 = ctaV2(CT, S, 'des visuels *clairs*, qui donnent envie d\'agir', ['🔁', 'Partage à un ami entrepreneur'], T('Partage') - CT, END);
export const html = () => pageV2('TRANSFORM', 'Marketing & contenu', `${s0}${s1}${caps}`);
