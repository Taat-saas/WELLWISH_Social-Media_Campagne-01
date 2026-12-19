// PROD-WELLKITCH · Nos réalisations · WELLKITCH — de la marketplace à la marque : boutique en ligne, Instagram, créatrices partenaires. Écrans réels incrustés par ffmpeg.
import { SERIES, a, anim, scene, kinetic, captions, autoCaps, words, at, pageV2, BRAND, G, RED, GREEN } from '../lib.mjs';
const S = SERIES.LAB, W = words('PROD-WELLKITCH'), T = (p, n) => at(W, p, n);
const END = W[W.length - 1].end, CT = T('Et c\'est exactement');
const OR = '#F2A65A', KG = '#5A6446';
export const PHONE = { x: 566, y: 400, w: 480, h: 868 };
export const CLIPS = [['H', T('WELLKITCH') - .2, T('de la lame') - .1], ['P', T('de la lame') - .1, T('Au départ') - .2],
  ['V', T('Alors on a') - .2, T('des fiches') - .05], ['MP', T('des fiches') - .05, T('un panier') - .05], ['K', T('un panier') - .05, T('et un paiement') - .05],
  ['PA', T('et un paiement') - .05, T('Amazon reste') - .05], ['PRO', T('Amazon reste') - .05, T('Puis on a') - .05], ['IGP', T('Puis on a') - .05, T('et surtout') - .05],
  ['IGC', T('et surtout') - .05, T('Avec un code') - .05], ['IGR', T('Avec un code') - .05, T('Résultat') - .2]];
export const meta = { id: 'PROD-WELLKITCH', voice: 'voice/PROD-WELLKITCH.mp3', total: +(END + 1.5).toFixed(2), music: '../mus/ecom.mp3', musicOff: 20, cover: 1.2,
  sfx: [['riser', .02, .35], ['impact', T('par elle-même'), .45], ['whoosh', T('WELLKITCH') - .2, .45], ['whoosh', T('Au départ') - .2, .45], ['sigh', T('ni la relation'), .4],
    ['impact', T('Alors on a') + .3, .5], ['whoosh', T('des fiches') - .1, .4], ['button', T('un panier'), .45], ['cash', T('paiement sécurisé'), .45], ['whoosh', T('Puis on a') - .1, .45],
    ['notif', T('collaborations'), .45], ['notif', T('code promo'), .45], ['success', T('Résultat'), .45], ['whoosh', CT - .2, .45], ['notif', T('Écris-nous'), .55]] };
const caps = captions(autoCaps(W, { skipUntil: 0, until: CT, hl: ['notre propre boutique.', 'plusieurs créatrices,'] }));
const wkLogo = (t, h = 70) => `<span style="display:inline-block;background:#FCF6EF;border-radius:999px;padding:14px 34px;box-shadow:0 16px 40px #0006;${anim(a('popIn', t, .5, 'pop'))}"><img src="_wk_logo.png" style="height:${h}px;display:block"/></span>`;
const phoneFrame = (t0, t1) => scene(t0 - .25, t1 + .05, `<div style="position:absolute;left:${PHONE.x - 16}px;top:${PHONE.y - 16}px;width:${PHONE.w + 32}px;height:${PHONE.h + 32}px;border-radius:62px;background:#0B0E24;border:3px solid #3A4170;box-shadow:0 40px 90px #000a,0 0 0 10px ${OR}22;${anim(a('zoomIn', t0 - .25, .4, 'pop'))}"><div style="position:absolute;inset:16px;border-radius:46px;background:#fff"></div></div>`);
const chip = (txt, t, x, y, c = OR) => `<div style="position:absolute;left:${x}px;top:${y}px;max-width:470px;background:#fff;color:#12152B;border-radius:999px;padding:16px 26px;font:800 32px Geist;line-height:1.2;box-shadow:6px 6px 0 ${c},0 14px 30px #0006;${anim(a('popIn', t, .4, 'pop'))}">${txt}</div>`;
const L = (items) => items.map(([txt, t, c], k) => chip(txt, t, 40, 520 + k * 150, c)).join('');
const C = (n) => CLIPS.find(c => c[0] === n);
const sub = (n, items) => scene(C(n)[1], C(n)[2], L(items));
const head = (t0, t1, inner) => scene(t0, t1, `<div style="position:absolute;top:262px;left:0;right:0;text-align:center">${inner}</div>`);
// 1 · Accroche
const s0 = scene(0, T('WELLKITCH') - .25, `<div style="position:absolute;top:400px;left:0;right:0">${kinetic('Une marque qui vend sur les *marketplaces*…', .05, S, { size: 76, step: .09 })}</div>
  <div style="position:absolute;top:760px;left:0;right:0">${kinetic('peut-elle exister par *elle-même* ?', T('peut-elle'), S, { size: 86, step: .1 })}</div>`);
