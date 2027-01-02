// Корень · interface scan in a real browser, at phone width. Run: node tools/ui-check.mjs   (also runs on GitHub for every push)
// SPDX-License-Identifier: AGPL-3.0-or-later
// Ported from Jidr's tools/ui-check.mjs. It opens every tab (Listen in both styles), every path step's questions (each kind
// of question several times, unanswered and answered wrong, so the answer card with its links shows), practice by principle,
// and every wiki page (words, principles, topics, roots, songs, readings, skill rows, search), for a new learner and one
// 40 steps in, in English and in Arabic (right to left, feminine and masculine), at 360 and 390 px, and looks for:
//   tap      a visible button or link covered by something else, so a tap lands elsewhere
//   clip     a button cut off by its box or by the screen edge
//   squeeze  a short label wrapped one word per line
//   overflow the page scrolls sideways
//   text     "undefined", "NaN", "[object …]" or a ⟦…|…⟧ gender mark left on screen
//   error    a script error or a failed console call
// and, as notes only: small  a button smaller than 24 px on its short side.
// Exit code 1 if any problem (not counting notes) is found. The same problem on many pages is reported once, with a count and an example.
// Needs Chrome (CHROME=/path, default /usr/bin/google-chrome) and puppeteer-core (npm i --no-save puppeteer-core).
// --quick: one width, one language, a sample of pages.
import http from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("../", import.meta.url));
const { default: puppeteer } = await import(process.env.PUPPETEER_PATH || "puppeteer-core");
const QUICK = process.argv.includes("--quick");

const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".png": "image/png",
  ".woff2": "font/woff2", ".webmanifest": "application/manifest+json", ".svg": "image/svg+xml", ".txt": "text/plain", ".mp3": "audio/mpeg" };
const server = http.createServer(async (req, res) => {
  const p = normalize(decodeURIComponent(new URL(req.url, "http://x").pathname)).replace(/^([/\\])+/, "");
  if (p.includes("..")) { res.writeHead(403); return res.end(); }
  try { const body = await readFile(join(ROOT, p || "index.html")); res.writeHead(200, { "content-type": TYPES[extname(p)] || "application/octet-stream" }); res.end(body); }
  catch { res.writeHead(404); res.end(); }
});
await new Promise(r => server.listen(0, "127.0.0.1", r));
const BASE = `http://127.0.0.1:${server.address().port}/index.html`;

const browser = await puppeteer.launch({ executablePath: process.env.CHROME || "/usr/bin/google-chrome", headless: true,
  args: ["--no-sandbox", "--disable-gpu", "--font-render-hinting=none", "--autoplay-policy=no-user-gesture-required"] });

