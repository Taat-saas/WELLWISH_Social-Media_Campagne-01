// QSN60 · « Qui sommes-nous ? » — version site (≈56 s) — — vidéo institutionnelle WELLWISH, 3 formats (9:16, 4:5, 16:9). Voix de Léa (vouvoiement), écrans réels incrustés par ffmpeg.
import { SERIES, BRAND, G, a, anim, scene, kinetic, captions, autoCaps, words, at, CSS, CSS2, CSS_V2, GREEN } from '../lib.mjs';
const S = SERIES.LAB, W = words('QSN60'), T = (p, n) => at(W, p, n), END = W[W.length - 1].end;
const FMT = {
  '916': { w: 1080, h: 1920, top: 250, capTop: 1440, capH: 260, capF: 50, phone: { x: 300, y: 470, w: 480, h: 868 } },
  '45': { w: 1080, h: 1350, top: 110, capTop: 1110, capH: 200, capF: 42, phone: { x: 352, y: 300, w: 376, h: 680 } },
  '169': { w: 1920, h: 1080, top: 80, capTop: 900, capH: 150, capF: 40, phone: { x: 1180, y: 110, w: 410, h: 742 } },
};
const MOS = T('accompagnées') + .5;
export const CLIPS = [['tn', T('Des', 3) - .2, T('plateformes') - .1], ['iz', T('plateformes') - .1, T('boutiques') - .1], ['sw', T('boutiques') - .1, T('entreprises', 3) - .1], ['cg_D', T('entreprises', 3) - .1, MOS]];
export const meta = (f) => ({ id: 'QSN60-' + f, voice: 'voice/QSN60.mp3', total: +(END + 2.2).toFixed(2), music: '../mus/brand.mp3', musicOff: 10, cover: 3, size: [FMT[f].w, FMT[f].h],
  sfx: [['riser', .02, .35], ['impact', T('moteur'), .45], ['whoosh', T('Pourtant') - .1, .4], ['notif', T('visibilité'), .35], ['notif', T('outils'), .35], ['notif', T('processus'), .35],
    ['impact', T('WELLWISH') + .1, .55], ['button', T('construction'), .3], ['button', T('déploiement'), .3], ['button', T("l'évolution"), .3],
    ['whoosh', T('développement', 2) - .1, .45], ['button', T('web'), .3], ['button', T('applications'), .3], ['button', T('automatisation'), .3], ['button', T('intelligence'), .3], ['button', T('branding'), .3], ['button', T('e-commerce'), .3],
    ['whoosh', T('Parce') - .1, .45], ['clicks', T('comprendre'), .35], ['clicks', T('structurer'), .35], ['clicks', T('concevoir'), .35], ['clicks', T('déployer'), .35], ['clicks', T('optimiser'), .35],
    ['whoosh', T('Des', 3) - .2, .45], ['whoosh', MOS - .1, .45], ['whoosh', T('Notre') - .2, .45], ['success', T('croissance'), .45], ['impact', T('WELLWISH', 2), .55], ['whoosh', T('tête') - .7, .45]] });
