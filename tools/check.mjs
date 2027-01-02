// Koren · content checks. Run: node tools/check.mjs   (also runs on GitHub for every push)
// SPDX-License-Identifier: AGPL-3.0-or-later
import { readFileSync } from "node:fs";
import vm from "node:vm";

const ctx = { window: {} };
vm.runInNewContext(readFileSync(new URL("../course.js", import.meta.url), "utf8"), ctx);
const RAW = ctx.window.COURSE;
const errors = [];
const err = (where, msg) => { const e = `${where}: ${msg}`; if (!errors.includes(e)) errors.push(e); };

// Gendered text: ⟦feminine|masculine⟧. Every check runs on both versions.
const GM = /⟦([^|⟧]*)\|([^⟧]*)⟧/g;
const resolve = (v, g) => typeof v === "string" ? v.replace(GM, g === "m" ? "$2" : "$1")
  : Array.isArray(v) ? v.map(x => resolve(x, g)) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, resolve(x, g)])) : v;
const rawText = JSON.stringify(RAW);
if ((rawText.match(/⟦/g) || []).length !== (rawText.match(GM) || []).length || (rawText.match(/⟧/g) || []).length !== (rawText.match(GM) || []).length)
  err("gender markers", "every ⟦ needs the form ⟦feminine|masculine⟧");
// Arabic that talks to the learner must use the feminine-default markers (masculine-only commands creep back in new lessons)
const MASC = /(^|[\s«(،:.])((?:و|ف)?(?:اضغط|انسخ|الصق|افتح|اكتب|استمع|احفظ|تدرّب|انتبه|استخدم|تذكّر|انظر|التقط|اسأل|اقرأ|أضف|خذ|احذف))(?=[\s»).،:!؟]|$)/;
const scanAr = (v, where) => { if (typeof v === "string") { const m = v.match(MASC); if (m) err(where, `Arabic “${m[2]}” addresses the learner as a man only: write it with a marker, e.g. ${m[2]}⟦ي|⟧`); }
  else if (Array.isArray(v)) v.forEach((x, i) => scanAr(x, where)); else if (v && typeof v === "object") for (const k in v) scanAr(v[k], where); };
RAW.principles.forEach(p => scanAr([p.ar, p.can?.ar, p.body?.ar, p.bridge?.ar, ...(p.parts || []).map(x => [x.ar, x.body?.ar])], `principle ${p.id}`));
(RAW.songs || []).forEach(sg => scanAr([sg.ar, ...(sg.notes || []).map(n => [n.ar, n.body?.ar]), ...(sg.lessons || []).map(l => [l.ar, l.body?.ar, l.bridge?.ar])], `song ${sg.id}`));
RAW.topics.forEach(t => scanAr([t.ar, ...(t.notes || []).map(n => [n.ar, n.body?.ar])], `topic ${t.id}`));
(RAW.facts || []).forEach((f, i) => scanAr(f.ar, `fact ${i + 1}`));
const unknown = new Map();

