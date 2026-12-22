// Корень · checks the working documents, which are kept outside this repo. Run: node tools/docs-check.mjs <folder with the documents>
// SPDX-License-Identifier: AGPL-3.0-or-later
// 1. Every owner document is there with its sections; the router and the logs are there, and the router names them all.
// 2. The released version (APP_VERSION) has a changelog entry.
// 3. Every kind of question in tools/drilling.json is named in DRILLING.md, and the topic and principle counts are right.
// 4. The router stays short, no owner document tells history, and every document named exists.
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import vm from "node:vm";

const dir = process.argv[2], root = new URL("../", import.meta.url), errors = [], DOC = {};
if (!dir) { console.error("Say where the documents are: node tools/docs-check.mjs <folder>"); process.exit(2); }
const err = (f, m) => errors.push(`${f}: ${m}`), repo = f => readFileSync(new URL(f, root), "utf8");
const OWNERS = ["RUSSIAN.md", "DRILLING.md", "WIKI.md", "CULTURE.md", "AUDIO.md", "DESIGN.md"], LOGS = ["CHANGELOG.md", "GENERALIZATIONS.md", "BACKLOG.md", "RESEARCH.md"];
for (const f of ["CLAUDE.md", ...OWNERS, ...LOGS]) { if (existsSync(join(dir, f))) DOC[f] = readFileSync(join(dir, f), "utf8"); else err(f, "is missing"); }
OWNERS.filter(f => DOC[f]).forEach(f => {
  ["Owns", "Principles", "Her decisions", "Adding something", "Checks"].forEach(h => { if (!DOC[f].split("\n").includes("## " + h)) err(f, `has no “${h}” section`); });
  const old = DOC[f].match(/\b[Ss]ince (version )?\d+\.\d+|\(\d+\.\d+,/); if (old) err(f, `tells history (“${old[0]}”): say what is true now, and log the change`); });
[...OWNERS, ...LOGS].forEach(f => { if (DOC["CLAUDE.md"] && !DOC["CLAUDE.md"].includes(f)) err("CLAUDE.md", `doesn't say when to open ${f}`); });
if ((DOC["CLAUDE.md"] || "").split("\n").length > 200) err("CLAUDE.md", "is over 200 lines: move detail to its owner document");
const ver = (repo("index.html").match(/APP_VERSION="([^"]+)"/) || [])[1];
if (!(DOC["CHANGELOG.md"] || "").split("\n").some(l => l.startsWith("## " + ver + " "))) err("CHANGELOG.md", `has no entry for ${ver}`);
Object.values(JSON.parse(repo("tools/drilling.json")).kinds).filter(k => !(DOC["DRILLING.md"] || "").includes(k)).forEach(k => err("DRILLING.md", `doesn't name “${k}”`));
const ctx = { window: {} }; vm.runInNewContext(repo("course.js"), ctx); const C = ctx.window.COURSE, topics = C.topics.length;
if (!(DOC["RUSSIAN.md"] || "").includes(`(${topics}:`) || !(DOC["RUSSIAN.md"] || "").includes(`(${C.principles.length}:`)) err("RUSSIAN.md", `should say ${topics} topics and ${C.principles.length} principles`);
Object.entries(DOC).forEach(([f, t]) => [...t.matchAll(/\b[A-Z]{4,}\.md\b/g)].map(m => m[0]).filter(n => n !== "README.md" && !DOC[n]).forEach(n => err(f, `names ${n}, which doesn't exist`)));
if (errors.length) { console.error(`✗ ${errors.length} problem${errors.length > 1 ? "s" : ""}:\n` + errors.map(e => "  - " + e).join("\n")); process.exit(1); }
console.log(`✓ documents match the app (${ver})`);
