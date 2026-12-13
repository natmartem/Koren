// Draw Корень's «Зимний вечер» icon and render it at every size the app uses.
// The К is in Oranienbaum (dirty snow-white); the root sign stands on the roof as a TV antenna; warm windows below.
const fs = require('fs');
const { chromium } = require('playwright');
const path = require('path');
const FONT = path.join(__dirname, '../fonts/oranienbaum-cyrillic-400-normal.woff2');
const OUT = process.argv[2] || path.join(__dirname, '../icons'); // node tools/make-icon.js [folder]; needs playwright
const font = fs.readFileSync(FONT).toString('base64');
// scale: the drawing inside the 512 box (1 for "any"/apple, smaller for maskable's safe zone); r: corner radius
function svg(scale, r) {
  const wins = [];
  const lit = { '0,1': '#cdb37c', '1,3': '#c99c64', '2,0': '#a3b3bf', '0,4': '#cdb37c', '1,0': '#d2d1c4', '2,2': '#cdb37c', '1,5': '#cdb37c', '2,5': '#c99c64' };
  for (let row = 0; row < 3; row++) for (let c = 0; c < 6; c++) {
    if (c === 3 && row === 2) continue;
    const x = 66 + c * 66 + (c >= 3 ? 0 : 0), y = 346 + row * 40, col = lit[`${row},${c}`];
    wins.push(`<rect x="${x - 3}" y="${y - 3}" width="40" height="28" fill="#58595c"/><rect x="${x}" y="${y}" width="34" height="22" fill="${col || '#1b1c1f'}"/>${col ? `<rect x="${x - 10}" y="${y - 8}" width="54" height="38" fill="${col}" opacity=".22" filter="url(#b)"/>` : ''}<path d="M${x + 19} ${y}v22" stroke="#58595c" stroke-width="2"/>`);
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <defs><style>@font-face{font-family:O;src:url(data:font/woff2;base64,${font}) format('woff2')}</style>
   <linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141518"/><stop offset=".55" stop-color="#26282c"/><stop offset="1" stop-color="#3a3b3e"/></linearGradient>
   <linearGradient id="w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4d4e51"/><stop offset="1" stop-color="#3f4043"/></linearGradient>
   <linearGradient id="n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfccc2"/><stop offset="1" stop-color="#9a978e"/></linearGradient>
   <filter id="b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9"/></filter>
   <clipPath id="c"><rect width="512" height="512" rx="${r}"/></clipPath></defs>
  <g clip-path="url(#c)"><rect width="512" height="512" fill="url(#s)"/>
   ${[[60,60],[150,120],[430,70],[470,170],[90,200],[380,30],[330,170]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 2 ? 2.4 : 3.4}" fill="#dcd8cc" opacity="${i % 2 ? .4 : .7}"/>`).join('')}
   <g transform="translate(256 256) scale(${scale}) translate(-256 -256)">
    <path d="M256 318V286M256 286l-24 -22M256 286l24 -22" stroke="#a88f62" stroke-width="10" stroke-linecap="round" fill="none"/>
    <text x="256" y="250" text-anchor="middle" style="font:400 250px O,serif" fill="#d6d2c6">К</text>
    <rect x="20" y="326" width="472" height="250" fill="url(#w)"/><rect x="20" y="318" width="472" height="10" fill="#3a3b3d"/>
    <path d="M20 320q60 -10 120 -3t120 -3t120 3t112 -3v6h-472z" fill="#cfccc2"/>
    ${[[60,12],[120,20],[176,10],[330,22],[400,14],[452,18]].map(([x, l]) => `<path d="M${x} 328h9l-4.5 ${l}z" fill="#cfccc2" opacity=".9"/>`).join('')}
    ${wins.join('')}
    <rect x="262" y="432" width="40" height="40" fill="#34403f"/><circle cx="282" cy="426" r="4" fill="#e6d9b0"/><ellipse cx="282" cy="440" rx="34" ry="22" fill="#d8c79a" opacity=".22" filter="url(#b)"/>
   </g>
   <path d="M0 470q80 -18 170 -8t180 -6t162 6v50h-512z" fill="url(#n)"/>
   <ellipse cx="150" cy="492" rx="70" ry="7" fill="#5c5040" opacity=".35"/><ellipse cx="380" cy="500" rx="80" ry="6" fill="#5c5040" opacity=".3"/></g></svg>`;
}
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 512, height: 512 } });
  const shots = [['icon-512.png', 512, 1, 96], ['icon-192.png', 192, 1, 96], ['apple-touch-icon.png', 180, 1, 0], ['favicon-32.png', 32, 1, 96], ['maskable-512.png', 512, .78, 0]];
  for (const [name, size, sc, r] of shots) {
    const s = svg(sc, r);
    fs.writeFileSync(`${OUT}/${name.replace('.png', '.svg')}`, s);
    await p.setViewportSize({ width: size, height: size });
    await p.setContent(`<html><body style="margin:0;background:transparent">${s.replace('width="512" height="512"', `width="${size}" height="${size}"`)}</body></html>`);
    await p.waitForTimeout(300);
    await p.screenshot({ path: `${OUT}/${name}`, omitBackground: true, clip: { x: 0, y: 0, width: size, height: size } });
  }
  await b.close();
})();