for (const C of [resolve(RAW, "f"), resolve(RAW, "m")]) {

const VOW = /[аеиоуыэюяё]/gi;
const plain = s => s.replace(/́/g, "");
// Every word of two or more vowels needs exactly one stress mark (ё counts as stressed).
function checkStress(text, where) {
  for (const tok of text.split(/[\s.,!?«»"“”:;()…→]+/).filter(t => !/^-|-$/.test(t)).flatMap(t => t.split(/[-—–]/))) {
    if (!tok || /^[А-ЯЁ]{2,}$/.test(plain(tok))) continue; // signs in capitals
    const n = (plain(tok).match(VOW) || []).length, marks = (tok.match(/́/g) || []).length;
    if (marks > 1) err(where, `“${tok}” has ${marks} stress marks`);
    if (n >= 2 && marks === 0 && !/ё/i.test(tok)) err(where, `“${tok}” needs a stress mark`);
    if (/[^аеиоуыэюяАЕИОУЫЭЮЯ]́/.test(tok)) err(where, `“${tok}”: stress mark not after a vowel`);
  }
}

const topics = new Set(C.topics.map(t => t.id));
// a topic may list words from other topics it reuses: also:"у́лица дом"
const wordSet = new Set(C.words.map(w => w[0]));
C.topics.forEach(t => String(t.also || "").split(/\s+/).filter(Boolean).forEach(r => { if (!wordSet.has(r)) err(`topic ${t.id}`, `“${r}” in also is not a word`); }));
const prins = new Set(C.principles.map(p => p.id));
const partsOf = new Map(C.principles.map(p => [p.id, new Set((p.parts || []).map(x => x.id))]));
const validTag = t => { const [pid, part] = t.split(":"); return prins.has(pid) && (!part || partsOf.get(pid).has(part)); };
const keys = new Map();

for (const [kind, list] of [["word", C.words], ["phrase", C.phrases]]) {
  list.forEach((w, i) => {
    const where = `${kind} ${i + 1} (${w[0]})`;
    if (w.length !== 5 && !(kind === "word" && w.length === 6 && w[3] === "songs")) err(where, "should have 5 fields (a song word may add its topic as a 6th)");
    if (w.length === 6 && (!topics.has(w[5]) || w[5] === "songs")) err(where, `unknown topic “${w[5]}” in the 6th field`);
    if (!topics.has(w[3])) err(where, `unknown topic “${w[3]}”`);
    for (const p of (w[4] || "").split(/\s+/).filter(Boolean)) if (!validTag(p)) err(where, `unknown principle or part “${p}”`);
    if (!w[1] || !w[2]) err(where, "missing English or Arabic");
    checkStress(w[0], where);
    const key = (kind === "word" ? "W:" + plain(w[0]).toLowerCase() : "P:" + plain(w[0]));
    if (keys.has(key)) err(where, `duplicate of ${keys.get(key)}`); else keys.set(key, where);
  });
}

for (const p of C.principles) {
  const where = `principle ${p.id}`;
  for (const f of ["en", "ar"]) if (!p[f] || !p.body?.[f] || !p.can?.[f]) err(where, `missing ${f} title, can-do or body`);
  for (const f of ["en", "ar"]) {
    const b = p.body?.[f] || "";
    for (const m of b.matchAll(/\{([^}]+)\}/g)) checkStress(m[1], `${where} body ${f}`);
    if ((b.match(/<ar>/g) || []).length !== (b.match(/<\/ar>/g) || []).length) err(where, `unbalanced <ar> in ${f} body`);
    const br = p.bridge?.[f] || "";
    if ((br.match(/<ar>/g) || []).length !== (br.match(/<\/ar>/g) || []).length) err(where, `unbalanced <ar> in ${f} bridge`);
  }
  (p.ex || []).forEach(x => checkStress(x[0], `${where} example`));
  (p.parts || []).forEach(pt => { for (const f of ["en", "ar"]) { if (!pt[f] || !pt.body?.[f]) err(`${where} part ${pt.id}`, `missing ${f}`);
    for (const m of (pt.body?.[f] || "").matchAll(/\{([^}]+)\}/g)) checkStress(m[1], `${where} part ${pt.id} ${f}`); } });
  const seen = new Set();
  (p.items || []).forEach((x, i) => {
    const w = `${where} item ${i + 1}`;
    if (p.drill === "form") {
      if (x.length !== 8 && x.length !== 9) err(w, "form items need 8 fields (9 with a part)");
      if (x.length === 9 && !partsOf.get(p.id).has(x[8])) err(w, `unknown part “${x[8]}”`);
      if (!x[0].includes("…")) err(w, "frame needs …");
      checkStress(x[0], w); checkStress(x[2], w); if (x[1]) checkStress(x[1], w);
      const opts = [x[2], x[3], x[4], x[5]];
      if (new Set(opts).size !== 4) err(w, "the four answers must all differ");
    } else if (p.drill === "stress") {
      checkStress(x[0], w);
      if ((plain(x[0]).match(VOW) || []).length < 2 || /ё/.test(x[0])) err(w, "stress items need 2+ vowels and no ё");
    } else {
      if (x.length < 3 || x.length > 5) err(w, "items need 3 fields (4 with a root, 5 with a part)");
      if (x.length === 5 && !partsOf.get(p.id).has(x[4])) err(w, `unknown part “${x[4]}”`);
      if (p.drill !== "read") checkStress(x[0], w);
      if (seen.has(x[0])) err(w, "duplicate"); seen.add(x[0]);
    }
  });
}

// path
const stepIds = new Set([...C.topics.map(t => "t:" + t.id), ...C.readings.map(r => "r:" + r.id), ...(C.songs || []).flatMap(s => s.lessons.map((_, i) => `s:${s.id}:${i + 1}`)),
  ...C.principles.flatMap(p => ["p:" + p.id, ...(p.parts || []).map(x => `p:${p.id}:${x.id}`)])]);
// "t:hello:3" places one lesson of a topic (topics are cut into lessons of about seven words); "t:hello" places the rest
const lessonsOf = id => { const n = C.words.filter(w => w[3] === id).length, k = Math.ceil(n / 7); return k; };
const topicOf = st => { const m = /^t:([^:]+)(?::(\d+))?$/.exec(st); return m ? { id: m[1], n: m[2] ? +m[2] : 0 } : null; };
(C.path || []).forEach(st => { const t = topicOf(st);
  if (t && t.n) { if (!stepIds.has("t:" + t.id) || t.n > lessonsOf(t.id)) err("path", `unknown step “${st}”`); }
  else if (!stepIds.has(st) && !(C.songs || []).some(s => "s:" + s.id === st)) err("path", `unknown step “${st}”`); });
// a topic's notes: each opens one of its lessons, once, in both languages
C.topics.forEach(t => { const at = new Set(); (t.notes || []).forEach(n => { const w = `topic ${t.id} note ${n.at}`;
  if (!Number.isInteger(n.at) || n.at < 1 || n.at > lessonsOf(t.id) || at.has(n.at)) err(w, "needs its own lesson number"); at.add(n.at);
  if (!n.en || !n.ar || !n.body?.en || !n.body?.ar) err(w, "needs en, ar and body");
  for (const f of ["en", "ar"]) { const b = n.body?.[f] || ""; for (const m of b.matchAll(/\{([^}]+)\}/g)) checkStress(m[1], `${w} ${f}`);
    if ((b.match(/<ar>/g) || []).length !== (b.match(/<\/ar>/g) || []).length) err(w, `unbalanced <ar> in ${f}`); } }); });