/* ---------- the checks, run inside the page ---------- */
const SCAN = () => {
  const out = [];
  const desc = el => {
    if (!el || el === document.body) return "page background";
    const t = (el.innerText || el.value || el.getAttribute("aria-label") || "").trim().replace(/\s+/g, " ").slice(0, 24);
    const c = typeof el.className === "string" && el.className.trim() ? "." + el.className.trim().split(/\s+/).slice(0, 2).join(".") : "";
    const d = Object.keys(el.dataset || {}).slice(0, 1).map(k => `[data-${k}]`).join("");
    return `${el.tagName.toLowerCase()}${c}${d}${t ? ` “${t}”` : ""}`;
  };
  const sig = el => {
    const c = typeof el.className === "string" && el.className.trim() ? "." + el.className.trim().split(/\s+/).slice(0, 2).join(".") : "";
    const d = Object.keys(el.dataset || {}).slice(0, 1).map(k => `[data-${k}]`).join("");
    const p = el.parentElement, pc = p && typeof p.className === "string" && p.className.trim() ? "." + p.className.trim().split(/\s+/)[0] : "";
    return `${p ? p.tagName.toLowerCase() + pc + " > " : ""}${el.tagName.toLowerCase()}${c}${d}`;
  };
  const shown = el => el.checkVisibility ? el.checkVisibility({ checkVisibilityCSS: true }) : el.offsetParent !== null;
  const W = innerWidth, H = innerHeight;
  const sel = "button, a[href], summary, select, textarea, input:not([type=hidden]):not([hidden]), label.btn";
  const els = [...document.querySelectorAll(sel)].filter(e => shown(e) && !(e.tagName === "INPUT" && e.type === "file") && !e.closest("#ap") && !e.closest("[inert]"));
  for (const el of els) {
    let r = el.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) continue;
    let clip = null, scroller = false;
    for (let a = el.parentElement; a && a !== document.body; a = a.parentElement) {
      const s = getComputedStyle(a);
      if (/(auto|scroll)/.test(s.overflowX)) { scroller = true; break; }
      if (!clip && (/(hidden|clip)/.test(s.overflowX) || /(hidden|clip)/.test(s.overflow))) {
        const ar = a.getBoundingClientRect();
        if (r.right > ar.right + 1 || r.left < ar.left - 1) clip = desc(a);
      }
    }
    if (scroller) clip = null; else if (!clip && (r.right > W + 1 || r.left < -1)) clip = "screen edge";
    if (clip) out.push({ k: "clip", sig: sig(el), ex: `${desc(el)} cut off by ${clip}` });
    el.scrollIntoView({ block: "center", inline: "nearest" });
    r = el.getBoundingClientRect();
    const x = Math.min(Math.max(r.left + r.width / 2, 1), W - 1), y = Math.min(Math.max(r.top + r.height / 2, 1), H - 1);
    const hit = document.elementFromPoint(x, y);
    const ok = hit && (hit === el || el.contains(hit) || (el.tagName === "LABEL" && el.control && el.control === hit) || (hit.closest && hit.closest("label") === el));
    if (!ok) out.push({ k: "tap", sig: sig(el) + "  ←  " + (hit ? sig(hit) : "nothing"), ex: `${desc(el)} is under ${desc(hit)}` });
    if (Math.min(r.width, r.height) < 24) out.push({ k: "small", sig: sig(el), ex: `${desc(el)} ${Math.round(r.width)}×${Math.round(r.height)}` });
  }
  const sheet = document.querySelector("#sheet .sh"), scope = sheet || document.querySelector("#view") || document.body;
  const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT);
  const seen = new Set();
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    const t = n.nodeValue.trim(); if (t.length < 4 || t.length > 60) continue;
    const words = t.split(/\s+/).filter(w => /[\p{L}\p{N}]/u.test(w)).length; if (words < 2) continue;
    const el = n.parentElement; if (!el || !shown(el) || seen.has(el)) continue;
    if (el.closest('[aria-hidden="true"]')) continue;
    const range = document.createRange(); range.selectNodeContents(n);
    const rects = [...range.getClientRects()].filter(q => q.width > 0); if (!rects.length) continue;
    const tops = new Set(rects.map(q => Math.round(q.top / 4)));
    const box = el.getBoundingClientRect();
    if (tops.size >= words && box.width < 140 && (words >= 3 || box.width < 60)) { seen.add(el); out.push({ k: "squeeze", sig: sig(el), ex: `“${t.replace(/\s+/g, " ")}” in ${Math.round(box.width)} px, ${tops.size} lines` }); }
  }
  if (document.documentElement.scrollWidth > W + 1) out.push({ k: "overflow", sig: "page", ex: `page is ${document.documentElement.scrollWidth} px wide` });
  const qt = Q && !Q.finished && Q.list[Q.i] ? Q.list[Q.i].t : "", dl = qt && !["sopen", "snote"].includes(qt) && document.querySelector("#view .drill a[href^='#']"); if (dl) out.push({ k: "link", sig: "a wiki link in a drill", ex: desc(dl) }); /* her decision (1.38): only the words themselves can be tapped. The first screens of a Culture lesson ask nothing, so they may open the piece's page (1.55) */
  if (sheet && sheet.scrollWidth > sheet.clientWidth + 1) out.push({ k: "overflow", sig: "sheet", ex: `a sheet is ${sheet.scrollWidth} px wide in ${sheet.clientWidth}` });
  const txt = document.body.innerText;
  const m = txt.match(/.{0,30}(\bundefined\b|\bNaN\b|\[object [A-Z]\w+\]|⟦|⟧).{0,30}/);
  if (m) out.push({ k: "text", sig: m[1], ex: m[0].replace(/\s+/g, " ") });
  scrollTo(0, 0); if (sheet) sheet.scrollTop = 0;
  return out;
};

/* ---------- walking the app ---------- */
const found = new Map(); let screens = 0;
const add = (where, list) => {
  screens++;
  for (const f of list) {
    const key = f.k + " · " + f.sig;
    if (!found.has(key)) found.set(key, { k: f.k, sig: f.sig, n: 0, ex: f.ex, where });
    found.get(key).n++;
  }
};
const scan = async (page, where) => { await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => r())))); add(where, await page.evaluate(SCAN)); };

