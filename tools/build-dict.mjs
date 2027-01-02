// Koren · builds koren-dict.json, the Russian–English dictionary behind tap-a-word in song and poem texts.
// SPDX-License-Identifier: AGPL-3.0-or-later (this script) · the data is OpenRussian.org, CC BY-SA 4.0 (see DICT-LICENSE.txt)
//
// Run: git clone --depth 1 https://github.com/Badestrand/russian-dictionary /tmp/ord
//      pip install pymorphy3 pymorphy3-dicts-ru
//      node tools/build-dict.mjs /tmp/ord
//
// Each file in OpenRussian's export is sorted by frequency, so the top of each file is kept. Every entry is
// [stressed word, English, kind, forms, other beginnings]: forms are the inflected forms in a fixed order per kind (the app
// labels them), with stress marks as combining accents, each written as "drop n letters of the word, add these" (n in base 36;
// "=" is the word itself). To find a form the app looks only at words with the same first three letters; a word whose forms
// begin otherwise (ребёнок: дет, идти: шел) lists those beginnings. Read it in tools with tools/dict.mjs.
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { execFileSync } from "node:child_process";

const src = process.argv[2];
if (!src) { console.error("usage: node tools/build-dict.mjs <folder with nouns.csv, verbs.csv, adjectives.csv, others.csv>"); process.exit(1); }
const KEEP = { nouns: 20000, verbs: 12000, adjectives: 9000, others: 6000 };
const acc = s => (s || "").replace(/\*/g, "").replace(/'/g, "́").replace(/ё́/g, "ё").trim();
const en = s => {
  const parts = (s || "").split(/[;,]\s*/).map(x => x.trim()).filter(Boolean);
  let out = "";
  for (const p of parts) { if ((out + ", " + p).length > 48 && out) break; out = out ? out + ", " + p : p; }
  return out;
};
const read = f => {
  const [head, ...rows] = readFileSync(join(src, f + ".csv"), "utf8").split(/\r?\n/).filter(Boolean); /* the files end lines with \r\n: kept, it hid the last column (говоря́т) */
  const cols = head.split("\t");
  return rows.map(r => { const v = r.split("\t"), o = {}; cols.forEach((c, i) => o[c] = v[i] || ""); return o; });
};
// forms in a fixed order per kind; several forms in one cell are separated by ", "
const FORMS = {
  n: ["sg_nom", "sg_gen", "sg_dat", "sg_acc", "sg_inst", "sg_prep", "pl_nom", "pl_gen", "pl_dat", "pl_acc", "pl_inst", "pl_prep"],
  v: ["presfut_sg1", "presfut_sg2", "presfut_sg3", "presfut_pl1", "presfut_pl2", "presfut_pl3", "past_m", "past_f", "past_n", "past_pl", "imperative_sg", "imperative_pl"],
  a: ["decl_m_nom", "decl_m_gen", "decl_m_dat", "decl_m_acc", "decl_m_inst", "decl_m_prep", "decl_f_nom", "decl_f_gen", "decl_f_dat", "decl_f_acc", "decl_f_inst", "decl_f_prep",
      "decl_n_nom", "decl_n_gen", "decl_n_dat", "decl_n_acc", "decl_n_inst", "decl_n_prep", "decl_pl_nom", "decl_pl_gen", "decl_pl_dat", "decl_pl_acc", "decl_pl_inst", "decl_pl_prep",
      "short_m", "short_f", "short_n", "short_pl", "comparative"]
};
// (null: a rare word that only shares its spelling with a common one, and is left out)
const plain = w => w.replace(/́/g, ""), key = w => plain(w).toLowerCase().replace(/ё/g, "е").slice(0, 3);
// the first meaning stands under the word in a song: these say it better than the first one in the list
const FIRST = JSON.parse(readFileSync(new URL("dict-first.json", import.meta.url), "utf8"));
const first = (w, k, t) => { const f = FIRST[k + " " + plain(w)]; return f ? en([f, ...t.split(/[;,]\s*/).filter(x => x.trim() !== f)].join(", ")) : t; };
const code = (head, f) => { if (!f || f === head) return f ? "=" : ""; let n = 0; while (n < head.length && n < f.length && head[n] === f[n]) n++; return (head.length - n).toString(36) + f.slice(n); };
const out = [];
const top = (file, kind) => { const all = read(file), named = r => FIRST[kind + " " + r.bare]; return [...all.slice(KEEP[file]).filter(named), ...all.slice(0, KEEP[file])].filter(r => named(r) !== null); };
const verbs = top("verbs", "v"), part = new Map(execFileSync("python3", [new URL("dict-participles.py", import.meta.url).pathname],
  { input: verbs.map(r => r.bare).join("\n"), maxBuffer: 1e8 }).toString().split("\n").filter(Boolean).map(l => l.split("\t")));
const add = (file, kind, extra) => top(file, kind).forEach(r => {
  if (!r.bare || !r.translations_en) return;
  const head = acc(r.accented) || r.bare, k = kind + (extra ? extra(r) : "");
  let forms = (FORMS[kind] || []).map(c => acc(r[c]).split(/,\s*/)[0] || "");
  if (kind === "v") forms = [...forms, ...(part.get(r.bare) || "").split("|")];
  const begins = [...new Set(forms.filter(Boolean).map(key))].filter(b => b !== key(head));
  forms = forms.map(f => code(head, f)); while (forms.length && !forms[forms.length - 1]) forms.pop();
  const e = [head, first(head, kind, en(r.translations_en)), k, forms.join("|")]; if (begins.length) e.push(begins.join("|")); out.push(e);
});
add("others", "o");
add("nouns", "n", r => r.pl_only === "1" ? "p" : "");
add("verbs", "v", r => r.aspect === "perfective" ? "f" : "");
add("adjectives", "a");
const json = JSON.stringify({ about: "Russian–English dictionary for Koren, from OpenRussian.org (CC BY-SA 4.0, https://en.openrussian.org); participles and gerunds from OpenCorpora (CC BY-SA 3.0). Kinds: o other, n noun (np plural only), v verb (vf perfective), a adjective. Forms: drop n letters (base 36), add the rest; = means the same as the headword.", v: 2, entries: out });
writeFileSync(new URL("../koren-dict.json", import.meta.url), json);
console.log(`koren-dict.json: ${out.length} entries, ${(json.length / 1024 / 1024).toFixed(2)} MB`);
