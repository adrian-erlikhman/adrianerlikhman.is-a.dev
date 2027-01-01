// Makes og.png and every site icon. From the repo root: python3 -m http.server 8899 & node tools/brand/build.js
// Logo = logos.js "mask" (fencing mask on a yellow blob). Card = card.html. Then python3 tools/brand/ico.py for favicon.ico.
const {chromium}=require('playwright'),fs=require('fs');global.window={};
const L=new Function('window',fs.readFileSync('tools/brand/logos.js','utf8')+';return window.L')({});
const svg=(x='')=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">${x}${L.mask}</svg>`;
fs.writeFileSync('favicon.svg',svg());
(async()=>{const b=await chromium.launch();let p=await b.newPage({viewport:{width:1200,height:630},deviceScaleFactor:2});
p.on('pageerror',e=>{console.error(e.message);process.exitCode=1});
await p.goto('http://localhost:8899/tools/brand/card.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(600);await p.locator('#card').screenshot({path:'og.png'});
const shot=async(n,f,bg)=>{const q=await b.newPage({viewport:{width:n,height:n}});await q.setContent(`<style>*{margin:0}svg{display:block;width:${n}px;height:${n}px}</style>${svg(bg?'<rect width="100" height="100" fill="#ffd84d"/>':'')}`);await q.screenshot({path:f,omitBackground:!bg});await q.close()};
for(const n of [48,96])await shot(n,`favicon-${n}.png`);for(const n of [192,512])await shot(n,`icon-${n}.png`);await shot(180,'apple-touch-icon.png',1);for(const n of [16,32])await shot(n,`/tmp/ico-${n}.png`);await b.close()})()