const BLUE = '#315CFF', VIO = '#7C3AED';
const css = (F) => `html,body{width:${F.w}px;height:${F.h}px;background:#0E1130;color:#fff}
.bg{position:absolute;inset:0;background:radial-gradient(60% 45% at 15% 10%,#315CFF33,transparent 70%),radial-gradient(55% 45% at 90% 85%,#7C3AED33,transparent 70%),#0E1130}
.grid{position:absolute;inset:0;background-image:linear-gradient(#ffffff08 1px,transparent 1px),linear-gradient(90deg,#ffffff08 1px,transparent 1px);background-size:60px 60px}
.box{position:absolute;left:${F.w > F.h ? 120 : 70}px;right:${F.w > F.h ? 120 : 70}px;top:${F.top}px;bottom:${F.h - F.capTop + 20}px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:${F.h > 1500 ? 44 : 30}px;text-align:center}
.caps{top:${F.capTop}px;height:${F.capH}px;left:${F.w > F.h ? 200 : 60}px;right:${F.w > F.h ? 200 : 60}px}.caps p{font-size:${F.capF}px}.caps p .ct{color:#fff}
.kin{color:#fff}.eyebrow{font:600 30px GeistMono;letter-spacing:.18em;color:#9AA6E8;text-transform:uppercase}
.card{background:#ffffff0d;border:2px solid #ffffff22;border-radius:28px;padding:26px 28px;text-align:left;backdrop-filter:blur(6px)}
.gt{background:${G(BRAND)};-webkit-background-clip:text;background-clip:text;color:transparent}`;
const page = (F, body) => `<!doctype html><html><head><meta charset="utf-8"><style>${CSS(S)}${CSS2(S)}${CSS_V2(S)}${css(F)}</style></head><body><div class="bg"></div><div class="grid"></div>${body}</body></html>`;
const fx = (k, t, d = .45, e = 'pop') => anim(a(k, t, d, e));
const logo = (h, t) => `<img src="../assets_v2/logo_gradient_mot_blanc.svg" style="height:${h}px;${fx('popIn', t, .6)}"/>`;
export const html = (f) => { const F = FMT[f], wide = F.w > F.h, tall = F.h > 1500, K = tall ? 1 : .86;
  const kin = (txt, t, size) => kinetic(txt, t, S, { size: Math.round(size * K), step: .09 });
  const flexWrap = (items, cols, gap = 22) => `<div style="display:grid;grid-template-columns:repeat(${cols},1fr);gap:${gap}px;width:100%">${items}</div>`;
  // 1 · Accroche + problématiques
  const prob = (ic, txt, t) => `<div class="card" style="display:flex;align-items:center;gap:20px;${fx('slideIn', t)}"><b style="width:70px;height:70px;border-radius:20px;background:#FF5C4722;border:2px solid #FF5C47;display:grid;place-items:center;font-size:36px;flex:none">${ic}</b><span style="font:700 ${Math.round(38 * K)}px/1.15 Geist">${txt}</span></div>`;
  const s1 = scene(0, T("C'est pour") - .2, `<div class="box">
    <div style="${anim(a('scOut', T('Pourtant') - .1, .35, 'in', 'forwards'))}">${kin('Le digital ne doit pas être une *contrainte*.', .05, 80)}${kin('Il doit être un *moteur* de développement.', T('Il doit'), 80)}</div></div>
    <div class="box" style="${anim(a('fadeIn', T('Pourtant') - .1, .3))}"><div class="eyebrow" style="${fx('fadeUp', T('Pourtant'))}">Ce que vivent beaucoup d'entreprises</div>
    ${flexWrap(prob('👁️', 'Manque de visibilité', T('visibilité')) + prob('🧰', 'Outils inadaptés', T('outils')) + prob('⏳', 'Temps perdu en processus manuels', T('processus')), wide ? 3 : 1, 20)}</div>`);
  // 2 · Qui sommes-nous
  const pil = [['Construction', T('construction')], ['Déploiement', T('déploiement')], ['Évolution', T("l'évolution")]];
  const s2 = scene(T("C'est pour") - .2, T('développement', 2) - .2, `<div class="box"><div class="eyebrow" style="${fx('fadeUp', T("C'est pour"))}">C'est pour répondre à ces enjeux que…</div>${logo(tall ? 120 : 100, T('WELLWISH') - .1)}
    <div style="font:800 ${Math.round(58 * K)}px/1.12 Bricolage;letter-spacing:-.02em;max-width:${wide ? 1300 : 940}px;${fx('fadeUp', T('Nous accompagnons'))}">accompagne les entreprises dans leur <span class="gt">stratégie digitale</span></div>
    <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:16px">${pil.map(([p, t], i) => `<span style="padding:14px 28px;border-radius:999px;border:2px solid ${i % 2 ? VIO : BLUE};font:700 ${Math.round(34 * K)}px Geist;${fx('popIn', t)}">${p}</span>`).join('<b style="align-self:center;color:#9AA6E8;font-size:28px">→</b>')}</div></div>`);
  // 3 · Expertises
  const EX = [['🌐', 'Développement web', 'Sites internet, plateformes', T('web')], ['⚙️', 'Applications métiers', 'Solutions sur mesure', T('applications')],
    ['🔁', 'Automatisation', 'Moins de tâches manuelles', T('automatisation')], ['🤖', 'Intelligence artificielle', 'Au service de vos équipes', T('intelligence')],
    ['✨', 'Branding', 'Identité et visibilité', T('branding')], ['🛍️', 'E-commerce', 'Boutiques en ligne, multicanal', T('e-commerce')]];
  const ex = ([ic, t1, t2, t], i) => `<div class="card" style="${fx('slideIn', t)};border-color:${i % 2 ? VIO : BLUE}66"><div style="display:flex;align-items:center;gap:16px"><b style="width:${tall ? 64 : 56}px;height:${tall ? 64 : 56}px;border-radius:18px;background:${G(BRAND)};display:grid;place-items:center;font-size:${tall ? 32 : 28}px;flex:none">${ic}</b><b style="font:800 ${Math.round(36 * K)}px/1.1 Bricolage">${t1}</b></div><p style="font:500 ${Math.round(27 * K)}px/1.3 Geist;color:#B9C2E8;margin-top:12px">${t2}</p></div>`;
  const s3 = scene(T('développement', 2) - .2, T('Parce') - .2, `<div class="box"><div class="eyebrow" style="${fx('fadeUp', T('développement', 2) - .1)}">Nos expertises</div>${flexWrap(EX.map(ex).join(''), wide ? 3 : 2, tall ? 22 : 16)}</div>`);
  // 4 · Méthode
  const ST = [['01', 'Comprendre', 'Analyser les enjeux et les besoins'], ['02', 'Structurer', 'Définir une stratégie adaptée'], ['03', 'Concevoir', 'Développer les solutions'], ['04', 'Déployer', 'Mettre en œuvre et accompagner'], ['05', 'Optimiser', 'Mesurer et améliorer les performances']];
  const st = ([n, t1, t2], i) => `<div class="card" style="${fx('slideIn', T(t1.toLowerCase()))};display:flex;${wide ? 'flex-direction:column;gap:10px' : 'align-items:center;gap:22px'};padding:${tall ? 24 : 18}px 26px"><b class="gt" style="font:800 ${wide ? 60 : Math.round(54 * K)}px Bricolage;flex:none">${n}</b><div><b style="font:800 ${Math.round(38 * K)}px Bricolage">${t1}</b><p style="font:500 ${Math.round(26 * K)}px/1.3 Geist;color:#B9C2E8;margin-top:4px">${t2}</p></div></div>`;
  const s4 = scene(T('Parce') - .2, T('Des', 3) - .25, `<div class="box"><div style="font:800 ${Math.round(56 * K)}px/1.12 Bricolage;letter-spacing:-.02em;${fx('fadeUp', T('Parce'))}">Chaque entreprise est <span class="gt">différente</span>.</div>
    ${flexWrap(ST.map(st).join(''), wide ? 5 : 1, tall ? 18 : 12)}</div>`);
  // 5 · Réalisations (écrans réels incrustés dans le téléphone)
  const P = F.phone, labels = [['📊 Application développée · Tracknprofit', CLIPS[0][1], CLIPS[0][2]], ['🏠 Plateforme déployée · inzo', CLIPS[1][1], CLIPS[1][2]], ['🎧 Boutique créée · Soundswealth', CLIPS[2][1], CLIPS[2][2]], ['🚢 Application métier · Cargio', CLIPS[3][1], CLIPS[3][2]]];
  const lab = labels.map(([txt, t0, t1]) => scene(t0, t1, `<div style="position:absolute;${wide ? `left:150px;top:560px;width:860px` : `left:0;right:0;top:${P.y + P.h + 40}px`};text-align:${wide ? 'left' : 'center'}"><span style="display:inline-block;background:#fff;color:#12152B;border-radius:999px;padding:16px 30px;font:800 ${Math.round(34 * K)}px Geist;box-shadow:6px 6px 0 ${BLUE};${fx('popIn', t0 + .05)}">${txt}</span></div>`)).join('');
  const s5 = scene(T('Des', 3) - .25, MOS + .05, `<div style="position:absolute;${wide ? 'left:150px;top:260px;width:900px;text-align:left' : `left:60px;right:60px;top:${f === '45' ? 120 : 260}px;text-align:center`}">
      <div class="eyebrow" style="${fx('fadeUp', T('Des', 3))}">Nos réalisations</div><div style="margin-top:16px;font:800 ${Math.round((wide ? 68 : 56) * K)}px/1.08 Bricolage;letter-spacing:-.02em;${fx('fadeUp', T('Des', 3) + .1)}">Une expertise qui s'appuie sur une <span class="gt">expérience concrète</span></div></div>
    <div style="position:absolute;left:${P.x - 14}px;top:${P.y - 14}px;width:${P.w + 28}px;height:${P.h + 28}px;border-radius:${Math.round(P.w * .13)}px;background:#05071A;border:3px solid #3A4170;box-shadow:0 40px 90px #000a,0 0 0 10px ${BLUE}22;${fx('zoomIn', T('Des', 3) - .2, .45)}"></div>${lab}`);
  // 6 · Mosaïque des sites réalisés (captures réelles incrustées en post-production)
  const TL = TILES(f), S6A = MOS;
  const tile = ([id, x, y, w, h, name], i) => `<div style="position:absolute;left:${x - 8}px;top:${y - 8}px;width:${w + 16}px;height:${h + 16}px;border-radius:${Math.round(w * .04) + 6}px;background:#05071A;border:2px solid #3A4170;box-shadow:0 30px 70px #000a;${fx('zoomIn', S6A + i * .18, .4)}"></div>
    <div style="position:absolute;left:${x}px;top:${y + h + 18}px;width:${w}px;text-align:center;font:700 ${Math.round(28 * K)}px Geist;color:#DCE2FF;${fx('fadeUp', S6A + .3 + i * .18)}">${name}</div>`;
  const s6 = scene(S6A, T('Notre') - .2, `<div style="position:absolute;left:60px;right:60px;top:${f === '916' ? 300 : f === '45' ? 110 : 140}px;text-align:center"><div class="eyebrow" style="${fx('fadeUp', S6A + .1)}">Sites et plateformes réalisés</div>
    <div style="margin-top:16px;font:800 ${Math.round(54 * K)}px/1.12 Bricolage;letter-spacing:-.02em;${fx('fadeUp', S6A + .2)}">Transformer des ambitions en <span class="gt">solutions concrètes</span></div></div>${TL.map(tile).join('')}`);
  // 7 · Impact mesurable (sans chiffres inventés : ce que nous mesurons)
  const kp = (ic, t1, t2, t) => `<div class="card" style="text-align:center;${fx('popIn', t)}"><div style="font-size:${tall ? 64 : 52}px">${ic}</div><b style="display:block;font:800 ${Math.round(42 * K)}px Bricolage;margin-top:8px">${t1} <span style="color:${GREEN}">↗</span></b><p style="font:500 ${Math.round(26 * K)}px/1.3 Geist;color:#B9C2E8;margin-top:6px">${t2}</p></div>`;
  const s7 = scene(T('Notre') - .2, T('WELLWISH', 2) - .25, `<div class="box"><div class="eyebrow" style="${fx('fadeUp', T('Notre'))}">Notre objectif</div><div style="font:800 ${Math.round(60 * K)}px/1.1 Bricolage;letter-spacing:-.02em;max-width:1100px;${fx('fadeUp', T('objectif') + .1)}">Faire grandir <span class="gt">votre entreprise</span></div>
    ${flexWrap(kp('⚙️', 'Efficacité', 'améliorée', T('efficacité')) + kp('🔎', 'Visibilité', 'renforcée', T('visibilité', 2)) + kp('📈', 'Croissance', 'accélérée', T('croissance')), wide ? 3 : (tall ? 1 : 3), 18)}</div>`);
  // 9 · Signature
  const s9 = scene(T('WELLWISH', 2) - .25, T('tête') - .3, `<div class="box" style="bottom:${wide ? 120 : 160}px">${logo(tall ? 150 : 120, T('WELLWISH', 2) - .2)}
    <div style="font:700 ${Math.round(44 * K)}px/1.2 Geist;max-width:1000px;${fx('fadeUp', T('partenaire'))}">Votre partenaire de confiance pour <span class="gt">bâtir votre avenir digital</span></div>
    <span style="display:inline-block;background:${G(BRAND)};color:#fff;font:800 ${Math.round(60 * K)}px Bricolage;padding:24px 56px;border-radius:999px;box-shadow:0 20px 60px #7C3AED55;${fx('popIn', T('bâtir'), .5)}">wellwish.fr</span></div>`);
  // 10 · Appel à l'action
  const CT = T('tête') - .75;
  const s10 = scene(CT, END + 3, `<div class="box"><div class="eyebrow" style="${fx('fadeUp', CT + .1)}">Et maintenant ?</div>
    <div style="font:800 ${Math.round(84 * K)}px/1.05 Bricolage;letter-spacing:-.03em;max-width:1100px;${fx('fadeUp', CT + .15)}">Un projet digital <span class="gt">en&nbsp;tête&nbsp;?</span></div>
    <span style="display:inline-flex;align-items:center;gap:18px;background:${G(BRAND)};color:#fff;font:800 ${Math.round(52 * K)}px Bricolage;padding:26px 54px;border-radius:999px;box-shadow:0 20px 60px #7C3AED66;${fx('popIn', T('Contactez-nous') - .05, .5)}">Contactez-nous <b style="font-size:1.1em">→</b></span>
    <div style="font:700 ${Math.round(46 * K)}px Geist;color:#fff;${fx('fadeUp', T('site', 1) - .3)}">depuis notre site · <span class="gt">wellwish.fr</span></div></div>`);
  // Logo permanent en haut à droite
  const LG = { '916': [40, 64, 50], '45': [36, 36, 42], '169': [48, 40, 46] }[f];
  const badge = `<img src="../assets_v2/logo_gradient_mot_blanc.svg" style="position:absolute;right:${LG[0]}px;top:${LG[1]}px;height:${LG[2]}px;opacity:.92;z-index:50;filter:drop-shadow(0 4px 14px #0008)"/>`;
  const caps = captions(autoCaps(W, { skipUntil: 0, until: T('WELLWISH', 2) - .2, max: wide ? 60 : 44 }));
  return page(F, `${s1}${s2}${s3}${s4}${s5}${s6}${s7}${s9}${s10}${caps}${badge}`);
};
export const PHONE = (f) => FMT[f].phone;
const NAMES = [['d_ww', 'wellwish.fr'], ['d_iz', 'inzo-immo.com'], ['d_sw', 'Soundswealth'], ['d_wk', 'WELLKITCH']];
const GRID = { '916': [[70, 620], [560, 620], [70, 1000], [560, 1000]], '45': [[125, 380], [555, 380], [125, 700], [555, 700]], '169': [[115, 440], [545, 440], [975, 440], [1405, 440]] };
const TW = { '916': 450, '45': 400, '169': 400 };
export function TILES(f) { const w = TW[f], h = Math.round(w / 1.654 / 2) * 2; return NAMES.map(([id, n], i) => [id, GRID[f][i][0], GRID[f][i][1], w, h, n]); }
export const S6 = () => [MOS, T('Notre') - .2];
