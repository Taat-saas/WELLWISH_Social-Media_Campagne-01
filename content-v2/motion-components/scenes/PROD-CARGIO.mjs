// PROD-CARGIO · Nos réalisations · Cargio — du besoin (CAB : caractéristiques, avantages, bénéfices) au produit. Écrans réels incrustés par ffmpeg (voir cargio_composite.sh).
import { SERIES, a, anim, scene, kinetic, captions, autoCaps, words, at, pageV2, BRAND, G, RED, GREEN } from '../lib.mjs';
import { title, card, notif, centerIcon, label } from './_w1.mjs';
const S = SERIES.LAB, W = words('PROD-CARGIO'), T = (p, n) => at(W, p, n);
const END = W[W.length - 1].end, CT = T('Cargio, c\'est');
export const PHONE = { x: 566, y: 400, w: 480, h: 868 };
// fenêtres d'incrustation des écrans réels (lues par le script de composition)
export const CLIPS = [['B', T('Où en est') - .1, T('Ce problème') - .15], ['A', T('développé') - .3, T('Ton catalogue') - .05], ['F', T('Ton catalogue') - .05, T('Tes bons') - .05],
  ['C', T('Tes bons') - .05, T('Facture') - .05], ['E', T('Facture') - .05, T('Et un tableau') - .05], ['D', T('Et un tableau') - .05, T('Résultat') - .2]];
export const meta = { id: 'PROD-CARGIO', voice: 'voice/PROD-CARGIO.mp3', total: +(END + 1.5).toFixed(2), music: '../mus/app.mp3', musicOff: 30, cover: 1.2,
  sfx: [['riser', .02, .35], ['notif', T('e-mails'), .4], ['notif', T('WhatsApp'), .4], ['notif', T('Excel'), .4], ['phone_buzz', T('Où en est'), .4], ['sigh', T('incomplet'), .4],
    ['whoosh', T('Ce problème') - .1, .45], ['impact', T('développé') + .2, .5], ['whoosh', T('Ton catalogue') - .1, .4], ['whoosh', T('Tes bons') - .1, .4], ['button', T('Facture'), .45],
    ['button', T('packing'), .45], ['button', T('shipping'), .45], ['whoosh', T('Et un tableau') - .1, .4], ['success', T('Résultat'), .45], ['whoosh', CT - .2, .45], ['button', T('cargio point') , .5], ['notif', T('écris-nous'), .55]] };
const caps = captions(autoCaps(W, { skipUntil: 0, until: CT, hl: ['Un espace unique,', 'moins de relances, moins d\'erreurs,'] }));
const CG = '#3F9E63';
const cargioLogo = (t, size = 1) => `<div style="display:inline-flex;align-items:center;gap:${22 * size}px;${anim(a('popIn', t, .5, 'pop'))}"><b style="width:${110 * size}px;height:${110 * size}px;border-radius:${30 * size}px;background:${CG};display:grid;place-items:center;font-size:${64 * size}px">🚢</b><b style="font:800 ${96 * size}px Bricolage;color:#fff;letter-spacing:-.03em">Cargio</b></div>`;
const phoneFrame = (t0, t1) => scene(t0 - .25, t1 + .05, `<div style="position:absolute;left:${PHONE.x - 16}px;top:${PHONE.y - 16}px;width:${PHONE.w + 32}px;height:${PHONE.h + 32}px;border-radius:62px;background:#0B0E24;border:3px solid #3A4170;box-shadow:0 40px 90px #000a,0 0 0 10px ${CG}22;${anim(a('zoomIn', t0 - .25, .4, 'pop'))}"><div style="position:absolute;inset:16px;border-radius:46px;background:#fff"></div></div>`);
const chip = (txt, t, x, y, c = S.a) => `<div style="position:absolute;left:${x}px;top:${y}px;max-width:470px;background:#fff;color:#12152B;border-radius:999px;padding:16px 26px;font:800 32px Geist;box-shadow:6px 6px 0 ${c},0 14px 30px #0006;line-height:1.2;${anim(a('popIn', t, .4, 'pop'))}">${txt}</div>`;
const top = (txt, t) => `<div style="position:absolute;top:290px;left:60px;right:60px;text-align:center;font:800 54px/1.1 Bricolage;color:#fff;${anim(a('fadeUp', t, .35))}">${txt}</div>`;
// 1 · Le besoin
const s0 = scene(0, T('Où en est') - .25, `<div style="position:absolute;top:330px;left:0;right:0">${kinetic('Tu *importes* des produits ?', .05, S, { size: 96, step: .1 })}</div>
  ${centerIcon('📦', T('Une commande'), 610, 170)}
  ${notif('✉️', 'Re: PO… version finale (2)', T('e-mails'), 840, { bg: '#6B7280', l: 110, r: 230 })}${notif('💬', 'WhatsApp · « shipping marks ? »', T('WhatsApp'), 960, { bg: '#25D366', l: 200, r: 110 })}${notif('📊', 'commande_v3_FINAL.xlsx', T('Excel'), 1080, { bg: '#1D6F42', l: 140, r: 170 })}`);
const L = (items) => items.map(([txt, t, c], k) => chip(txt, t, 40, 520 + k * 150, c)).join('');
const s1 = scene(T('Où en est') - .25, T('Ce problème') - .2, `${top('<span style="color:#FF7A6B">« Où en est ma commande ? »</span>', T('Où en est'))}
  ${L([['🔍 Aucune visibilité', T('Où en est') + .3, RED], ['❓ Personne ne sait', T('Personne'), RED], ['📂 Dossier transporteur incomplet', T('incomplet'), RED]])}`);