const songTopics = new Set(C.topics.filter(t => t.song).map(t => "t:" + t.id)); // song words are taught in the Songs tab, not on the path
const placed = st => C.path.includes(st) || (st.startsWith("s:") && C.path.includes(st.split(":").slice(0, 2).join(":"))) || (st.startsWith("t:") && C.path.some(x => x.startsWith(st + ":")));
[...stepIds].forEach(st => { if (C.path && !placed(st) && !songTopics.has(st)) err("path", `“${st}” is not on the path`); });
C.topics.forEach(t => { if (t.song || !C.path) return; const k = lessonsOf(t.id); if (C.path.includes("t:" + t.id)) return;
  for (let i = 1; i <= k; i++) if (!C.path.includes(`t:${t.id}:${i}`)) err("path", `lesson t:${t.id}:${i} is not on the path (add it, or "t:${t.id}" for the rest)`); });
// Culture runs from easy to hard, and the path meets its pieces in the same order, each from its first lesson to its last
if (C.path) { const met = C.path.filter(x => x.startsWith("s:")).map(x => x.split(":")), first = [...new Set(met.map(x => x[1]))], own = (C.songs || []).map(s => s.id);
  if (first.join() !== own.join()) err("path", `Culture's pieces come in another order than in songs: ${first.find((x, i) => x !== own[i])}`);
  first.forEach(id => { const ns = met.filter(x => x[1] === id).map(x => +x[2] || 0); if (ns.some((n, i) => i && n <= ns[i - 1])) err("path", `the lessons of s:${id} are out of order`); }); }
songTopics.forEach(st => { if ((C.path || []).includes(st)) err("path", `${st} is a song topic: keep it off the path`); });
C.principles.forEach(p => (p.parts || []).forEach(pt => { if (C.path && C.path.indexOf(`p:${p.id}:${pt.id}`) < C.path.indexOf("p:" + p.id)) err("path", `part ${p.id}:${pt.id} comes before its card`); }));

// songs
const wordKeys = new Map(C.words.map(w => [plain(w[0]).toLowerCase(), w])), phraseKeys = new Set(C.phrases.map(p => plain(p[0])));
const songIds = new Set();
(C.songs || []).forEach((sg, i) => {
  const where = `song ${sg.id || i + 1}`;
  if (!sg.id || songIds.has(sg.id)) err(where, "needs a unique id"); songIds.add(sg.id);
  for (const f of ["ru", "by", "en", "ar"]) if (!sg[f]) err(where, `missing ${f}`);
  checkStress(sg.ru, where);
  if (sg.video && !/^[\w-]{11}$/.test(sg.video)) err(where, "video must be a YouTube id (11 characters)");
  if (sg.lyrics && !/^https:\/\//.test(sg.lyrics)) err(where, "lyrics must be an https link to a licensed lyrics page");
  (sg.ps || []).forEach(t => { if (!validTag(t)) err(where, `unknown principle or part “${t}”`); });
  // only public-domain texts may ship (text:), and they must say why they are free (pd:) and carry stress marks
  if (sg.text) { if (!sg.pd) err(where, "text is only for public-domain works: add pd with the reason (e.g. the author's death year)");
    sg.text.split("\n").filter(l => l.trim()).forEach((l, k) => checkStress(l, `${where} text line ${k + 1}`)); }
  const checkBody = (o, w2) => { for (const f of ["en", "ar"]) { const b = o?.[f] || "";
    for (const m of b.matchAll(/\{([^}]+)\}/g)) checkStress(m[1], `${w2} ${f}`);
    if ((b.match(/<ar>/g) || []).length !== (b.match(/<\/ar>/g) || []).length) err(w2, `unbalanced <ar> in ${f}`); } };
  (sg.notes || []).forEach(n => { if (!n.en || !n.ar || !n.body?.en || !n.body?.ar) err(`${where} note ${n.id}`, "needs en, ar and body"); checkBody(n.body, `${where} note ${n.id}`); });
  if (!(sg.lessons || []).length) err(where, "needs at least one lesson");
  (sg.lessons || []).forEach((l, j) => {
    const w2 = `${where} lesson ${j + 1}`;
    if (!l.en || !l.ar || !l.body?.en || !l.body?.ar) err(w2, "needs en, ar and body");
    checkBody(l.body, w2); if (l.bridge) checkBody(l.bridge, `${w2} bridge`);
    if (!(l.words || []).length) err(w2, "needs words");
    (l.words || []).forEach(w => { if (!wordKeys.has(plain(w).toLowerCase())) err(w2, `“${w}” is not in words`); });
    (l.phrases || []).forEach(ph => { if (!phraseKeys.has(plain(ph))) err(w2, `“${ph}” is not in phrases`); });
  });
});

