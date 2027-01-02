// Корень · memory check. Run: node tools/memory-check.mjs   (check.mjs runs it too)
// SPDX-License-Identifier: AGPL-3.0-or-later
// Loads the app, checks the FSRS-4.5 numbers, moves an old saved state over once, then walks 40 path steps the
// real way and lives a month of Review with some wrong answers. It fails if a question is built outside what the
// learner knows, a form comes back in the same sentence when another one exists, memories don't grow, a stress
// mark that is the only difference between two forms could fade, or any of it throws.
import { loadApp } from "./order.mjs";

export function memoryCheck() {
  const run = loadApp("f");
  return run(`(()=>{
  const E=[],W=[],day0=today();
  const near=(a,b,t)=>Math.abs(a-b)<=t;
  /* 1. FSRS-4.5 sanity numbers */
  const a=fsNext(null,3,0),b=fsNext(a,3,4),c=fsNext(b,1,4+Math.round(b[0]));
  if(!near(a[0],3.7145,.001))E.push("first Good should hold 3.7 sessions, got "+a[0]);
  if(!near(b[0],14.8,.2))E.push("a Good on day 4 should hold about 14.8 days, got "+b[0]);
  if(!(c[0]>2.8&&c[0]<3.5))E.push("a miss after that should hold about 3.2 days, got "+c[0]);
  const same=fsNext(a,3,0);if(!near(same[0],a[0],.0005))E.push("a same-day right answer must not grow a memory");
  if(fsNext(a,1,0)[0]>=a[0])E.push("a same-day miss must lower a memory");
  /* 2. the old boxes move over once */
  const w0=WORDS[0],p0=PR.find(p=>p.drill==="form").list.find(x=>formOf(x));
  const keep=JSON.stringify(S);
  S.v=2;S.rows={"p:acc-fem":{r:[1,0,1],k:["a","b","c"]},"s:words":{r:[1],k:["d"]},"t:hello":{r:[1],k:["e"]}};S.fx={};S.srs={[w0.key]:{b:3,d:day0+2,n:5,w:1},[p0.key]:{b:4,d:day0+5,n:6,w:0}};S.asp={[w0.key]:"rsh",[p0.key]:"bs"};
  migrateV3();
  if(S.v!==9||S.asp)E.push("migration: state not marked done or kinds of practice left behind");
  if(JSON.stringify(S.rows)!==JSON.stringify({"p:acc-fem":{r:[1,0,1]}}))E.push("migration: old accuracy rows left behind: "+JSON.stringify(S.rows));
  const mw=fxm(w0.key,"m");if(!mw||mw[0]!==4)E.push("migration: a word in box 3 should hold its meaning 4 days, got "+JSON.stringify(mw));
  if(!fxm(w0.key,"t")||!fxm(w0.key,"h")||!fxm(w0.key,"f"))E.push("migration: typed, heard and finding-it ways were not carried over");
  if(!fxm(formOf(p0),"b")||!fxm(formOf(p0),"t"))E.push("migration: a sentence's box did not reach its word form");
  if(S.srs[p0.key])E.push("migration: a generated sentence kept a review record");
  if(JSON.stringify(S.srs[w0.key])!==JSON.stringify({n:5,w:1}))E.push("migration: met-counts changed: "+JSON.stringify(S.srs[w0.key]));
  Object.assign(S,JSON.parse(keep));S.fx={};S.srs={};S.seen={};S.ps={};S.done={};S.rd={};S.read={};S.rows={};S.mx=[];S.cl={};S.ls={};S.rl="";S.sn=1;S.v=8;S.ac=0;S.pa=0;S.la=Date.now();
  /* 2b. day stamps become clock stamps once, in the same order */
  { const k=JSON.stringify(S),[a,b]=[WORDS[1].key,WORDS[2].key];S.v=4;S.ac=500;S.fx={[a]:{m:[4,5,day0-9,2,0,3]},[b]:{m:[4,5,day0-2,2,0,3]}};S.mx=[{a:"в",b:"на",d:day0-3}];const r0=fsR(9,4);migrateV5();
    if(S.v!==9||!near(fxRec(a,"m"),r0,.01)||!(fxRec(a,"m")<fxRec(b,"m"))||!near(S.mx[0].d,now()-3,.02))E.push("clock: day stamps were not carried over");
    const w=JSON.stringify(S.fx);migrateV5();if(JSON.stringify(S.fx)!==w)E.push("clock: moved twice");
    RENAMED.forEach(([o,n])=>{if(!ITEMS[n]&&!ITEMS[plain(n)])E.push("renamed: no such sentence now: "+n);if(ITEMS[o])E.push("renamed: still in the course: "+o)});
    S.v=6;S.fx={[RENAMED[0][0]]:{m:[4,5,1,2,0,3]}};migrateV7();if(!S.fx[RENAMED[0][1]]||S.fx[RENAMED[0][0]])E.push("renamed: progress was not carried over");Object.assign(S,JSON.parse(k)); }
  /* 2b2. one memory per way, on the session clock (1.48): moved once, nothing fades by the move, a miss is kept, answers add up */
  /* Culture on the path (1.51): someone 30, 60 or all steps in keeps her windows and her next step, and the lessons behind her come one at a time */
  { const k=JSON.stringify(S);for(const n of [0,30,60,999]){Object.assign(S,JSON.parse(k));delete S.late;delete S.dv;S.v=8;S.srs={};S.seen={};S.done={};S.rd={};buildPath();
      const own=STEPS.filter(x=>x.k!=="s"),part=own.slice(0,n);part.forEach(x=>{[...(x.words||[]),...x.phrases].forEach(w=>{S.srs[w.key]={n:1,w:0};S.seen[w.key]=1});if(x.k!=="t")S.done[x.id]=1;if(x.k==="r")S.rd[x.rid]=1});
      const want=own.find(x=>!stepDone(x)),lit=part.length?Math.max(1,Math.min(40,Math.round(own.filter(stepDone).length/own.length*40))):0,total=STEPS.length;migrateV9();
      const cur=curStep(),d=STEPS.filter(stepDone).length,at=cur?cur.i:0;
      if(STEPS.length!==total||new Set(STEPS.map(x=>x.id)).size!==total)E.push("culture on the path, "+n+" steps in: steps lost or doubled");
      if(n&&want&&(!cur||cur.id!==want.id))E.push("culture on the path, "+n+" steps in: the next step jumped to "+(cur&&cur.id)+", not "+want.id);
      if(dvCount(d)!==lit)E.push("culture on the path, "+n+" steps in: "+dvCount(d)+" windows lit, not "+lit);
      if(dvCount(STEPS.length)!==40)E.push("culture on the path: a finished path does not light every window");
      if(n===30)for(let i=at;i<at+20;i++)if(STEPS[i].k==="s"&&STEPS[i+1].k==="s")E.push("culture on the path: two lessons of Culture in a row after the update");
      const z=STEPS.map(x=>x.id).join();migrateV9();buildPath();if(STEPS.map(x=>x.id).join()!==z)E.push("culture on the path: the order changed on reload")}
    delete S.late;delete S.dv;Object.assign(S,JSON.parse(k));buildPath() }
  { const k=JSON.stringify(S),[a,b,c]=[WORDS[1].key,WORDS[2].key,PHRASES[0].key];S.v=7;S.ac=500;S.sn=12;
    S.fx={[a]:{m:[8,5,7,3,0,3],f:[4,5,8,2,0,3],t:[9,5,6,4,1,3]},[b]:{f:[9,5,4,5,0,3],t:[1,7,9,2,1,1]},[c]:{m:[3,5,9,1,0,3],b:[5,5,6,2,0,3]}};S.mx=[{a:"в",b:"на",d:7}];const r0=fsR(3,8);migrateV8();
    const sp=fxm(a,"t"),z=JSON.stringify(S.fx);if(Object.keys(S.fx[a]).sort().join()!=="m,sp"||Object.keys(S.fx[c]).join()!=="m")E.push("one memory per way: old kinds left behind "+z);
    if(!near(fxRec(a,"m"),r0,.01)||!near(S.mx[0].d,now()-3,.02))E.push("session clock: something faded by the move");
    if(sp[0]!==9||sp[3]!==6||sp[4]!==1||!near(sp[2],now()-2,.02))E.push("one memory per way: answers lost "+JSON.stringify(sp));
    if(fxm(b,"f")[0]!==1)E.push("one memory per way: a latest miss was forgotten");migrateV8();if(JSON.stringify(S.fx)!==z)E.push("one memory per way: moved twice");
    /* a session ends by a pause after enough answers, never by the pause alone */
    S.sn=3;S.pa=5;S.la=Date.now()-9*36e5;if(now()!==3)E.push("session: five answers and a pause ended it");S.pa=20;if(now()!==4)E.push("session: twenty answers and a pause did not end it");
    tick();if(S.sn!==4||S.pa!==1||now()!==4)E.push("session: the next answer did not start a new one");S.pa=60;if(now()!==4)E.push("session: it ended without a pause");
    Object.assign(S,JSON.parse(k)); }
  /* 2c. the ladder: 2 right → 2, 4 right over two sessions → 4, then only typed answers → 5, a miss one step down, by ear no step up */
  { const k=JSON.stringify(S),w=WORDS.find(x=>meansOf(x)).key,col=()=>clGet(w,"m")[0],r=(ok,c)=>clRec(w,"m",ok,c),bad=x=>E.push("ladder: "+x+", rung "+col());S.sn=1;
    r(true,true);if(col()!==1)bad("one right answer moved a word up");r(true,true);if(col()!==2)bad("two right answers should reach tricky options");
    r(true,true);r(true,true);r(true,true);if(col()!==2)bad("typing came within one session");S.sn=2;r(true,true);if(col()!==4)bad("the next session should reach typing with a hint");
    for(let i=0;i<4;i++)r(true,true);if(col()!==4)bad("choosing reached the last rung");r(true,false);if(col()!==4)bad("right by ear moved it up");
    r(true,"top");r(true,"top");if(col()!==5||wayLv(w,"m")!==4)bad("typing should reach the last rung");r(false);if(col()!==4||wayLv(w,"m")!==1)bad("a miss should take one step down and read Needs practice");
    lsStart(w);const a=S.ac;if(lsDue(w))E.push("learning stage: due at once");S.ac+=10;if(!lsDue(w))E.push("learning stage: not due after 10 answers");lsRec(w,true);if(lsDue(w))E.push("learning stage: due twice in a session");
    S.sn++;lsRec(w,true);S.sn++;lsRec(w,true);if((S.ls||{})[w])E.push("learning stage: not finished after three returns");
    if(groupLv([4,4,4,4,0])!==4||groupLv([4,4,4,0,0])!==0||groupLv([null,null])!==null)E.push("levels: a group should have the level 80% of it reaches");
    Object.assign(S,JSON.parse(k)); }
  /* 2d. typed meanings: both languages, loosely, but not another word's meaning */
  { const by=ru=>[...WORDS,...BANK].find(w=>w.ru===ru),yes=[["дом","house"],["дом","A home"],["дом","بيت"],["дом","البيت"],["ма́ма","Mom"],["ви́жу","see"],["ви́жу","I'm seeing"],["хо́лодно","cold"],["больни́ца","hosptal"],["учи́тельница","معلمه"],["сестра́","اخت"],["ко́шка","cat"],["пожа́луйста","you're welcome"]],no=[["рот","month"],["здесь","there"],["дом","flat"],["сын","brother"],["нале́во","to the right"],["кни́га",""]];
    yes.forEach(([r,g])=>{if(!meanOK(by(r),g))E.push("meaning: “"+g+"” should do for "+r)});no.forEach(([r,g])=>{if(meanOK(by(r),g))E.push("meaning: “"+g+"” should not do for "+r)});
    [...WORDS,...BANK].forEach(w=>{const m=meansOf(w);if(m&&!meanOK(w,mainMean(w)))E.push("meaning: the answer shown for "+w.ru+" (“"+mainMean(w)+"”) is not accepted")}); }
  /* 3. only-difference stress marks never fade */
  N.forEach(n=>{const fs=[n.nom,n.acc,n.gen,n.pl,n.gpl,n.dat,n.ins].filter(Boolean);fs.forEach(f=>fs.forEach(g=>{
    if(f!==g&&tn(plain(f))===tn(plain(g))&&tn(f)!==tn(g)&&!noFade().has(tn(plain(f))))E.push("stress: "+f+" / "+g+" could lose the mark that tells them apart")}))});
  /* 4. walk 40 steps and live a month */
  let typedN=0,revN=0,qs=0,asked=0,repeat=0,choices=0;const lastQ={};
  const opt=o=>typeof o==="string"?o:o&&o.ru;
  const check=(q,where)=>{
    if(q.x&&!q.guess){if(!unlocked(q.x.tag)&&!(where.startsWith("step")&&cur&&cur.k==="p"))E.push(where+": “"+itemText(q.x)+"” asked before its card");
      else if(!itemFits(q.x,where.startsWith("step")?QK:KL)&&!where.startsWith("step"))E.push(where+": “"+itemText(q.x)+"” uses something not taught: "+unknownToks(itemText(q.x),KL).join(", "))}
    if(q.it&&where==="review"&&ITEMS[q.it.key]&&/[wp]/.test(ITEMS[q.it.key].kind)&&!learnt(q.it.key)&&!q.pair&&q.t!=="gw")E.push("review: “"+q.it.ru+"” asked before it was learnt");
  };
  const sim=(q,okP,where)=>{
    if(!q)return;if(["intro","card","text","snote","sopen","tnote"].includes(q.t)){if(q.t==="intro")S.seen[q.it.key]=1;return}
    qs++;check(q,where);if(where==="review"){revN++;if(TYPES.has(q.t))typedN++}
    if(q.t==="match"){q.items.forEach(it=>matchRec(it,Math.random()<okP));return}
    const ok=Math.random()<okP,item=q.it||q.x,key=item.key,right=String(ansOf(q));
    const given=ok?right:(q.opts||[]).map(opt).find(o=>o&&o!==right)||"ыыы";
    if(q.x&&where==="review"){const fk=formOf(q.x);if(fk){const u=lastQ[fk];if(u&&u.k===q.x.key&&u.n>1)repeat++;if(u&&u.n>1)choices++;
      const alts=PRm[q.x.pid].list.filter(y=>formOf(y)===fk&&itemFits(y,KL)).length;lastQ[fk]={k:q.x.key,n:alts}}}
    if(q.guess)return;
    const pk=where==="review"&&q.pk,r1=pk?fxRec(pk[0],pk[1]):null,n1=pk&&fxm(pk[0],pk[1])?fxm(pk[0],pk[1])[3]:0;
    asked++;tally(key,ok);fxAnswer(q,ok,gradeOf(q,ok,4000+Math.random()*9000,false));
    if(pk){PK.n++;if(r1!=null&&r1<.95)PK.fading++;if(r1!=null&&r1>.97)PK.fresh++;if(ok&&!(fxm(pk[0],pk[1])&&fxm(pk[0],pk[1])[3]>n1))PK.lost++;
      const o=PK.by[pk[0]]||(PK.by[pk[0]]=new Set());o.add(PK.round)}
    if(q.x){pstat(q.x.pid,ok);if(q.x.part)pstat(q.x.pid+":"+q.x.part,ok)}
    recordRows(q,ok,key);const dg=!ok?diagnose(q,given):null;if(dg)recordDiag(q,dg,key);
  };
  const PK={n:0,fading:0,fresh:0,lost:0,by:{},round:0};let cur=null;
  const stepRound=x=>{let right=0,n=0;const l=lessonQs(x);l.forEach(q=>{const before=Object.values(S.srs).reduce((s,r)=>s+r.n-r.w,0);sim(q,.85,"step "+(x.i+1));});
    return l};
  const finish=x=>{if(x.k!=="t")S.done[x.id]=1;if(x.k==="r"){S.rd[x.rid]=1;S.read[x.rid]=1}};
  let done=0;
  for(let d=0;d<50;d++){S.sn=d+1;
    if(d<20)for(let k=0;k<2&&done<40;k++){cur=curStep();if(!cur)break;for(let t=0;t<4&&!stepDone(cur);t++){stepRound(cur);finish(cur)}if(!stepDone(cur)){E.push("step "+(cur.i+1)+" "+cur.id+" could not be finished");break}done++}
    cur=null;
    try{const R=practiceQs(null);if(d>0&&!R.length)E.push("day "+d+": Review is empty");R.forEach(q=>sim(q,.88,"review"))}catch(e){E.push("day "+d+": Review threw "+e.message);break}
    if(d===19){var mid=Object.keys(S.fx).map(k=>fxStab(k,"m")).filter(Boolean).sort((a,b)=>a-b)}
  }
  const end=Object.keys(S.fx).map(k=>fxStab(k,"m")).filter(Boolean).sort((a,b)=>a-b);
  const med=a=>a.length?a[Math.floor(a.length/2)]:0;
  if(!(med(end)>med(mid||[])))E.push("memories did not grow: median meaning held "+med(mid||[])+" days on day 20, "+med(end)+" on day 50");
  if(choices&&repeat/choices>.2)E.push("a form came back in the same sentence "+repeat+" of "+choices+" times when another existed");
  /* 5. Practice doesn't stick (1.48): 35 more sessions of three rounds with no new step. What is fading leads, an answer always refreshes what its
     question was picked for, no word comes back in a quarter of the rounds, and what can be asked gets asked */
  Object.assign(PK,{n:0,fading:0,fresh:0,lost:0,by:{},round:0});typedN=0;revN=0;
  for(let d=0;d<35;d++){S.sn++;for(let k=0;k<3;k++){PK.round++;try{practiceQs(null).forEach(q=>sim(q,.88,"review"))}catch(e){E.push("Practice threw "+e.message);d=99;break}}}
  const U=units(null),never=U.filter(u=>u.w.r==null).length,most=Object.entries(PK.by).sort((a,b)=>b[1].size-a[1].size)[0]||["",new Set()],pc=x=>Math.round(100*x/Math.max(1,PK.n));
  if(PK.lost)E.push("Practice: "+PK.lost+" right answers did not refresh what their question was picked for");
  if(pc(PK.fading)<40)E.push("Practice: only "+pc(PK.fading)+"% of what it picks is fading");
  if(pc(PK.fresh)>35)E.push("Practice: "+pc(PK.fresh)+"% of what it picks is still fresh");
  if(most[1].size>PK.round*.25)E.push("Practice sticks on "+most[0]+": in "+most[1].size+" of "+PK.round+" rounds");
  if(never>U.length*.1)E.push("Practice: "+never+" of "+U.length+" things were never asked");
  if(typedN/revN<.1)E.push("Practice: only "+Math.round(100*typedN/revN)+"% is typed");
  const stick={fading:pc(PK.fading)+"%",fresh:pc(PK.fresh)+"%",most:most[1].size+"/"+PK.round,never:never+"/"+U.length};
  /* pages read the memories without errors */
  try{vWiki();wd().roots.forEach(r=>vRoot(r.id));wd().affixes.forEach(a=>vAffix(a.id));ruleGroups().forEach(g=>g[1].forEach(p=>vPrinciple(p)));
    const rows=Object.keys(S.rows||{});if(rows.some(id=>id!=="sounds"&&!/^p:[^:]+$/.test(id)))E.push("rows other than skills: "+rows.join(", "));
    if(Object.values(S.rows||{}).some(r=>r.r.length>20))E.push("a skill window holds more than 20 answers");
    TOP.forEach(t=>{topicLv(t.id);topicWays(t.id)});PR.forEach(p=>ruleLv(p.id));WORDS.slice(0,60).forEach(w=>{itemLv(w);knowCard(w)})}catch(e){E.push("levels threw "+e.message)}
  const lv=[0,0,0,0,0,0];WORDS.forEach(w=>{const l=itemLv(w);lv[l==null?5:l]++});
  return {errors:E,warnings:W,info:{practice:stick,steps:done,questions:qs,answered:asked,memories:Object.keys(S.fx).length,forms:Object.keys(S.fx).filter(k=>k.startsWith("F:")).length,
    medianHeld:[med(mid||[]),med(end)],topics:TOP.map(t=>topicLv(t.id)).join(""),rules:PR.map(p=>ruleLv(p.id)).join(""),levels:{new:lv[0],needs:lv[1],recognise:lv[2],hint:lv[3],free:lv[4],notAsked:lv[5]},found:BANK.filter(b=>learnt(b.key)).length,typed:Math.round(100*typedN/Math.max(1,revN))+"% of Practice",sameSentence:repeat+"/"+choices,stateKB:Math.round(JSON.stringify(S).length/1024)}};
  })()`);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const r = memoryCheck();
  r.warnings.forEach(w => console.log("warning: " + w));
  r.errors.forEach(e => console.log("error: " + e));
  console.log(JSON.stringify(r.info));
  console.log(`\n${r.errors.length} error(s), ${r.warnings.length} warning(s).`);
  process.exit(r.errors.length ? 1 : 0);
}