const s1b = phoneFrame(T('Où en est'), T('Ce problème') - .2);
// 2 · Construit par WELLWISH
const s2 = scene(T('Ce problème') - .2, T('développé') - .3, `<div style="position:absolute;top:420px;left:0;right:0">${kinetic('On l\'a *vécu* nous-mêmes', T('Ce problème'), S, { size: 92, step: .1 })}</div>
  <div style="position:absolute;top:800px;left:0;right:0;text-align:center;font:700 40px Geist;color:#B9C2E8;${anim(a('fadeUp', T('avec nos'), .4))}">avec nos propres marques</div>
  <div style="position:absolute;top:900px;left:0;right:0;text-align:center;${anim(a('fadeUp', T('marques'), .4))}"><img src="../assets_v2/logo_gradient_mot_blanc.svg" style="height:70px"/></div>`);
// 3 · Cargio : caractéristiques + avantages (écrans réels à droite, arguments à gauche)
const sub = (n, items) => scene(CLIPS[n][1], CLIPS[n][2], L(items));
const s3 = scene(T('développé') - .3, T('Résultat') - .2, `<div style="position:absolute;top:262px;left:0;right:0;text-align:center">${cargioLogo(T('développé') - .3, .62)}</div>`)
  + sub(1, [['🧭 Un espace unique', T('espace'), CG], ['📦 → 🚚 De la commande fournisseur à la livraison', T('livraison'), CG]])
  + sub(2, [['🗂️ Ton catalogue', T('Ton catalogue')], ['✓ Centralisé : images, SKU, codes HS', T('centralisé')]])
  + sub(3, [['🧾 Bons de commande', T('Tes bons')], ['⚡ En quelques clics', T('quelques clics')], ['🌍 Dans la langue du fournisseur', T('langue')]])
  + sub(4, [['📄 Facture', T('Facture'), '#FFC83D'], ['📦 Packing list', T('packing'), '#FFC83D'], ['🏷️ Shipping marks', T('shipping'), '#FFC83D'], ['📁 Tout dans le même dossier', T('même dossier'), CG]])
  + sub(5, [['📊 Tableau de bord', T('tableau')], ['🚢 Suivi des expéditions', T('suivre')], ['⚖️ Coût du transport vs valeur', T('coût')]]);
const s3b = phoneFrame(T('développé') - .05, T('Résultat') - .2);
// 4 · Bénéfices
const ben = (txt, t, y) => `<div style="position:absolute;left:130px;right:130px;top:${y}px;display:flex;align-items:center;gap:26px;background:#fff;color:#12152B;border-radius:28px;padding:28px 34px;font:800 50px Bricolage;box-shadow:0 20px 50px #0007;${anim(a('slideIn', t, .45, 'pop'))}"><b style="width:76px;height:76px;border-radius:22px;background:${GREEN};color:#fff;display:grid;place-items:center;font-size:44px;flex:none">✓</b>${txt}</div>`;
const s4 = scene(T('Résultat') - .2, CT - .25, `<div style="position:absolute;top:340px;left:0;right:0">${kinetic('Le *résultat*', T('Résultat'), S, { size: 100, step: .12 })}</div>
  ${ben('Moins de relances', T('moins de relances'), 580)}${ben('Moins d\'erreurs', T("d'erreurs"), 760)}${ben('Un dossier complet', T('complet'), 940)}`);
// 5 · Fin : Cargio, une création WELLWISH
const s5 = scene(CT - .25, END + 2, `<div style="position:absolute;top:360px;left:0;right:0;text-align:center">${cargioLogo(CT, 1)}</div>
  <div style="position:absolute;top:520px;left:0;right:0;text-align:center;font:600 44px Geist;color:#B9C2E8;${anim(a('fadeUp', T('création'), .4))}">une création <img src="../assets_v2/logo_gradient_mot_blanc.svg" style="height:46px;vertical-align:-8px"/></div>
  <div style="position:absolute;top:690px;left:0;right:0;text-align:center"><span style="display:inline-block;background:${CG};color:#fff;font:800 70px Bricolage;padding:30px 64px;border-radius:999px;box-shadow:0 20px 50px #3F9E6366;${anim(a('popIn', T('cargio point'), .5, 'pop'))}">cargio.io →</span></div>
  <div style="position:absolute;top:850px;left:0;right:0;text-align:center;font:600 34px GeistMono;letter-spacing:.12em;color:#B9C2E8;${anim(a('fadeUp', T('gratuit'), .4))}">ACCÈS GRATUIT POUR LE MOMENT</div>
  <div style="position:absolute;top:1010px;left:70px;right:70px;display:flex;justify-content:center"><div style="display:flex;align-items:center;gap:20px;background:#fff;color:#12152B;border:4px solid #12152B;border-radius:999px;padding:20px 38px 20px 22px;font:700 40px Geist;box-shadow:8px 8px 0 ${S.a};${anim(a('slideIn', T('Et si'), .5, 'pop'))}"><b style="width:70px;height:70px;border-radius:50%;background:${G(BRAND)};display:grid;place-items:center;font-size:36px">💬</b>Ton problème → ton outil ? Écris-nous</div></div>
  <div style="position:absolute;top:1170px;left:0;right:0;text-align:center;font:700 36px Geist;color:#fff;${anim(a('fadeUp', T('écris-nous'), .4))}">wellwish.fr · lien en bio</div>`);
export const html = () => pageV2('LAB', 'Nos réalisations · Cargio', `${s0}${s1}${s1b}${s2}${s3}${s3b}${s4}${s5}${caps}`);