// combination tables
(C.nouns || []).forEach((n, i) => {
  const w = `noun ${i + 1} (${n[0]})`;
  if (n.length !== 10 && n.length !== 11) err(w, "needs 10 fields (11 with the plural)");
  if (!["m", "f", "n", "pl"].includes(n[3])) err(w, `gender “${n[3]}”`);
  if (!"PLCTFVWBMDIGEAS".includes(n[4]) || n[4].length !== 1) err(w, `kind “${n[4]}”`);
  if (n[5] && !/^(в|во|на) /.test(n[5])) err(w, "where must start with в, во or на");
  [0, 5, 6, 7, 8, 9, 10].forEach(k => n[k] && checkStress(n[k], w));
});
(C.adjs || []).forEach((a, i) => { if (a.length !== 7 && a.length !== 8) err(`adjective ${i + 1}`, "needs 7 fields (8 with the exact nouns)");
  if (a.length === 8) a[7].split("|").forEach(x => { if (!(C.nouns || []).some(n => n[0] === x)) err(`adjective ${a[0]}`, `“${x}” is not in nouns`); }); a.slice(0, 4).forEach(f => checkStress(f, `adjective ${a[0]}`)); });
(C.verbs || []).forEach((v, i) => {
  if (v.length !== 10) err(`verb ${i + 1} (${v[0]})`, "needs 10 fields");
  v.slice(0, 1).concat(v.slice(3, 9)).forEach(f => checkStress(f, `verb ${v[0]}`));
  v[9].split("|").forEach(c => checkStress(c, `verb ${v[0]} sentence ending`));
});

for (const r of C.readings || []) {
  if (!topics.has(r.topic)) err(`reading ${r.id}`, `unknown topic “${r.topic}”`);
  r.lines.forEach((l, i) => { checkStress(l[0], `reading ${r.id} line ${i + 1}`); if (l.length !== 3) err(`reading ${r.id} line ${i + 1}`, "needs Russian, English, Arabic"); });
}