/* answer the question on screen, wrong where it can (the wrong-answer card has the most on it: the answer, the diagnosis, links) */
const ANSWER = `(()=>{const q=Q&&Q.list[Q.i];if(!q||Q.answered)return;
  if(q.t==="match"){q.done=new Set(q.items.map(i=>i.key));q.miss=new Set([q.items[0].key]);renderQ();matchEnd(q);return}
  if(["intro","card","text","snote","sopen","tnote"].includes(q.t))return;
  const r=ansOf(q),o=[...document.querySelectorAll("[data-ans]")].find(b=>b.dataset.ans!==r);
  if(o){o.click();return}
  if(q.t==="build"||q.t==="spell"){q.built=[0];renderQ();answer("а")}else answer("а")})()`;

async function session(width, lang, gender, stepsDone) {
  const page = await browser.newPage();
  await page.setViewport({ width, height: 800, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  const label = `${width}px ${lang}${lang === "ar" ? "/" + gender : ""} ${stepsDone ? stepsDone + " steps" : "new learner"}`;
  page.on("pageerror", e => add(label, [{ k: "error", sig: String(e.message).slice(0, 80), ex: String(e.message).slice(0, 160) }]));
  page.on("console", m => { if (m.type() === "error" && !/Failed to load resource|net::ERR|youtube|wikimedia/i.test(m.text())) add(label, [{ k: "error", sig: m.text().slice(0, 80), ex: m.text().slice(0, 160) }]); });
  await page.evaluateOnNewDocument(() => { try { speechSynthesis.speak = () => {}; } catch (e) {} window.__play = HTMLMediaElement.prototype.play; HTMLMediaElement.prototype.play = function () { return Promise.resolve(); }; });
  await page.goto(BASE, { waitUntil: "load" });
  /* a learner n steps in: words and phrases of topic steps answered right once, principle and reading steps done */
  await page.evaluate((lang, gender, n) => {
    const st = { v: 4, lang, gender, srs: {}, fx: {}, seen: {}, ps: {}, done: {}, rd: {}, read: {}, rows: {}, mx: [], tts: true, auto: false, stressAll: false, shtAt: Date.now() };
    const d = today();
    /* memories of every kind of level: some held, some fading, some ways never asked */
    const mem = (k, i) => { st.srs[k] = { n: 2, w: 0 }; st.fx[k] = i % 3 === 0 ? { m: [25, 4, d - 2, 4, 0, 3], t: [22, 5, d - 3, 3, 0, 3] } : i % 3 === 1 ? { m: [8, 5, d - 6, 3, 0, 3], t: [2, 6, d - 4, 1, 1, 2] } : { m: [1.4, 6, d - 4, 1, 0, 3] }; };
    let i = 0;
    STEPS.slice(0, n).forEach(x => {
      if (x.k === "t") [...x.words, ...x.phrases].forEach(w => { mem(w.key, i++); st.seen[w.key] = 1; });
      else { st.done[x.id] = 1; x.phrases.forEach(w => mem(w.key, i++)); if (x.k === "r") st.rd[x.rid] = 1; }
    });
    if (n) st.rows = { "p:v-prep": { r: [1, 1, 0, 1, 1, 1, 1, 1, 1, 1] }, "p:ya-form": { r: [1, 0, 1] }, "p:stress": { r: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1] }, "p:ty-vy": { r: [0, 1, 0, 1, 1] } };
    if (n) st.mx = [{ a: "в", b: "на", k: "endings", g: ["v-prep"], d: d }, { a: "сестру́", b: "сестра́", k: "endings", g: ["acc-fem"], d: d }, { a: "сестру́", b: "сестра́", k: "endings", g: ["acc-fem"], d: d - 1 }];
    localStorage.setItem("koren-state", JSON.stringify(st));
    location.hash = "#path";
  }, lang, gender, stepsDone);
  await page.reload({ waitUntil: "load" });
  await page.evaluate(() => document.fonts && document.fonts.ready);
  /* the fonts really load (Jidr once shipped its Arabic font in the wrong folder for weeks) */
  const fonts = await page.evaluate(ar => { const want = ar ? ["Onest", "Noto Naskh Arabic"] : ["Onest"], all = [...document.fonts];
    return [...want.filter(f => !all.some(x => x.family.replace(/["']/g, "") === f && x.status === "loaded")), ...all.filter(x => x.status === "error").map(x => x.family)]; }, lang === "ar");
  if (fonts.length) add(label, [{ k: "error", sig: "font not loaded: " + fonts.join(", "), ex: "document.fonts has no loaded face for " + fonts.join(", ") }]);
  const go = js => page.evaluate(js);
  const hash = async h => { await go(`(()=>{Q=null;location.hash=${JSON.stringify(h)};render()})()`); };

  for (const tab of ["#home", "#path", "#practice", "#songs", "#wiki", "#facts", "#more"]) {
    await hash(tab); await scan(page, `${label} · ${tab}`);
    await go(`document.querySelectorAll("#view details, #sheet details").forEach(d=>d.open=true)`);
    await scan(page, `${label} · ${tab}, folds open`);
  }
  for (const st of ["repeat", "easy"]) {
    await go(`(()=>{S.au=Object.assign({},S.au||{},{style:${JSON.stringify(st)}});Q=null;location.hash="#listen";render()})()`);
    await scan(page, `${label} · listen, ${st}`);
  }
  /* Listen goes on by itself, repeats nothing until everything has played, and stops when the sleep timer ends */
  const ls = await go(`(async()=>{const e=[];Q=null;location.hash="#listen/play";if(!apStart(sessMix()))return ["did not start"];await new Promise(r=>setTimeout(r,200));
    if(!AP.dry&&AP.steps.length<400)e.push("only "+AP.steps.length+" steps ahead");
    for(let k=0;k<45;k++)apExtend();const seen=new Set();let rep=false;
    for(let i=0;i<AP.rounds.length&&!rep;i++){const ks=[...heardIn(AP.steps.slice(AP.rounds[i].start,(AP.rounds[i+1]||{}).start))];if(ks.some(k=>seen.has(k)))rep=true;else ks.forEach(k=>seen.add(k))}
    const left=rep?WORDS.filter(w=>seenOrDrilled(w)&&!seen.has(w.akey||w.key)).length:0;if(left)e.push("something came back while "+left+" words had not played");
    sleepSet(15);AP.at=Date.now()-1;await apGo(AP.i+1,true);if(AP.on||AP.sleep)e.push("the sleep timer did not stop it");
    if(!akeep.paused)e.push("still sounding after the timer");
    /* 1.48: with the screen locked page timers sleep: a damaged or silent recording, a word with no recording, or an English clip that can't be
       fetched must not end a block; something sounds at every hand-over; the second block outlasts the longest timer */
    HTMLMediaElement.prototype.play=window.__play; /* really plays here; elsewhere in this check play does nothing */
    { const HID=v=>Object.defineProperty(document,"hidden",{configurable:true,get:()=>v}),b64=async b=>{const u=new Uint8Array(await b.arrayBuffer());let m="";u.forEach(c=>m+=String.fromCharCode(c));return btoa(m)};
      const y=new Float32Array(SR*.5).map((_,i)=>.5*Math.sin(i/9)),good=await b64(wavBlob([y],y.length)),mute=await b64(wavBlob([new Float32Array(SR*.4)],SR*.4)),keep=Object.assign({},AUD),au=S.au;
      const all=(d,m)=>[{m:m||"audio/wav",d,sp:1}];Object.keys(ITEMS).forEach(k=>{const a=ITEMS[k].akey||k;AUD[a]=all(good)});PR.forEach(p=>(p.ex||[]).forEach(x=>{AUD["S:"+plain(x[0])]=all(good)})); /* a rule as the next step brings its examples */
      S.au={style:"easy",song:0};apStart(sessMix());apPause();AP.tok++;
      const ks=[...new Set(AP.steps.filter(s=>s.t==="say"&&!s.tr).map(s=>s.k))],K=[ks[2],ks[4]];AUD[K[0]]=all(btoa("not a sound"));AUD[K[1]]=all(mute);delete AUD[ks[6]];
      const f=window.fetch,cm=caches.match;Object.keys(ENC).forEach(h=>delete ENC[h]);window.fetch=()=>Promise.reject(new Error("offline"));caches.match=async()=>undefined;HID(true);
      const b=await bakeFrom(0,AP.tok,300);window.fetch=f;caches.match=cm;HID(false);
      if(!b||!b.url||b.len<290)e.push("a clip that can't play ends the sound block after "+(b&&b.len)+" s");
      else if(b.offs.some(o=>K.includes(AP.steps[o.j].k)||AP.steps[o.j].tr))e.push("a clip that can't play is in the block");
      netSlow=0;AUD[K[0]]=AUD[K[1]]=AUD[ks[6]]=all(good);S.au={style:"repeat",song:0};apStart(sessMix());const wait=async(t,ms)=>{for(let i=0;i<ms/50&&!t();i++)await new Promise(r=>setTimeout(r,50));return t()};
      if(!await wait(()=>AP.blk&&aplayer.currentTime>.2,15000))e.push("it does not start: "+AP.mode+(AP.blocked?" blocked":""));
      else{ if(akeep.paused)e.push("nothing sounds under the block");
        const b0=AP.blk;let m=0,n=0;const g=()=>{n++;if(akeep.paused)m++};aplayer.addEventListener("ended",g);apNext();const nb=AP.next&&await AP.next.p;
        if(!nb||b0.len+nb.len<3600)e.push("a hand-over comes before the longest timer ends: "+(nb&&Math.round(nb.len))+" s");
        aplayer.currentTime=b0.len-.4;if(!await wait(()=>AP.blk&&AP.blk!==b0&&AP.on&&aplayer.currentTime>.2,15000))e.push("the next block does not follow");
        aplayer.removeEventListener("ended",g);if(m||!n)e.push("nothing sounds between two blocks")}
      /* nothing recorded at all and the phone locked: it waits instead of running on for ever */
      Object.keys(AUD).forEach(k=>delete AUD[k]);const sh=Object.assign({},SHT);Object.keys(SHT).forEach(k=>delete SHT[k]); /* Shtooka too: GitHub can reach it */
      if(window.speechSynthesis){HID(true);S.au={style:"repeat",song:0};const z=sessMix();if(apStart(z)){await new Promise(r=>setTimeout(r,400));if(AP.on)e.push("locked with nothing recorded: it does not wait")}HID(false)}
      delete document.hidden;S.au=au;Object.keys(AUD).forEach(k=>delete AUD[k]);Object.assign(AUD,keep);Object.assign(SHT,sh) }
    apStop();if(AP.sess||!akeep.paused)e.push("stop did not stop it");HTMLMediaElement.prototype.play=function(){return Promise.resolve()};return e})()`);
  if (ls.length) add(`${label} · listen`, ls.map(x => ({ k: "listen", sig: x, ex: x })));
  /* search, on the Topics tab */
  for (const q of ["сестр", "книга", "house", "дом", "ход", "тель"]) {
    const ok = await go(`(()=>{Q=null;location.hash="#topics";render();const i=document.querySelector("[data-search]");if(!i)return false;i.value=${JSON.stringify(q)};i.dispatchEvent(new Event("input",{bubbles:true}));return true})()`);
    if (ok) await scan(page, `${label} · search “${q}”`);
  }

  /* path steps: every kind of question a few times, unanswered and answered */
  const steps = await go(`STEPS.map(s=>s.id)`);
  const seenT = {};
  for (const id of (QUICK ? steps.filter((_, i) => i % 5 === 0) : steps)) {
    const n = await go(`(()=>{try{Q=null;startStep(${JSON.stringify(id)});return Q?Q.list.length:0}catch(e){return String(e)}})()`);
    if (typeof n === "string") { add(`${label} · step ${id}`, [{ k: "error", sig: `step ${id} failed to start`, ex: n }]); continue; }
    for (let i = 0; i < n; i++) {
      const t = await go(`(()=>{const q=Q.list[${i}];return q?q.t+(q.x&&q.x.frame==="…"?"…":""):""})()`);
      if (!t || (seenT[t] = (seenT[t] || 0) + 1) > (QUICK ? 2 : 5)) continue;
      await go(`(()=>{Q.i=${i};Q.answered=false;Q.finished=false;renderQ()})()`);
      await scan(page, `${label} · step ${id} q${i + 1} (${t})`);
      await go(ANSWER);
      await scan(page, `${label} · step ${id} q${i + 1} (${t}), answered`);
    }
  }
  /* the end of a lesson */
  await go(`(()=>{if(Q){Q.finished=true;renderQ()}})()`);
  await scan(page, `${label} · end of a lesson`);

  /* 1.55: every piece of Culture is one page, from the path, from Culture and from its own lessons; a lesson ends back in the piece */
  const pieces = await go(`SONGS.map(s=>s.id)`);
  for (const id of (QUICK ? pieces.filter((_, i) => i % 4 === 0) : pieces)) {
    const J = JSON.stringify(id);
    await hash("#song/" + id); await go(`document.querySelectorAll("#view details").forEach(d=>d.open=true)`); await scan(page, `${label} · ${id}, folds open`);
    const says = await go(`(async()=>{const bad=[],w=ms=>new Promise(r=>setTimeout(r,ms)),s=SONGm[${J}],had=LYR[${J}],folds=()=>[...document.querySelectorAll("#view details[data-fold^='s-']")].map(d=>d.dataset.fold).join(" ");
      const page=folds(),vids=()=>document.querySelectorAll("#view .vid, #view a[href*='youtube.com/results']").length,v=vids();
      Q=null;startStep("s:"+s.id+":1");await w(60);if(Q.list[0].t!=="sopen")bad.push("the path does not open with the piece");
      if(folds()!==page)bad.push("the path shows less than the page: "+folds()+" / "+page);if(vids()!==v)bad.push("the path and the page differ in the video");
      nextQ();const a=document.querySelector("#view .plink");if(!a)bad.push("no way from a lesson to the piece");else{const was=document.querySelector("#view").innerHTML,i=Q.i;a.click();await w(100);
        if(document.querySelector("#sheet").hidden||!document.querySelector("#sheet h1"))bad.push("the piece did not open over its lesson");
        if(document.querySelector("#sheet [data-act=song],#sheet [data-act=songpractice]"))bad.push("another lesson can be started over this one");
        document.querySelector("#sheet [data-shclose]").click();await w(150);if(!document.querySelector("#sheet").hidden)bad.push("× left the piece open");
        if(!Q||Q.i!==i||document.querySelector("#view").innerHTML!==was)bad.push("the lesson under the piece changed")}
      return bad})()`);
    says.forEach(m => add(label, [{ k: "error", sig: "Culture: " + m, ex: id + ": " + m }]));
    await go(`document.querySelector("#view .plink")&&document.querySelector("#view .plink").click()`); await new Promise(r => setTimeout(r, 120));
    await go(`document.querySelectorAll("#sheet details").forEach(d=>d.open=true)`); await scan(page, `${label} · ${id} over its lesson`);
    /* the end of each lesson, without a text and with one made of the lessons' own sentences */
    const n = await go(`SONGm[${J}].lessons.length`);
    for (let li = 0; li < n; li++) for (const own of [0, 1]) {
      const m = await go(`(()=>{const s=SONGm[${J}],had=LYR[s.id],sf=S.sf;if(${own})LYR[s.id]=s.lessons.flatMap(l=>[...(l.phrases||[]),(l.words||[]).join(" ")]).join("\\n");Q=null;location.hash="#drill";startSong(s.id,${li});Q.finished=true;renderQ();
        const t=document.querySelector("#view .drill"),e=[];if(${own}&&!isFilm(s)&&(s.lessons[${li}].words||[]).length&&!t.querySelector(".lw.hit"))e.push("no line shows the lesson's words");
        if(had===undefined)delete LYR[s.id];else LYR[s.id]=had;return e})()`);
      m.forEach(x => add(label, [{ k: "error", sig: "Culture: " + x, ex: `${id}:${li + 1}: ${x}` }]));
      if (own || li === 0) await scan(page, `${label} · end of ${id}:${li + 1}`);
    }
  }
  await go(`(()=>{Q=null;location.hash="#home";render()})()`);

  /* practice and principle practice (only what she has learned, so only for the learner who has done steps) */
  if (stepsDone) {
    const pids = await go(`PR.filter(x=>unlocked(x.id)).map(x=>x.id)`);
    for (const pid of (QUICK ? pids.slice(0, 3) : pids)) {
      const ok = await go(`(()=>{Q=null;const l=withK(KT([],[${JSON.stringify(pid)}]),()=>principleQs(${JSON.stringify(pid)},8));if(!l.length)return false;startQ(l,"principle","ui-check");return true})()`);
      if (!ok) continue;
      await scan(page, `${label} · practise ${pid}`);
      await go(ANSWER); await scan(page, `${label} · practise ${pid}, answered`);
    }
    /* Drill this ending: words not met yet, to guess from the rule */
    const g = await go(`(()=>{Q=null;const pid=PR.find(p=>isEnding(p.id)&&guessQs(p.id,1).length);if(!pid)return false;startQ(guessQs(pid.id,2),"principle","ui-check");return true})()`);
    if (g) { await scan(page, `${label} · a guess in Drill this ending`); await go(ANSWER); await scan(page, `${label} · a guess, answered`); }
    /* a drill per word part and per root */
    const af = await go(`(()=>{const a=wd().affixes.find(a=>poolOf({affix:a.id}).size);if(!a)return "";Q=null;const l=practiceQs({affix:a.id},6);if(!l.length)return "";startQ(l,"practice","ui-check");return a.id})()`);
    if (af) { await scan(page, `${label} · drill the part ${af}`); await go(ANSWER); await scan(page, `${label} · drill the part, answered`); }
    const rid = await go(`(()=>{const r=wd().roots.find(r=>rootMet(r).length);if(!r)return "";Q=null;const l=practiceQs({root:r.id},6);if(!l.length)return "";startQ(l,"practice","ui-check");return r.id})()`);
    if (rid) { await scan(page, `${label} · drill the root ${rid}`); await go(ANSWER); await scan(page, `${label} · drill the root, answered`); }
    /* Review: every question, unanswered and answered (matching, fading memories, a mix-up side by side, an ear pair) */
    const rn = await go(`(()=>{Q=null;const l=[...practiceQs(null),...mixQs(2),earQ()].filter(Boolean);if(!l.length)return 0;startQ(l,"practice","ui-check");return Q.list.length})()`);
    for (let i = 0; i < rn; i++) {
      await go(`(()=>{Q.i=${i};Q.answered=false;Q.finished=false;renderQ()})()`);
      await scan(page, `${label} · review q${i + 1}`);
      await go(ANSWER); await scan(page, `${label} · review q${i + 1}, answered`);
    }
  }

  /* wiki pages */
  const keys = await go(`(()=>{const k=[];
    Object.values(ITEMS).filter(x=>x.kind==="w").forEach(x=>k.push("#w/"+encodeURIComponent(x.key)));
    PR.forEach(p=>k.push("#p/"+p.id));wd().cards.forEach(c=>k.push("#p/"+c.id));wd().affixes.forEach(a=>k.push("#a/"+encodeURIComponent(a.id)));TOP.forEach(t=>k.push("#topic/"+t.id));
    wd().roots.forEach(r=>k.push("#root/"+encodeURIComponent(r.id)));
    [...wd().gloss.values()].forEach(g=>k.push("#f/"+encodeURIComponent(g.ru)));
    N.slice(0,30).forEach(n=>[n.acc,n.gen,n.pl].filter(Boolean).forEach(f=>{const it=ITEMS[wkey(n.nom)];if(it)k.push("#w/"+encodeURIComponent(it.key)+"/"+encodeURIComponent(f))}));
    SONGS.forEach(s=>k.push("#song/"+s.id));READS.forEach(r=>k.push("#r/"+r.id));
    k.push("#sk/"+encodeURIComponent("s:words")); /* old addresses open their new home */
    PR.slice(0,4).forEach(p=>k.push("#sk/"+encodeURIComponent("p:"+p.id)));TOP.slice(0,2).forEach(t=>k.push("#sk/"+encodeURIComponent("t:"+t.id)));
    return k})()`);
  for (const key of (QUICK ? keys.filter((_, i) => i % 9 === 0) : keys)) {
    await hash(key); await scan(page, `${label} · ${decodeURIComponent(key)}`);
  }
  /* words tapped inside running text: the gloss under a line */
  await hash("#p/acc-fem");
  const lw = await go(`(async()=>{const b=document.querySelector("#sheet [data-lw]");if(!b)return false;b.click();await new Promise(r=>setTimeout(r,300));return true})()`);
  if (lw) await scan(page, `${label} · a tapped word's gloss`);
  /* the sheet: opened over a drill it leaves the question as it was; Back goes one page at a time; × closes it whole */
  const sheetSays = await go(`(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms)),bad=[];Q=null;location.hash="#wiki";await w(60);
    const l=withK(KT(WORDS.slice(0,40).map(w=>w.key),[]),()=>[wordQ(WORDS[6],"pm"),wordQ(WORDS[7],"pm")]);startQ(l,"practice","ui-check");await w(80);
    answer(String(ansOf(Q.list[0])));const was=document.querySelector("#view").innerHTML,i=Q.i;
    location.hash="#w/"+encodeURIComponent(WORDS[6].key);await w(80);if(document.querySelector("#sheet").hidden)bad.push("a word page did not open as a sheet");
    location.hash="#p/acc-fem";await w(80);const back=document.querySelector("#sheet [data-hback]");if(!back)bad.push("no way back inside the sheet");else{back.click();await w(120);if(!location.hash.startsWith("#w/"))bad.push("Back went to "+location.hash)}
    location.hash="#topic/food";await w(80);document.querySelector("#sheet [data-shclose]").click();await w(150);
    if(!document.querySelector("#sheet").hidden)bad.push("× left the sheet open");if(location.hash!=="#drill")bad.push("closing went to "+location.hash);
    if(Q.i!==i||document.querySelector("#view").innerHTML!==was)bad.push("the question under the sheet changed");
    if(document.querySelector("#view").inert)bad.push("the screen stayed locked");Q=null;return bad})()`);
  sheetSays.forEach(m => add(label, [{ k: "error", sig: "sheet: " + m, ex: m }]));
  /* a recordings file brings its song texts: added, kept for a song this version doesn't know yet, and never called saved when they aren't (1.53) */
  const impSays = await page.evaluate(`(async()=>{const bad=[],w=ms=>new Promise(r=>setTimeout(r,ms)),KEY="koren-lyrics",was=localStorage.getItem(KEY),mem=LYR;
    const imp=async lyrics=>{location.hash="#more";await w(80);const i=document.querySelector("input[data-act=impaudio]"),d=new DataTransfer();
      d.items.add(new File([JSON.stringify({app:"koren-audio",v:2,speaker:2,lyrics,clips:{}})],"koren-audio-2.json",{type:"application/json"}));
      i.files=d.files;i.dispatchEvent(new Event("change",{bubbles:true}));await w(300);return document.querySelector("#audmsg").textContent};
    const old=await idbGet("audio2");LYR={};localStorage.removeItem(KEY);
    await imp({pmml:"Это первая строка","song-from-the-future":"Это новая песня"});
    const got=JSON.parse(localStorage.getItem(KEY)||"{}");
    if(!got.pmml)bad.push("the text of a known song was not saved");if(!got["song-from-the-future"])bad.push("the text of a newer song was dropped");
    LYR={};localStorage.removeItem(KEY);const set=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(k===KEY)throw new Error("full");return set.call(this,k,v)};
    const m=await imp({pmml:"Это первая строка"});Storage.prototype.setItem=set;
    if(LYR.pmml||/Lyrics added|أُضيفت الكلمات/.test(m))bad.push("texts that could not be saved were called added");
    if(!/couldn't be saved|تعذّر حفظ كلمات/.test(m))bad.push("a failed save of the texts was not reported");
    LYR=mem;if(was===null)localStorage.removeItem(KEY);else localStorage.setItem(KEY,was);
    await idbOp("readwrite",s=>old?s.put(old,"audio2"):s.delete("audio2"));return bad})()`);
  impSays.forEach(m => add(label, [{ k: "error", sig: "import: " + m, ex: m }]));
  await page.close();
}

const widths = QUICK ? [390] : [360, 390];
const runs = QUICK ? [["en", "f"], ["ar", "f"]] : [["en", "f"], ["ar", "f"], ["ar", "m"]];
const states = QUICK ? [40] : [0, 40];
for (const w of widths) for (const [l, g] of runs) for (const n of states) {
  if (g === "m" && (w !== 390)) continue;   // the masculine Arabic texts once, at one width
  await session(w, l, g, n);
}
/* the recorder sends the text of every song that has one, recorded or not; the app's own text wins (1.54) */
{ const page = await browser.newPage(), U = BASE.replace("index.html", "record.html");
  await page.goto(U, { waitUntil: "load" });
  await page.evaluate(() => { localStorage.setItem("koren-rec-lyrics", JSON.stringify({ pmml: "Это первая строка", kofevino: "Это старая строка" })); localStorage.setItem("koren-lyrics", JSON.stringify({ kofevino: "Это новая строка" })); });
  await page.reload({ waitUntil: "load" });
  const got = await page.evaluate(`(()=>{CLIPS={"W:дом":{m:"audio/webm",d:"AAAA"}};return JSON.parse(bundle()).lyrics})()`);
  const bad = []; if (got.pmml !== "Это первая строка") bad.push("the text of a song with no recorded line is not in the file"); if (got.kofevino !== "Это новая строка") bad.push("the app's own text did not win");
  bad.forEach(m => add("recorder", [{ k: "error", sig: "recorder: " + m, ex: m }]));
  await page.evaluate(() => { localStorage.removeItem("koren-rec-lyrics"); localStorage.removeItem("koren-lyrics"); }); await page.close(); }
await browser.close(); server.close();

/* ---------- report ---------- */
const order = ["error", "tap", "clip", "overflow", "text", "squeeze", "small"];
const all = [...found.values()].sort((a, b) => order.indexOf(a.k) - order.indexOf(b.k) || b.n - a.n);
const problems = all.filter(f => f.k !== "small"), notes = all.filter(f => f.k === "small");
console.log(`Scanned ${screens} screens.`);
for (const f of problems) console.log(`✗ ${f.k.padEnd(8)} ${f.sig}\n    ${f.n}× · e.g. ${f.ex}\n    at ${f.where}`);
if (notes.length) console.log(`\nNotes (not failures): ${notes.length} kinds of small buttons, e.g.\n` + notes.slice(0, 8).map(f => `  · ${f.sig} (${f.n}×) e.g. ${f.ex}`).join("\n"));
if (problems.length) { console.log(`\n${problems.length} kinds of interface problems.`); process.exit(1); }
console.log("✓ no interface problems found");
