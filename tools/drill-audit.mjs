// Корень · drill audit: does every kind of question test Russian, and not test-taking? Run: node tools/drill-audit.mjs   (check.mjs runs it too)
// SPDX-License-Identifier: AGPL-3.0-or-later
// After Jidr's. At four points on the path it lives several sessions of Practice and builds every lesson, then fails on:
//   · a question that gives itself away (a hard cue, see cues() in index.html) in more than 4% of a kind
//   · a kind whose right option alone stands out (length, words, stress mark, capital) in 20% of its questions or more,
//     and at least twice as often as a wrong one
//   · a kind of question not listed in tools/drilling.json, or listed and never asked
//   · Practice where one kind is more than a quarter of the questions, or the same kind comes twice in a row
//   · a "spelt wrong" option that is a real Russian word after all (koren-dict.json)
// When it fails, fix how the generator picks its options; never loosen the check to pass.
import { readFileSync } from "node:fs";
import { loadApp } from "./order.mjs";
import { readDict } from "./dict.mjs";

export function drillAudit() {
  const root = new URL("../", import.meta.url), spec = JSON.parse(readFileSync(new URL("tools/drilling.json", root), "utf8")), errors = [], lines = [];
  const html = readFileSync(new URL("index.html", root), "utf8");
  for (const [k, v] of Object.entries(spec.values)) { const m = html.match(new RegExp("\\b" + k + "=([^,;]+)")); if (!m || m[1] !== String(v)) errors.push(`${k} is ${m && m[1]} in index.html and ${v} in tools/drilling.json`); }
  const run = loadApp("f"), made = new Set(), dict = new Set(), kinds = {};
  { const D = readDict().map(e => [e[0], ...e[3].split("|")]), add = w => dict.add(String(w).toLowerCase().replace(/\u0301|'/g, "").replace(/ё/g, "е"));
    const walk = (o, d) => { if (d > 3 || !o) return; if (typeof o === "string") { if (/^[а-яё'\u0301-]+$/i.test(o)) add(o); } else if (Array.isArray(o)) o.forEach(x => walk(x, d + 1)); else if (typeof o === "object") for (const k in o) { if (/^[а-яё-]+$/i.test(k)) add(k); walk(o[k], d + 1); } };
    walk(D, 0); }
  const swaps = run(`WORDS.filter(oneWord).flatMap(it=>{const w=plain(it.ru).toLowerCase();if(w.length<5)return [];const c=[];[...w].forEach((l,i)=>[...(NEARL[l]||"")].forEach(x=>{const v=w.slice(0,i)+x+w.slice(i+1);if(!/ё/.test(x)&&!realForm(v)&&!REALSWAP.has(v))c.push(v)}));return c})`);
  const real = [...new Set([...swaps].filter(v => dict.has(v.replace(/ё/g, "е"))))];
  if (real.length) errors.push(`REALSWAP in index.html should also hold: ${real.map(x => JSON.stringify(x)).join(",")}`);
  for (const [stage, audio, lang] of [[25, 0, "en"], [60, 1, "en"], [90, 0, "ar"], [999, 1, "en"]]) {
    const r = run(`(()=>{
      Object.assign(S,{lang:"${lang}",fx:{},srs:{},seen:{},ps:{},done:{},rd:{},read:{},rows:{},mx:[],ac:0,sf:{},cl:{},ls:{},rl:"",sn:5});Q=null;
      const had=hasA;${audio ? "Object.keys(ITEMS).forEach(k=>{if(!AUD[k])AUD[k]=[{t:1}]});PR.forEach(p=>p.list.forEach(x=>{if(!AUD[x.akey])AUD[x.akey]=[{t:1}]}));" : ""}
      STEPS.slice(0,${stage}).forEach(x=>{[...(x.words||[]),...x.phrases].forEach(w=>{S.srs[w.key]={n:3,w:0};S.seen[w.key]=1;const o=S.fx[w.key]={};["m","f","t","b","x","h"].forEach(f=>{if(Math.random()<.75)o[f]=[2+Math.random()*12,5,0,2,0,3]});const c=S.cl[w.key]={};["m","sp","x","h"].forEach(r=>{const n=Math.floor(Math.random()*8);if(n)c[r]=[clFit(r,n>5?5:n>3?4:n>1?2:1),n,1,"1".repeat(Math.min(4,n))]})});S.done[x.id]=1;if(x.k==="r")S.rd[x.rid]=1});
      PR.forEach(p=>p.drill==="form"&&unlocked(p.id)&&p.list.forEach(x=>{const k=formOf(x);if(k&&!S.cl[k]){const n=Math.floor(Math.random()*8);S.cl[k]=n?{fo:[clFit("fo",n>5?5:n>3?4:n>1?2:1),n,1,"1".repeat(Math.min(4,n))]}:{};if(n)S.fx[k]={b:[2+Math.random()*9,5,0,2,0,3]}}}));S.ac=300;const K={},P={n:0,k:{},twice:0,err:[]};
      const note=q=>{if(!q||["intro","card","text","snote","sopen","tnote"].includes(q.t))return;const k=K[q.t]||(K[q.t]={n:0,opt:0,hard:{},nh:0,soft:{},ex:""});k.n++;
        if(q.mix||q.pair||!q.opts)return;const c=cues(q);k.opt++;if(c.hard.length){k.nh++;c.hard.forEach(h=>k.hard[h]=(k.hard[h]||0)+1);k.ex=optTexts(q).join(" / ")+" → "+ansOf(q)}
        c.others.forEach(([d,v])=>{const z=k.soft[d]||(k.soft[d]=[0,0]);z[1]+=v});c.soft.forEach(d=>k.soft[d][0]++)};
      /* eight sittings of about 45 questions, one answer in seven wrong */
      for(let s=0;s<8;s++){S.sn++;try{Q={list:[],i:0,endless:true,title:"practice",res:[],finished:false};Q.list=practiceQs(null,15);
        for(let i=0;i<45&&i<Q.list.length;i++){Q.i=i;const q=Q.list[i],ok=Math.random()<.86,it=q.it||q.x;note(q);
          if(!P.first||i){P.n++;P.k[q.t]=(P.k[q.t]||0)+1;if(i&&Q.list[i-1].t===q.t)P.twice++}
          if(q.t==="match")q.items.forEach(x=>matchRec(x,ok));else if(!q.guess){tally(it.key,ok);fxAnswer(q,ok,ok?3:1)}
          Q.res[i]=ok;comeBack();topUp()}}catch(e){P.err.push("Practice: "+e.message)}}
      /* lessons are built here without being answered, so the weakest thing she knows would open the review of every one: the same question counts four times at most */
      const same={},few=q=>{const k=q&&q.t+"|"+((q.it||q.x||{}).key||"");if(!q||(same[k]=(same[k]||0)+1)<=4)note(q)};
      Q=null;STEPS.slice(0,${stage}).forEach(x=>{try{lessonQs(x).forEach(few)}catch(e){P.err.push("step "+x.id+": "+e.message)}});
      TOP.forEach(t=>{try{practiceQs({topic:t.id},15).forEach(note)}catch(e){P.err.push("topic "+t.id+": "+e.message)}});
      wd().affixes.forEach(a=>{for(let i=0;i<2;i++)try{practiceQs({affix:a.id},15).forEach(note)}catch(e){P.err.push("part "+a.id+": "+e.message)}});
      for(let i=0;i<8;i++)try{practiceQs(null,15).forEach(note)}catch(e){P.err.push("Practice: "+e.message)}
      PR.filter(p=>unlocked(p.id)).forEach(p=>{for(let i=0;i<3;i++)try{principleQs(p.id,8).forEach(note)}catch(e){P.err.push("rule "+p.id+": "+e.message)}});
      return JSON.stringify({K,P})})()`);
    const { K, P } = JSON.parse(r), name = stage === 999 ? "the whole path" : `step ${stage}`;
    P.err.slice(0, 5).forEach(e => errors.push(`${name}: ${e}`));
    Object.keys(K).forEach(k => made.add(k));
    const top = Object.entries(P.k).sort((a, b) => b[1] - a[1]);
    lines.push(`${name}${audio ? ", recordings" : ""}, ${lang}: ${Object.keys(P.k).length} kinds in Practice, most ${top[0][0]} ${Math.round(100 * top[0][1] / P.n)}%, twice in a row ${(100 * P.twice / P.n).toFixed(1)}%`);
    if (top[0][1] / P.n > spec.limits.practiceKindShare) errors.push(`${name}: “${spec.kinds[top[0][0]]}” is ${Math.round(100 * top[0][1] / P.n)}% of Practice`);
    if (P.twice / P.n > spec.limits.sameKindTwice) errors.push(`${name}: the same kind comes twice in a row ${(100 * P.twice / P.n).toFixed(1)}% of the time`);
    Object.entries(K).forEach(([k, v]) => { const z = kinds[k] || (kinds[k] = { n: 0, opt: 0, nh: 0, hard: {}, soft: {}, ex: "" }); z.n += v.n; z.opt += v.opt; z.nh += v.nh; z.ex = v.ex || z.ex;
      Object.entries(v.hard).forEach(([h, n]) => z.hard[h] = (z.hard[h] || 0) + n); Object.entries(v.soft).forEach(([d, [a, b]]) => { const s = z.soft[d] || (z.soft[d] = [0, 0]); s[0] += a; s[1] += b; }); });
  }
  Object.entries(kinds).forEach(([k, v]) => { const name = spec.kinds[k];
    if (!name) errors.push(`a kind of question “${k}” is asked but not listed in tools/drilling.json`);
    if (v.opt >= 30 && v.nh / v.opt > spec.limits.hardCues) errors.push(`“${name}” gives itself away in ${Math.round(100 * v.nh / v.opt)}% of its questions (${JSON.stringify(v.hard)}), e.g. ${v.ex}`);
    Object.entries(v.soft).forEach(([d, [a, b]]) => { if (v.opt >= 40 && a / v.opt >= .2 && a >= 2 * b) errors.push(`“${name}”: the right option alone stands out on ${d} in ${Math.round(100 * a / v.opt)}% (a wrong one in ${Math.round(100 * b / v.opt)}%)`); }); });
  Object.keys(spec.kinds).filter(k => !made.has(k)).forEach(k => errors.push(`“${spec.kinds[k]}” is listed in tools/drilling.json, but nothing asks it any more`));
  return { errors, lines, kinds };
}
if (import.meta.url === `file://${process.argv[1]}`) {
  const r = drillAudit(); r.lines.forEach(l => console.log(l));
  Object.entries(r.kinds).sort((a, b) => b[1].n - a[1].n).forEach(([k, v]) => console.log(`${String(v.n).padStart(6)} ${k}${v.nh ? `  hard ${v.nh}/${v.opt} ${JSON.stringify(v.hard)}` : ""}`));
  r.errors.forEach(e => console.log("error: " + e)); process.exit(r.errors.length ? 1 : 0);
}
