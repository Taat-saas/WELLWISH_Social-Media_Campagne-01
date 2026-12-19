// Couverture « hook » du Reel PROD-CARGIO (capture réelle de l'application sur mobile)
import { chromium } from 'playwright'; import fs from 'fs';
import { pageV2, SERIES } from './lib.mjs';
const S = SERIES.LAB, CG = '#3F9E63';
const body = `<div style="position:absolute;top:290px;left:0;right:0;text-align:center"><span style="display:inline-block;background:#FCF6EF;border-radius:999px;padding:14px 34px"><img src="_wk_logo.png" style="height:58px;display:block"/></span></div>
<div style="position:absolute;top:430px;left:50px;right:50px;text-align:center;font:800 88px/1.04 Bricolage;color:#fff;letter-spacing:-.03em">De la marketplace<br>à sa propre <span style="background:#F2A65A;color:#12152B;padding:0 16px;border-radius:16px">boutique</span></div>
<div style="position:absolute;left:290px;top:760px;width:500px;height:760px;border-radius:56px;background:#0B0E24;border:3px solid #3A4170;padding:14px;box-shadow:0 40px 90px #000a"><div style="width:100%;height:100%;border-radius:42px;overflow:hidden;background:url(_wk_screen.jpg) center 4% / 100% auto no-repeat"></div></div>
<div style="position:absolute;top:1560px;left:0;right:0;text-align:center;font:600 28px GeistMono;letter-spacing:.1em;color:#B9C2E8">NOS RÉALISATIONS · UNE MARQUE WELLWISH</div>`;
fs.writeFileSync('edu/reels/_cov.html', pageV2('LAB', 'Nos réalisations · WELLKITCH', body));
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' }); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
await p.goto('file://' + process.cwd() + '/edu/reels/_cov.html'); await p.evaluate(() => document.fonts.ready); await p.screenshot({ path: 'edu/out/PROD-WELLKITCH_couverture.png' }); await b.close(); console.log('ok');