// words used in readings and phrases that the course doesn't teach (warning only)
const taught = new Set();
const addT = w => w && taught.add(plain(w).toLowerCase());
C.words.forEach(w => plain(w[0]).split(/\s+/).forEach(addT));
(C.nouns || []).forEach(n => [n[0], n[6], n[7], n[8], n[9], n[10], n[5] && n[5].split(" ").slice(1).join(" ")].forEach(addT));
(C.adjs || []).forEach(a => a.slice(0, 4).forEach(addT));
(C.verbs || []).forEach(v => [v[0], ...v.slice(3, 9)].forEach(addT));
C.principles.forEach(p => (p.items || []).forEach(x => (p.drill === "form" ? [x[0], x[2]] : [x[0]]).forEach(t => plain(t).split(/[\s.,!?…]+/).forEach(addT))));
["мой","моя","моё","мои","твой","твоя","твоё","твои","этот","эта","это","эти","его","её","их","меня","тебя","нас","вас","мне","тебе","ему","ей","нам","вам","им","у","в","во","на","не","с","к","по","до","что","нет"].forEach(addT);
const scan = (t, where) => plain(t).split(/[\s.,!?«»"“”:;…—–]+/).filter(Boolean).forEach(tok => { const k = tok.toLowerCase(); if (!taught.has(k) && !/^[А-ЯЁA-Z]/.test(tok)) unknown.set(k, where); });
(C.readings || []).forEach(r => r.lines.forEach(l => scan(l[0], `reading ${r.id}`)));
C.phrases.forEach(p => scan(p[0], "phrase"));
}
if (unknown.size && process.argv.includes("--words")) console.log("Not yet taught as a word or form:\n" + [...unknown].map(([k, w]) => `  ${k}  (${w})`).join("\n"));

// The app's own code: a single syntax slip blanks the whole app, so parse every inline script
for (const f of ["index.html", "record.html"]) {
  const html = readFileSync(new URL("../" + f, import.meta.url), "utf8");
  [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].forEach((m, i) => {
    try { new vm.Script(m[1], { filename: `${f} script ${i + 1}` }); } catch (e) { err(`${f} script ${i + 1}`, "JavaScript syntax error: " + e.message); }
  });
}

// the path in order: nothing shown before it is taught (tools/order.mjs)
if (!errors.length) { try { const { loadApp, walkPath } = await import("./order.mjs");
  for (const g of ["f", "m"]) { const R = walkPath(loadApp(g)); R.errors.forEach(e => err("order" + (g === "m" ? " (masculine)" : ""), e)); if (g === "f" && process.argv.includes("--warnings")) R.warnings.forEach(w => console.log("warning · " + w)); }
} catch (e) { err("order", "could not walk the path: " + e.message); } }
// Arabic mode shows Arabic only: every generated sentence needs an Arabic sentence (arNouns, arAdjs, arVerbs), and no meaning shown in Arabic may be English
if (!errors.length) { try { const { loadApp } = await import("./order.mjs");
  const bad = JSON.parse(loadApp("f")(`(()=>{const lat=s=>/[A-Za-z]{2,}/.test(String(s||"").replace(/<[^>]*>/g,""));const b=[];
    Object.values(PITEMS).forEach(x=>{if(x.noar)b.push("no Arabic sentence for “"+(x.full||x.ru)+"” ("+x.en+"): add the noun to arNouns, the verb to arVerbs, or the frame to WFA / AFA / CA in index.html");else if(lat(x.ar))b.push("English in the Arabic of “"+(x.full||x.ru)+"”: "+x.ar)});
    Object.values(ITEMS).forEach(x=>{if(lat(x.ar))b.push("English in the Arabic of “"+x.ru+"”: "+x.ar)});
    READS.forEach(r=>(r.lines||[]).forEach(l=>{if(!l[2]||lat(l[2]))b.push("reading “"+r.en+"”: the line “"+l[0]+"” needs Arabic")}));
    return JSON.stringify(b.slice(0,40))})()`));
  bad.forEach(e => err("arabic", e));
} catch (e) { err("arabic", "could not build the drills: " + e.message); } }
// The wiki (roots, syn, gloss in course.js): what it shows must hold together, and no word is a dead end.
//  - a root lists real course words (words or principle word lists), each with its root in [brackets], and at least two of them
//  - a syn pair names two course words and says what tells them apart in English and Arabic
//  - every word in a phrase, a reading or a card example opens a page: a course word or one of its forms, a principle-list word,
//    a gloss entry, or a name
// Word reuse (1.31, after Jidr's combination check): every word is used in made sentences, or listed in course.js reuse as never
// (with the reason) or next (the backlog, by the kind of sentence it waits for). The backlog may only shrink.
if (!errors.length) { const { loadApp } = await import("./order.mjs"), R = RAW.reuse || [], listed = new Map(); let next = 0;
  R.forEach(([k, why, ws]) => { if (!["never", "next"].includes(k) || !why) err("reuse", "each row needs [never|next, reason, words]"); ws.split(" · ").forEach(w => { if (listed.has(w)) err("reuse", `“${w}” is listed twice`); listed.set(w, k); if (k === "next") next++; }); });
  const { all, used } = JSON.parse(loadApp("f")(`(()=>{const u=new Set();PR.forEach(p=>p.list.forEach(x=>{if(x.gen&&x.full)sentWords(x.full).forEach(w=>u.add(w.ru))}));return JSON.stringify({all:WORDS.map(w=>w.ru),used:[...u]})})()`)), U = new Set(used);
  all.forEach(w => { if (!U.has(w) && !listed.has(w)) err(`word “${w}”`, "is in no made sentence and not in course.js reuse: wire it into a table, or list it there"); if (U.has(w) && listed.has(w)) err(`word “${w}”`, "is in made sentences now: take it out of reuse"); });
  listed.forEach((_, w) => { if (!all.includes(w)) err("reuse", `“${w}” is not a course word`); });
  const BACKLOG_MAX = 1; if (next > BACKLOG_MAX) err("reuse", `the backlog has ${next} words, more than ${BACKLOG_MAX}: wire words in instead of adding to it`); }
// The public repo holds code, course and README.md; working documents are kept elsewhere
{ const { readdirSync } = await import("node:fs"), walk = (d, at) => readdirSync(d, { withFileTypes: true }).forEach(e => { if (["node_modules", ".git"].includes(e.name)) return;
    if (e.isDirectory()) walk(new URL(e.name + "/", d), at + e.name + "/");
    else if (/\.md$/i.test(e.name) && at + e.name !== "README.md") err(at + e.name, "is a document: only README.md belongs in the public repo"); });
  walk(new URL("../", import.meta.url), ""); }
// Typed meanings and the bank of new words: both name real course words, in both languages
if (!errors.length) { const ws = new Map(RAW.words.map(w => [w[0], w])), rules = new Set(RAW.principles.flatMap(p => (p.items || []).map(x => x[0]))), pids = new Set(RAW.principles.map(p => p.id));
  Object.entries(RAW.means || {}).forEach(([k, v]) => { if (!ws.has(k)) err("means", `“${k}” is not a course word`); if (!Array.isArray(v) || v.length !== 2 || !/^[a-z0-9' |-]*$/i.test(v[0]) || /[a-z]/i.test(v[1])) err("means", `“${k}” needs [English, Arabic]`); });
  (RAW.noType || []).forEach(k => { if (!ws.has(k)) err("noType", `“${k}” is not a course word`); });
  (RAW.bank || []).forEach(b => { const n = `“${b[0]}”`; if (b.length !== 9 || b.some((x, i) => !x && i !== 6)) err("bank", `${n} needs 9 fields`); if (ws.has(b[0]) || rules.has(b[0])) err("bank", `${n} is already in the course`);
    if (!/\u0301|ё/.test(b[0])) err("bank", `${n} has no stress mark`); if (!pids.has(b[3])) err("bank", `${n}: no rule “${b[3]}”`); if (b[6] && !ws.has(b[6])) err("bank", `${n}: “${b[6]}” is not a course word`);
    if ((b[4] + b[5]).replace(/[\u0301-]/g, "") !== b[0].replace(/\u0301/g, "")) err("bank", `${n} is not ${b[4]} + ${b[5]}`); }); }
// The words under a song's line: [English, Arabic], with no stress marks in the key and no English in the Arabic
Object.entries(RAW.little || {}).forEach(([w, v]) => { if (!Array.isArray(v) || v.length !== 2 || !v[0] || !v[1] || /[a-z]/i.test(v[1]) || /[\u0301A-ZА-Я]/.test(w)) err("little", `“${w}” needs [English, Arabic] and a plain lower-case key`); });
// A song word by word (1.52): the dictionary opens, knows every person of a verb, and the poems in the app have a meaning under nearly every word
if (!errors.length) { const { loadApp } = await import("./order.mjs"), run = loadApp("f"), js = readFileSync(new URL("../koren-dict.json", import.meta.url), "utf8");
  run(`fetch=()=>({then(f){const v=f({ok:true,json:()=>JSON.parse(${JSON.stringify(js)})});return {then(g){g(v);return {catch(){return this}}}}}});loadDict()`);
  const r = JSON.parse(run(`(()=>{const o={bad:[],n:0,empty:[]},is=(l,i,g)=>{const c=lineCells(l).filter(x=>x.w)[i];if(!c||c.g!==g)o.bad.push(l+": "+(c&&c.w)+" is “"+(c&&c.g)+"”, not “"+g+"”")};
    for(const lang of ["en","ar"]){S.lang=lang;SONGS.filter(s=>s.text).forEach(s=>lyrParse(s.text).filter(x=>x.ru).forEach(x=>lineCells(x.ru).forEach(c=>{if(!c.w)return;o.n++;if(!c.g)o.empty.push(c.w);if(lang==="en"&&/[а-яё]|undefined|NaN/i.test(c.g||""))o.bad.push(c.w+" is “"+c.g+"”")})))}
    S.lang="en";is("Они поют",1,"sing");is("Ветер дует с моря",2,"from");is("Она пила вино",1,"drank");is("Всё равно я жду",0,"don't care");is("Птицы летят на юг",2,"to, onto");is("Хочешь апельсин",0,"(you) want");
    if(!wkHref("книгу").startsWith("#w/")||wkHref("карапуз"))o.bad.push("what is in the wiki and what is not");return JSON.stringify(o)})()`));
  r.bad.forEach(x => err("word by word", x)); if (r.empty.length > r.n * .05) err("word by word", `${r.empty.length} of ${r.n} words have no meaning: ${[...new Set(r.empty)].slice(0, 12).join(", ")}`); }
// Conversation (1.32): situ and replies name real phrases of the course; every situation is in both languages, with a group for its near-answers
if (!errors.length) { const { loadApp } = await import("./order.mjs"), ph = new Set(JSON.parse(loadApp("f")("JSON.stringify(PHRASES.map(p=>p.ru))")));
  (RAW.situ || []).forEach(z => { if (z.length !== 4 || z.some(x => !x)) err("situ", `“${z[0]}” needs [phrase, English, Arabic, group]`); if (!ph.has(z[0])) err("situ", `“${z[0]}” is not a course phrase`); });
  (RAW.replies || []).forEach(([q, as]) => [q, ...as].forEach(x => { if (!ph.has(x)) err("replies", `“${x}” is not a course phrase`); })); }
// no dates in scheduling: the clock is the answer count; today() only converts old day stamps once and picks the day's song
{ const app = readFileSync(new URL("../index.html", import.meta.url), "utf8"), ok = ["migrateV3", "migrateV5", "mixSong"];
  for (const m of app.matchAll(/today\(\)/g)) { if (app.slice(m.index - 14, m.index).includes("const today")) continue; const f = ([...app.slice(0, m.index).matchAll(/function (\w+)\(/g)].pop() || [])[1]; if (!ok.includes(f)) err("index.html", `today() is used in ${f}: the clock is the answer count`); } }
if (!errors.length) { const { drillAudit } = await import("./drill-audit.mjs"); drillAudit().errors.forEach(e => err("drills", e)); }

// Fun facts (1.30): each has an id, a kind and an exact home that exists, stays shut until that home is learnt, and is then on
// that home's page. A fact nobody can reach, or one filed under something it doesn't name, is how they came to feel random.
{ const F = RAW.facts || [], ids = new Set();
  F.forEach((f, i) => { const w = `fact ${f.id || i + 1}`;
    if (!f.id) err(w, "has no id"); else if (ids.has(f.id)) err(w, "duplicate id"); ids.add(f.id);
    if (!["par", "cul", "how", "his", "cas"].includes(f.k)) err(w, `has no known kind (${f.k})`);
    if (!["w", "p", "t", "r", "s"].some(x => f[x])) err(w, "has no home: give it a word, principle, topic, reading or song"); });
  if (!errors.length) { const { loadApp } = await import("./order.mjs");
    const bad = JSON.parse(loadApp("f")(`(()=>{const b=[],keep=JSON.stringify(S);
      const part=p=>{const [a,x]=p.split(":");return PRm[a]&&(!x||(PRm[a].parts||[]).some(y=>y.id===x))};
      S.srs={};S.seen={};S.done={};S.ps={};S.rd={};S.read={};
      FACTS.forEach(f=>{const w="fact "+f.id;
        wList(f.p).forEach(p=>{if(!part(p))b.push([w,"names the unknown principle "+p])});
        wList(f.t).forEach(t=>{if(!TOPm[t])b.push([w,"names the unknown topic "+t])});
        wList(f.r).forEach(r=>{if(!READS.some(x=>x.id===r))b.push([w,"names the unknown reading "+r])});
        wList(f.s).forEach(x=>{if(!SONGm[x])b.push([w,"names the unknown song "+x])});
        wList(f.w).forEach(x=>{if(!factKeys(x).length)b.push([w,"names “"+x+"”, which the course never uses"])});
        if(factOpen(f))b.push([w,"is open before anything is learnt"])});
      WORDS.concat(PHRASES).forEach(x=>{S.srs[x.key]={n:1,w:0}});STEPS.forEach(x=>{S.done[x.id]=1;if(x.k==="r")S.rd[x.rid]=1});SONGS.forEach(s=>s.lessons.forEach((_,i)=>{S.done[sdKey(s.id,i)]=1}));
      FACTS.forEach(f=>{const w="fact "+f.id,has=(h,at)=>{if(!h.includes(factBox(f)))b.push([w,"is not shown on "+at])};
        if(!factOpen(f)){b.push([w,"never opens"]);return}
        wList(f.w).forEach(x=>{const k=factKeys(x)[0];has(k&&k.startsWith("W:")?vWord(k):vForm(x),"the page of "+x)});
        wList(f.p).forEach(p=>has(vPrinciple(p.split(":")[0]),"principle "+p));wList(f.t).forEach(t=>has(vTopic(t),"topic "+t));
        wList(f.r).forEach(r=>has(vReading(r),"reading "+r));wList(f.s).forEach(x=>has(vSong(x),"song "+x))});
      PR.forEach(p=>{if(FACTS.filter(f=>wList(f.p).some(x=>x.split(":")[0]===p.id)).length<2)b.push(["rule "+p.id,"has fewer than two fun facts"])});
      TOP.forEach(t=>{if(topicFacts(t.id).length<2)b.push(["topic "+t.id,"shows fewer than two fun facts"])});
      S=JSON.parse(keep);return JSON.stringify(b)})()`));
    bad.forEach(([w, m]) => err(w, m)); } }

if (!errors.length) { try { const { loadApp } = await import("./order.mjs");
  const bad = JSON.parse(loadApp("f")(`(()=>{const b=[],W=wd();
    (RAWW.roots||[]).forEach(r=>{const ws=String(r.words||"").split(/\\s+/).filter(Boolean);
      if(!r.id||!r.en||!r.ar)b.push("root “"+r.id+"” needs id, en and ar");
      if(ws.length<2)b.push("root “"+r.id+"” needs at least two words");
      ws.forEach(w=>{if(!/^[^\\[\\]]*\\[[^\\[\\]]+\\][^\\[\\]]*$/.test(w))b.push("root “"+r.id+"”: “"+w+"” needs its root in [brackets]");
        else if(!W.lookup(w.replace(/[\\[\\]]/g,"")))b.push("root “"+r.id+"”: “"+w.replace(/[\\[\\]]/g,"")+"” is not a course word or a word on a principle card")})});
    (RAWW.syn||[]).forEach((x,i)=>{[x[0],x[1]].forEach(w=>{if(!ITEMS[wkey(w)])b.push("syn "+(i+1)+": “"+w+"” is not a course word")});if(!x[2]||!x[3])b.push("syn "+(i+1)+" needs English and Arabic")});
    Object.entries(RAWW.gloss||{}).forEach(([k,v])=>{if(!Array.isArray(v)||!v[0]||!v[1])b.push("gloss “"+k+"” needs [English, Arabic]")});
    const page=t=>{const n=tn(t);if(FREE.has(n)||W.gloss.has(n)||W.patItems.has(n))return true;return [...(FWD.get(n)||[]),...(FWT.get(n)||[])].some(k=>ITEMS[k]&&ITEMS[k].kind==="w")};
    const miss=new Map(),chk=(text,where)=>tk(text).forEach(t=>{if(!/^[А-ЯЁ]/.test(t)&&!page(t)&&!miss.has(tn(t)))miss.set(tn(t),where)});
    PHRASES.filter(x=>!isSongWord(x)).forEach(x=>chk(x.ru,"the phrase “"+x.ru+"”"));
    READS.forEach(r=>r.lines.forEach(l=>chk(l[0],"the reading “"+r.en+"”")));
    PR.forEach(p=>(p.ex||[]).forEach(x=>chk(x[0],"an example on the card “"+p.en+"”")));
    /* every word of every made sentence, its question and its answers too (1.34) */
    PR.forEach(p=>p.list.forEach(x=>chk(x.full||x.ru,"the made sentence “"+(x.full||x.ru)+"”")));RPL.forEach(x=>chk(x.q,"the question “"+x.q+"”"));
    /* the wiki tree: each rule in one group, shared cards, and parts that are really in their words */
    {const seen=ruleGroups().flatMap(g=>g[1]).flatMap(cardPids);PR.forEach(p=>{const n=seen.filter(x=>x===p.id).length;if(n!==1)b.push("the rule “"+p.id+"” is in "+n+" groups of the wiki")});
     RULEG.forEach(g=>g[2].forEach(p=>{if(!PRm[p])b.push("the wiki lists a rule that doesn't exist: "+p)}));
     (RAWW.cards||[]).forEach(c=>{if(PRm[c.id]||!c.of||c.of.length<2||c.of.some(p=>!PRm[p])||!c.en||!c.ar||!c.can||!c.body||!c.body.ar)b.push("the shared card “"+c.id+"” is incomplete")});
     (RAWW.affixes||[]).forEach(a=>{const pre=a.id.endsWith("-"),ends=[a.id,a.also].filter(Boolean).map(x=>x.replace(/-/g,""));if(!/^-|-$/.test(a.id)||!a.en||!a.ar||!a.note||!a.note.ar||a.ps&&!PRm[a.ps])b.push("the word part “"+a.id+"” is incomplete");
       const ws=String(a.words||"").split(/\\s+/).filter(Boolean);if(ws.length<2)b.push("the word part “"+a.id+"” needs two words");
       ws.forEach(w=>{const n=tn(plain(w));if(!W.lookup(w))b.push("“"+w+"” on “"+a.id+"” is not a word of the course, its rules or the bank");if(!ends.some(e=>pre?n.startsWith(tn(e)):n.endsWith(tn(e))))b.push("“"+w+"” doesn't have “"+a.id+"”")})})}
    miss.forEach((w,t)=>b.push("“"+t+"” in "+w+" has no page: add it to gloss in course.js (or teach it as a word)"));
    return JSON.stringify(b.slice(0,40))})()`));
  bad.forEach(e => err("wiki", e));
} catch (e) { err("wiki", "could not check the wiki: " + e.message); } }
// the memories: FSRS numbers, moving old progress over, and a month of Review on a learner 40 steps in (tools/memory-check.mjs)
if (!errors.length) { try { const { memoryCheck } = await import("./memory-check.mjs"); memoryCheck().errors.forEach(e => err("memory", e)); }
catch (e) { err("memory", "could not run the memory check: " + e.message); } }
// forms.js: untaught forms of the course's words, for tapping (нога́ми → нога́)
if (!errors.length) { const { makeForms } = await import("./make-forms.mjs"); if (makeForms() !== readFileSync(new URL("../forms.js", import.meta.url), "utf8")) err("forms.js", "is out of date: run node tools/make-forms.mjs"); }
if (errors.length) { console.error(errors.join("\n")); console.error(`\n${errors.length} problem(s).`); process.exit(1); }
const C = RAW;
console.log(`OK · ${C.topics.length} topics · ${C.principles.length} principles · ${C.words.length} words · ${C.phrases.length} phrases · ${C.readings.length} readings · ${(C.songs || []).length} songs`);
