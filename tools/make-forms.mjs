// Koren · builds forms.js: every form of the course's words that no table or card teaches (нога́ → нога́ми, не́жный → не́жного),
// so that tapping one in a song, a poem or a note opens the word's page. Never used in drills.
// SPDX-License-Identifier: AGPL-3.0-or-later (this script) · the forms are from OpenRussian.org, CC BY-SA 4.0 (see DICT-LICENSE.txt)
// Run after adding or removing words: node tools/make-forms.mjs   (tools/check.mjs fails when forms.js is out of date)
import { readFileSync, writeFileSync } from "node:fs";
import { loadApp } from "./order.mjs";
import { readDict } from "./dict.mjs";

const plain = s => s.replace(/\u0301/g, ""), tn = s => plain(s).toLowerCase().replace(/ё/g, "е");
const one = f => (f.match(/[аеиоуыэюяё]/gi) || []).length < 2 ? plain(f) : f; // one vowel needs no stress mark
// pronouns and бу́дет: the dictionary has none or only some of their forms
const OWN = [["наш", "", "a", "=|на́шего|на́шему|=|на́шим|на́шем|на́ша|на́шей|на́шей|на́шу|на́шей|на́шей|на́ше|на́шего|на́шему|на́ше|на́шим|на́шем|на́ши|на́ших|на́шим|на́ши|на́шими|на́ших"],
  ["твой", "", "a", "=|твоего́|твоему́|=|твои́м|твоём|твоя́|твое́й|твое́й|твою́|твое́й|твое́й|твоё|твоего́|твоему́|твоё|твои́м|твоём|твои́|твои́х|твои́м|твои́|твои́ми|твои́х"],
  ["я", "", "n", "||||мной"], ["ты", "", "n", "||||тобо́й"], ["он", "", "n", "|него́|нему́||ним|нём"], ["она́", "", "n", "|неё|||ней"],
  ["мы", "", "n", "||||на́ми"], ["вы", "", "n", "||||ва́ми"], ["они́", "", "n", "|них|||ни́ми"], ["бу́дет", "", "v", "бу́ду|бу́дешь||бу́дем|бу́дете|бу́дут"]];
// a course word that is itself a form: whose forms open its page
const VIA = { "больно́й": "больна́" };

export function makeForms() {
  const { words, known } = JSON.parse(loadApp("f")(`(()=>{
    const kind=new Map();N.forEach(n=>kind.set(wkey(n.nom),"n"));ADJ.forEach(a=>kind.set(wkey(a.f.m),"a"));
    const words=WORDS.filter(w=>!/\\s/.test(w.ru)).map(w=>({ru:w.ru,head:w.ru,kind:kind.get(w.key)||""}));
    VERBS.forEach(v=>{const i=ITEMS[wkey(v.inf)]||ITEMS[wkey(v.forms[0])];if(i){words.filter(w=>w.ru===i.ru).forEach(w=>w.kind="v");words.push({ru:i.ru,head:v.inf,kind:"v"})}});
    const known=[];[FWD,FWT].forEach(m=>m.forEach((ks,t)=>{if([...ks].some(k=>ITEMS[k]&&ITEMS[k].kind==="w"&&!/\\s/.test(ITEMS[k].ru)))known.push(t)}));
    return JSON.stringify({words,known})})()`));
  const K = new Set(known), rank = {}, full = readDict(),
    dict = OWN.concat(full.map(e => e[2][0] === "v" ? [e[0], e[1], e[2], e[3].split("|").slice(0, 12).join("|")] : e)), /* participles open their own dictionary entry, not a course word's page */
    common = new Set(full.filter(e => { const k = e[2][0]; rank[k] = (rank[k] || 0) + 1; return rank[k] <= { n: 7000, v: 3500, a: 3000, o: 5000 }[k]; }).map(e => e[0] + e[2])); /* a rare word doesn't take a form away from a course word */
  const heads = new Map(); words.forEach(w => { const a = heads.get(tn(w.head)); if (a) a.push(w); else heads.set(tn(w.head), [w]); });
  const formsIn = e => { const f = (e[3] || "").split("|"); if (e[2] === "n" && f[8] && !f[11]) f[11] = (f[8] === "=" ? e[0] : f[8]).replace(/м$/, "х"); if (e[2] === "a" && !/[ей]$/.test(f[28] || "е")) f[28] = ""; /* a few comparatives are cut short in the source */ return f; };
  const owner = new Map(); // dictionary entry → course word
  dict.forEach((e, i) => { const w = e[0] in VIA ? { ru: VIA[e[0]] } : (heads.get(tn(e[0])) || []).find(x => !x.kind || x.kind === e[2][0]); if (w) owner.set(i, w.ru); });
  // помогу́ stands for помо́чь: a course word that is only a verb's form takes that verb's other forms
  const heard = new Set([...owner.values()]), byForm = new Map(words.filter(w => !heard.has(w.ru) && !w.kind).map(w => [tn(w.ru), w.ru]));
  dict.forEach((e, i) => { if (owner.has(i) || e[2][0] !== "v") return; const f = formsIn(e).find(x => x && byForm.has(tn(x))); if (f) owner.set(i, byForm.get(tn(f))); });
  // a form that is also another word's (not in the course) is left to the dictionary, which shows both
  const other = new Set(); dict.forEach((e, i) => { if (!owner.has(i) && common.has(e[0] + e[2]) && !OWN.some(o => tn(o[0]) === tn(e[0]))) [e[0], ...formsIn(e)].forEach(f => { if (f && f !== "=") other.add(tn(f)); }); });
  const out = {}, had = {};
  dict.forEach((e, i) => { if (!owner.has(i)) return; const ru = owner.get(i), seen = had[ru] = had[ru] || new Set(), list = [];
    [e[0], ...formsIn(e)].forEach((f, j) => { if (!f || f === "=") return; const t = tn(f); if (/\s/.test(f) || K.has(t) || other.has(t) || seen.has(t)) return; seen.add(t);
      const same = e[2] === "n" ? [e[0], ...formsIn(e)].flatMap((x, k) => k > j && x && tn(x) === t ? ["," + (k - 1)] : []).join("") : ""; /* в тишине́: to whom, and where */
      list.push(`${j - 1}${same}:${one(f)}`); });
    if (list.length) out[ru] = (out[ru] ? out[ru] + " " : "") + e[2] + " " + list.join(" "); });
  return `/* Корень · made by tools/make-forms.mjs, don't edit by hand. Forms of the course's words that it doesn't teach, for tapping only.
   From OpenRussian.org, CC BY-SA 4.0 (see DICT-LICENSE.txt). Word: kind, then slot,slot:form; the slots are those of koren-dict.json. */
window.KFORMS={
${Object.keys(out).sort((a, b) => a.localeCompare(b, "ru")).map(k => JSON.stringify(k) + ":" + JSON.stringify(out[k])).join(",\n")}
};
`;
}
if (import.meta.url === `file://${process.argv[1]}`) { const s = makeForms(); writeFileSync(new URL("../forms.js", import.meta.url), s); console.log(`forms.js: ${s.split("\n").length - 5} words, ${Math.round(Buffer.byteLength(s) / 1024)} KB`); }