// 2 · WELLKITCH : ce que la marque vend
const s1 = head(T('WELLKITCH') - .25, T('Au départ') - .2, wkLogo(T('WELLKITCH') - .2, 56))
  + sub('H', [['🎨 Loisirs créatifs', T('loisirs')], ['✂️ Outils & accessoires pour machines de découpe', T('outils')]])
  + sub('P', [['🔪 Lames de couteau', T('lame')], ['🔥 Mini-presses à chaud', T('mini-presse')]]);
const s1b = phoneFrame(T('WELLKITCH') - .05, T('Au départ') - .2);
// 3 · Le point de départ : la marketplace
const row = (ic, txt, sub, t, y, bad) => `<div style="position:absolute;left:110px;right:110px;top:${y}px;display:flex;align-items:center;gap:24px;background:#fff;color:#12152B;border-radius:28px;padding:24px 30px;box-shadow:0 20px 50px #0007;${anim(a('slideIn', t, .45, 'pop'))}"><b style="width:76px;height:76px;border-radius:22px;background:${bad ? RED : GREEN};color:#fff;display:grid;place-items:center;font-size:40px;flex:none">${ic}</b><div><b style="font:800 46px/1.1 Bricolage">${txt}</b>${sub ? `<p style="font:600 28px Geist;color:#585C78;margin-top:4px">${sub}</p>` : ''}</div></div>`;
const s2 = scene(T('Au départ') - .2, T('Alors on a') - .25, `<div style="position:absolute;top:330px;left:0;right:0">${kinetic('Au départ : *100 %* marketplaces', T('Au départ'), S, { size: 80, step: .09 })}</div>
  ${row('✓', 'Pratique pour vendre', '', T('Pratique'), 600, false)}${row('✗', 'La relation client', 'on ne la maîtrisait pas', T('relation'), 790, true)}${row('✗', 'L\'univers de la marque', 'non plus', T("l'univers"), 980, true)}`);
// 4 · La boutique en ligne
const s3 = head(T('Alors on a') - .25, T('Puis on a') - .1, `<div style="${anim(a('fadeUp', T('Alors on a') - .2, .4))}">${wkLogo(T('Alors on a') - .2, 46)}<span style="font:800 40px Bricolage;color:#fff;margin-left:18px;vertical-align:14px">wellkitch.fr</span></div>`)
  + sub('V', [['🏡 Notre propre boutique', T('propre boutique')], ['🎨 Un univers visuel', T('univers visuel')]])
  + sub('MP', [['📸 Des fiches produits claires', T('des fiches')]])
  + sub('K', [['🛒 Un panier simple', T('un panier')]])
  + sub('PA', [['🔒 Paiement sécurisé', T('paiement sécurisé')], ['📱 Apple Pay', T('Apple Pay')], ['💳 En plusieurs fois', T('plusieurs fois')]])
  + sub('PRO', [['🛍️ Les marketplaces restent un canal', T('Amazon reste')], ['➕ Parmi d\'autres', T('parmi')]]);
