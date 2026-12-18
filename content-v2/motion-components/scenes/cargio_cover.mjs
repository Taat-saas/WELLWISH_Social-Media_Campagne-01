// Couverture « hook » du Reel PROD-CARGIO (capture réelle de l'application sur mobile)
import { chromium } from 'playwright'; import fs from 'fs';
import { pageV2, SERIES } from './lib.mjs';
const S = SERIES.LAB, CG = '#3F9E63';
const body = `<div style="position:absolute;top:300px;left:0;right:0;text-align:center"><span style="display:inline-flex;align-items:center;gap:18px"><b style="width:88px;height:88px;border-radius:24px;background:${CG};display:grid;place-items:center;font-size:52px">🚢</b><b style="font:800 78px Bricolage;color:#fff">Cargio</b></span></div>
<div style="position:absolute;top:440px;left:60px;right:60px;text-align:center;font:800 92px/1.04 Bricolage;color:#fff;letter-spacing:-.03em">Fini les commandes <span style="background:${CG};padding:0 16px;border-radius:16px">éparpillées</span></div>
<div style="position:absolute;left:290px;top:760px;width:500px;height:760px;border-radius:56px;background:#0B0E24;border:3px solid #3A4170;padding:14px;box-shadow:0 40px 90px #000a"><div style="width:100%;height:100%;border-radius:42px;overflow:hidden;background:url(_cargio_screen.png) center 12% / 100% auto no-repeat"></div></div>
<div style="position:absolute;top:1560px;left:0;right:0;text-align:center;font:600 28px GeistMono;letter-spacing:.1em;color:#B9C2E8">NOS RÉALISATIONS · UNE CRÉATION WELLWISH</div>`;
fs.writeFileSync('edu/reels/_cov.html', pageV2('LAB', 'Nos réalisations · Cargio', body));
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' }); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
await p.goto('file://' + process.cwd() + '/edu/reels/_cov.html'); await p.evaluate(() => document.fonts.ready); await p.screenshot({ path: 'edu/out/PROD-CARGIO_couverture.png' }); await b.close(); console.log('ok');