// 5 · Instagram et créatrices
const s4 = head(T('Puis on a') - .1, T('Résultat') - .2, `<span style="display:inline-flex;align-items:center;gap:16px;font:800 50px Bricolage;color:#fff;${anim(a('popIn', T('Puis on a'), .45, 'pop'))}"><b style="width:76px;height:76px;border-radius:22px;background:linear-gradient(45deg,#F58529,#DD2A7B,#8134AF);display:grid;place-items:center;font-size:42px">📷</b>@wellkitch</span>`)
  + sub('IGP', [['📷 Le compte Instagram', T('Instagram')], ['💡 Idées créatives & tutos', T('idées')]])
  + sub('IGC', [['🤝 Collaborations', T('collaborations')], ['👩‍🎨 Plusieurs créatrices', T('créatrices')], ['🎥 Tests devant leur communauté', T('testent')]])
  + sub('IGR', [['🏷️ Un code promo dédié', T('code promo')], ['📈 Chaque vente suivie', T('chaque vente')]]);
const s3b = phoneFrame(T('Alors on a') - .05, T('Résultat') - .2);
// 6 · Résultat
const ben = (txt, t, y) => `<div style="position:absolute;left:130px;right:130px;top:${y}px;display:flex;align-items:center;gap:26px;background:#fff;color:#12152B;border-radius:28px;padding:28px 34px;font:800 50px Bricolage;box-shadow:0 20px 50px #0007;${anim(a('slideIn', t, .45, 'pop'))}"><b style="width:76px;height:76px;border-radius:22px;background:${GREEN};color:#fff;display:grid;place-items:center;font-size:44px;flex:none">✓</b>${txt}</div>`;
const s5 = scene(T('Résultat') - .2, CT - .25, `<div style="position:absolute;top:340px;left:0;right:0">${kinetic('Le *résultat*', T('Résultat'), S, { size: 100, step: .12 })}</div>
  ${ben('🌐 Son site', T('son site'), 580)}${ben('💬 Sa communauté', T('communauté', 2), 760)}${ben('🤝 Ses partenaires', T('partenaires'), 940)}`);
// 7 · Fin : et pour ta marque ?
const s6 = scene(CT - .25, END + 2, `<div style="position:absolute;top:330px;left:70px;right:70px;text-align:center;font:800 70px/1.08 Bricolage;color:#fff;letter-spacing:-.02em;${anim(a('fadeUp', CT, .45))}">C'est ce qu'on fait pour <span style="color:${OR}">les marques</span> qui travaillent avec nous</div>
  <div style="position:absolute;top:640px;left:0;right:0;text-align:center;${anim(a('popIn', T('travaillent'), .5, 'pop'))}"><img src="../assets_v2/logo_gradient_mot_blanc.svg" style="height:80px"/></div>
  <div style="position:absolute;top:800px;left:0;right:0;text-align:center;font:700 38px Geist;color:#B9C2E8;${anim(a('fadeUp', T('Toi aussi'), .4))}">Marketplace → site → communauté → partenaires</div>
  <div style="position:absolute;top:930px;left:60px;right:60px;display:flex;justify-content:center"><div style="display:flex;align-items:center;gap:20px;background:#fff;color:#12152B;border:4px solid #12152B;border-radius:999px;padding:20px 38px 20px 22px;font:700 40px Geist;box-shadow:8px 8px 0 ${OR};${anim(a('slideIn', T('Écris-nous'), .5, 'pop'))}"><b style="width:70px;height:70px;border-radius:50%;background:${G(BRAND)};display:grid;place-items:center;font-size:36px">💬</b>Ta marque, on en parle ? Écris-nous</div></div>
  <div style="position:absolute;top:1100px;left:0;right:0;text-align:center"><span style="display:inline-block;background:${G(BRAND)};color:#fff;font:800 56px Bricolage;padding:22px 52px;border-radius:999px;${anim(a('popIn', T('Écris-nous') + .3, .5, 'pop'))}">wellwish.fr →</span></div>`);
export const html = () => pageV2('LAB', 'Nos réalisations · WELLKITCH', `${s0}${s1}${s1b}${s2}${s3}${s4}${s3b}${s5}${s6}${caps}`);
