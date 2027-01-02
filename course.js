/* Корень course content · Copyright © 2026 natmartem · SPDX-License-Identifier: CC-BY-NC-SA-4.0 · see LICENSE-CONTENT.txt */
/* Корень course data. Shared by index.html (the app) and record.html (the recorder).

   Two dimensions:
   - topics: everyday vocabulary (food, transport, the body…)
   - principles: how Russian is built (cases, endings, word patterns, sounds)
   Every word and phrase names its topic and the principles it shows, so each principle
   can point to real words inside the topics, and each topic shows the principles it uses.

   Word:    [russian with stress mark, English, Arabic, topic id, "principle ids separated by spaces"]
   Phrase:  same shape as a word.
   Stress:  put U+0301 (combining acute) right after the stressed vowel: молоко́. One-syllable words and ё need none.
   Principle drill items, by principle "drill":
     form:    [frame with …, base word ("" = show the meaning instead), right answer, wrong 1, wrong 2, wrong 3, English, Arabic]
              Wrong answers should be the same word in other forms, never random words.
     pattern: [russian, English source word, Arabic]
     stress:  [russian with the right stress]
     read:    [RUSSIAN IN CAPITALS AS ON A SIGN, English, Arabic]
   In explanation text, {…} marks Russian (tappable, with sound) and <ar>…</ar> marks Arabic.
   Women are the default. Write ⟦feminine|masculine⟧ wherever the text depends on the learner's gender:
   Arabic that talks to her (اضغط⟦ي|⟧، تعرف⟦ين|⟧، ⟦اقرئي|اقرأ⟧) and Russian she says about herself (Я ⟦студе́нтка|студе́нт⟧.).
   Settings → "Speak to me as" picks one; the recorder lists both versions; typed answers accept both.
   When a person's gender is free, make her a woman as often as a man, and list feminine forms first (тури́стка / тури́ст).
   Audio keys: "W:" + word without stress marks, "P:" + phrase without stress marks. Do not change an item's Russian once recorded. */
window.COURSE = {
version: 2,

/* ============ suggested path ============
   The order Today suggests: a principle card, then the topics and readings that use it.
   Nothing is locked, but every drill uses only words she knows and endings already explained.
   "p:" principle, "t:" topic (all its lessons, or "t:hello:3" for one lesson), "r:" reading,
   "s:" a song, poem or film of Culture (all its lessons, or "s:khochesh:2" for one).
   node tools/order.mjs checks that nothing on the path needs something taught later. */
path: [
 "t:hello:1","t:hello:2","t:hello:3","p:no-is","t:hello:4","p:stress","s:serdyuchka",
 "t:people","p:moy-tvoy","t:hello:5","s:solntse",
 "t:describe:1","t:describe:2","p:moy-tvoy:adj","p:moy-tvoy:pl",
 "t:food","t:verbs:1","p:acc-masc","p:acc-fem","t:home",
 "p:v-prep","r:kot","s:lozhka",
 "t:verbs:2","t:verbs:3","p:ya-form","p:ya-form:i","s:yozhik:1","p:chunks","s:yozhik:2","p:acc-masc:pron","s:kofevino:1","p:ty-vy","s:kofevino:2","r:kitchen","s:pmml",
 "p:ya-form:inf","s:khochesh:1","r:razgovor","s:khochesh:2","t:city","s:khochesh:3","p:v-prep:to","s:dogonyat","r:amira","p:moy-tvoy:this","s:dusha","t:days:1","t:describe:3","s:milaya","r:walk","r:pharmacy","s:nevesta",
 "p:v-prep:tricky","t:transport","p:idu-edu","s:vagon","r:metro","p:chunks:more","s:medvedi","p:with","s:nautilus",
 "p:nravitsya","s:osen","r:flat","s:zvezda","p:nravitsya:state","s:mne-nravitsya:1",
 "t:work","s:mne-nravitsya:2","p:with:job","s:mne-nravitsya:3","t:days:2","s:mne-nravitsya:4","p:u-menya","s:telefon","r:family","r:grandma","p:u-menya:net","s:mukha:1","r:commute","s:mukha:2","r:neighbour","t:links:1","p:join","s:noch","t:body","r:doctor",
 "t:links:2","p:join:time","p:u-menya:of","r:evening",
 "t:numbers","p:numbers","s:pyat-minut","p:numbers:age","s:ironiya:1","r:bodyread","s:ironiya:2","t:shop","s:ironiya:3","r:keys","s:ironiya:4","r:cafe","s:ironiya:5","r:market","s:ironiya:6","p:ya-form:imp","s:sluzhebny:1","t:monopoly","r:monopoly","s:sluzhebny:2","r:taxi","s:sluzhebny:3","r:airport","s:sluzhebny:4",
 "t:days","s:sluzhebny:5","p:acc-fem:days","s:sluzhebny:6","r:week","s:sluzhebny:7","r:day","t:months","s:golova:1","r:seasons","s:golova:2","r:year","s:golova:3","r:birthdays","s:ty-i-vy","p:acc-fem:tricky",
 "t:regions","s:monopoliya:1","r:kazan","s:monopoliya:2","r:bazar","s:vyshe:1","r:krym","s:vyshe:2",
 "p:tion","p:ism-ist","s:vyshe:3","p:logy","t:ideas","p:tion:sion","r:brat","s:khorosho","r:tourist","r:discussion","r:optimist",
 "p:roots","p:doer","p:roots:more","r:office","p:moy-tvoy:tricky","r:teacher","r:writer",
 "p:hod","p:lookalike"
],

/* also: words from other topics that this topic reuses; they show on its page and join its Practice */
/* notes: a short text at the start of the topic's lesson number `at`, and on the topic's page */
topics: [
 {id:"hello",   en:"Hello and basics",     ar:"التحية والأساسيات"},
 {id:"people",  en:"People and family",    ar:"الناس والعائلة"},
 {id:"food",    en:"Food and drink",       ar:"الطعام والشراب"},
 {id:"home",    en:"In the house",         ar:"في البيت"},
 {id:"city",    en:"The city",             ar:"المدينة"},
 {id:"transport",en:"Transport",           ar:"المواصلات"},
 {id:"body",    en:"The body",             ar:"الجسم"},
 {id:"days",    en:"Days and time",        ar:"الأيام والوقت"},
 {id:"months",  en:"Months and seasons",   ar:"الشهور والفصول"},
 {id:"numbers", en:"Numbers",              ar:"الأرقام"},
 {id:"verbs",   en:"Everyday verbs",       ar:"أفعال يومية"},
 {id:"describe",en:"Describing things",    ar:"الوصف"},
 {id:"links",   en:"Joining words",         ar:"كلمات الربط"},
 {id:"shop",    en:"Shopping and money",   ar:"التسوّق والمال"},
 {id:"work",    en:"Work and study",       ar:"العمل والدراسة"},
 {id:"ideas",   en:"International words",  ar:"كلمات عالمية"},
 {id:"monopoly",en:"Playing Monopoly",     ar:"لعب المونوبولي", also:"у́лица дом банк де́ньги рубль"},
 {id:"regions", en:"Muslim regions of Russia, and Crimea", ar:"مناطق المسلمين في روسيا، والقرم", also:"язы́к ры́нок де́ньги", notes:[
  {at:1, en:"On the Volga", ar:"على نهر الفولغا",
   body:{en:`<p>By common estimates, seven of Russia's republics have a Muslim majority. Two lie on the Volga and in the Urals: {Татарста́н}, with its capital {Каза́нь}, and {Башкортоста́н}, with its capital {Уфа́}.</p>
<p>Islam came here from Baghdad. In 922 the caliph's embassy reached the Volga Bulgars, and their state became Muslim, 66 years before Kyivan Rus became Christian. The embassy's secretary, Ibn Fadlan, described the journey in a famous book.</p>
<p>In 1552 Ivan the Terrible conquered {Каза́нь}, the Tatar capital, and its mosques were destroyed. In 1788 Catherine the Great recognised Islam officially, under state control. The great mosque {Кул-Шари́ф} stands in the Kazan Kremlin again since 2005.</p>`,
         ar:`<p>بحسب التقديرات الشائعة، في روسيا سبع جمهوريات أغلبية سكّانها من المسلمين. اثنتان منها على الفولغا وفي الأورال: {Татарста́н} وعاصمتها {Каза́нь}، و{Башкортоста́н} وعاصمتها {Уфа́}.</p>
<p>جاء الإسلام إلى هنا من بغداد. ففي عام 922 وصلت سفارة الخليفة إلى بلغار الفولغا، فصارت دولتهم مسلمة، قبل أن تعتنق روس كييف المسيحية بستّ وستين سنة. وكان كاتب السفارة ابن فضلان، ووصف الرحلة في رسالته الشهيرة.</p>
<p>في عام 1552 احتلّ إيفان الرهيب {Каза́нь} عاصمة التتار، ودُمّرت مساجدها. وفي عام 1788 اعترفت كاترين الثانية بالإسلام رسميًّا، تحت رقابة الدولة. ومنذ عام 2005 يقف المسجد الكبير {Кул-Шари́ф} من جديد في كرملين قازان.</p>`}},
  {at:2, en:"The Caucasus", ar:"القوقاز",
   body:{en:`<p>{Кавка́з} is a wall of mountains between two seas. Five republics with a Muslim majority lie on its northern side: {Дагеста́н}, {Чечня́}, {Ингуше́тия}, {Кабарди́но-Балка́рия} and {Карача́ево-Черке́сия}.</p>
<p>Islam reached Derbent in {Дагеста́н} with the Arab armies in the 7th century. More than thirty peoples live in this one republic, and before Soviet times Arabic was a shared written language among them.</p>
<p>Russia took the Caucasus in a long war. Imam Shamil held out until 1859, and in the 1860s hundreds of thousands of Circassians were driven out to the Ottoman Empire. In February 1944 Stalin deported all the Chechens and Ingush, almost half a million people; they began to return only in 1956–57. Two more wars in {Чечня́} followed after 1994.</p>`,
         ar:`<p>{Кавка́з} سور من الجبال بين بحرين. وعلى جانبه الشمالي خمس جمهوريات أغلبية سكّانها من المسلمين: {Дагеста́н} و{Чечня́} و{Ингуше́тия} و{Кабарди́но-Балка́рия} و{Карача́ево-Черке́сия}.</p>
<p>وصل الإسلام إلى دربند في {Дагеста́н} مع جيوش العرب في القرن السابع. وفي هذه الجمهورية وحدها يعيش أكثر من ثلاثين شعبًا، وكانت العربية قبل العهد السوفييتي لغة كتابة مشتركة بينهم.</p>
<p>استولت روسيا على القوقاز في حرب طويلة. صمد الإمام شامل حتى عام 1859، وفي ستينيات القرن التاسع عشر هُجّر مئات الآلاف من الشركس إلى الدولة العثمانية. وفي فبراير 1944 رحّل ستالين كلّ الشيشان والإنغوش، نحو نصف مليون إنسان، ولم يبدؤوا بالعودة إلا في 1956–1957. ثم جاءت حربان في {Чечня́} بعد عام 1994.</p>`}},
  {at:3, en:"Crimea", ar:"القرم",
   body:{en:`<p>{Крым} is a peninsula in the Black Sea, in the south of {Украи́на}, and the homeland of the Crimean Tatars. Islam took root here in the 14th century. From 1441 the khans of the Giray family ruled, for most of that time under the Ottoman sultan, and their capital became {Бахчисара́й}. Part of the khanate's wealth came from raids and the slave trade.</p>
<p>In 1783 Catherine the Great annexed it to Russia. Wave after wave of Tatars left for the Ottoman Empire, and in time they became a minority in their own home.</p>
<p>In May 1944 Stalin deported all the Crimean Tatars in three days: at least 190,000 people, most of them to Uzbekistan. Tens of thousands died. Only in 1989 was the ban on return lifted, and about a quarter of a million came back.</p>
<p>In 2014 Russia occupied Crimea and declared it annexed; under international law it is Ukraine. In 2016 Russia banned the Mejlis, the Crimean Tatars' elected council, and it has persecuted those who speak out.</p>`,
         ar:`<p>{Крым} شبه جزيرة في البحر الأسود، في جنوب {Украи́на}، وهي موطن تتار القرم. ترسّخ الإسلام هنا في القرن الرابع عشر. ومنذ عام 1441 حكمها خانات من أسرة كراي، معظم الوقت تحت سلطة السلطان العثماني، وصارت عاصمتهم {Бахчисара́й}. وجاء جزء من ثروة الخانية من الغارات وتجارة الرقيق.</p>
<p>في عام 1783 ضمّتها كاترين الثانية إلى روسيا. فرحل التتار إلى الدولة العثمانية موجة بعد موجة، وصاروا مع الوقت أقلية في موطنهم.</p>
<p>في مايو 1944 رحّل ستالين كلّ تتار القرم في ثلاثة أيام: 190 ألف إنسان على الأقل، معظمهم إلى أوزبكستان، ومات عشرات الآلاف. ولم يُرفع حظر العودة إلا عام 1989، فعاد نحو ربع مليون.</p>
<p>في عام 2014 احتلّت روسيا القرم وأعلنت ضمّها، وهي بحسب القانون الدولي أرض أوكرانية. وفي عام 2016 حظرت روسيا «المجلس»، الهيئة المنتخبة لتتار القرم، وهي تضطهد من يرفع صوته منهم.</p>`}},
  {at:4, en:"Words that came with the caravans", ar:"كلمات جاءت مع القوافل",
   body:{en:`<p>For a thousand years Russians traded, fought and lived side by side with speakers of Turkic languages. Hundreds of everyday words came from them, and some carried Persian or Arabic inside.</p>
<ul><li>{база́р}: Persian <ar>بازار</ar></li><li>{сунду́к}: the same word as <ar>صندوق</ar></li><li>{хала́т}: from Arabic <ar>خلعة</ar>, a robe of honour</li><li>{арбу́з}: Persian <ar>خربزه</ar>, a melon</li><li>{каранда́ш}: usually explained as Turkic “black stone”</li><li>{ло́шадь}: from a Turkic word for a small horse</li><li>{карма́н}: from Turkic too</li></ul>
<p>You already know one more: {де́ньги}.</p>`,
         ar:`<p>على مدى ألف سنة تاجر الروس مع الناطقين باللغات التركية وحاربوهم وعاشوا إلى جانبهم. ومنهم جاءت مئات الكلمات اليومية، وبعضها يحمل في داخله كلمة فارسية أو عربية.</p>
<ul><li>{база́р}: من الفارسية <ar>بازار</ar></li><li>{сунду́к}: هي نفسها <ar>صندوق</ar></li><li>{хала́т}: من العربية <ar>خلعة</ar>، ثوب يُهدى تكريمًا</li><li>{арбу́з}: من الفارسية <ar>خربزه</ar>، أي شمّام</li><li>{каранда́ш}: تُفسَّر عادةً بـ«حجر أسود» بالتركية</li><li>{ло́шадь}: من كلمة تركية تعني حصانًا صغيرًا</li><li>{карма́н}: من اللغات التركية أيضًا</li></ul>
<p>و⟦تعرفين|تعرف⟧ كلمة أخرى منها: {де́ньги}.</p>`}}
 ]},
 {id:"songs",   en:"Words from songs",     ar:"كلمات من الأغاني", song:true}
],

/* kind: grammar | words | sound */
principles: [
{id:"no-is", kind:"grammar", drill:"form",
 en:"No “is” in the present", ar:"لا فعل «يكون» في المضارع",
 can:{en:"Say “I am…”, “this is…”, “mum is at home”", ar:"تقول⟦ين|⟧ «أنا…» و«هذا…» و«أمي في البيت»"},
 body:{
  en:`<p>Russian simply drops “am / is / are” in the present: {Я ⟦студе́нтка|студе́нт⟧.} = I (am a) student. {Э́то Андре́й.} = This (is) Andrey. {Ма́ма до́ма.} = Mum (is) at home.</p>
<p>In writing, a dash often stands where English would put “is” between two nouns: {Па́па — врач.}</p>
<p>A yes/no question uses the same words; only the voice rises on the key word: {Э́то кни́га?} (Is this a book?) Arabic often does the same without <ar>هل</ar>.</p>`,
  ar:`<p>الروسية تحذف «يكون» في المضارع تمامًا: {Я ⟦студе́нтка|студе́нт⟧.} = أنا ⟦طالبة|طالب⟧. {Э́то Андре́й.} = هذا أندريه. {Ма́ма до́ма.} = أمي في البيت.</p>
<p>في الكتابة توضع شَرطة أحيانًا بين الاسمين: {Па́па — врач.} = أبي طبيب.</p>
<p>سؤال «نعم / لا» يستخدم الكلمات نفسها، وترتفع نبرة الصوت فقط على الكلمة المهمّة: {Э́то кни́га?} هل هذا كتاب؟ كما نسأل في العربية أحيانًا بلا «هل».</p>`},
 bridge:{
  en:`This is the Arabic nominal sentence: <ar>أنا ⟦طالبة|طالب⟧</ar>, <ar>هذا أخي</ar>. You already think this way. Only English insists on “am”.`,
  ar:`هذه هي الجملة الاسمية تمامًا: <ar>أنا ⟦طالبة|طالب⟧</ar>، <ar>هذا أخي</ar>. أنت⟦ِ|⟧ تفكّر⟦ين|⟧ هكذا أصلًا. الإنجليزية وحدها تحتاج إلى am.`},
 ex:[["Я ⟦студе́нтка|студе́нт⟧.","I'm a student.","أنا ⟦طالبة|طالب⟧."],["Э́то Андре́й.","This is Andrey.","هذا أندريه."],["Ма́ма до́ма.","Mum is at home.","أمي في البيت."]],
 items:[
  /* which sentence says this? The options differ in meaning, so she reads them, and sentences with no “is” become normal */
  ["…","","Я ⟦студе́нтка|студе́нт⟧.","Я врач.","Я до́ма.","Э́то ⟦студе́нтка|студе́нт⟧.","I'm a student.","أنا ⟦طالبة|طالب⟧."],
  ["…","","Ма́ма до́ма.","Па́па до́ма.","Ма́ма врач.","Где ма́ма?","Mum is at home.","أمي في البيت."],
  ["…","","Па́па врач.","Ма́ма врач.","Па́па до́ма.","Я врач.","Dad is a doctor.","أبي طبيب."],
  ["…","","Э́то Андре́й.","Где Андре́й?","Андре́й до́ма.","Э́то па́па.","This is Andrey.","هذا أندريه."],
  ["…","","Я до́ма.","Ма́ма до́ма.","Я врач.","Где ма́ма?","I'm at home.","أنا في البيت."],
  ["…","","Э́то кни́га?","Где кни́га?","Э́то ма́ма?","Кто э́то?","Is this a book?","هل هذا كتاب؟"],
  ["…","","Где ма́ма?","Ма́ма до́ма.","Где па́па?","Кто э́то?","Where is Mum?","أين أمي؟"],
  ["…","","Ма́ма врач.","Ма́ма до́ма.","Па́па врач.","Где врач?","Mum is a doctor.","أمي طبيبة."],
  ["…","","Кто э́то?","Что э́то?","Где э́то?","Э́то я.","Who is this?","من هذا؟"],
  ["…","","Что э́то?","Кто э́то?","Где э́то?","Э́то кни́га.","What is this?","ما هذا؟"],
  ["…","","Э́то я.","Где я?","Э́то ты.","Я до́ма.","It's me.","هذا أنا."],
  ["…","","Андре́й врач?","Андре́й до́ма?","Где Андре́й?","Па́па врач?","Is Andrey a doctor?","هل أندريه طبيب؟"],
  ["…","","Па́па до́ма?","Ма́ма до́ма?","Па́па врач?","Где па́па?","Is Dad at home?","هل أبي في البيت؟"],
  ["…","","Где кни́га?","Э́то кни́га?","Где ма́ма?","Что э́то?","Where is the book?","أين الكتاب؟"]
 ]},

{id:"ya-form", kind:"grammar", drill:"form",
 en:"Verb endings: я, ты, она, он, мы, вы, они", ar:"نهايات الفعل: я، ты، она، он، мы، вы، они",
 can:{en:"Say who does what: I, you, she, he, we, they live, work, read", ar:"تقول⟦ين|⟧ من يفعل ماذا: أنا، أنتِ، هي، هو، نحن، هم"},
 body:{
  en:`<p>You already know {ви́жу}, {люблю́}, {хочу́}: the “I” form ends in {-у} or {-ю}. Each person has its own ending:</p>
<ul><li>{я зна́ю} · {ты зна́ешь} · {она́ зна́ет} · {он зна́ет}</li><li>{мы зна́ем} · {вы зна́ете} · {они́ зна́ют}</li></ul>
<p>“Not” goes right before the verb: {Я не зна́ю.}</p>`,
  ar:`<p>أنت⟦ِ|⟧ تعرف⟦ين|⟧ {ви́жу} و{люблю́} و{хочу́}: صيغة «أنا» تنتهي بـ {-у} أو {-ю}. ولكل ضمير نهايته:</p>
<ul><li>{я зна́ю} أعرف · {ты зна́ешь} تعرفين / تعرف · {она́ зна́ет} تعرف · {он зна́ет} يعرف</li><li>{мы зна́ем} نعرف · {вы зна́ете} تعرفون · {они́ зна́ют} يعرفون</li></ul>
<p>«لا» تأتي قبل الفعل مباشرة: {Я не зна́ю.} لا أعرف.</p>`},
 parts:[
  {id:"i", en:"The и-family and changing stems", ar:"عائلة и والجذوع المتغيّرة",
   body:{en:`<p>Many verbs use и in their endings: {я говорю́}, {ты говори́шь}, {он говори́т}, {мы говори́м}, {вы говори́те}, {они́ говоря́т}.</p>
<p>Your {ви́жу} and {люблю́} belong here: {ты ви́дишь}, {ты лю́бишь}.</p>
<p>Some verbs change their stem, but the endings stay the same: {жить → живу́, живёшь}; {писа́ть → пишу́, пи́шешь}; {мочь → могу́, мо́жешь}; {идти́ → иду́, идёшь}. Two are irregular: {хочу́, хо́чешь, хоти́м} and {ем, ешь, еди́м}.</p>`,
         ar:`<p>أفعال كثيرة تستخدم и في نهاياتها: {я говорю́}، {ты говори́шь}، {он говори́т}، {мы говори́м}، {вы говори́те}، {они́ говоря́т}.</p>
<p>و{ви́жу} و{люблю́} من هذه العائلة: {ты ви́дишь}، {ты лю́бишь}.</p>
<p>بعض الأفعال يتغيّر جذعها وتبقى النهايات نفسها: {жить → живу́, живёшь}؛ {писа́ть → пишу́, пи́шешь}؛ {мочь → могу́, мо́жешь}؛ {идти́ → иду́, идёшь}. وفعلان شاذّان: {хочу́, хо́чешь, хоти́м} و{ем, ешь, еди́м}.</p>`}},
  {id:"imp", en:"Telling a friend: чита́й, иди́", ar:"الأمر لصديقة أو صديق: чита́й، иди́",
   body:{en:`<p>To tell a friend to do something, take the ты form and drop {-ешь} or {-ишь}:</p>
<ul><li>A vowel is left? Add {-й}: {чита́ешь → чита́й}, {покупа́ешь → покупа́й}, {отдыха́ешь → отдыха́й}, {ду́маешь → ду́май}.</li>
<li>A consonant is left? Add {-и}: {говори́шь → говори́}, {пи́шешь → пиши́}, {идёшь → иди́}, {ждёшь → жди}, {спишь → спи}, {у́чишь → учи́}.</li></ul>
<p>The stress usually sits where the я form has it: {пишу́ → пиши́}, {плачу́ → плати́}. To {вы}, add {-те}: {Чита́йте!} {Иди́те!}</p>
<p>In a game you'll hear it all the time: {Твой ход, ходи́!} {Покупа́й!} {Плати́!}</p>
<p>Arabic builds the command from the present too: <ar>تقرئين ← اقرئي</ar>, <ar>تدفعين ← ادفعي</ar>.</p>`,
         ar:`<p>لتطلب⟦ي|⟧ من صديقة أو صديق أن يفعل شيئًا، ⟦خذي|خذ⟧ صيغة ты واحذف⟦ي|⟧ {-ешь} أو {-ишь}:</p>
<ul><li>بقي حرف علّة؟ ⟦أضيفي|أضف⟧ {-й}: {чита́ешь → чита́й}، {покупа́ешь → покупа́й}، {отдыха́ешь → отдыха́й}، {ду́маешь → ду́май}.</li>
<li>بقي حرف صامت؟ ⟦أضيفي|أضف⟧ {-и}: {говори́шь → говори́}، {пи́шешь → пиши́}، {идёшь → иди́}، {ждёшь → жди}، {спишь → спи}، {у́чишь → учи́}.</li></ul>
<p>النبر عادةً في مكانه في صيغة я: {пишу́ → пиши́}، {плачу́ → плати́}. ومع {вы} ⟦أضيفي|أضف⟧ {-те}: {Чита́йте!} {Иди́те!}</p>
<p>في اللعب ستسمع⟦ين|⟧ه طوال الوقت: {Твой ход, ходи́!} دورك، العب⟦ي|⟧! {Покупа́й!} اشتر⟦ي|⟧! {Плати́!} ادفع⟦ي|⟧!</p>
<p>العربية أيضًا تبني الأمر من المضارع: <ar>تقرئين ← اقرئي</ar>، <ar>تدفعين ← ادفعي</ar>.</p>`}},
  {id:"inf", en:"Verb + verb: хочу́ спать", ar:"فعل + فعل: хочу́ спать",
   body:{en:`<p>After {хочу́}, {могу́}, {люблю́} and {на́до}, the second verb stays in its dictionary form, ending in {-ть}: {Я хочу́ спать.} {Мы мо́жем чита́ть.}</p>`,
         ar:`<p>بعد {хочу́} و{могу́} و{люблю́} و{на́до} يبقى الفعل الثاني في صيغة المصدر المنتهية بـ {-ть}: {Я хочу́ спать.} أريد أن أنام. {Мы мо́жем чита́ть.} نستطيع أن نقرأ.</p>`}}
 ],
 bridge:{
  en:`Arabic marks the person at the front: <ar>أَكتب، تَكتب، يَكتب، نَكتب</ar>. Russian marks it at the end. Both can drop the pronoun: {Люблю́!} like <ar>أحبّ!</ar>`,
  ar:`العربية تضع علامة الفاعل في أول الفعل: <ar>أَكتب، تَكتب، يَكتب، نَكتب</ar>. الروسية تضعها في آخره. وكلتاهما تستطيع حذف الضمير: {Люблю́!} مثل <ar>أحبّ!</ar>`},
 ex:[["Мы живём в Петербу́рге.","We live in St Petersburg.","نسكن في سانت بطرسبرغ."],["Ты говори́шь по-ру́сски?","Do you speak Russian?","هل تتكلّم الروسية؟"],["Я не понима́ю.","I don't understand.","لا أفهم."],["Я хочу́ спать.","I want to sleep.","أريد أن أنام."]],
 items:[
  ["Я … по-ру́сски.","говори́ть","говорю́","говори́т","говори́шь","говори́ть","I speak Russian.","أتكلّم الروسية.","i"],
  ["Я … в Петербу́рге.","жить","живу́","живёт","живёшь","жить","I live in St Petersburg.","أسكن في سانت بطرسبرغ.","i"],
  ["Я … кни́гу.","чита́ть","чита́ю","чита́ет","чита́ешь","чита́ть","I'm reading a book.","أقرأ كتابًا."],
  ["Я не … .","понима́ть","понима́ю","понима́ет","понима́ешь","понима́ть","I don't understand.","لا أفهم."],
  ["Я … , где метро́.","знать","зна́ю","зна́ет","зна́ешь","знать","I know where the metro is.","أعرف أين المترو."],
  ["Я … письмо́.","писа́ть","пишу́","пи́шет","пи́шешь","писа́ть","I'm writing a letter.","أكتب رسالة.","i"],
  ["Я … в о́фисе.","рабо́тать","рабо́таю","рабо́тает","рабо́таешь","рабо́тать","I work in an office.","أعمل في مكتب."],
  ["Я … ко́фе.","пить","пью","пьёт","пьёшь","пить","I drink coffee.","أشرب القهوة.","i"],
  ["Я … домо́й.","идти́","иду́","идёт","идёшь","идти́","I'm going home.","أذهب إلى البيت.","i"],
  ["Я … ма́му.","люби́ть","люблю́","лю́бит","лю́бишь","люби́ть","I love my mum.","أحب أمي.","i"],
  ["Я … дом.","ви́деть","ви́жу","ви́дит","ви́дишь","ви́деть","I see the house.","أرى البيت.","i"],
  ["Я … чай.","хоте́ть","хочу́","хо́чет","хо́чешь","хоте́ть","I want tea.","أريد شايًا.","i"],
  ["Я … на метро́.","е́хать","е́ду","е́дет","е́дешь","е́хать","I'm going by metro.","أذهب بالمترو.","i"],
  ["Мы … в Петербу́рге.","жить","живём","живу́","живёт","живу́т","We live in St Petersburg.","نسكن في سانت بطرسبرغ.","i"],
  ["Ты … по-ру́сски?","говори́ть","говори́шь","говорю́","говори́т","говоря́т","Do you speak Russian?","هل تتكلّم الروسية؟","i"],
  ["Они́ … в о́фисе.","рабо́тать","рабо́тают","рабо́таю","рабо́таешь","рабо́тает","They work in an office.","يعملون في مكتب."],
  ["Она́ не … мя́со.","есть","ест","ем","ешь","едя́т","She doesn't eat meat.","هي لا تأكل اللحم.","i"],
  ["Вы … ко́фе?","хоте́ть","хоти́те","хочу́","хо́чет","хотя́т","Would you like coffee?","هل تريدين قهوة؟","i"],
  ["Я хочу́ … .","спать","спать","сплю","спит","спят","I want to sleep.","أريد أن أنام.","inf"],
  ["Я могу́ … по-ру́сски.","чита́ть","чита́ть","чита́ю","чита́ет","чита́ют","I can read Russian.","أستطيع القراءة بالروسية.","inf"],
  ["Мне на́до … .","рабо́тать","рабо́тать","рабо́таю","рабо́тает","рабо́тают","I need to work.","يجب أن أعمل.","inf"],
  ["Ами́ра, … кни́гу!","чита́ть","чита́й","чита́ешь","чита́ет","чита́ть","Amira, read the book!","أميرة، اقرئي الكتاب!","imp"],
  ["Андре́й, … домо́й!","идти́","иди́","идёшь","идёт","идти́","Andrey, go home!","أندريه، اذهب إلى البيت!","imp"],
  ["Ма́ма, … по-ру́сски!","говори́ть","говори́","говори́шь","говори́т","говори́ть","Mum, speak Russian!","أمي، تكلّمي بالروسية!","imp"],
  ["Ами́ра, … письмо́!","писа́ть","пиши́","пи́шешь","пи́шет","писа́ть","Amira, write a letter!","أميرة، اكتبي رسالة!","imp"],
  ["Андре́й, … , пожа́луйста!","ждать","жди","ждёшь","ждёт","ждать","Andrey, wait, please!","أندريه، انتظر من فضلك!","imp"],
  ["Ма́ма, … до́ма!","отдыха́ть","отдыха́й","отдыха́ешь","отдыха́ет","отдыха́ть","Mum, rest at home!","أمي، ارتاحي في البيت!","imp"],
  ["Ты хо́чешь спать? … !","спать","Спи","Спишь","Спит","Спать","Do you want to sleep? Then sleep!","هل تريدين النوم؟ نامي!","imp"],
  ["Ами́ра, … ру́сский язы́к!","учи́ть","учи́","у́чишь","у́чит","учи́ть","Amira, learn Russian!","أميرة، تعلّمي الروسية!","imp"],
  ["Андре́й, … ! Где ключ?","ду́мать","ду́май","ду́маешь","ду́мает","ду́мать","Andrey, think! Where is the key?","أندريه، فكّر! أين المفتاح؟","imp"],
  ["Здра́вствуйте! … , пожа́луйста!","чита́ть","Чита́йте","Чита́й","Чита́ете","Чита́ть","Hello! Read, please!","مرحبًا! اقرئي من فضلك!","imp"],
  ["Ты хо́чешь дом? … !","покупа́ть","Покупа́й","Покупа́ешь","Покупа́ет","Покупа́ть","You want the house? Buy it!","تريدين البيت؟ اشتريه!","imp"],
  ["Э́то моя́ у́лица. … аре́нду!","плати́ть","Плати́","Пла́тишь","Пла́тит","Плати́ть","This is my street. Pay the rent!","هذا شارعي. ادفعي الإيجار!","imp"]
 ]},

{id:"ty-vy", kind:"grammar", drill:"form",
 en:"ты and вы: a friend, or polite", ar:"ты وвы: للمقرّبين أو للاحترام",
 can:{en:"Talk to a friend and to a stranger the right way", ar:"تخاطب⟦ين|⟧ الصديقة والغريب بالطريقة المناسبة"},
 body:{
  en:`<p>Russian has two “you”. {ты} is for one person you're close to: a friend, family, a child, a cat. {вы} is for everyone else: a stranger, a teacher, a doctor, someone older. {вы} is also “you all”: {Ма́ма, па́па, вы до́ма?}</p>
<ul><li>{Приве́т! Как тебя́ зову́т?} · {Здра́вствуйте! Как вас зову́т?}</li><li>{ты зна́ешь} · {вы зна́ете}, even to one person</li><li>your: {твой}, {твоя́} · {ваш}, {ва́ша}, {ва́ше}, {ва́ши}</li></ul>
<p>Listen for {-те}: {Здра́вствуйте}, {Извини́те}, {Повтори́те} all end in the вы ending. Not sure? Start with {вы}. To switch, ask {Мо́жно на ты?}</p>`,
  ar:`<p>في الروسية «أنت» اثنتان. {ты} لشخص واحد قريب منك: صديقة، أحد أفراد العائلة، طفل، قطة. و{вы} لكل من عداهم: الغريب، المعلّمة، الطبيب، من هو أكبر سنًّا. و{вы} تعني أيضًا «أنتم»: {Ма́ма, па́па, вы до́ма?} أمي، أبي، هل أنتما في البيت؟</p>
<ul><li>{Приве́т! Как тебя́ зову́т?} أهلًا! ما اسمك؟ · {Здра́вствуйте! Как вас зову́т?} مرحبًا! ما اسم حضرتك؟</li><li>{ты зна́ешь} · {вы зна́ете}، حتى لشخص واحد</li><li>«ـك»: {твой}، {твоя́} · {ваш}، {ва́ша}، {ва́ше}، {ва́ши}</li></ul>
<p>انتبه⟦ي|⟧ إلى {-те}: {Здра́вствуйте} و{Извини́те} و{Повтори́те} كلها تنتهي بنهاية вы. لست⟦ِ|⟧ متأكد⟦ة|⟧؟ ⟦ابدئي|ابدأ⟧ بـ{вы}. وللانتقال إلى ты اسأل⟦ي|⟧: {Мо́жно на ты?}</p>`},
 bridge:{
  en:`Like <ar>أنتِ</ar> / <ar>أنتَ</ar> next to <ar>حضرتك</ar>: one word for closeness, one for respect. English had this too: “thou” was for friends, and “you”, once a plural, was the polite one, just like {вы}.`,
  ar:`مثل <ar>أنتِ</ar> / <ar>أنتَ</ar> إلى جانب <ar>حضرتك</ar>: كلمة للقرب وكلمة للاحترام. وكانت الإنجليزية كذلك: thou للأصدقاء، وyou، وكانت للجمع، للاحترام، تمامًا مثل {вы}.`},
 ex:[["Приве́т! Как тебя́ зову́т?","Hi! What's your name?","أهلًا! ما اسمك؟"],["Здра́вствуйте! Как вас зову́т?","Hello! What's your name? (polite)","مرحبًا! ما اسم حضرتك؟"],["Ма́ма, па́па, вы до́ма?","Mum, Dad, are you home?","أمي، أبي، هل أنتما في البيت؟"],["Мо́жно на ты?","Can we say ты to each other?","هل يمكن أن نتخاطب بـ«ты»؟"]],
 items:[
  ["Приве́т! Как … зову́т?","","тебя́","вас","меня́","его́","Hi! What's your name? (to a friend)","أهلًا! ما اسمك؟ (لصديقة)"],
  ["Здра́вствуйте! Как … зову́т?","","вас","тебя́","меня́","её","Hello! What's your name? (polite)","مرحبًا! ما اسم حضرتك؟"],
  ["Здра́вствуйте! Э́то … су́мка?","","ва́ша","твоя́","ваш","твой","Hello! Is this your bag? (polite)","مرحبًا! هل هذه حقيبة حضرتك؟"],
  ["Ами́ра, э́то … су́мка?","","твоя́","ва́ша","твой","ваш","Amira, is this your bag?","أميرة، هل هذه حقيبتك؟"],
  ["Андре́й, э́то … телефо́н?","","твой","ваш","твоя́","ва́ша","Andrey, is this your phone?","أندريه، هل هذا هاتفك؟"],
  ["Здра́вствуйте! Э́то … телефо́н?","","ваш","твой","ва́ша","твоя́","Hello! Is this your phone? (polite)","مرحبًا! هل هذا هاتف حضرتك؟"],
  ["Ма́ма, па́па, … до́ма?","","вы","ты","они́","мы","Mum, Dad, are you home?","أمي، أبي، هل أنتما في البيت؟"],
  ["Ма́ма, … до́ма?","","ты","вы","она́","мы","Mum, are you home?","أمي، هل أنتِ في البيت؟"],
  ["Здра́вствуйте! … говори́те по-англи́йски?","","Вы","Ты","Мы","Они́","Hello! Do you speak English? (polite)","مرحبًا! هل تتكلّم حضرتك الإنجليزية؟"]
 ]},

{id:"idu-edu", kind:"grammar", drill:"form",
 en:"иду́ or е́ду: on foot or riding", ar:"иду́ أم е́ду: مشيًا أم راكبًا",
 can:{en:"Say how you're going: on foot, or by bus, metro, car", ar:"تقول⟦ين|⟧ كيف تذهب⟦ين|⟧: مشيًا، أم بالحافلة أو المترو أو السيارة"},
 body:{
  en:`<p>English “go” covers everything. Russian asks: on foot, or riding something?</p>
<ul><li>On foot, {идти́}: {я иду́}, {ты идёшь}, {она́ идёт}, {мы идём}, {вы идёте}, {они́ иду́т}</li>
<li>Riding a bus, the metro, a car, a bike, a train, {е́хать}: {я е́ду}, {ты е́дешь}, {она́ е́дет}, {мы е́дем}, {вы е́дете}, {они́ е́дут}</li></ul>
<p>{Я иду́ домо́й пешко́м.} {Я е́ду на метро́.} Another city always means riding: {Мы е́дем в Москву́.}</p>`,
  ar:`<p>«go» الإنجليزية تصلح لكل شيء. أما الروسية فتسأل: مشيًا أم راكبًا؟</p>
<ul><li>مشيًا، {идти́}: {я иду́}، {ты идёшь}، {она́ идёт}، {мы идём}، {вы идёте}، {они́ иду́т}</li>
<li>بالحافلة أو المترو أو السيارة أو الدراجة أو القطار، {е́хать}: {я е́ду}، {ты е́дешь}، {она́ е́дет}، {мы е́дем}، {вы е́дете}، {они́ е́дут}</li></ul>
<p>{Я иду́ домо́й пешко́м.} أعود إلى البيت مشيًا. {Я е́ду на метро́.} أذهب بالمترو. والمدينة الأخرى تعني الركوب دائمًا: {Мы е́дем в Москву́.} نذهب إلى موسكو.</p>`},
 bridge:{
  en:`Arabic <ar>راح</ar> and <ar>ذهب</ar>, like English “go”, don't care how you travel. Arabic does have a riding verb, <ar>ركب</ar>: {е́хать} is “go, riding”, and Russian uses it for every trip on wheels.`,
  ar:`<ar>راح</ar> و<ar>ذهب</ar>، مثل go الإنجليزية، لا تهتمّ بطريقة الذهاب. وفي العربية فعل للركوب، <ar>ركب</ar>: {е́хать} هو «ذهب راكبًا»، والروسية تستخدمه لكل رحلة على عجلات.`},
 ex:[["Я иду́ пешко́м.","I'm walking.","أمشي."],["Я е́ду на метро́.","I'm going by metro.","أذهب بالمترو."],["Мы е́дем в Москву́.","We're going to Moscow.","نذهب إلى موسكو."]],
 items:[
  ["Я … на метро́.","","е́ду","иду́","е́дет","идёт","I'm going by metro.","أذهب بالمترو."],
  ["Я … пешко́м.","","иду́","е́ду","идёт","е́дет","I'm walking.","أمشي."],
  ["Мы … в Москву́.","","е́дем","идём","е́дут","иду́т","We're going to Moscow.","نذهب إلى موسكو."],
  ["Ты … домо́й пешко́м?","","идёшь","е́дешь","идёт","е́дет","Are you walking home?","هل تعودين إلى البيت مشيًا؟"],
  ["Ма́ма … на рабо́ту на авто́бусе.","","е́дет","идёт","е́ду","иду́","Mum is going to work by bus.","أمي ذاهبة إلى العمل بالحافلة."],
  ["Они́ … в парк пешко́м.","","иду́т","е́дут","идёт","е́дет","They're walking to the park.","يمشون إلى الحديقة."],
  ["Мы … на такси́.","","е́дем","идём","е́дете","идёте","We're going by taxi.","نذهب بالتاكسي."],
  ["Вы … на рабо́ту пешко́м?","","идёте","е́дете","идём","е́дем","Are you walking to work?","هل تمشين إلى العمل؟"],
  ["Я … в Пари́ж.","","е́ду","иду́","е́дет","идёт","I'm going to Paris.","أذهب إلى باريس."]
 ]},

{id:"v-prep", kind:"grammar", drill:"form",
 en:"в / на + where: the -е ending", ar:"в / на + المكان: النهاية ‎-е",
 can:{en:"Say where you are or where something is", ar:"تقول⟦ين|⟧ أين أنت أو أين يوجد الشيء"},
 body:{
  en:`<p>To say where, use {в} (in) or {на} (on, at) and end the place word in {-е}:</p>
<ul><li>{Москва́ → в Москве́}</li><li>{парк → в па́рке}</li><li>{рабо́та → на рабо́те}</li></ul>
<p>{в} is inside: a city, a room, a shop. {на} is on a surface or at an open place: {на столе́}, {на у́лице}.</p>`,
  ar:`<p>للتعبير عن المكان استخدم⟦ي|⟧ {в} (في) أو {на} (على، عند) واجعل⟦ي|⟧ اسم المكان ينتهي بـ {-е}:</p>
<ul><li>{Москва́ → в Москве́}</li><li>{парк → в па́рке}</li><li>{рабо́та → на рабо́те}</li></ul>
<p>{в} داخل مكان: مدينة، غرفة، متجر. {на} على سطح أو في مكان مفتوح: {на столе́}، {на у́лице}.</p>`},
 parts:[
  {id:"to", en:"Where to: в шко́лу", ar:"إلى أين: в шко́лу",
   body:{en:`<p>With movement ({иду́}, {е́ду}) the same {в} and {на} take the object form: {Я в шко́ле.} (I'm at school.) {Я иду́ в шко́лу.} (I'm going to school.) Masculine places don't change: {Я иду́ в парк.}</p>
<p>Home: {до́ма} (at home), {домо́й} (home, as a direction).</p>`,
         ar:`<p>مع الحركة ({иду́}، {е́ду}) تأخذ {в} و{на} صيغة المفعول به: {Я в шко́ле.} أنا في المدرسة. {Я иду́ в шко́лу.} أذهب إلى المدرسة. والأماكن المذكّرة لا تتغيّر: {Я иду́ в парк.}</p>
<p>البيت: {до́ма} في البيت، {домо́й} إلى البيت.</p>`}},
  {id:"tricky", en:"Where: the tricky ones", ar:"المكان: الحالات الصعبة",
   body:{en:`<ul><li>{-ия} takes {-ии}: {Росси́я → в Росси́и}, {ста́нция → на ста́нции}</li>
<li>Borrowed words in a vowel never change: {в метро́}, {в кафе́}, {в такси́}</li>
<li>A few short words take a stressed {-у́}: {в аэропорту́}, {на мосту́}</li>
<li>Transport you ride takes {на}: {на авто́бусе}, {на метро́}</li></ul>`,
         ar:`<ul><li>{-ия} تصبح {-ии}: {Росси́я → в Росси́и}، {ста́нция → на ста́нции}</li>
<li>الكلمات المستعارة المنتهية بحرف علّة لا تتغيّر: {в метро́}، {в кафе́}، {в такси́}</li>
<li>بعض الكلمات القصيرة تأخذ {-у́} منبورة: {в аэропорту́}، {на мосту́}</li>
<li>وسائل النقل تأخذ {на}: {на авто́бусе}، {на метро́}</li></ul>`}}
 ],
 bridge:{
  en:`Exactly like Arabic: after <ar>في</ar> or <ar>على</ar> the noun changes its ending, <ar>في المدينةِ</ar>. Russian {в} ≈ <ar>في</ar>, {на} ≈ <ar>على</ar>.`,
  ar:`مثل العربية تمامًا: بعد <ar>في</ar> أو <ar>على</ar> تتغيّر نهاية الاسم (المجرور): <ar>في المدينةِ</ar>. الروسية {в} ≈ <ar>في</ar>، و{на} ≈ <ar>على</ar>.`},
 ex:[["Я живу́ в Москве́.","I live in Moscow.","أسكن في موسكو."],["Ма́ма на рабо́те.","Mum is at work.","أمي في العمل."],["Кни́га на столе́.","The book is on the table.","الكتاب على الطاولة."]],
 items:[
  ["Я живу́ … .","Москва́","в Москве́","в Москва́","в Москву́","в Москвы́","I live in Moscow.","أسكن في موسكو."],
  ["Мы … .","парк","в па́рке","в парк","в па́рка","в па́рком","We are in the park.","نحن في الحديقة."],
  ["Ма́ма … .","рабо́та","на рабо́те","на рабо́та","на рабо́ту","на рабо́ты","Mum is at work.","أمي في العمل."],
  ["Я живу́ … .","Петербу́рг","в Петербу́рге","в Петербу́рг","в Петербу́рга","в Петербу́ргом","I live in St Petersburg.","أسكن في سانت بطرسبرغ."],
  ["Он … .","Росси́я","в Росси́и","в Росси́е","в Росси́ю","в Росси́я","He is in Russia.","هو في روسيا.","tricky"],
  ["Кот … .","ко́мната","в ко́мнате","в ко́мната","в ко́мнату","в ко́мнаты","The cat is in the room.","القطّ في الغرفة."],
  ["Я жду … .","ста́нция","на ста́нции","на ста́нцие","на ста́нцию","на ста́нция","I'm waiting at the station.","أنتظر في المحطة.","tricky"],
  ["Брат … .","магази́н","в магази́не","в магази́н","в магази́на","в магази́ну","My brother is in the shop.","أخي في المتجر."],
  ["Мы обе́даем … .","рестора́н","в рестора́не","в рестора́н","в рестора́на","в рестора́ну","We have lunch at the restaurant.","نتغدّى في المطعم."],
  ["Па́па … .","у́лица","на у́лице","на у́лица","на у́лицу","на у́лицы","Dad is outside.","أبي في الخارج."],
  ["Я рабо́таю … .","университе́т","в университе́те","в университе́т","в университе́та","в университе́том","I work at the university.","أعمل في الجامعة."],
  ["Кни́га … .","стол","на столе́","на стол","на стола́","на сто́ле","The book is on the table.","الكتاب على الطاولة."],
  ["Мы … .","метро́","в метро́","в метре́","в метра́","в метру́","We're in the metro.","نحن في المترو.","tricky"],
  ["Сестра́ живёт … .","Пари́ж","в Пари́же","в Пари́ж","в Пари́жа","в Пари́жу","My sister lives in Paris.","أختي تسكن في باريس."],
  ["Мой день рожде́ния … .","май","в ма́е","в май","в ма́я","в ма́ю","My birthday is in May.","عيد ميلادي في مايو."],
  ["Мы е́дем в Москву́ … .","янва́рь","в январе́","в янва́рь","в января́","в январю́","We're going to Moscow in January.","نسافر إلى موسكو في يناير."],
  ["Я е́ду … .","авто́бус","на авто́бусе","на авто́бус","на авто́буса","на авто́бусом","I'm going by bus.","أذهب بالحافلة.","tricky"],
  ["Мы … .","ку́хня","на ку́хне","на ку́хня","на ку́хню","на ку́хни","We're in the kitchen.","نحن في المطبخ."],
  ["Я иду́ … .","шко́ла","в шко́лу","в шко́ле","в шко́ла","в шко́лы","I'm going to school.","أذهب إلى المدرسة.","to"],
  ["Мы е́дем … .","Москва́","в Москву́","в Москве́","в Москва́","в Москвы́","We're going to Moscow.","نسافر إلى موسكو.","to"],
  ["Ма́ма идёт … .","рабо́та","на рабо́ту","на рабо́те","на рабо́та","на рабо́ты","Mum is going to work.","أمي ذاهبة إلى العمل.","to"],
  ["Я иду́ … .","парк","в парк","в па́рке","в па́рка","в па́рку","I'm going to the park.","أذهب إلى الحديقة.","to"],
  ["Я иду́ … .","дом","домо́й","до́ма","до́му","в до́ме","I'm going home.","أذهب إلى البيت.","to"]
 ]},

{id:"acc-masc", kind:"grammar", drill:"form",
 en:"Objects, masculine: alive or not? And me, you, him", ar:"المفعول به المذكّر: حيّ أم لا؟ وضمائر المفعول",
 can:{en:"Say who or what you see, love or want: he-words, and me, you, him", ar:"تقول⟦ين|⟧ من أو ماذا تر⟦ين|ى⟧ أو تحب⟦ين|⟧ أو تريد⟦ين|⟧: الكلمات المذكّرة وضمائر المفعول"},
 body:{
  en:`<p>After {ви́жу}, {люблю́}, {хочу́} the thing is an object. For masculine words ask one question: <b>is it alive?</b></p>
<ul><li>Not alive: no change. {Я ви́жу дом.}</li><li>Alive (people, animals): add {-а}. {Я ви́жу бра́та.} {Я люблю́ кота́.}</li></ul>
<p>Words in {-о} and {-е} don't change either: {Я ви́жу окно́.}</p>`,
  ar:`<p>بعد {ви́жу} و{люблю́} و{хочу́} يكون الشيء مفعولًا به. وفي الكلمات المذكّرة اسأل⟦ي|⟧ سؤالًا واحدًا: <b>هل هو حيّ؟</b></p>
<ul><li>غير حيّ: لا يتغيّر. {Я ви́жу дом.} أرى البيت.</li><li>حيّ (إنسان أو حيوان): ⟦أضيفي|أضف⟧ {-а}. {Я ви́жу бра́та.} أرى أخي. {Я люблю́ кота́.} أحب القط.</li></ul>
<p>والكلمات المنتهية بـ {-о} و{-е} لا تتغيّر أيضًا: {Я ви́жу окно́.}</p>`},
 parts:[
  {id:"pron", en:"Me, you, her, him: меня́, тебя́, её, его́", ar:"ضمائر المفعول: меня́، тебя́، её، его́",
   body:{en:`<p>Pronouns have object forms you learn whole: {меня́} (me), {тебя́} (you), {её} (her), {его́} (him), {нас} (us), {вас} (you), {их} (them).</p>
<p>They usually stand before the verb: {Я тебя́ люблю́.} {Я его́ ви́жу.}</p>`,
         ar:`<p>للضمائر صيغ مفعول تُحفظ كما هي: {меня́} (ني)، {тебя́} (ك)، {её} (ها)، {его́} (ه)، {нас} (نا)، {вас} (كم)، {их} (هم).</p>
<p>وتأتي عادةً قبل الفعل: {Я тебя́ люблю́.} أحبّك. {Я его́ ви́жу.} أراه.</p>`}}
 ],
 bridge:{
  en:`Arabic marks every object with a fatha: <ar>رأيتُ الولدَ</ar>. Russian marks only living masculine objects.`,
  ar:`العربية تنصب كل مفعول به بالفتحة: <ar>رأيتُ الولدَ</ar>. الروسية تعلّم فقط المفعول المذكّر الحيّ.`},
 ex:[["Я ви́жу бра́та.","I see my brother.","أرى أخي."],["Я ви́жу дом.","I see the house.","أرى البيت."],["Я люблю́ кота́.","I love the cat.","أحب القط."]],
 items:[
  ["Я ви́жу … .","брат","бра́та","брат","бра́ту","бра́том","I see my brother.","أرى أخي."],
  ["Я ви́жу … .","дом","дом","до́ма","до́му","до́мом","I see the house.","أرى البيت."],
  ["Я люблю́ … .","кот","кота́","кот","коту́","кото́м","I love the cat.","أحب القط."],
  ["Я хочу́ … .","телефо́н","телефо́н","телефо́на","телефо́ну","телефо́ном","I want a phone.","أريد هاتفًا."],
  ["Я жду … .","друг","дру́га","друг","дру́гу","дру́гом","I'm waiting for my friend.","أنتظر صديقي."],
  ["Я зна́ю … .","учи́тель","учи́теля","учи́тель","учи́телю","учи́телем","I know the teacher.","أعرف المعلّم."],
  ["Я ви́жу … .","авто́бус","авто́бус","авто́буса","авто́бусу","авто́бусом","I see the bus.","أرى الحافلة."],
  ["Я ви́жу … .","сын","сы́на","сын","сы́ну","сы́ном","I see my son.","أرى ابني."],
  ["Я люблю́ … .","муж","му́жа","муж","му́жу","му́жем","I love my husband.","أحب زوجي."],
  ["Я ви́жу … .","го́род","го́род","го́рода","го́роду","го́родом","I see the city.","أرى المدينة."],
  ["Я ви́жу … .","врач","врача́","врач","врачу́","врачо́м","I see the doctor.","أرى الطبيب."],
  ["Я люблю́ … .","Петербу́рг","Петербу́рг","Петербу́рга","Петербу́ргу","Петербу́ргом","I love St Petersburg.","أحب سانت بطرسبرغ."],
  ["Я зна́ю … .","Андре́й","Андре́я","Андре́й","Андре́ю","Андре́ем","I know Andrey.","أعرف أندريه."],
  ["Я ви́жу … .","студе́нт","студе́нта","студе́нт","студе́нту","студе́нтом","I see the student.","أرى الطالب."],
  ["Я люблю́ … .","ко́фе","ко́фе","ко́фа","ко́фу","ко́фом","I love coffee.","أحب القهوة."],
  ["Я ви́жу … .","сосе́д","сосе́да","сосе́д","сосе́ду","сосе́дом","I see the neighbour.","أرى الجار."],
  ["Я … люблю́.","ты","тебя́","ты","тебе́","твой","I love you.","أحبّك.","pron"],
  ["Я … ви́жу.","он","его́","он","ему́","у него́","I see him.","أراه.","pron"],
  ["Ты … зна́ешь?","она́","её","она́","ей","у неё","Do you know her?","هل تعرفها؟","pron"],
  ["Они́ … ждут.","мы","нас","мы","нам","наш","They're waiting for us.","هم ينتظروننا.","pron"],
  ["Как … зову́т?","вы","вас","вы","вам","ваш","What's your name? (polite)","ما اسم حضرتك؟","pron"],
  ["Я … не понима́ю.","они́","их","они́","им","у них","I don't understand them.","لا أفهمهم.","pron"],
  ["… зову́т Ами́ра.","я","Меня́","Я","Мне","Мой","My name is Amira.","اسمي أميرة.","pron"]
 ]},

{id:"acc-fem", kind:"grammar", drill:"form",
 en:"Objects, feminine: -а → -у, -я → -ю", ar:"المفعول به المؤنث: ‎-а ← ‎-у، ‎-я ← ‎-ю",
 can:{en:"Say who or what you see, love or want (she-words)", ar:"تقول⟦ين|⟧ من أو ماذا تر⟦ين|ى⟧ أو تحب⟦ين|⟧ أو تريد⟦ين|⟧ (الكلمات المؤنثة)"},
 body:{
  en:`<p>Here alive or not doesn't matter. A word ending in {-а} or {-я} changes it when it is the object:</p>
<ul><li>{-а → -у}: {Я люблю́ ма́му.} {Я хочу́ пи́ццу.}</li><li>{-я → -ю}: {Я ви́жу ста́нцию.}</li></ul>`,
  ar:`<p>هنا لا يهمّ إن كان حيًّا أم لا. الكلمة المنتهية بـ {-а} أو {-я} تتغيّر عندما تكون مفعولًا به:</p>
<ul><li>{-а → -у}: {Я люблю́ ма́му.} أحب أمي. {Я хочу́ пи́ццу.} أريد بيتزا.</li><li>{-я → -ю}: {Я ви́жу ста́нцию.} أرى المحطة.</li></ul>`},
 parts:[
  {id:"days", en:"On which day: в сре́ду", ar:"في أي يوم: в сре́ду",
   body:{en:`<p>The same form answers “on which day”: {в сре́ду}, {в пя́тницу}, {в суббо́ту}. Masculine days don't change: {в понеде́льник}. Before вт you say {во}: {во вто́рник}.</p>`,
         ar:`<p>الصيغة نفسها تجيب عن «في أي يوم»: {в сре́ду}، {в пя́тницу}، {в суббо́ту}. والأيام المذكّرة لا تتغيّر: {в понеде́льник}. وقبل вт نقول {во}: {во вто́рник}.</p>`}},
  {id:"tricky", en:"Objects: the tricky ones", ar:"المفعول به: الحالات الصعبة",
   body:{en:`<ul><li>Men's words in -а change too: {Я люблю́ па́пу.}</li><li>Words in {-ь} don't change: {Я люблю́ дочь.}</li><li>In a few short words the stress moves: {вода́ → во́ду}, {рука́ → ру́ку}.</li></ul>`,
         ar:`<ul><li>الكلمات المذكّرة المنتهية بـ -а تتغيّر أيضًا: {Я люблю́ па́пу.}</li><li>الكلمات المنتهية بـ {-ь} لا تتغيّر: {Я люблю́ дочь.}</li><li>في بعض الكلمات القصيرة يتحرّك النبر: {вода́ → во́ду}، {рука́ → ру́ку}.</li></ul>`}}
 ],
 bridge:{
  en:`Think of the Arabic object fatha again: Russian {-у} is its feminine twin.`,
  ar:`تذكّر⟦ي|⟧ فتحة المفعول به: {-у} هي نظيرتها في المؤنث.`},
 ex:[["Я люблю́ ма́му.","I love my mum.","أحب أمي."],["Я хочу́ во́ду.","I want water.","أريد ماءً."],["Я рабо́таю в сре́ду.","I work on Wednesday.","أعمل يوم الأربعاء."]],
 items:[
  ["Я люблю́ … .","ма́ма","ма́му","ма́ма","ма́ме","ма́мой","I love my mum.","أحب أمي."],
  ["Я ви́жу … .","сестра́","сестру́","сестра́","сестре́","сестро́й","I see my sister.","أرى أختي."],
  ["Я хочу́ … .","вода́","во́ду","вода́","воде́","водо́й","I want water.","أريد ماءً.","tricky"],
  ["Я чита́ю … .","кни́га","кни́гу","кни́га","кни́ге","кни́гой","I'm reading a book.","أقرأ كتابًا."],
  ["Я ви́жу … .","ста́нция","ста́нцию","ста́нция","ста́нции","ста́нцией","I see the station.","أرى المحطة."],
  ["Я зна́ю … .","Мари́я","Мари́ю","Мари́я","Мари́и","Мари́ей","I know Maria.","أعرف ماريا."],
  ["Я люблю́ … .","па́па","па́пу","па́па","па́пе","па́пой","I love my dad.","أحب أبي.","tricky"],
  ["Я хочу́ … .","пи́цца","пи́ццу","пи́цца","пи́цце","пи́ццей","I want pizza.","أريد بيتزا."],
  ["Я ви́жу … .","маши́на","маши́ну","маши́на","маши́не","маши́ной","I see the car.","أرى السيارة."],
  ["Я люблю́ … .","му́зыка","му́зыку","му́зыка","му́зыке","му́зыкой","I love music.","أحب الموسيقى."],
  ["Я люблю́ … .","дочь","дочь","до́чу","до́чери","до́черью","I love my daughter.","أحب ابنتي.","tricky"],
  ["Я зна́ю … .","Москва́","Москву́","Москва́","Москве́","Москво́й","I know Moscow.","أعرف موسكو."],
  ["Я рабо́таю в … .","среда́","сре́ду","среда́","среде́","средо́й","I work on Wednesday.","أعمل يوم الأربعاء.","days"],
  ["Мы отдыха́ем в … .","суббо́та","суббо́ту","суббо́та","суббо́те","суббо́той","We rest on Saturday.","نرتاح يوم السبت.","days"],
  ["Я ви́жу … .","окно́","окно́","окну́","окна́","окне́","I see the window.","أرى النافذة."]
 ]},

{id:"moy-tvoy", kind:"grammar", drill:"form",
 en:"моя́ / мой: she, he, it or many?", ar:"моя́ / мой: مؤنث أم مذكّر أم محايد أم جمع؟",
 can:{en:"Say my and your with the right ending", ar:"تقول⟦ين|⟧ «لي» و«لك» بالنهاية الصحيحة"},
 body:{
  en:`<p>“My” changes to match the thing. Look at its last letter:</p>
<ul><li>{-а} or {-я} → {моя́}: {моя́ кни́га}</li><li>consonant → {мой}: {мой телефо́н}</li><li>{-о} or {-е} → {моё}: {моё окно́}</li><li>many → {мои́}: {мои́ ключи́}</li></ul>
<p>“Your”, to a friend, works the same: {твой}, {твоя́}, {твоё}, {твои́}.</p>`,
  ar:`<p>«لي» تتغيّر لتطابق الشيء. انظر⟦ي|⟧ إلى حرفه الأخير:</p>
<ul><li>{-а} أو {-я} ← {моя́}: {моя́ кни́га} كتابي</li><li>حرف ساكن ← {мой}: {мой телефо́н} هاتفي</li><li>{-о} أو {-е} ← {моё}: {моё окно́} نافذتي</li><li>جمع ← {мои́}: {мои́ ключи́} مفاتيحي</li></ul>
<p>و«لكِ / لكَ» للصديقة أو الصديق بالطريقة نفسها: {твой}، {твоя́}، {твоё}، {твои́}.</p>`},
 parts:[
  {id:"adj", en:"Describing words: но́вый / но́вая", ar:"الصفات: но́вый / но́вая",
   body:{en:`<p>Describing words take the same four endings as {мой}: {но́вый телефо́н}, {но́вая кни́га}, {но́вое окно́}, {но́вые ключи́}.</p>
<p>They can also come after, with no “is”: {Кни́га но́вая.} (The book is new.)</p>`,
         ar:`<p>الصفات تأخذ النهايات الأربع نفسها مثل {мой}: {но́вый телефо́н}، {но́вая кни́га}، {но́вое окно́}، {но́вые ключи́}.</p>
<p>ويمكن أن تأتي بعد الاسم بلا «يكون»: {Кни́га но́вая.} الكتاب جديد.</p>`}},
  {id:"this", en:"This, her, his: э́тот, её, его́", ar:"هذا، لها، له: э́тот، её، его́",
   body:{en:`<p>“This” follows the same pattern: {э́тот го́род}, {э́та у́лица}, {э́то окно́}, {э́ти лю́ди}.</p>
<p>“Her, his, their” never change: {её брат}, {его́ кни́га}, {их дом}.</p>`,
         ar:`<p>«هذا» يتبع النمط نفسه: {э́тот го́род}، {э́та у́лица}، {э́то окно́}، {э́ти лю́ди}.</p>
<p>«لها، له، لهم» لا تتغيّر أبدًا: {её брат} أخوها، {его́ кни́га} كتابه، {их дом} بيتهم.</p>`}},
  {id:"pl", en:"Many: -ы, -и", ar:"الجمع: -ы، -и",
   body:{en:`<p>For many, most words add {-ы}: {биле́т → биле́ты}, {ма́ма → ма́мы}. After к, г, х, ж, ш, ч, щ it is {-и}: {кни́га → кни́ги}, {ключ → ключи́}. Words in {-ь} and {-я} also take {-и}: {дверь → две́ри}, {неде́ля → неде́ли}.</p>
<p>“It” words in {-о} take {-а}: {окно́ → о́кна}, {письмо́ → пи́сьма}.</p>
<p>And “my” for many is {мои́}: {мои́ ключи́}, {мои́ кни́ги}.</p>`,
         ar:`<p>في الجمع تضيف معظم الكلمات {-ы}: {биле́т → биле́ты}، {ма́ма → ма́мы}. وبعد к وг وх وж وш وч وщ تكون {-и}: {кни́га → кни́ги}، {ключ → ключи́}. والكلمات المنتهية بـ {-ь} و{-я} تأخذ {-и} أيضًا: {дверь → две́ри}، {неде́ля → неде́ли}.</p>
<p>والكلمات المحايدة المنتهية بـ {-о} تأخذ {-а}: {окно́ → о́кна}، {письмо́ → пи́сьма}.</p>
<p>و«لي» للجمع هي {мои́}: {мои́ ключи́}، {мои́ кни́ги}.</p>`}},
  {id:"tricky", en:"Gender: the tricky ones", ar:"الجنس: الحالات الصعبة",
   body:{en:`<p>A few words break the ending rule:</p>
<ul><li>{-ь} can be either: {моя́ дочь}, {мой день}</li><li>men's words in -а are “he”: {мой па́па}, {мой де́душка}</li><li>{ко́фе} is “he”: {мой ко́фе}</li><li>{и́мя} and {вре́мя} are “it”: {моё и́мя}</li></ul>
<p>To a stranger, or to several people, “your” is {ваш}, {ва́ша}, {ва́ше}, {ва́ши}.</p>
`,
         ar:`<p>بعض الكلمات تخالف قاعدة النهاية:</p>
<ul><li>{-ь} قد تكون مذكّرة أو مؤنثة: {моя́ дочь}، {мой день}</li><li>الكلمات المذكّرة المنتهية بـ -а مذكّرة: {мой па́па}، {мой де́душка}</li><li>{ко́фе} مذكّرة: {мой ко́фе}</li><li>{и́мя} و{вре́мя} محايدتان: {моё и́мя}</li></ul>
<p>للغريب أو للجماعة تكون «لك» {ваш}، {ва́ша}، {ва́ше}، {ва́ши}.</p>
`}}
 ],
 bridge:{
  en:`Russian -а works like Arabic <ar>ة</ar>: <ar>كتاب</ar> / <ar>سيارة</ar> feel like {телефо́н} / {маши́на}. The new thing is a third gender, “it”.`,
  ar:`الـ -а الروسية مثل <ar>ة</ar>: <ar>كتاب</ar> / <ar>سيارة</ar> مثل {телефо́н} / {маши́на}. الجديد هو الجنس الثالث: المحايد.`},
 ex:[["Э́то мой телефо́н.","This is my phone.","هذا هاتفي."],["Э́то твоя́ кни́га?","Is this your book?","هل هذا كتابك؟"],["Где моё окно́?","Where is my window?","أين نافذتي؟"]],
 items:[
  ["Э́то … телефо́н.","","мой","моя́","моё","мои́","This is my phone.","هذا هاتفي."],
  ["Э́то … кни́га.","","моя́","мой","моё","мои́","This is my book.","هذا كتابي."],
  ["Э́то … окно́.","","моё","мой","моя́","мои́","This is my window.","هذه نافذتي."],
  ["Э́то … па́па.","","мой","моя́","моё","мои́","This is my dad.","هذا أبي."],
  ["Э́то … ко́фе.","","мой","моя́","моё","мои́","This is my coffee.","هذه قهوتي."],
  ["Э́то … дочь.","","моя́","мой","моё","мои́","This is my daughter.","هذه ابنتي."],
  ["Где … ключи́?","","мои́","мой","моя́","моё","Where are my keys?","أين مفاتيحي؟"],
  ["Э́то … и́мя.","","моё","мой","моя́","мои́","This is my name.","هذا اسمي."],
  ["Э́то … маши́на?","","твоя́","твой","твоё","твои́","Is this your car?","هل هذه سيارتك؟"],
  ["Где … брат?","","твой","твоя́","твоё","твои́","Where is your brother?","أين أخوك؟"],
  ["… сестра́ до́ма?","","Твоя́","Твой","Твоё","Твои́","Is your sister at home?","هل أختك في البيت؟"],
  ["Э́то … письмо́?","","твоё","твой","твоя́","твои́","Is this your letter?","هل هذه رسالتك؟"],
  ["… де́ти до́ма?","","Твои́","Твой","Твоя́","Твоё","Are your children at home?","هل أطفالك في البيت؟"],
  ["Э́то … ко́мната.","","моя́","мой","моё","мои́","This is my room.","هذه غرفتي."],
  ["Как … день?","","твой","твоя́","твоё","твои́","How is your day?","كيف يومك؟"],
  ["Э́то … кни́га.","но́вый","но́вая","но́вый","но́вое","но́вые","This is a new book.","هذا كتاب جديد.","adj"],
  ["… го́род о́чень краси́вый.","э́тот","Э́тот","Э́та","Э́то","Э́ти","This city is very beautiful.","هذه المدينة جميلة جدًّا.","this"],
  ["Твои́ глаза́ … .","краси́вый","краси́вые","краси́вый","краси́вая","краси́вое","Your eyes are beautiful.","عيناك جميلتان.","adj"],
  ["Э́то … информа́ция.","интере́сный","интере́сная","интере́сный","интере́сное","интере́сные","This is interesting information.","هذه معلومات مثيرة للاهتمام.","adj"],
  ["Кварти́ра … .","ма́ленький","ма́ленькая","ма́ленький","ма́ленькое","ма́ленькие","The flat is small.","الشقة صغيرة.","adj"]
 ]},

{id:"nravitsya", kind:"grammar", drill:"form",
 en:"мне нра́вится: “it pleases me”", ar:"мне нра́вится: «يعجبني»",
 can:{en:"Say what you and others like", ar:"تقول⟦ين|⟧ ما يعجبك ويعجب الآخرين"},
 body:{
  en:`<p>Russian says “it pleases me”: {Мне нра́вится Москва́.} The thing you like is the subject.</p>
<p>The person: {мне} (me), {тебе́} (you), {ей} (her), {ему́} (him), {нам} (us), {вам} (you), {им} (them). Many things: {нра́вятся}: {Мне нра́вятся цветы́.}</p>`,
  ar:`<p>الروسية تقول «يُعجبني»: {Мне нра́вится Москва́.} تعجبني موسكو. الشيء الذي يعجبك هو الفاعل.</p>
<p>الشخص: {мне} لي، {тебе́} لك، {ей} لها، {ему́} له، {нам} لنا، {вам} لكم، {им} لهم. وللأشياء الكثيرة: {нра́вятся}: {Мне нра́вятся цветы́.}</p>`},
 parts:[
  {id:"state", en:"Мне хо́лодно: how I feel", ar:"Мне хо́лодно: كيف أشعر",
   body:{en:`<p>The same “to me” works with state words: {Мне хо́лодно.} (I'm cold.) {Мне бо́льно.} (It hurts.) {Мне на́до рабо́тать.} (I need to work.) For someone else: {Ма́ме тепло́.}</p>
<p>Many state words are a describing word with {-о}: {хо́лодно}, {интере́сно}, {пло́хо}, {хорошо́}.</p>`,
         ar:`<p>و«لي» نفسها مع كلمات الحال: {Мне хо́лодно.} أشعر بالبرد. {Мне бо́льно.} يؤلمني. {Мне на́до рабо́тать.} يجب أن أعمل. ولشخص آخر: {Ма́ме тепло́.}</p>
<p>كثير من كلمات الحال صفة تنتهي بـ {-о}: {хо́лодно}، {интере́сно}، {пло́хо}، {хорошо́}.</p>`}}
 ],
 bridge:{
  en:`This is <ar>يعجبني</ar> word for word: <ar>يعجبني الكتاب</ar>, the book is the subject and “me” is attached. English has the same shape only in “it appeals to me”.`,
  ar:`هذه <ar>يعجبني</ar> حرفيًا: <ar>يعجبني الكتاب</ar>، الكتاب فاعل و«ني» مفعول. نفس البنية تمامًا.`},
 ex:[["Мне нра́вится Москва́.","I like Moscow.","تعجبني موسكو."],["Тебе́ нра́вится чай?","Do you like tea?","هل يعجبك الشاي؟"],["Ей нра́вятся цветы́.","She likes flowers.","تعجبها الأزهار."]],
 items:[
  ["… нра́вится Москва́.","","Мне","Я","Меня́","Мой","I like Moscow.","تعجبني موسكو."],
  ["Тебе́ … э́тот суп?","","нра́вится","нра́вятся","нра́вишься","нра́влюсь","Do you like this soup?","هل يعجبك هذا الحساء؟"],
  ["Мне … цветы́.","","нра́вятся","нра́вится","нра́виться","нра́вишься","I like flowers.","تعجبني الأزهار."],
  ["… нра́вится му́зыка.","","Ему́","Он","Его́","У него́","He likes music.","تعجبه الموسيقى."],
  ["… нра́вится Петербу́рг.","","Ей","Она́","Её","У неё","She likes St Petersburg.","تعجبها سانت بطرسبرغ."],
  ["… нра́вится чай.","","Нам","Мы","Нас","Наш","We like tea.","يعجبنا الشاي."],
  ["… нра́вится ко́фе?","","Тебе́","Ты","Тебя́","Твой","Do you like coffee?","هل تعجبك القهوة؟"],
  ["… нра́вится чита́ть.","ма́ма","Ма́ме","Ма́ма","Ма́му","Ма́мы","Mum likes reading.","أمي تحب القراءة."],
  ["Мне нра́вятся … .","","твои́ глаза́","твой глаз","твоя́ глаза́","твоё глаза́","I like your eyes.","تعجبني عيناك."],
  ["… хо́лодно.","я","Мне","Я","Меня́","Мой","I'm cold.","أشعر بالبرد.","state"],
  ["… бо́льно?","ты","Тебе́","Ты","Тебя́","Твой","Does it hurt?","هل يؤلمك؟","state"],
  ["… на́до рабо́тать.","брат","Бра́ту","Брат","Бра́та","Бра́том","My brother needs to work.","يجب أن يعمل أخي.","state"]
 ]},

{id:"u-menya", kind:"grammar", drill:"form",
 en:"у меня́ есть: “at me is”", ar:"у меня́ есть: «عندي»",
 can:{en:"Say what you and others have, and don't have", ar:"تقول⟦ين|⟧ ما عندك وعند الآخرين، وما ليس عندك"},
 body:{
  en:`<p>Russian says “at me is”: {У меня́ есть брат.} (I have a brother.)</p>
<p>{у меня́} · {у тебя́} · {у неё} · {у него́} · {у нас} · {у вас} · {у них}</p>`,
  ar:`<p>الروسية تقول «عندي يوجد»: {У меня́ есть брат.} عندي أخ.</p>
<p>{у меня́} عندي · {у тебя́} عندك · {у неё} عندها · {у него́} عنده · {у нас} عندنا · {у вас} عندكم · {у них} عندهم</p>`},
 parts:[
  {id:"net", en:"Not having, and у ма́мы", ar:"النفي، وу ма́мы",
   body:{en:`<p>Not having: {У меня́ нет вре́мени.} After {нет} the thing takes the “of” form: {вре́мя → вре́мени}, {маши́на → маши́ны}.</p>
<p>The same form for a person: {у ма́мы}, {у бра́та}. And for what hurts: {У меня́ боли́т голова́.}</p>`,
         ar:`<p>النفي: {У меня́ нет вре́мени.} ليس عندي وقت. بعد {нет} تأخذ الكلمة صيغة الإضافة: {вре́мя → вре́мени}، {маши́на → маши́ны}.</p>
<p>والصيغة نفسها للشخص: {у ма́мы} عند أمي، {у бра́та} عند أخي. وللألم: {У меня́ боли́т голова́.} رأسي يؤلمني.</p>`}},
  {id:"of", en:"без, для, по́сле: the same ending", ar:"без وдля وпо́сле: النهاية نفسها",
   body:{en:`<p>Three little words take the same “of” form as {нет}:</p>
<ul><li>{без}, without: {са́хар → без са́хара}</li><li>{для}, for: {ма́ма → для ма́мы}</li><li>{по́сле}, after: {рабо́та → по́сле рабо́ты}</li></ul>
<p>With people: {для меня́}, {для тебя́}, the same words as in {у меня́}, {у тебя́}.</p>`,
         ar:`<p>ثلاث كلمات صغيرة تأخذ صيغة الإضافة نفسها التي بعد {нет}:</p>
<ul><li>{без} بدون: {са́хар → без са́хара}</li><li>{для} من أجل: {ма́ма → для ма́мы}</li><li>{по́сле} بعد: {рабо́та → по́сле рабо́ты}</li></ul>
<p>ومع الضمائر: {для меня́} لي، {для тебя́} لك، بالكلمات نفسها كما في {у меня́} و{у тебя́}.</p>`}}
 ],
 bridge:{
  en:`Word for word this is <ar>عندي سيارة</ar>: “at me, a car”. Same logic, same order. {нет} works like <ar>ليس عندي</ar>. English “I have” is the odd one out.`,
  ar:`هذه حرفيًا <ar>عندي سيارة</ar>. المنطق نفسه والترتيب نفسه. و{нет} مثل <ar>ليس عندي</ar>.`},
 ex:[["У меня́ есть брат.","I have a brother.","عندي أخ."],["У тебя́ есть ко́шка?","Do you have a cat?","هل عندك قطة؟"],["У меня́ нет вре́мени.","I don't have time.","ليس عندي وقت."]],
 items:[
  ["… есть брат.","","У меня́","Мне","Я","У мой","I have a brother.","عندي أخ."],
  ["… есть ко́шка?","","У тебя́","У ты","Тебе́","У твой","Do you have a cat?","هل عندك قطة؟"],
  ["… есть маши́на.","","У него́","У он","Ему́","У его́","He has a car.","عنده سيارة."],
  ["… есть сестра́.","","У неё","У она́","Ей","У её","She has a sister.","عندها أخت."],
  ["… есть вре́мя.","","У нас","У мы","Нам","У наш","We have time.","عندنا وقت."],
  ["У меня́ … вре́мени.","","нет","не","есть","да","I don't have time.","ليس عندي وقت.","net"],
  ["У … есть кот.","ма́ма","ма́мы","ма́ма","ма́му","ма́ме","Mum has a cat.","عند أمي قطّ.","net"],
  ["У … есть маши́на.","брат","бра́та","брат","бра́ту","бра́те","My brother has a car.","عند أخي سيارة.","net"],
  ["У меня́ … голова́.","","боли́т","боли́","боля́т","боле́ть","I have a headache.","رأسي يؤلمني.","net"],
  ["Чай без … , пожа́луйста.","са́хар","са́хара","са́хар","са́хару","са́харом","Tea without sugar, please.","شاي بدون سكّر من فضلك.","of"],
  ["Э́то для … .","ма́ма","ма́мы","ма́ма","ма́му","ма́ме","This is for Mum.","هذا لأمي.","of"],
  ["По́сле … я иду́ домо́й.","рабо́та","рабо́ты","рабо́та","рабо́ту","рабо́те","After work I go home.","بعد العمل أذهب إلى البيت.","of"],
  ["Э́то для … .","","тебя́","ты","тебе́","твоя́","This is for you.","هذا ⟦لكِ|لك⟧.","of"]
 ]},

{id:"numbers", kind:"grammar", drill:"form",
 en:"1, 2–4, 5+: the number picks the ending", ar:"1، 2–4، 5+: العدد يختار النهاية",
 can:{en:"Say prices, times and ages correctly", ar:"تقول⟦ين|⟧ الأسعار والأوقات والأعمار بشكل صحيح"},
 body:{
  en:`<p>The number decides the noun's ending:</p>
<ul><li><b>1</b>: plain form. {оди́н рубль}</li><li><b>2, 3, 4</b>: {два рубля́}, {три часа́}</li><li><b>5 and up</b>: {пять рубле́й}, {шесть часо́в}</li></ul>
<p>One and two agree with the noun: {одна́ мину́та}, {две мину́ты}.</p>`,
  ar:`<p>العدد يحدّد نهاية الاسم:</p>
<ul><li><b>1</b>: الشكل الأصلي. {оди́н рубль}</li><li><b>2، 3، 4</b>: {два рубля́}، {три часа́}</li><li><b>5 فما فوق</b>: {пять рубле́й}، {шесть часо́в}</li></ul>
<p>الواحد والاثنان يطابقان الاسم: {одна́ мину́та}، {две мину́ты}.</p>`},
 parts:[
  {id:"age", en:"Ages, and мно́го / ма́ло", ar:"العمر، وмно́го / ма́ло",
   body:{en:`<p>Ages: {Мне два́дцать оди́н год.} {Мне два́дцать два го́да.} {Мне три́дцать лет.} The person is “to whom”: {мне}, {ему́}, {ма́ме}.</p>
<p>{мно́го} and {ма́ло} work like 5+: {мно́го тури́стов}. 11 to 14 always count as 5+: {оди́ннадцать рубле́й}.</p>`,
         ar:`<p>العمر: {Мне два́дцать оди́н год.} {Мне два́дцать два го́да.} {Мне три́дцать лет.} والشخص في صيغة «لِمن»: {мне}، {ему́}، {ма́ме}.</p>
<p>{мно́го} و{ма́ло} تعملان مثل 5+: {мно́го тури́стов}. ومن 11 إلى 14 تُعامل مثل 5+: {оди́ннадцать рубле́й}.</p>`}}
 ],
 bridge:{
  en:`You grew up with this: <ar>روبلان</ar>, <ar>ثلاثة كتب</ar> but <ar>أحد عشر كتابًا</ar>. Arabic numbers change the noun too. Russian just draws the lines at 2 and 5.`,
  ar:`أنت⟦ِ|⟧ معتاد⟦ة|⟧ على هذا: <ar>روبلان</ar>، <ar>ثلاثة كتب</ar> لكن <ar>أحد عشر كتابًا</ar>. الأعداد العربية تغيّر الاسم أيضًا، والروسية ترسم الحدود عند 2 و5.`},
 ex:[["оди́н рубль","one rouble","روبل واحد"],["два рубля́","two roubles","روبلان"],["пять рубле́й","five roubles","خمسة روبلات"]],
 items:[
  ["Оди́н … .","рубль","рубль","рубля́","рубле́й","рублю́","one rouble","روبل واحد"],
  ["Два … .","рубль","рубля́","рубль","рубле́й","рублём","two roubles","روبلان"],
  ["Пять … .","рубль","рубле́й","рубль","рубля́","рублю́","five roubles","خمسة روبلات"],
  ["Три … .","час","часа́","час","часо́в","ча́су","three hours","ثلاث ساعات"],
  ["Шесть … .","час","часо́в","час","часа́","ча́су","six hours","ست ساعات"],
  ["Мне два́дцать оди́н … .","год","год","го́да","лет","го́ду","I'm twenty-one.","عمري واحد وعشرون عامًا.","age"],
  ["Мне три́дцать … .","год","лет","год","го́да","годо́в","I'm thirty.","عمري ثلاثون عامًا.","age"],
  ["Мне два́дцать два … .","год","го́да","год","лет","го́ду","I'm twenty-two.","عمري اثنان وعشرون عامًا.","age"],
  ["Четы́ре … .","брат","бра́та","брат","бра́тьев","бра́ту","four brothers","أربعة إخوة"],
  ["Де́сять … .","мину́та","мину́т","мину́та","мину́ты","мину́ту","ten minutes","عشر دقائق"],
  ["Две … .","мину́та","мину́ты","мину́та","мину́т","мину́ту","two minutes","دقيقتان"],
  ["Оди́ннадцать … .","рубль","рубле́й","рубль","рубля́","рублю́","eleven roubles","أحد عشر روبلًا","age"]
 ]},

{id:"chunks", kind:"grammar", drill:"form",
 en:"Chunks to learn whole", ar:"تعابير تُحفظ كاملة",
 can:{en:"Use everyday expressions before you know all their grammar", ar:"تستخدم⟦ين|⟧ تعابير يومية قبل أن تعرف⟦ي|⟧ كل قواعدها"},
 body:{
  en:`<p>Some everyday expressions use grammar you'll meet later. Learn them whole for now:</p>
<ul><li>{Как дела́?} How are you? · {О́чень прия́тно.} Nice to meet you.</li>
<li>{Меня́ зову́т…} My name is… · {Как тебя́ зову́т?}</li>
<li>{по-ру́сски}, {по-англи́йски}, {по-ара́бски}: in Russian, English, Arabic</li>
<li>{до́ма} at home · {домо́й} (to) home</li>
<li>{Извини́те} · {Повтори́те, пожа́луйста} · {До свида́ния} · {До за́втра}</li></ul>`,
  ar:`<p>بعض التعابير اليومية تستخدم قواعد ستتعلّم⟦ين|⟧ها لاحقًا. احفظ⟦ي|⟧ها كما هي الآن:</p>
<ul><li>{Как дела́?} كيف حالك؟ · {О́чень прия́тно.} تشرّفنا.</li>
<li>{Меня́ зову́т…} اسمي… · {Как тебя́ зову́т?} ما اسمك؟</li>
<li>{по-ру́сски}، {по-англи́йски}، {по-ара́бски}: بالروسية، بالإنجليزية، بالعربية</li>
<li>{до́ма} في البيت · {домо́й} إلى البيت</li>
<li>{Извини́те} · {Повтори́те, пожа́луйста} · {До свида́ния} · {До за́втра}</li></ul>`},
 parts:[
  {id:"more", en:"More chunks: in the café, the shop, the day", ar:"تعابير أخرى: في المقهى والمتجر وخلال اليوم",
   body:{en:`<ul><li>{с молоко́м} with milk · {Мо́жно ка́ртой?} Can I pay by card? · {Счёт, пожа́луйста.}</li>
<li>{Ско́лько сто́ит?} How much? · {Кото́рый час?} What time is it? · {в час} at one o'clock</li>
<li>{Кем вы рабо́таете?} What do you do? · {день рожде́ния} birthday · {к врачу́} to the doctor's</li>
<li>When: {у́тром}, {днём}, {ве́чером}, {но́чью}; {зимо́й}, {весно́й}, {ле́том}, {о́сенью}</li></ul>`,
         ar:`<ul><li>{с молоко́м} بالحليب · {Мо́жно ка́ртой?} هل يمكن الدفع بالبطاقة؟ · {Счёт, пожа́луйста.} الحساب من فضلك.</li>
<li>{Ско́лько сто́ит?} بكم؟ · {Кото́рый час?} كم الساعة؟ · {в час} في الواحدة</li>
<li>{Кем вы рабо́таете?} ما عملك؟ · {день рожде́ния} عيد الميلاد · {к врачу́} إلى الطبيب</li>
<li>متى: {у́тром} صباحًا، {днём} نهارًا، {ве́чером} مساءً، {но́чью} ليلًا؛ {зимо́й} شتاءً، {весно́й} ربيعًا، {ле́том} صيفًا، {о́сенью} خريفًا</li></ul>`}}
 ],
 bridge:{
  en:`Arabic has its own fixed pieces nobody analyses while speaking: <ar>صباح الخير</ar>, <ar>إن شاء الله</ar>, <ar>تشرّفنا</ar>. Treat these the same way.`,
  ar:`في العربية تعابير ثابتة لا يحلّلها أحد أثناء الكلام: <ar>صباح الخير</ar>، <ar>إن شاء الله</ar>، <ar>تشرّفنا</ar>. تعامل⟦ي|⟧ مع هذه بالطريقة نفسها.`},
 ex:[["Я иду́ домо́й.","I'm going home.","أذهب إلى البيت."],["Ко́фе с молоко́м, пожа́луйста.","Coffee with milk, please.","قهوة بالحليب من فضلك."],["Ве́чером я чита́ю.","In the evening I read.","في المساء أقرأ."]],
 items:[
  ["Я говорю́ … .","","по-ру́сски","ру́сский","по-ру́сский","ру́сски","I speak Russian.","أتكلّم الروسية."],
  ["Я иду́ … .","","домо́й","до́ма","дом","в до́ма","I'm going home.","أذهب إلى البيت."],
  ["… зову́т Ами́ра.","","Меня́","Мне","Я","Мой","My name is Amira.","اسمي أميرة."],
  ["Ко́фе … , пожа́луйста.","","с молоко́м","с молоко́","с молока́","с молоку́","Coffee with milk, please.","قهوة بالحليب من فضلك.","more"],
  ["Мо́жно … ?","","ка́ртой","ка́рта","ка́рту","ка́рте","Can I pay by card?","هل يمكن الدفع بالبطاقة؟","more"],
  ["Я рабо́таю … .","","ве́чером","ве́чер","ве́чера","ве́чере","I work in the evening.","أعمل في المساء.","more"],
  ["… хо́лодно.","","Зимо́й","Зима́","Зиму́","Зиме́","It's cold in winter.","الجو بارد في الشتاء.","more"],
  ["Мы отдыха́ем … .","","ле́том","ле́то","ле́та","ле́те","We rest in summer.","نرتاح في الصيف.","more"],
  ["Ско́лько … ?","","сто́ит","стои́т","сто́ят","сто́ить","How much is it?","بكم؟","more"],
  ["Как … ?","","дела́","де́ло","дел","дела́м","How are you?","كيف حالك؟"],
  ["До … !","","за́втра","за́втрак","за́втру","за́втре","See you tomorrow!","إلى الغد!"],
  ["Мне на́до … .","","к врачу́","к врач","к врача́","к врачо́м","I need to see a doctor.","يجب أن أذهب إلى الطبيب.","more"],
  ["… я пью ко́фе.","","У́тром","У́тро","У́тра","У́тре","In the morning I drink coffee.","في الصباح أشرب القهوة.","more"],
  ["Обе́д … .","","в час","в часу́","в ча́са","в ча́сом","Lunch is at one o'clock.","الغداء في الساعة الواحدة.","more"]
 ]},

{"id": "join", "kind": "grammar", "drill": "form", "en": "Joining sentences: because, if, then", "ar": "ربط الجمل: لأنّ، إذا، ثمّ", "can": {"en": "Say why, if, and what comes next", "ar": "تقول⟦ين|⟧ لماذا، وإذا، وماذا بعد ذلك"}, "body": {"en": "<p>Three small words turn two short sentences into a longer one:</p>\n<ul><li>{потому́ что}, because: {Я не сплю, потому́ что рабо́таю.}</li>\n<li>{е́сли}, if: {Е́сли хо́лодно, я пью чай.}</li>\n<li>{пото́м}, then or later: {Я обе́даю, а пото́м отдыха́ю.}</li></ul>\n<p>Nothing else changes: each verb keeps its ordinary ending. To ask for the reason, say {почему́}.</p>", "ar": "<p>ثلاث كلمات صغيرة تجعل من جملتين قصيرتين جملة أطول:</p>\n<ul><li>{потому́ что} لأنّ: {Я не сплю, потому́ что рабо́таю.}</li>\n<li>{е́сли} إذا: {Е́сли хо́лодно, я пью чай.}</li>\n<li>{пото́м} ثمّ أو لاحقًا: {Я обе́даю, а пото́м отдыха́ю.}</li></ul>\n<p>لا يتغيّر شيء آخر: يحتفظ كل فعل بنهايته المعتادة. وللسؤال عن السبب: {почему́}.</p>"}, "parts": [{"id": "time", "en": "Already, still, only: уже́, ещё, то́лько", "ar": "بالفعل، ما زال، فقط: уже́, ещё, то́лько", "body": {"en": "<ul><li>{уже́}, already: {Он уже́ спит.}</li>\n<li>{ещё}, still: {Он ещё спит.} With {не} it is “not yet”: {Он ещё не спит.} Before a thing it is “more”: {Ещё чай, пожа́луйста.}</li>\n<li>{то́лько}, only. It stands right before the word it limits: {Я пью то́лько во́ду.}</li></ul>", "ar": "<ul><li>{уже́} بالفعل: {Он уже́ спит.}</li>\n<li>{ещё} ما زال: {Он ещё спит.} ومع {не} تعني «ليس بعد»: {Он ещё не спит.} وقبل اسم الشيء تعني «المزيد»: {Ещё чай, пожа́луйста.}</li>\n<li>{то́лько} فقط. تأتي قبل الكلمة التي تحدّدها مباشرة: {Я пью то́лько во́ду.}</li></ul>"}}], "bridge": {"en": "They stand where <ar>لأنّ</ar>, <ar>إذا</ar> and <ar>ثمّ</ar> stand, and two things are simpler. <ar>لأنّ</ar> takes an ending for the person (<ar>لأنني</ar>, <ar>لأنها</ar>); {потому́ что} never changes. After <ar>إذا</ar> Arabic goes to the past (<ar>إذا كان</ar>); after {е́сли} Russian stays in the present, like English.", "ar": "تقع في مواضع <ar>لأنّ</ar> و<ar>إذا</ar> و<ar>ثمّ</ar> نفسها، مع أمرين أسهل: <ar>لأنّ</ar> تتّصل بها الضمائر (<ar>لأنني</ar>، <ar>لأنها</ar>)، أما {потому́ что} فلا تتغيّر أبدًا. وبعد <ar>إذا</ar> تستخدم العربية الماضي (<ar>إذا كان</ar>)، أما بعد {е́сли} فتبقى الروسية في الحاضر."}, "ex": [["Ма́ма не спит, потому́ что рабо́тает.", "Mum isn't sleeping because she's working.", "أمي لا تنام لأنها تعمل."], ["Е́сли тепло́, мы отдыха́ем в па́рке.", "If it's warm, we rest in the park.", "إذا كان الجوّ دافئًا، نرتاح في الحديقة."], ["Я пью ко́фе, а пото́м иду́ на рабо́ту.", "I drink coffee, and then I go to work.", "أشرب القهوة ثمّ أذهب إلى العمل."]], "items": [["Я не сплю, … рабо́таю.", "", "потому́ что", "а пото́м", "но е́сли", "е́сли", "I'm not sleeping because I'm working.", "لا أنام لأنني أعمل."], ["Ма́ма не идёт на рабо́ту, … отдыха́ет.", "", "потому́ что", "а пото́м", "но е́сли", "и́ли", "Mum isn't going to work because she's resting.", "أمي لا تذهب إلى العمل لأنها ترتاح."], ["… хо́лодно, я пью чай.", "", "Е́сли", "Потому́ что", "Пото́м", "Но", "If it's cold, I drink tea.", "إذا كان الجوّ باردًا، أشرب الشاي."], ["… тепло́, мы идём в парк.", "", "Е́сли", "Почему́", "Пото́м", "Но", "If it's warm, we go to the park.", "إذا كان الجوّ دافئًا، نذهب إلى الحديقة."], ["Я обе́даю, а … отдыха́ю.", "", "пото́м", "потому́ что", "е́сли", "почему́", "I have lunch, and then I rest.", "أتغدّى ثمّ أرتاح."], ["Она́ пьёт ко́фе, а … идёт на рабо́ту.", "", "пото́м", "потому́ что", "е́сли", "почему́", "She drinks coffee, and then she goes to work.", "هي تشرب القهوة ثمّ تذهب إلى العمل."], ["— … ты не спишь? — Потому́ что рабо́таю.", "", "Почему́", "Когда́", "Где", "Е́сли", "— Why aren't you sleeping? — Because I'm working.", "— لماذا لا ⟦تنامين|تنام⟧؟ — لأنني أعمل."], ["Мы е́дем на такси́, … хо́лодно.", "", "потому́ что", "а е́сли", "но е́сли", "и́ли", "We're going by taxi because it's cold.", "نذهب بالتاكسي لأنّ الجوّ بارد."], ["Сейча́с у́тро, а брат … спит.", "", "ещё", "уже́", "то́лько", "пото́м", "It's morning, and my brother is still sleeping.", "الوقت صباح، وأخي ما زال نائمًا.", "time"], ["Ма́ма … до́ма.", "", "уже́", "ещё", "то́лько", "почему́", "Mum is already at home.", "أمي في البيت بالفعل.", "time"], ["Я пью … во́ду.", "", "то́лько", "уже́", "ещё", "е́сли", "I drink only water.", "أشرب الماء فقط.", "time"], ["… чай, пожа́луйста.", "", "Ещё", "Уже́", "То́лько", "Пото́м", "More tea, please.", "المزيد من الشاي من فضلك.", "time"], ["Я … не говорю́ по-ру́сски.", "", "ещё", "уже́", "то́лько", "потому́ что", "I don't speak Russian yet.", "لا أتكلّم الروسية بعد.", "time"], ["Он говори́т … по-ара́бски.", "", "то́лько", "уже́", "ещё", "почему́", "He speaks only Arabic.", "هو يتكلّم العربية فقط.", "time"], ["Сейча́с ве́чер, а мы … на рабо́те.", "", "ещё", "уже́", "то́лько", "е́сли", "It's evening, and we're still at work.", "الوقت مساء، ونحن ما زلنا في العمل.", "time"], ["Я … иду́!", "", "уже́", "ещё", "то́лько", "е́сли", "I'm already on my way!", "أنا ⟦قادمة|قادم⟧ الآن!", "time"]]},
{id:"with", kind:"grammar", drill:"form",
 en:"The with-form: с молоко́м, ка́ртой, врачо́м", ar:"صيغة «مع»: с молоко́м، ка́ртой، врачо́м",
 can:{en:"Say who you're with, what with, and what someone works as", ar:"تقول⟦ين|⟧ مع من، وبماذا، وماذا يعمل شخص ما"},
 body:{
  en:`<p>You already know this form from chunks: {с молоко́м}, {ка́ртой}, {у́тром}, {зимо́й}, {Кем вы рабо́таете?} It's the “with” form: with whom, with what, by what.</p>
<ul><li>He-words and it-words add {-ом}: {с бра́том}, {с молоко́м}. After a soft ending, {-ем}: {с учи́телем}.</li>
<li>Words in {-а} take {-ой}: {с ма́мой}, {с сестро́й}, {ка́ртой}, and {с па́пой} too. After a soft ending, {-ей}: {с учи́тельницей}.</li>
<li>Words in {-ь} take {-ью}: {с до́черью}, {но́чью}.</li></ul>
<p>With me, with you: {со мной}, {с тобо́й}, {с ней}, {с ним}, {с на́ми}, {с ва́ми}. A Russian twist: {мы с ма́мой} means “Mum and I”.</p>`,
  ar:`<p>أنت⟦ِ|⟧ تعرف⟦ين|⟧ هذه الصيغة من التعابير: {с молоко́м}، {ка́ртой}، {у́тром}، {зимо́й}، {Кем вы рабо́таете?} إنها صيغة «مع»: مع من، ومع ماذا، وبأيّ وسيلة.</p>
<ul><li>الكلمات المذكّرة والمحايدة تأخذ {-ом}: {с бра́том}، {с молоко́м}. وبعد النهاية الليّنة {-ем}: {с учи́телем}.</li>
<li>الكلمات المنتهية بـ{-а} تأخذ {-ой}: {с ма́мой}، {с сестро́й}، {ка́ртой}، و{с па́пой} أيضًا. وبعد النهاية الليّنة {-ей}: {с учи́тельницей}.</li>
<li>الكلمات المنتهية بـ{-ь} تأخذ {-ью}: {с до́черью}، {но́чью}.</li></ul>
<p>معي، معك: {со мной}، {с тобо́й}، {с ней}، {с ним}، {с на́ми}، {с ва́ми}. وطرفة روسية: {мы с ма́мой} تعني «أنا وأمي».</p>`},
 parts:[
  {id:"job", en:"Working as: рабо́таю врачо́м", ar:"العمل بصفة: рабо́таю врачо́м",
   body:{en:`<p>What someone works as takes the same form: {Я рабо́таю врачо́м.} {Ма́ма рабо́тает учи́тельницей.} {Кем вы рабо́таете?} literally asks “as whom do you work?”</p>`,
         ar:`<p>المهنة التي يعمل بها الشخص تأخذ الصيغة نفسها: {Я рабо́таю врачо́м.} أعمل طبيبةً. {Ма́ма рабо́тает учи́тельницей.} أمي تعمل معلّمةً. و{Кем вы рабо́таете?} تعني حرفيًا «بصفة مَن تعمل حضرتك؟»</p>`}}
 ],
 bridge:{
  en:`{с} is both <ar>مع</ar> and <ar>بـ</ar>: {с ма́мой} is <ar>مع أمي</ar>, {ко́фе с молоко́м} is <ar>قهوة بالحليب</ar>. And the job form is <ar>أعمل طبيبةً</ar>: Arabic also gives the role an ending of its own.`,
  ar:`{с} هي <ar>مع</ar> و<ar>بـ</ar> معًا: {с ма́мой} <ar>مع أمي</ar>، و{ко́фе с молоко́м} <ar>قهوة بالحليب</ar>. وصيغة المهنة مثل <ar>أعمل طبيبةً</ar>: العربية أيضًا تعطي الصفة نهاية خاصة بها.`},
 ex:[["Я живу́ с ма́мой.","I live with my mum.","أسكن مع أمي."],["Ко́фе с молоко́м, пожа́луйста.","Coffee with milk, please.","قهوة بالحليب من فضلك."],["Мы с ма́мой до́ма.","Mum and I are at home.","أنا وأمي في البيت."]],
 items:[
  ["Чай с … , пожа́луйста.","молоко́","молоко́м","молоко́","молока́","молоке́","Tea with milk, please.","شاي بالحليب من فضلك."],
  ["Я живу́ с … .","ма́ма","ма́мой","ма́му","ма́мы","ма́ме","I live with my mum.","أسكن مع أمي."],
  ["Хлеб с … .","сыр","сы́ром","сыр","сы́ра","сы́ру","Bread with cheese.","خبز بالجبن."],
  ["Мо́жно … ?","ка́рта","ка́ртой","ка́рта","ка́рту","ка́рте","Can I pay by card?","هل يمكن الدفع بالبطاقة؟"],
  ["Мы с … до́ма.","ма́ма","ма́мой","ма́ма","ма́му","ма́ме","Mum and I are at home.","أنا وأمي في البيت."],
  ["Я говорю́ с … .","па́па","па́пой","па́па","па́пу","па́пе","I'm talking to my dad.","أتكلّم مع أبي."],
  ["Пи́цца с … .","мя́со","мя́сом","мя́со","мя́са","мя́су","Pizza with meat.","بيتزا باللحم."],
  ["Ты живёшь с … ?","сестра́","сестро́й","сестру́","сестры́","сестре́","Do you live with your sister?","هل تسكنين مع أختك؟"],
  ["Ма́ма рабо́тает … .","врач","врачо́м","врач","врача́","врачу́","Mum works as a doctor.","أمي تعمل طبيبةً.","job"],
  ["Па́па рабо́тает … .","учи́тель","учи́телем","учи́тель","учи́теля","учи́телю","Dad works as a teacher.","أبي يعمل معلّمًا.","job"],
  ["Сестра́ рабо́тает … .","журнали́стка","журнали́сткой","журнали́стка","журнали́стку","журнали́стки","My sister works as a journalist.","أختي تعمل صحفيةً.","job"],
  ["Я хочу́ рабо́тать … .","учи́тельница","учи́тельницей","учи́тельница","учи́тельницу","учи́тельнице","I want to work as a teacher.","أريد أن أعمل معلّمةً.","job"],
  ["… вы рабо́таете?","","Кем","Кто","Что","Где","What do you do? (as whom do you work)","ما عمل حضرتك؟","job"]
 ]},

{id:"tion", kind:"words", drill:"pattern",
 en:"English -tion = Russian -ция", ar:"‎-tion الإنجليزية = ‎-ция الروسية",
 can:{en:"Turn dozens of English -tion words into Russian", ar:"تحوّل⟦ين|⟧ عشرات الكلمات الإنجليزية المنتهية بـ ‎-tion إلى الروسية"},
 body:{
  en:`<p>English -tion is Russian {-ция}. One rule, dozens of words: {информа́ция}, {ситуа́ция}, {револю́ция}, {реа́кция}, {ста́нция}.</p>
<p>They are all feminine: {э́та ситуа́ция}, {моя́ пози́ция}.</p>`,
  ar:`<p>-tion الإنجليزية هي {-ция} الروسية. قاعدة واحدة وعشرات الكلمات: {информа́ция}، {ситуа́ция}، {револю́ция}، {реа́кция}، {ста́нция}.</p>
<p>وكلها مؤنثة: {э́та ситуа́ция}، {моя́ пози́ция}.</p>`},
 parts:[
  {id:"sion", en:"-sion = -сия, and where the stress goes", ar:"-sion = -сия، وأين يقع النبر",
   body:{en:`<p>-sion is {-сия}: {профе́ссия}, {ве́рсия}, {диску́ссия}.</p>
<p>The stress falls on the syllable right before the ending: {реа́кция}, {на́ция}, {ве́рсия}.</p>`,
         ar:`<p>-sion هي {-сия}: {профе́ссия}، {ве́рсия}، {диску́ссия}.</p>
<p>والنبر على المقطع الذي قبل النهاية مباشرة: {реа́кция}، {на́ция}، {ве́рсия}.</p>`}}
 ],
 bridge:{
  en:`The feminine {-ия} behaves like Arabic <ar>ـية</ar> in borrowed words: <ar>ديمقراطية</ar> ↔ {демокра́тия}. Your English supplies the word; your Arabic instinct supplies the gender.`,
  ar:`نهاية {-ия} المؤنثة تشبه <ar>ـية</ar> في الكلمات المستعارة: <ar>ديمقراطية</ar> ↔ {демокра́тия}. الإنجليزية تعطيك الكلمة، والعربية تعطيك الإحساس بالتأنيث.`},
 ex:[["информа́ция","information","معلومات"],["револю́ция","revolution","ثورة"],["профе́ссия","profession","مهنة","","sion"]],
 items:[
  ["информа́ция","information","معلومات"],["ситуа́ция","situation","موقف / وضع"],["револю́ция","revolution","ثورة"],
  ["эмо́ция","emotion","عاطفة"],["реа́кция","reaction","ردّ فعل"],["ста́нция","station","محطة"],
  ["тради́ция","tradition","تقليد"],["пози́ция","position","موقف / موقع"],["организа́ция","organisation","منظمة"],
  ["конститу́ция","constitution","دستور"],["на́ция","nation","أمّة"],["фу́нкция","function","وظيفة"],
  ["опера́ция","operation","عملية"],["презента́ция","presentation","عرض تقديمي"],["мотива́ция","motivation","دافع / تحفيز"],
  ["коммуника́ция","communication","تواصل"],["цивилиза́ция","civilisation","حضارة"],["инфля́ция","inflation","تضخّم"],
  ["интона́ция","intonation","تنغيم"],["профе́ссия","profession","مهنة"],["ве́рсия","version","نسخة","","sion"],
  ["ми́ссия","mission","مهمّة","","sion"],["диску́ссия","discussion","نقاش","","sion"],["иллю́зия","illusion","وهم","","sion"],["пе́нсия","pension","معاش التقاعد","","sion"]
 ]},

{id:"ism-ist", kind:"words", drill:"pattern",
 en:"-ism = -изм, -ist = -ист", ar:"‎-ism = ‎-изм، ‎-ist = ‎-ист",
 can:{en:"Name ideas and the people who hold them", ar:"تسمّ⟦ين|ي⟧ الأفكار والأشخاص الذين يحملونها"},
 body:{
  en:`<p>English -ism becomes {-и́зм} and -ist becomes {-и́ст}, with the stress always on that и: {тури́зм} / {тури́ст}, {оптими́зм} / {оптими́ст}.</p>
<p>A person comes in two forms, {-и́стка} for a woman and {-и́ст} for a man: {тури́стка / тури́ст}, {журнали́стка / журнали́ст}, {пиани́стка / пиани́ст}. Words in {-и́зм} are masculine.</p>`,
  ar:`<p>-ism الإنجليزية تصبح {-и́зм} و-ist تصبح {-и́ст}، والنبر دائمًا على هذه الـ и: {тури́зм} سياحة / {тури́ст} سائح.</p>
<p>وللشخص صيغتان: {-и́стка} للمرأة و{-и́ст} للرجل: {тури́стка / тури́ст} سائحة / سائح، {журнали́стка / журнали́ст} صحفية / صحفي. والكلمات المنتهية بـ {-и́зм} مذكّرة.</p>`},
 bridge:{
  en:`Arabic builds the person from a pattern (<ar>سائحة / سائح</ar> from <ar>سياحة</ar>); Russian swaps one ending, {-изм → -истка / -ист}. The {-ка} in the woman's form does the job of Arabic <ar>ة</ar>: <ar>صحفية / صحفي</ar>.`,
  ar:`العربية تبني الشخص بوزن (<ar>سائحة / سائح</ar> من <ar>سياحة</ar>)، والروسية تبدّل نهاية واحدة {-изм → -истка / -ист}. و{-ка} في صيغة المرأة تقوم مقام <ar>ة</ar>: <ar>صحفية / صحفي</ar>.`},
 ex:[["тури́зм","tourism","سياحة"],["тури́стка","tourist (woman)","سائحة"],["тури́ст","tourist (man)","سائح"]],
 items:[
  ["тури́зм","tourism","سياحة"],["тури́стка","tourist (woman)","سائحة"],["тури́ст","tourist (man)","سائح"],["оптими́зм","optimism","تفاؤل"],["оптими́стка","optimist (woman)","متفائلة"],["оптими́ст","optimist (man)","متفائل"],
  ["журнали́стка","journalist (woman)","صحفية"],["журнали́ст","journalist (man)","صحفي"],["капитали́зм","capitalism","رأسمالية"],["реали́зм","realism","واقعية"],
  ["пиани́стка","pianist (woman)","عازفة بيانو"],["пиани́ст","pianist (man)","عازف بيانو"],["гитари́ст","guitarist","عازف غيتار"],["специали́ст","specialist","متخصص"],
  ["органи́зм","organism","كائن حي"],["пессими́стка","pessimist (woman)","متشائمة"],["реали́стка","realist (woman)","واقعية"],["пессими́ст","pessimist (man)","متشائم"],["фемини́зм","feminism","النسوية"]
 ]},

{id:"logy", kind:"words", drill:"pattern",
 en:"-logy, -graphy, -ics: the school subjects", ar:"‎-logy و‎-graphy و‎-ics: المواد الدراسية",
 can:{en:"Name fields of study, science and news topics", ar:"تسمّ⟦ين|ي⟧ مجالات الدراسة والعلوم ومواضيع الأخبار"},
 body:{
  en:`<p>Greek-based subject words line up neatly:</p>
<ul><li>-logy → {-ло́гия}: {биоло́гия}, {техноло́гия}, {психоло́гия}</li><li>-graphy → {-гра́фия}: {геогра́фия}, {фотогра́фия}</li><li>-cracy → {-кра́тия}: {демокра́тия}</li><li>-ics → {-ика}: {поли́тика}, {эконо́мика}, {фи́зика}, {матема́тика}</li></ul>
<p>All feminine. The stress sits on the syllable before -ия / -ика: {биоло́гия}, {поли́тика}. {фотогра́фия} also just means “a photo”.</p>`,
  ar:`<p>أسماء العلوم ذات الأصل اليوناني تصطفّ بانتظام:</p>
<ul><li>-logy ← {-ло́гия}: {биоло́гия} علم الأحياء، {техноло́гия} تكنولوجيا</li><li>-graphy ← {-гра́фия}: {геогра́фия} جغرافيا، {фотогра́фия} تصوير / صورة</li><li>-cracy ← {-кра́тия}: {демокра́тия} ديمقراطية</li><li>-ics ← {-ика}: {поли́тика} سياسة، {фи́зика} فيزياء</li></ul>
<p>كلها مؤنثة. والنبر على المقطع الذي قبل -ия / -ика.</p>`},
 bridge:{
  en:`Arabic borrowed many of the very same Greek words: <ar>بيولوجيا</ar>, <ar>تكنولوجيا</ar>, <ar>جغرافيا</ar>, <ar>فيزياء</ar>, <ar>ديمقراطية</ar>. Say them aloud and the Russian is right there.`,
  ar:`العربية استعارت الكلمات اليونانية نفسها: <ar>بيولوجيا</ar>، <ar>تكنولوجيا</ar>، <ar>جغرافيا</ar>، <ar>فيزياء</ar>، <ar>ديمقراطية</ar>. ⟦قوليها|قلها⟧ بصوت عالٍ ⟦تجدي|تجد⟧ الروسية أمامك.`},
 ex:[["биоло́гия","biology","علم الأحياء"],["геогра́фия","geography","جغرافيا"],["поли́тика","politics","سياسة"]],
 items:[
  ["биоло́гия","biology","علم الأحياء"],["техноло́гия","technology","تكنولوجيا"],["эколо́гия","ecology","علم البيئة"],
  ["психоло́гия","psychology","علم النفس"],["социоло́гия","sociology","علم الاجتماع"],["геогра́фия","geography","جغرافيا"],
  ["фотогра́фия","photography / photo","صورة / تصوير"],["биогра́фия","biography","سيرة ذاتية"],["демокра́тия","democracy","ديمقراطية"],
  ["поли́тика","politics","سياسة"],["эконо́мика","economics","اقتصاد"],["фи́зика","physics","فيزياء"],["матема́тика","mathematics","رياضيات"]
 ]},

{id:"roots", kind:"words", drill:"pattern",
 en:"Root families: one root, many kinds of word", ar:"عائلات الجذور: جذر واحد وأنواع كثيرة من الكلمات",
 can:{en:"Guess new words from a root you know, and switch between action, thing and person", ar:"تخمّن⟦ين|⟧ كلمات جديدة من جذر تعرف⟦ين|⟧ه، وتنتقل⟦ين|⟧ بين الفعل والشيء والشخص"},
 body:{
  en:`<p>Like Arabic, Russian builds families of words on one root. The root keeps the meaning; the pieces around it say what kind of word it is:</p>
<ul><li>{работ-}: {рабо́та} (job), {рабо́таю} (I work), {рабо́тница / рабо́тник} (worker)</li>
<li>{пис-}: {пишу́} (I write), {писа́тельница / писа́тель} (writer), {письмо́} (letter)</li>
<li>{е(д)-}: {ем} (I eat), {еда́} (food), {обе́д} (lunch)</li></ul>`,
  ar:`<p>مثل العربية، تبني الروسية عائلات من الكلمات على جذر واحد. الجذر يحمل المعنى، والقطع حوله تقول نوع الكلمة:</p>
<ul><li>{работ-}: {рабо́та} عمل، {рабо́таю} أعمل، {рабо́тница / рабо́тник} عاملة / عامل</li>
<li>{пис-}: {пишу́} أكتب، {писа́тельница / писа́тель} كاتبة / كاتب، {письмо́} رسالة</li>
<li>{е(д)-}: {ем} آكل، {еда́} طعام، {обе́д} غداء</li></ul>`},
 parts:[
  {id:"more", en:"More families", ar:"عائلات أخرى",
   body:{en:`<ul><li>{уч-}: {учу́} (I learn), {учи́тельница / учи́тель}, {учени́ца / учени́к}</li><li>{чит-}: {чита́ю}, {чита́тельница / чита́тель}</li><li>{жи(в)-}: {живу́}, {жизнь}</li><li>{люб-}: {люблю́}, {любо́вь}</li><li>{говор-}: {говорю́}, {разгово́р}</li></ul>
<p>Careful: {води́тель} (driver) is from {води́ть} (to drive), not from {вода́}.</p>`,
         ar:`<ul><li>{уч-}: {учу́} أتعلّم، {учи́тельница / учи́тель}، {учени́ца / учени́к}</li><li>{чит-}: {чита́ю}، {чита́тельница / чита́тель}</li><li>{жи(в)-}: {живу́}، {жизнь}</li><li>{люб-}: {люблю́}، {любо́вь}</li><li>{говор-}: {говорю́}، {разгово́р}</li></ul>
<p>انتبه⟦ي|⟧: {води́тель} (سائق) من {води́ть} (يقود)، لا من {вода́}.</p>`}}
 ],
 bridge:{
  en:`This is the idea behind Arabic roots: <ar>كتب</ar> gives <ar>كاتب، كتاب، مكتوب</ar>. In Russian the root stays in one piece, and the additions line up before and after it, left to right.`,
  ar:`هذه فكرة الجذور العربية نفسها: <ar>كتب</ar> تعطي <ar>كاتب، كتاب، مكتوب</ar>. في الروسية يبقى الجذر قطعة واحدة، وتصطفّ الإضافات قبله وبعده من اليسار إلى اليمين.`},
 ex:[["рабо́та","work, job","عمل"],["рабо́таю","I work","أعمل"],["рабо́тница","worker (woman)","عاملة"]],
 items:[
  ["рабо́та","work, job","عمل","работ"],["рабо́таю","I work","أعمل","работ"],["рабо́тница","worker (woman)","عاملة","работ"],["рабо́тник","worker (man)","عامل","работ"],
  ["учу́","I learn, I teach","أتعلّم / أعلّم","уч","more"],["учи́тельница","teacher (woman)","معلّمة","уч","more"],["учи́тель","teacher (man)","معلّم","уч","more"],["учени́ца","pupil (girl)","تلميذة","уч","more"],["учени́к","pupil (boy)","تلميذ","уч","more"],
  ["пишу́","I write","أكتب","пис"],["писа́тельница","writer (woman)","كاتبة","пис"],["писа́тель","writer (man)","كاتب","пис"],["письмо́","letter","رسالة","пис"],
  ["чита́ю","I read","أقرأ","чит","more"],["чита́тельница","reader (woman)","قارئة","чит","more"],["чита́тель","reader (man)","قارئ","чит","more"],
  ["живу́","I live","أعيش","жив","more"],["жизнь","life","حياة","жив","more"],
  ["люблю́","I love","أحبّ","люб","more"],["любо́вь","love","حبّ","люб","more"],
  ["говорю́","I speak","أتكلّم","говор","more"],["разгово́р","conversation","محادثة","говор","more"],
  ["ем","I eat","آكل","ед"],["еда́","food","طعام","ед"],["обе́д","lunch","غداء","ед"],["обе́даю","I have lunch","أتغدّى","ед"]
 ]},

{id:"hod", kind:"words", drill:"pattern",
 en:"One root, many doors: ход (go)", ar:"جذر واحد وأبواب كثيرة: ход (المشي)",
 can:{en:"Read metro signs and unlock words by their prefix", ar:"⟦تقرئين|تقرأ⟧ لافتات المترو وتفهم⟦ين|⟧ الكلمات من سوابقها"},
 body:{
  en:`<p>Russian words are built in a row: <b>prefix + root + ending</b>. The root {ход} means going on foot. Change the prefix and you change the direction:</p>
<ul><li>{в-} in → {вход} entrance, {входи́ть} to go in</li><li>{вы-} out → {вы́ход} exit, {выходи́ть} to go out</li><li>{пере-} across → {перехо́д} crossing, {переходи́ть} to cross</li><li>{при-} arriving → {приходи́ть} to come</li><li>{у-} away → {уходи́ть} to leave</li><li>{до-} reaching → {дохо́д} income (what reaches you)</li></ul>
<p>These prefixes work on other roots too: {е́хать} (go by transport) → {въезд}, {вы́езд}, {прие́хать}. Learn the prefix once, use it everywhere.</p>`,
  ar:`<p>الكلمات الروسية تُبنى في صفّ: <b>سابقة + جذر + نهاية</b>. الجذر {ход} يعني المشي. غيّر⟦ي|⟧ السابقة يتغيّر الاتجاه:</p>
<ul><li>{в-} إلى الداخل ← {вход} مدخل، {входи́ть} يدخل</li><li>{вы-} إلى الخارج ← {вы́ход} مخرج، {выходи́ть} يخرج</li><li>{пере-} عبر ← {перехо́д} ممرّ عبور، {переходи́ть} يعبر</li><li>{при-} وصول ← {приходи́ть} يأتي</li><li>{у-} ابتعاد ← {уходи́ть} يغادر</li><li>{до-} بلوغ ← {дохо́д} دخل (ما يصل إليك)</li></ul>
<p>هذه السوابق تعمل مع جذور أخرى أيضًا: {е́хать} (يذهب بوسيلة نقل) ← {прие́хать} يصل. تعلّم⟦ي|⟧ السابقة مرة واستخدم⟦ي|⟧ها في كل مكان.</p>`},
 bridge:{
  en:`Arabic makes “entrance” and “exit” from two different roots (<ar>دخل</ar>, <ar>خرج</ar>) poured into the same pattern: <ar>مدخل / مخرج</ar>. Russian does the opposite: one root, different prefixes. English has a taste of it: income, outcome.`,
  ar:`العربية تصنع «مدخل» و«مخرج» من جذرين مختلفين (<ar>دخل</ar>، <ar>خرج</ar>) في وزن واحد. الروسية تفعل العكس: جذر واحد وسوابق مختلفة.`},
 ex:[["вход","entrance","مدخل"],["вы́ход","exit","مخرج"],["перехо́д","crossing","ممرّ عبور"]],
 items:[
  ["вход","entrance","مدخل"],["вы́ход","exit","مخرج"],["перехо́д","crossing / underpass","ممرّ عبور"],["дохо́д","income","دخل"],
  ["входи́ть","to go in","يدخل"],["выходи́ть","to go out","يخرج"],["переходи́ть","to cross","يعبر"],["приходи́ть","to come, arrive","يأتي"],
  ["уходи́ть","to leave","يغادر"],["ходи́ть","to walk (around, regularly)","يمشي"],["пешехо́д","pedestrian","ماشٍ / مشاة"]
 ]},

{id:"doer", kind:"words", drill:"pattern",
 en:"The doer: -тель, -ник", ar:"الفاعل: ‎-тель و‎-ник",
 can:{en:"Make the word for a person from what they do", ar:"تصنع⟦ين|⟧ اسم الشخص من عمله"},
 body:{
  en:`<p>Take a verb, drop {-ть}, and add {-тельница} for a woman or {-тель} for a man: {учи́ть → учи́тельница / учи́тель} (teach → teacher), {писа́ть → писа́тельница / писа́тель} (write → writer), {чита́ть → чита́тельница / чита́тель} (read → reader).</p>
<p>From nouns, {-ница} and {-ник} do the same: {рабо́та → рабо́тница / рабо́тник} (worker), {по́мощь → помо́щница / помо́щник} (helper), {учени́ца / учени́к} (pupil).</p>
<p>A few words serve everyone: {води́тель} (drive → driver) and {врач} (doctor) are used for women too, and formal speech says {учи́тель} for any teacher.</p>`,
  ar:`<p>⟦خذي|خذ⟧ فعلًا، احذف⟦ي|⟧ {-ть}، و⟦أضيفي|أضف⟧ {-тельница} للمرأة أو {-тель} للرجل: {учи́ть → учи́тельница / учи́тель} (يعلّم ← معلّمة / معلّم)، {писа́ть → писа́тельница / писа́тель} (يكتب ← كاتبة / كاتب)، {чита́ть → чита́тельница / чита́тель} (يقرأ ← قارئة / قارئ).</p>
<p>و{-ница} و{-ник} تفعلان الشيء نفسه من الأسماء: {рабо́та → рабо́тница / рабо́тник} عاملة / عامل، {по́мощь → помо́щница / помо́щник} مساعدة / مساعد، {учени́ца / учени́к} تلميذة / تلميذ.</p>
<p>وبعض الكلمات للجميع: {води́тель} (يقود ← سائقة أو سائق) و{врач} (طبيبة أو طبيب) تُقالان للمرأة أيضًا، وفي الكلام الرسمي تُقال {учи́тель} لكل من يعلّم.</p>`},
 bridge:{
  en:`This is the Russian <ar>فاعل</ar>: <ar>كتب → كاتبة / كاتب</ar>, <ar>قرأ → قارئة / قارئ</ar>. Arabic marks the woman with <ar>ة</ar>; Russian with {-ница}. In English it's -er: write → writer.`,
  ar:`هذا هو وزن <ar>فاعل</ar> في الروسية: <ar>كتب ← كاتبة / كاتب</ar>، <ar>قرأ ← قارئة / قارئ</ar>. العربية تميّز المرأة بـ <ar>ة</ar>، والروسية بـ {-ница}.`},
 ex:[["учи́тельница","teacher (woman)","معلّمة"],["учи́тель","teacher (man)","معلّم"],["рабо́тница","worker (woman)","عاملة"]],
 items:[
  ["учи́тельница","teacher (woman)","معلّمة"],["учи́тель","teacher (man)","معلّم"],["писа́тельница","writer (woman)","كاتبة"],["писа́тель","writer (man)","كاتب"],["води́тель","driver","سائقة / سائق"],
  ["чита́тельница","reader (woman)","قارئة"],["чита́тель","reader (man)","قارئ"],["зри́тель","viewer","مشاهد"],["роди́тели","parents","الوالدان"],
  ["рабо́тница","worker (woman)","عاملة"],["рабо́тник","worker (man)","عامل"],["помо́щница","helper (woman)","مساعدة"],["помо́щник","helper (man)","مساعد"],["учени́ца","pupil (girl)","تلميذة"],["учени́к","pupil (boy)","تلميذ"]
 ]},

{id:"stress", kind:"sound", drill:"stress",
 en:"Stress moves, and о sounds like а", ar:"النبر يتحرّك، والـ о تُنطق مثل а",
 can:{en:"Say new words with the right stress and understand fast speech", ar:"تنطق⟦ين|⟧ الكلمات الجديدة بالنبر الصحيح وتفهم⟦ين|⟧ الكلام السريع"},
 body:{
  en:`<p>Every Russian word has one strong syllable, and it can be anywhere: {мо́ре}, {вода́}, {телефо́н}. It can even move inside one word: {рука́}, {ру́ку}.</p>
<p>Only the stressed {о} sounds like o. Everywhere else it sounds like {а}: {молоко́} is said [малако́], {хорошо́} [харашо́], {Москва́} [Масква́].</p>
<p>Unstressed {е} and {я} drift towards {и}: {сестра́} [систра́], {язы́к} [изы́к].</p>
<p>This app shows the stress mark on every new word. Once you know a word the mark fades, the way native texts drop it.</p>`,
  ar:`<p>لكل كلمة روسية مقطع قوي واحد، وقد يقع في أي مكان: {мо́ре}، {вода́}، {телефо́н}. بل قد يتحرّك داخل الكلمة نفسها: {рука́}، {ру́ку}.</p>
<p>الـ {о} المنبورة وحدها تُنطق o. في غير ذلك تُنطق {а}: {молоко́} تُقال [малако́]، {хорошо́} [харашо́].</p>
<p>الـ {е} والـ {я} غير المنبورتين تميلان إلى {и}: {сестра́} [систра́].</p>
<p>التطبيق يضع علامة النبر على كل كلمة جديدة، ثم تختفي عندما تعرف⟦ين|⟧ الكلمة، كما تُحذف في النصوص الأصلية.</p>`},
 bridge:{
  en:`Stress marks are the Russian <ar>حركات</ar>: learners' books print them, native texts drop them. You learned to read Arabic without vowel signs; the same trick works here.`,
  ar:`علامات النبر هي <ar>حركات</ar> الروسية: كتب المتعلّمين تطبعها والنصوص الأصلية تحذفها. تعلّمت قراءة العربية بلا تشكيل، والحيلة نفسها تعمل هنا.`},
 ex:[["молоко́","milk","حليب"],["хорошо́","good","جيد"],["Москва́","Moscow","موسكو"]],
 items:[["молоко́"],["хорошо́"],["спаси́бо"],["го́род"],["вода́"],["Москва́"],["телефо́н"],["ко́мната"],["кварти́ра"],["рабо́та"],["магази́н"],["мо́ре"],["голова́"],["сего́дня"],["пожа́луйста"],["доро́га"],["остано́вка"],["пя́тница"],["суббо́та"],["окно́"],["по́езд"],["сестра́"]]
},

{id:"lookalike", kind:"sound", drill:"read",
 en:"Letters that pretend to be Latin", ar:"حروف تتنكّر في شكل حروف لاتينية",
 can:{en:"Read signs without being fooled by В, Н, Р, С, У, Х", ar:"⟦تقرئين|تقرأ⟧ اللافتات دون أن تخدعك В وН وР وС وУ وХ"},
 body:{
  en:`<p>Some Russian capitals look like English letters but say something else:</p>
<ul><li>{В} = v · {Н} = n · {Р} = r (rolled) · {С} = s · {У} = oo · {Х} = kh, like Arabic <ar>خ</ar> · {Е} = ye</li></ul>
<p>So {РЕСТОРАН} is “restoran”, not “pectopah”, and {ВХОД} is the entrance. Real signs are in capitals, so practise them in capitals.</p>
<p>The honest friends: {А}, {К}, {М}, {О}, {Т} sound as they look.</p>`,
  ar:`<p>بعض الحروف الروسية الكبيرة تشبه الإنجليزية لكنها تُنطق بشكل آخر:</p>
<ul><li>{В} = و (v) · {Н} = ن · {Р} = ر · {С} = س · {У} = و طويلة · {Х} = <ar>خ</ar> · {Е} = يِه</li></ul>
<p>فـ {РЕСТОРАН} تُقرأ «ريستوران» وتعني مطعم، و{ВХОД} هو المدخل. اللافتات الحقيقية بالحروف الكبيرة، فتدرّب⟦ي|⟧ عليها كذلك.</p>
<p>الأصدقاء الصادقون: {А} و{К} و{М} و{О} و{Т} تُنطق كما تبدو.</p>`},
 bridge:{
  en:`Your Arabic ear is a gift here: {Х} is simply <ar>خ</ar>, and {Р} is the rolled <ar>ر</ar>. English speakers struggle with both.`,
  ar:`أذنك العربية هدية هنا: {Х} هي <ar>خ</ar> ببساطة، و{Р} هي <ar>ر</ar> المكرّرة. المتكلمون بالإنجليزية يجدون صعوبة في كلتيهما.`},
 ex:[["РЕСТОРАН","restaurant","مطعم"],["ВХОД","entrance","مدخل"],["ВЫХОД","exit","مخرج"]],
 items:[
  ["РЕСТОРАН","restaurant","مطعم"],["ТЕАТР","theatre","مسرح"],["МЕТРО","metro","مترو"],["ТАКСИ","taxi","تاكسي"],
  ["АПТЕКА","pharmacy","صيدلية"],["ВХОД","entrance","مدخل"],["ВЫХОД","exit","مخرج"],["КАССА","ticket office / till","شبّاك التذاكر"],
  ["ТУАЛЕТ","toilet","دورة المياه"],["КАФЕ","café","مقهى"],["ПОЧТА","post office","مكتب البريد"],["СУП","soup","حساء"],
  ["ХЛЕБ","bread","خبز"],["СТОП","stop","قف"],["ВОКЗАЛ","railway station","محطة القطار"]
 ]}
],

/* ============ with-forms: the noun after с, and the job form (рабо́таю врачо́м) ============
   "nominative with-form" pairs, separated by · or a new line. A noun left out here simply gets no "with" sentences. */
withForms:`ма́ма ма́мой · па́па па́пой · брат бра́том · сестра́ сестро́й · сын сы́ном · дочь до́черью · муж му́жем · жена́ жено́й · подру́га подру́гой · друг дру́гом
ба́бушка ба́бушкой · де́душка де́душкой · сосе́дка сосе́дкой · сосе́д сосе́дом · кот кото́м · ко́шка ко́шкой · учи́тельница учи́тельницей · учи́тель учи́телем
студе́нтка студе́нткой · студе́нт студе́нтом · врач врачо́м · води́тель води́телем · тури́стка тури́сткой · тури́ст тури́стом · журнали́стка журнали́сткой
учени́к ученико́м · журнали́ст журнали́стом · де́ти детьми́ · лю́ди людьми́ · роди́тели роди́телями
дом до́мом · кварти́ра кварти́рой · ко́мната ко́мнатой · ку́хня ку́хней · окно́ окно́м · дверь две́рью · стол столо́м · стул сту́лом · крова́ть крова́тью · дива́н дива́ном
холоди́льник холоди́льником · телефо́н телефо́ном · компью́тер компью́тером · кни́га кни́гой · ключ ключо́м · су́мка су́мкой · письмо́ письмо́м · де́ньги деньга́ми
презента́ция презента́цией · го́род го́родом · у́лица у́лицей · центр це́нтром · магази́н магази́ном · рестора́н рестора́ном · парк па́рком · банк ба́нком
апте́ка апте́кой · больни́ца больни́цей · по́чта по́чтой · музе́й музе́ем · теа́тр теа́тром · мост мосто́м · ры́нок ры́нком · рабо́та рабо́той · о́фис о́фисом
университе́т университе́том · шко́ла шко́лой · уро́к уро́ком · вопро́с вопро́сом · авто́бус авто́бусом · трамва́й трамва́ем · маши́на маши́ной · по́езд по́ездом
самолёт самолётом · велосипе́д велосипе́дом · ста́нция ста́нцией · остано́вка остано́вкой · вокза́л вокза́лом · аэропо́рт аэропо́ртом · биле́т биле́том
вода́ водо́й · чай ча́ем · молоко́ молоко́м · хлеб хле́бом · сыр сы́ром · мя́со мя́сом · ры́ба ры́бой · суп су́пом · сок со́ком · я́блоко я́блоком · яйцо́ яйцо́м · пи́цца пи́ццей
час часо́м · мину́та мину́той · неде́ля неде́лей · день днём · ме́сяц ме́сяцем · год го́дом · вре́мя вре́менем · рубль рублём · до́ллар до́лларом · ка́рта ка́ртой
му́зыка му́зыкой · поли́тика поли́тикой · эконо́мика эконо́микой · биоло́гия биоло́гией · психоло́гия психоло́гией · фотогра́фия фотогра́фией
голова́ голово́й · рука́ руко́й · нога́ ного́й · спина́ спино́й · живо́т живото́м · зуб зу́бом · го́рло го́рлом · се́рдце се́рдцем · у́хо у́хом · нос но́сом · па́лец па́льцем · лицо́ лицо́м
янва́рь январём · февра́ль февралём · март ма́ртом · апре́ль апре́лем · май ма́ем · ию́нь ию́нем · ию́ль ию́лем · а́вгуст а́вгустом · сентя́брь сентябрём · октя́брь октябрём · ноя́брь ноябрём · дека́брь декабрём
семья́ семьёй · ребёнок ребёнком · челове́к челове́ком · мужчи́на мужчи́ной · же́нщина же́нщиной · учени́ца учени́цей · писа́тельница писа́тельницей · писа́тель писа́телем · колле́га колле́гой · рис ри́сом · са́хар са́харом · соль со́лью · фру́кты фру́ктами · о́вощи овоща́ми · за́втрак за́втраком · обе́д обе́дом · у́жин у́жином · еда́ едо́й · ва́нная ва́нной · туале́т туале́том · вход вхо́дом · вы́ход вы́ходом · доро́га доро́гой · перехо́д перехо́дом · рейс ре́йсом · ка́сса ка́ссой · глаз гла́зом · рот ртом · во́лосы волоса́ми · ше́я ше́ей · плечо́ плечо́м · цена́ цено́й · информа́ция информа́цией · ситуа́ция ситуа́цией · револю́ция револю́цией · эмо́ция эмо́цией · реа́кция реа́кцией · тради́ция тради́цией · организа́ция организа́цией · диску́ссия диску́ссией · оптими́зм оптими́змом · техноло́гия техноло́гией · профе́ссия профе́ссией · интерне́т интерне́том · жизнь жи́знью · разгово́р разгово́ром · ход хо́дом · счёт счётом
понеде́льник понеде́льником · вто́рник вто́рником · среда́ средо́й · четве́рг четверго́м · пя́тница пя́тницей · суббо́та суббо́той · воскресе́нье воскресе́ньем
Москва́ Москво́й · Росси́я Росси́ей · Пари́ж Пари́жем · Петербу́рг Петербу́ргом · Ки́ев Ки́евом · Каза́нь Каза́нью · ло́шадь ло́шадью · река́ реко́й · гора́ горо́й · база́р база́ром · карма́н карма́ном · сунду́к сундуко́м · хала́т хала́том · каранда́ш карандашо́м · арбу́з арбу́зом · мече́ть мече́тью · Крым Кры́мом · Украи́на Украи́ной · дворе́ц дворцо́м · фонта́н фонта́ном · шашлы́к шашлыко́м
не́бо не́бом · со́лнце со́лнцем · ла́мпа ла́мпой · ча́шка ча́шкой · ло́жка ло́жкой · вино́ вино́м · ку́бик ку́биком · фи́шка фи́шкой · оте́ль оте́лем · тюрьма́ тюрьмо́й · аре́нда аре́ндой · игра́ игро́й · океа́н океа́ном · звезда́ звездо́й · пе́сня пе́сней · расска́з расска́зом · апельси́н апельси́ном · мо́ре мо́рем · луна́ луно́й · шар ша́ром · сло́во сло́вом · и́мя и́менем · тишина́ тишино́й`,

/* ============ combination tables: the app mixes these with the principles ============
   Noun:      [nominative, English, Arabic, gender m/f/n/pl, kind, where (with в/на, "" = none), object form, "of" form, "to whom" form, "of" plural after 5+, many (optional)]
              kind: P person or animal · L place · C city · T thing · F food and drink · V vehicle · W time · B body · M month · D weekday · I school subject or field · G game word (only “I'm in jail”-type sentences, no other combinations)
              For M, "where" is “in which month” (в январе́); for D it is “on which day” (в сре́ду, во вто́рник).
              Leave a form "" when it isn't used; the app skips combinations that need it.
   Adjective: [he, she, it, many, English, Arabic, kinds of noun it goes with, or "" and then the exact nouns it goes with, noun|noun]
   Verb:      [dictionary form, English, Arabic, я, ты, он/она, мы, вы, они, "endings for sentences|separated by |"] */
nouns: [
["ма́ма","mum","أمّ","f","P","","ма́му","ма́мы","ма́ме","мам","ма́мы"],
["па́па","dad","أب","m","P","","па́пу","па́пы","па́пе","пап","па́пы"],
["брат","brother","أخ","m","P","","бра́та","бра́та","бра́ту","бра́тьев","бра́тья"],
["сестра́","sister","أخت","f","P","","сестру́","сестры́","сестре́","сестёр","сёстры"],
["сын","son","ابن","m","P","","сы́на","сы́на","сы́ну","сынове́й","сыновья́"],
["дочь","daughter","ابنة","f","P","","дочь","до́чери","до́чери","дочере́й","до́чери"],
["муж","husband","زوج","m","P","","му́жа","му́жа","му́жу","","мужья́"],
["жена́","wife","زوجة","f","P","","жену́","жены́","жене́","","жёны"],
["подру́га","friend (woman)","صديقة","f","P","","подру́гу","подру́ги","подру́ге","подру́г","подру́ги"],
["друг","friend (man)","صديق","m","P","","дру́га","дру́га","дру́гу","друзе́й","друзья́"],
["ба́бушка","grandmother","جدّة","f","P","","ба́бушку","ба́бушки","ба́бушке","","ба́бушки"],
["де́душка","grandfather","جدّ","m","P","","де́душку","де́душки","де́душке","","де́душки"],
["сосе́дка","neighbour (woman)","جارة","f","P","","сосе́дку","сосе́дки","сосе́дке","сосе́док","сосе́дки"],
["сосе́д","neighbour (man)","جار","m","P","","сосе́да","сосе́да","сосе́ду","сосе́дей","сосе́ди"],
["кот","cat","قطّ","m","P","","кота́","кота́","коту́","кото́в","коты́"],
["ко́шка","cat (female)","قطّة","f","P","","ко́шку","ко́шки","ко́шке","ко́шек","ко́шки"],
["учи́тельница","teacher (woman)","معلّمة","f","P","","учи́тельницу","учи́тельницы","учи́тельнице","учи́тельниц","учи́тельницы"],
["учи́тель","teacher (man)","معلّم","m","P","","учи́теля","учи́теля","учи́телю","учителе́й","учителя́"],
["студе́нтка","student (woman)","طالبة","f","P","","студе́нтку","студе́нтки","студе́нтке","студе́нток","студе́нтки"],
["студе́нт","student (man)","طالب","m","P","","студе́нта","студе́нта","студе́нту","студе́нтов","студе́нты"],
["врач","doctor","طبيب","m","P","","врача́","врача́","врачу́","враче́й","врачи́"],
["води́тель","driver","سائق","m","P","","води́теля","води́теля","води́телю","води́телей","води́тели"],
["тури́стка","tourist (woman)","سائحة","f","P","","тури́стку","тури́стки","тури́стке","тури́сток","тури́стки"],
["тури́ст","tourist (man)","سائح","m","P","","тури́ста","тури́ста","тури́сту","тури́стов","тури́сты"],
["журнали́стка","journalist (woman)","صحفية","f","P","","журнали́стку","журнали́стки","журнали́стке","журнали́сток","журнали́стки"],
["учени́к","pupil (boy)","تلميذ","m","P","","ученика́","ученика́","ученику́","ученико́в","ученики́"],
["журнали́ст","journalist (man)","صحفي","m","P","","журнали́ста","журнали́ста","журнали́сту","журнали́стов","журнали́сты"],
["де́ти","children","أطفال","pl","P","","","","",""],
["лю́ди","people","ناس","pl","P","","","","",""],
["роди́тели","parents","الوالدان","pl","P","","","","",""],
["дом","house","بيت","m","L","в до́ме","дом","до́ма","до́му","домо́в","дома́"],
["кварти́ра","flat","شقّة","f","L","в кварти́ре","кварти́ру","кварти́ры","кварти́ре","кварти́р","кварти́ры"],
["ко́мната","room","غرفة","f","L","в ко́мнате","ко́мнату","ко́мнаты","ко́мнате","ко́мнат","ко́мнаты"],
["ку́хня","kitchen","مطبخ","f","L","на ку́хне","ку́хню","ку́хни","ку́хне","","ку́хни"],
["окно́","window","نافذة","n","T","на окне́","окно́","окна́","окну́","о́кон","о́кна"],
["дверь","door","باب","f","T","","дверь","две́ри","две́ри","двере́й","две́ри"],
["стол","table","طاولة","m","T","на столе́","стол","стола́","столу́","столо́в","столы́"],
["стул","chair","كرسي","m","T","на сту́ле","стул","сту́ла","сту́лу","сту́льев","сту́лья"],
["крова́ть","bed","سرير","f","T","на крова́ти","крова́ть","крова́ти","крова́ти","крова́тей","крова́ти"],
["дива́н","sofa","أريكة","m","T","на дива́не","дива́н","дива́на","дива́ну","дива́нов","дива́ны"],
["холоди́льник","fridge","ثلّاجة","m","T","в холоди́льнике","холоди́льник","холоди́льника","холоди́льнику","","холоди́льники"],
["телефо́н","phone","هاتف","m","T","","телефо́н","телефо́на","телефо́ну","телефо́нов","телефо́ны"],
["компью́тер","computer","حاسوب","m","T","","компью́тер","компью́тера","компью́теру","компью́теров","компью́теры"],
["кни́га","book","كتاب","f","T","","кни́гу","кни́ги","кни́ге","книг","кни́ги"],
["ключ","key","مفتاح","m","T","","ключ","ключа́","ключу́","ключе́й","ключи́"],
["су́мка","bag","حقيبة","f","T","в су́мке","су́мку","су́мки","су́мке","су́мок","су́мки"],
["письмо́","letter","رسالة","n","T","","письмо́","письма́","письму́","пи́сем","пи́сьма"],
["де́ньги","money","مال","pl","T","","де́ньги","де́нег","деньга́м",""],
["презента́ция","presentation","عرض تقديمي","f","L","на презента́ции","презента́цию","презента́ции","презента́ции","презента́ций","презента́ции"],
["го́род","city","مدينة","m","L","в го́роде","го́род","го́рода","го́роду","городо́в","города́"],
["у́лица","street","شارع","f","L","на у́лице","у́лицу","у́лицы","у́лице","у́лиц","у́лицы"],
["центр","centre","مركز","m","L","в це́нтре","центр","це́нтра","це́нтру",""],
["магази́н","shop","متجر","m","L","в магази́не","магази́н","магази́на","магази́ну","магази́нов","магази́ны"],
["рестора́н","restaurant","مطعم","m","L","в рестора́не","рестора́н","рестора́на","рестора́ну","рестора́нов","рестора́ны"],
["парк","park","حديقة عامة","m","L","в па́рке","парк","па́рка","па́рку","па́рков","па́рки"],
["банк","bank","بنك","m","L","в ба́нке","банк","ба́нка","ба́нку","ба́нков","ба́нки"],
["апте́ка","pharmacy","صيدلية","f","L","в апте́ке","апте́ку","апте́ки","апте́ке","апте́к","апте́ки"],
["больни́ца","hospital","مستشفى","f","L","в больни́це","больни́цу","больни́цы","больни́це","больни́ц","больни́цы"],
["по́чта","post office","مكتب البريد","f","L","на по́чте","по́чту","по́чты","по́чте",""],
["музе́й","museum","متحف","m","L","в музе́е","музе́й","музе́я","музе́ю","музе́ев","музе́и"],
["теа́тр","theatre","مسرح","m","L","в теа́тре","теа́тр","теа́тра","теа́тру","теа́тров","теа́тры"],
["мост","bridge","جسر","m","L","на мосту́","мост","моста́","мосту́","мосто́в","мосты́"],
["ры́нок","market","سوق","m","L","на ры́нке","ры́нок","ры́нка","ры́нку","ры́нков","ры́нки"],
["рабо́та","work","عمل","f","L","на рабо́те","рабо́ту","рабо́ты","рабо́те",""],
["о́фис","office","مكتب","m","L","в о́фисе","о́фис","о́фиса","о́фису","о́фисов","о́фисы"],
["университе́т","university","جامعة","m","L","в университе́те","университе́т","университе́та","университе́ту","университе́тов","университе́ты"],
["шко́ла","school","مدرسة","f","L","в шко́ле","шко́лу","шко́лы","шко́ле","школ","шко́лы"],
["уро́к","lesson","درس","m","L","на уро́ке","уро́к","уро́ка","уро́ку","уро́ков","уро́ки"],
["вопро́с","question","سؤال","m","T","","вопро́с","вопро́са","вопро́су","вопро́сов","вопро́сы"],
["авто́бус","bus","حافلة","m","V","в авто́бусе","авто́бус","авто́буса","авто́бусу","авто́бусов","авто́бусы"],
["трамва́й","tram","ترام","m","V","в трамва́е","трамва́й","трамва́я","трамва́ю","трамва́ев","трамва́и"],
["маши́на","car","سيارة","f","V","в маши́не","маши́ну","маши́ны","маши́не","маши́н","маши́ны"],
["по́езд","train","قطار","m","V","в по́езде","по́езд","по́езда","по́езду","поездо́в","поезда́"],
["самолёт","plane","طائرة","m","V","в самолёте","самолёт","самолёта","самолёту","самолётов","самолёты"],
["велосипе́д","bicycle","درّاجة","m","V","на велосипе́де","велосипе́д","велосипе́да","велосипе́ду","велосипе́дов","велосипе́ды"],
["ста́нция","station","محطة","f","L","на ста́нции","ста́нцию","ста́нции","ста́нции","ста́нций","ста́нции"],
["остано́вка","stop","موقف","f","L","на остано́вке","остано́вку","остано́вки","остано́вке","остано́вок","остано́вки"],
["вокза́л","railway station","محطة القطار","m","L","на вокза́ле","вокза́л","вокза́ла","вокза́лу","","вокза́лы"],
["аэропо́рт","airport","مطار","m","L","в аэропорту́","аэропо́рт","аэропо́рта","аэропо́рту","аэропо́ртов","аэропо́рты"],
["биле́т","ticket","تذكرة","m","T","","биле́т","биле́та","биле́ту","биле́тов","биле́ты"],
["вода́","water","ماء","f","F","","во́ду","воды́","воде́",""],
["чай","tea","شاي","m","F","","чай","ча́я","ча́ю",""],
["молоко́","milk","حليب","n","F","","молоко́","молока́","молоку́",""],
["хлеб","bread","خبز","m","F","","хлеб","хле́ба","хле́бу",""],
["сыр","cheese","جبن","m","F","","сыр","сы́ра","сы́ру",""],
["мя́со","meat","لحم","n","F","","мя́со","мя́са","мя́су",""],
["ры́ба","fish","سمك","f","F","","ры́бу","ры́бы","ры́бе",""],
["суп","soup","حساء","m","F","","суп","су́па","су́пу",""],
["сок","juice","عصير","m","F","","сок","со́ка","со́ку",""],
["я́блоко","apple","تفاحة","n","F","","я́блоко","я́блока","я́блоку","я́блок","я́блоки"],
["яйцо́","egg","بيضة","n","F","","яйцо́","яйца́","яйцу́","яи́ц","я́йца"],
["пи́цца","pizza","بيتزا","f","F","","пи́ццу","пи́ццы","пи́цце","","пи́ццы"],
["час","hour","ساعة","m","W","","час","часа́","ча́су","часо́в"],
["мину́та","minute","دقيقة","f","W","","мину́ту","мину́ты","мину́те","мину́т","мину́ты"],
["неде́ля","week","أسبوع","f","W","","неде́лю","неде́ли","неде́ле","неде́ль","неде́ли"],
["день","day","يوم","m","W","","день","дня","дню","дней","дни"],
["ме́сяц","month","شهر","m","W","","ме́сяц","ме́сяца","ме́сяцу","ме́сяцев","ме́сяцы"],
["год","year","سنة","m","W","","год","го́да","го́ду","лет"],
["вре́мя","time","وقت","n","W","","вре́мя","вре́мени","вре́мени",""],
["рубль","rouble","روبل","m","T","","рубль","рубля́","рублю́","рубле́й","рубли́"],
["до́ллар","dollar","دولار","m","T","","до́ллар","до́ллара","до́ллару","до́лларов","до́ллары"],
["ка́рта","card","بطاقة","f","T","","ка́рту","ка́рты","ка́рте","карт","ка́рты"],
["му́зыка","music","موسيقى","f","I","","му́зыку","му́зыки","му́зыке",""],
["поли́тика","politics","سياسة","f","I","","поли́тику","поли́тики","поли́тике",""],
["эконо́мика","economics","اقتصاد","f","I","","эконо́мику","эконо́мики","эконо́мике",""],
["биоло́гия","biology","علم الأحياء","f","I","","биоло́гию","биоло́гии","биоло́гии",""],
["психоло́гия","psychology","علم النفس","f","I","","психоло́гию","психоло́гии","психоло́гии",""],
["фотогра́фия","photography / photo","صورة / تصوير","f","I","","фотогра́фию","фотогра́фии","фотогра́фии",""],
["голова́","head","رأس","f","B","","го́лову","головы́","голове́",""],
["рука́","hand","يد","f","B","","ру́ку","руки́","руке́","","ру́ки"],
["нога́","leg","رِجل","f","B","","но́гу","ноги́","ноге́","","но́ги"],
["спина́","back","ظهر","f","B","","спи́ну","спины́","спине́",""],
["живо́т","belly","بطن","m","B","","живо́т","живота́","животу́",""],
["зуб","tooth","سنّ","m","B","","зуб","зу́ба","зу́бу","зубо́в","зу́бы"],
["го́рло","throat","حلق","n","B","","го́рло","го́рла","го́рлу",""],
["се́рдце","heart","قلب","n","B","","се́рдце","се́рдца","се́рдцу",""],
["у́хо","ear","أذن","n","B","","у́хо","у́ха","у́ху","","у́ши"],
["нос","nose","أنف","m","B","","нос","но́са","но́су",""],
["па́лец","finger","إصبع","m","B","","па́лец","па́льца","па́льцу","па́льцев","па́льцы"],
["лицо́","face","وجه","n","B","на лице́","лицо́","лица́","лицу́",""],
["янва́рь","January","يناير","m","M","в январе́","янва́рь","января́","январю́",""],
["февра́ль","February","فبراير","m","M","в феврале́","февра́ль","февраля́","февралю́",""],
["март","March","مارس","m","M","в ма́рте","март","ма́рта","ма́рту",""],
["апре́ль","April","أبريل","m","M","в апре́ле","апре́ль","апре́ля","апре́лю",""],
["май","May","مايو","m","M","в ма́е","май","ма́я","ма́ю",""],
["ию́нь","June","يونيو","m","M","в ию́не","ию́нь","ию́ня","ию́ню",""],
["ию́ль","July","يوليو","m","M","в ию́ле","ию́ль","ию́ля","ию́лю",""],
["а́вгуст","August","أغسطس","m","M","в а́вгусте","а́вгуст","а́вгуста","а́вгусту",""],
["сентя́брь","September","سبتمبر","m","M","в сентябре́","сентя́брь","сентября́","сентябрю́",""],
["октя́брь","October","أكتوبر","m","M","в октябре́","октя́брь","октября́","октябрю́",""],
["ноя́брь","November","نوفمبر","m","M","в ноябре́","ноя́брь","ноября́","ноябрю́",""],
["дека́брь","December","ديسمبر","m","M","в декабре́","дека́брь","декабря́","декабрю́",""],
["понеде́льник","Monday","الاثنين","m","D","в понеде́льник","понеде́льник","понеде́льника","понеде́льнику",""],
["вто́рник","Tuesday","الثلاثاء","m","D","во вто́рник","вто́рник","вто́рника","вто́рнику",""],
["среда́","Wednesday","الأربعاء","f","D","в сре́ду","сре́ду","среды́","среде́",""],
["четве́рг","Thursday","الخميس","m","D","в четве́рг","четве́рг","четверга́","четвергу́",""],
["пя́тница","Friday","الجمعة","f","D","в пя́тницу","пя́тницу","пя́тницы","пя́тнице",""],
["суббо́та","Saturday","السبت","f","D","в суббо́ту","суббо́ту","суббо́ты","суббо́те",""],
["воскресе́нье","Sunday","الأحد","n","D","в воскресе́нье","воскресе́нье","воскресе́нья","воскресе́нью",""],
["Москва́","Moscow","موسكو","f","C","в Москве́","Москву́","Москвы́","Москве́",""],
["Росси́я","Russia","روسيا","f","C","в Росси́и","Росси́ю","Росси́и","Росси́и",""],
["Пари́ж","Paris","باريس","m","C","в Пари́же","Пари́ж","Пари́жа","Пари́жу",""],
["Петербу́рг","St Petersburg","سانت بطرسبرغ","m","C","в Петербу́рге","Петербу́рг","Петербу́рга","Петербу́ргу",""],
["не́бо","sky","سماء","n","L","","не́бо","не́ба","не́бу",""],
["со́лнце","sun","شمس","n","T","","со́лнце","со́лнца","со́лнцу",""],
["ла́мпа","lamp","مصباح","f","T","","ла́мпу","ла́мпы","ла́мпе","ламп","ла́мпы"],
["ча́шка","cup","فنجان","f","T","","ча́шку","ча́шки","ча́шке","ча́шек","ча́шки"],
["ло́жка","spoon","ملعقة","f","T","","ло́жку","ло́жки","ло́жке","ло́жек","ло́жки"],
["вино́","wine","نبيذ","n","F","","вино́","вина́","вину́",""],
["ку́бик","die (dice)","حجر النرد","m","T","","ку́бик","ку́бика","ку́бику","ку́биков","ку́бики"],
["фи́шка","playing piece","قطعة اللعب","f","T","","фи́шку","фи́шки","фи́шке","фи́шек","фи́шки"],
["оте́ль","hotel","فندق","m","L","в оте́ле","оте́ль","оте́ля","оте́лю","оте́лей","оте́ли"],
["тюрьма́","prison, jail","سجن","f","G","в тюрьме́","тюрьму́","тюрьмы́","тюрьме́","",""],
["аре́нда","rent","إيجار","f","G","","аре́нду","аре́нды","аре́нде","",""],
["игра́","game","لعبة","f","A","","игру́","игры́","игре́","",""],
/* 1.32: the words that were in no made sentence. New kinds: E places you find (no “at the …”), A ideas, S seasons and parts of the day */
["семья́","family","عائلة","f","P","","семью́","семьи́","семье́","семе́й","се́мьи"],
["ребёнок","child","طفل","m","P","","ребёнка","ребёнка","ребёнку","",""],
["челове́к","person","شخص","m","P","","челове́ка","челове́ка","челове́ку","челове́к",""],
["мужчи́на","man","رجل","m","P","","мужчи́ну","мужчи́ны","мужчи́не","мужчи́н","мужчи́ны"],
["же́нщина","woman","امرأة","f","P","","же́нщину","же́нщины","же́нщине","же́нщин","же́нщины"],
["учени́ца","pupil (girl)","تلميذة","f","P","","учени́цу","учени́цы","учени́це","учени́ц","учени́цы"],
["писа́тельница","writer (woman)","كاتبة","f","P","","писа́тельницу","писа́тельницы","писа́тельнице","писа́тельниц","писа́тельницы"],
["писа́тель","writer (man)","كاتب","m","P","","писа́теля","писа́теля","писа́телю","писа́телей","писа́тели"],
["колле́га","colleague","زميلة","f","P","","колле́гу","колле́ги","колле́ге","колле́г","колле́ги"],
["рис","rice","أرز","m","F","","рис","ри́са","ри́су","",""],
["са́хар","sugar","سكّر","m","F","","са́хар","са́хара","са́хару","",""],
["соль","salt","ملح","f","F","","соль","со́ли","со́ли","",""],
["фру́кты","fruit","فواكه","pl","F","","фру́кты","фру́ктов","фру́ктам","",""],
["о́вощи","vegetables","خضار","pl","F","","о́вощи","овоще́й","овоща́м","",""],
["за́втрак","breakfast","فطور","m","F","","за́втрак","за́втрака","за́втраку","",""],
["обе́д","lunch","غداء","m","F","","обе́д","обе́да","обе́ду","",""],
["у́жин","dinner","عشاء","m","F","","у́жин","у́жина","у́жину","",""],
["еда́","food","طعام","f","F","","","еды́","еде́","",""],
["ва́нная","bathroom","حمّام","f","L","в ва́нной","ва́нную","ва́нной","ва́нной","",""],
["туале́т","toilet","دورة المياه","m","L","в туале́те","туале́т","туале́та","туале́ту","туале́тов","туале́ты"],
["вход","entrance","مدخل","m","E","","вход","вхо́да","вхо́ду","вхо́дов","вхо́ды"],
["вы́ход","exit","مخرج","m","E","","вы́ход","вы́хода","вы́ходу","вы́ходов","вы́ходы"],
["доро́га","road","طريق","f","E","","доро́гу","доро́ги","доро́ге","доро́г","доро́ги"],
["перехо́д","crossing","ممرّ عبور","m","E","","перехо́д","перехо́да","перехо́ду","перехо́дов","перехо́ды"],
["рейс","flight","رحلة جوية","m","E","","рейс","ре́йса","ре́йсу","ре́йсов","ре́йсы"],
["ка́сса","till","صندوق الدفع","f","E","","ка́ссу","ка́ссы","ка́ссе","касс","ка́ссы"],
["глаз","eye","عين","m","B","","глаз","гла́за","гла́зу","глаз","глаза́"],
["рот","mouth","فم","m","B","","рот","рта","рту","",""],
["во́лосы","hair","شعر","pl","B","","во́лосы","воло́с","волоса́м","",""],
["ше́я","neck","رقبة","f","B","","ше́ю","ше́и","ше́е","",""],
["плечо́","shoulder","كتف","n","B","","плечо́","плеча́","плечу́","плеч","пле́чи"],
["цена́","price","سعر","f","A","","це́ну","цены́","цене́","",""],
["информа́ция","information","معلومات","f","A","","информа́цию","информа́ции","информа́ции","",""],
["ситуа́ция","situation","وضع","f","A","","ситуа́цию","ситуа́ции","ситуа́ции","",""],
["револю́ция","revolution","ثورة","f","A","","револю́цию","револю́ции","револю́ции","",""],
["эмо́ция","emotion","عاطفة","f","A","","эмо́цию","эмо́ции","эмо́ции","",""],
["реа́кция","reaction","ردّ فعل","f","A","","реа́кцию","реа́кции","реа́кции","",""],
["тради́ция","tradition","تقليد","f","A","","тради́цию","тради́ции","тради́ции","",""],
["организа́ция","organisation","منظمة","f","A","","организа́цию","организа́ции","организа́ции","",""],
["диску́ссия","discussion","نقاش","f","A","","диску́ссию","диску́ссии","диску́ссии","",""],
["оптими́зм","optimism","تفاؤل","m","A","","оптими́зм","оптими́зма","оптими́зму","",""],
["техноло́гия","technology","تكنولوجيا","f","A","","техноло́гию","техноло́гии","техноло́гии","",""],
["профе́ссия","profession","مهنة","f","A","","профе́ссию","профе́ссии","профе́ссии","",""],
["интерне́т","internet","إنترنت","m","A","","интерне́т","интерне́та","интерне́ту","",""],
["любо́вь","love","حبّ","f","A","","любо́вь","любви́","любви́","",""],
 ["жизнь","life","حياة","f","A","","жизнь","жи́зни","жи́зни","",""],
["разгово́р","conversation","محادثة","m","A","","разгово́р","разгово́ра","разгово́ру","",""],
["ход","move","نقلة","m","A","","ход","хо́да","хо́ду","",""],
["счёт","bill","حساب","m","A","","счёт","счёта","счёту","",""],
["у́тро","morning","صباح","n","S","","у́тро","","","",""],
["ве́чер","evening","مساء","m","S","","ве́чер","","","",""],
["ночь","night","ليل","f","S","","ночь","","","",""],
["зима́","winter","شتاء","f","S","","зи́му","","","",""],
["весна́","spring","ربيع","f","S","","весну́","","","",""],
["ле́то","summer","صيف","n","S","","ле́то","","","",""],
["о́сень","autumn","خريف","f","S","","о́сень","","","",""],
/* words from songs (topic "songs"): their sentences only show up once the word is learned in the song */
["океа́н","ocean","محيط","m","L","","океа́н","океа́на","океа́ну",""],
["Ки́ев","Kyiv","كييف","m","C","в Ки́еве","Ки́ев","Ки́ева","Ки́еву",""],
["звезда́","star","نجمة","f","E","","звезду́","звезды́","звезде́","звёзд","звёзды"],
["пе́сня","song","أغنية","f","A","","пе́сню","пе́сни","пе́сне","пе́сен","пе́сни"],
["расска́з","story","قصّة","m","A","","расска́з","расска́за","расска́зу","расска́зов","расска́зы"],
["апельси́н","orange","برتقالة","m","T","","апельси́н","апельси́на","апельси́ну","апельси́нов","апельси́ны"],
["мо́ре","sea","بحر","n","L","","мо́ре","мо́ря","мо́рю","",""],
["луна́","moon","قمر","f","E","","луну́","луны́","луне́","",""],
["шар","ball","كرة","m","T","","шар","ша́ра","ша́ру","","шары́"],
["сло́во","word","كلمة","n","T","","сло́во","сло́ва","сло́ву","слов","слова́"],
["и́мя","name","اسم","n","A","","и́мя","и́мени","и́мени","",""],
["тишина́","silence","هدوء","f","S","","тишину́","","","",""],
["Каза́нь","Kazan","قازان","f","C","в Каза́ни","Каза́нь","Каза́ни","Каза́ни",""],
["Татарста́н","Tatarstan","تتارستان","m","C","в Татарста́не","Татарста́н","Татарста́на","Татарста́ну",""],
["Башкортоста́н","Bashkortostan","باشكورتوستان","m","C","в Башкортоста́не","Башкортоста́н","Башкортоста́на","Башкортоста́ну",""],
["река́","river","نهر","f","E","","реку́","реки́","реке́","рек","ре́ки"],
["мече́ть","mosque","مسجد","f","L","в мече́ти","мече́ть","мече́ти","мече́ти","мече́тей","мече́ти"],
["Кавка́з","the Caucasus","القوقاز","m","C","на Кавка́зе","Кавка́з","Кавка́за","Кавка́зу",""],
["Дагеста́н","Dagestan","داغستان","m","C","в Дагеста́не","Дагеста́н","Дагеста́на","Дагеста́ну",""],
["Чечня́","Chechnya","الشيشان","f","C","в Чечне́","Чечню́","Чечни́","Чечне́",""],
["Ингуше́тия","Ingushetia","إنغوشيا","f","C","в Ингуше́тии","Ингуше́тию","Ингуше́тии","Ингуше́тии",""],
["гора́","mountain","جبل","f","E","","го́ру","горы́","горе́","гор","го́ры"],
["база́р","bazaar, market","بازار","m","L","на база́ре","база́р","база́ра","база́ру","база́ров","база́ры"],
["карма́н","pocket","جيب","m","T","в карма́не","карма́н","карма́на","карма́ну","карма́нов","карма́ны"],
["сунду́к","chest (for storing things)","صندوق","m","T","в сундуке́","сунду́к","сундука́","сундуку́","сундуко́в","сундуки́"],
["хала́т","dressing gown, robe","رداء","m","T","","хала́т","хала́та","хала́ту","хала́тов","хала́ты"],
["каранда́ш","pencil","قلم رصاص","m","T","","каранда́ш","карандаша́","карандашу́","карандаше́й","карандаши́"],
["арбу́з","watermelon","بطّيخة","m","T","","арбу́з","арбу́за","арбу́зу","арбу́зов","арбу́зы"],
["Крым","Crimea","القرم","m","C","в Крыму́","Крым","Кры́ма","Кры́му",""],
["Украи́на","Ukraine","أوكرانيا","f","C","в Украи́не","Украи́ну","Украи́ны","Украи́не",""],
["Бахчисара́й","Bakhchisaray","باختشي سراي","m","C","в Бахчисара́е","Бахчисара́й","Бахчисара́я","Бахчисара́ю",""],
["дворе́ц","palace","قصر","m","E","","дворе́ц","дворца́","дворцу́","дворцо́в","дворцы́"],
["фонта́н","fountain","نافورة","m","E","","фонта́н","фонта́на","фонта́ну","фонта́нов","фонта́ны"],
["шашлы́к","shashlik (meat grilled on skewers)","شيش كباب","m","F","","шашлы́к","шашлыка́","шашлыку́","",""],
["ло́шадь","horse","حصان","f","P","","ло́шадь","ло́шади","ло́шади","лошаде́й","ло́шади"]
],
adjs: [
["хоро́ший","хоро́шая","хоро́шее","хоро́шие","good","جيد","PLTFVWBISAE"],
["плохо́й","плоха́я","плохо́е","плохи́е","bad","سيئ","PLTFVWBISAE"],
["большо́й","больша́я","большо́е","больши́е","big","كبير","PLTVBE"],
["ма́ленький","ма́ленькая","ма́ленькое","ма́ленькие","small","صغير","PLTVBE"],
["но́вый","но́вая","но́вое","но́вые","new","جديد","PLTVIAE"],
["ста́рый","ста́рая","ста́рое","ста́рые","old","قديم","PLTVE"],
["краси́вый","краси́вая","краси́вое","краси́вые","beautiful","جميل","PLTVBS"],
["интере́сный","интере́сная","интере́сное","интере́сные","interesting","مثير للاهتمام","PLTIA"],
["горя́чий","горя́чая","горя́чее","горя́чие","hot","ساخن","F"],
["холо́дный","холо́дная","холо́дное","холо́дные","cold","بارد","FLS"],
["ру́сский","ру́сская","ру́сское","ру́сские","Russian","روسي","PTIA"],
["сла́дкий","сла́дкая","сла́дкое","сла́дкие","sweet","حلو","","апельси́н|я́блоко|чай|сок|вино́|фру́кты"],
["дли́нный","дли́нная","дли́нное","дли́нные","long","طويل","","расска́з|пе́сня|письмо́|день|ночь|ве́чер|зима́|доро́га|у́лица|мост|по́езд|разгово́р|уро́к|презента́ция|стол|во́лосы|ше́я|нос"],
["огро́мный","огро́мная","огро́мное","огро́мные","huge","ضخم","","звезда́|апельси́н|мо́ре|океа́н|го́род|дом|кварти́ра|ку́хня|ко́мната|окно́|стол|дива́н|холоди́льник|мост|парк|магази́н|рестора́н|музе́й|теа́тр|ры́нок|вокза́л|аэропо́рт|самолёт|кот|семья́|луна́|шар"],
["тяжёлый","тяжёлая","тяжёлое","тяжёлые","heavy","ثقيل","","шар|су́мка|стол|стул|дива́н|крова́ть|холоди́льник|компью́тер|кни́га|велосипе́д|дверь|голова́|рука́|нога́"],
["не́жный","не́жная","не́жное","не́жные","tender, gentle","رقيق","","и́мя|рука́|любо́вь|пе́сня|сло́во"]
],
verbs: [
["знать","know","يعرف","зна́ю","зна́ешь","зна́ет","зна́ем","зна́ете","зна́ют","отве́т|Москву́|учи́теля"],
["понима́ть","understand","يفهم","понима́ю","понима́ешь","понима́ет","понима́ем","понима́ете","понима́ют","вопро́с|по-ру́сски"],
["говори́ть","speak","يتكلّم","говорю́","говори́шь","говори́т","говори́м","говори́те","говоря́т","по-ру́сски|по-ара́бски|по-англи́йски|по-тата́рски"],
["жить","live","يسكن","живу́","живёшь","живёт","живём","живёте","живу́т","в Москве́|в Петербу́рге|в Пари́же"],
["рабо́тать","work","يعمل","рабо́таю","рабо́таешь","рабо́тает","рабо́таем","рабо́таете","рабо́тают","в о́фисе|до́ма|в больни́це"],
["чита́ть","read","يقرأ","чита́ю","чита́ешь","чита́ет","чита́ем","чита́ете","чита́ют","кни́гу|письмо́"],
["писа́ть","write","يكتب","пишу́","пи́шешь","пи́шет","пи́шем","пи́шете","пи́шут","письмо́|по-ру́сски"],
["учи́ть","learn, teach","يتعلّم / يعلّم","учу́","у́чишь","у́чит","у́чим","у́чите","у́чат","ру́сский язы́к"],
["идти́","go on foot","يذهب مشيًا","иду́","идёшь","идёт","идём","идёте","иду́т","домо́й|в парк|на рабо́ту|в кино́"],
["е́хать","go by transport","يذهب بوسيلة نقل","е́ду","е́дешь","е́дет","е́дем","е́дете","е́дут","на метро́|в Москву́|домо́й|на такси́"],
["есть","eat","يأكل","ем","ешь","ест","еди́м","еди́те","едя́т","суп|ры́бу|хлеб"],
["пить","drink","يشرب","пью","пьёшь","пьёт","пьём","пьёте","пьют","чай|ко́фе|во́ду"],
["ждать","wait","ينتظر","жду","ждёшь","ждёт","ждём","ждёте","ждут","авто́бус|дру́га|ма́му"],
["спать","sleep","ينام","сплю","спишь","спит","спим","спи́те","спят","до́ма|но́чью"],
["мочь","can","يستطيع","могу́","мо́жешь","мо́жет","мо́жем","мо́жете","мо́гут","чита́ть|рабо́тать"],
["ви́деть","see","يرى","ви́жу","ви́дишь","ви́дит","ви́дим","ви́дите","ви́дят","дом|го́род|ста́нцию"],
["ду́мать","think","يفكّر","ду́маю","ду́маешь","ду́мает","ду́маем","ду́маете","ду́мают",""],
["люби́ть","love","يحبّ","люблю́","лю́бишь","лю́бит","лю́бим","лю́бите","лю́бят","ма́му|му́зыку|ко́фе"],
["хоте́ть","want","يريد","хочу́","хо́чешь","хо́чет","хоти́м","хоти́те","хотя́т","ко́фе|спать|пи́ццу"],
["обе́дать","have lunch","يتغدّى","обе́даю","обе́даешь","обе́дает","обе́даем","обе́даете","обе́дают","в кафе́|до́ма"],
["отдыха́ть","rest","يرتاح","отдыха́ю","отдыха́ешь","отдыха́ет","отдыха́ем","отдыха́ете","отдыха́ют","до́ма|в па́рке"],
["игра́ть","play","يلعب","игра́ю","игра́ешь","игра́ет","игра́ем","игра́ете","игра́ют","в «Монопо́лию»|до́ма"],
["покупа́ть","buy","يشتري","покупа́ю","покупа́ешь","покупа́ет","покупа́ем","покупа́ете","покупа́ют","дом|у́лицу|хлеб|биле́т"],
["плати́ть","pay","يدفع","плачу́","пла́тишь","пла́тит","пла́тим","пла́тите","пла́тят","аре́нду"],
["обнима́ть","hug","يعانق","обнима́ю","обнима́ешь","обнима́ет","обнима́ем","обнима́ете","обнима́ют","ма́му|ребёнка|дру́га"],
["целова́ть","kiss","يقبّل","целу́ю","целу́ешь","целу́ет","целу́ем","целу́ете","целу́ют","ма́му|ребёнка"]
],

/* ============ Arabic for the generated sentences ============
   The app builds an Arabic sentence for every combination, so Arabic mode never falls back to English.
   arNouns: russian → [Arabic singular without ال, Arabic gender m/f, Arabic plural ("" if never needed), flags, collective]
     flags: h a person · p a name (no ال) · i two nouns, "X of Y" (مكتب بريد → مكتب البريد) · a noun + describing word (عرض تقديمي)
            P the Arabic word is already plural (أطفال) · d it is already dual (والدان) · D its "many" is a pair (يدان, not أيدٍ)
     collective: the "in general" word for food you love (تفاح, not تفاحة)
   arAdjs: Arabic adjective → [men or mixed group, women] for people in the plural. Other agreement is regular.
   arVerbs: russian infinitive → present tense: أنا · أنتِ · هي · هو · نحن · أنتم · هم · أنتما (for two people). */
arNouns:{
"ма́ма":["أمّ","f","أمّهات","h"],"па́па":["أب","m","آباء","h"],"брат":["أخ","m","إخوة","h"],"сестра́":["أخت","f","أخوات","h"],
"сын":["ابن","m","أبناء","h"],"дочь":["ابنة","f","بنات","h"],"муж":["زوج","m","أزواج","h"],"жена́":["زوجة","f","زوجات","h"],
"подру́га":["صديقة","f","صديقات","h"],"друг":["صديق","m","أصدقاء","h"],"ба́бушка":["جدّة","f","جدّات","h"],"де́душка":["جدّ","m","أجداد","h"],
"сосе́дка":["جارة","f","جارات","h"],"сосе́д":["جار","m","جيران","h"],"кот":["قطّ","m","قطط"],"ко́шка":["قطّة","f","قطط"],
"учи́тельница":["معلّمة","f","معلّمات","h"],"учи́тель":["معلّم","m","معلّمون","h"],"студе́нтка":["طالبة","f","طالبات","h"],"студе́нт":["طالب","m","طلّاب","h"],
"врач":["طبيب","m","أطبّاء","h"],"води́тель":["سائق","m","سائقون","h"],"тури́стка":["سائحة","f","سائحات","h"],"тури́ст":["سائح","m","سيّاح","h"],
"журнали́стка":["صحفية","f","صحفيات","h"],"учени́к":["تلميذ","m","تلاميذ","h"],"журнали́ст":["صحفي","m","صحفيون","h"],
"де́ти":["أطفال","m","","hP"],"лю́ди":["ناس","m","","hP"],"роди́тели":["والدان","m","","hd"],
"дом":["بيت","m","بيوت"],"кварти́ра":["شقّة","f","شقق"],"ко́мната":["غرفة","f","غرف"],"ку́хня":["مطبخ","m","مطابخ"],
"окно́":["نافذة","f","نوافذ"],"дверь":["باب","m","أبواب"],"стол":["طاولة","f","طاولات"],"стул":["كرسي","m","كراسي"],
"крова́ть":["سرير","m","أسرّة"],"дива́н":["أريكة","f","أرائك"],"холоди́льник":["ثلّاجة","f","ثلّاجات"],"телефо́н":["هاتف","m","هواتف"],
"компью́тер":["حاسوب","m","حواسيب"],"кни́га":["كتاب","m","كتب"],"ключ":["مفتاح","m","مفاتيح"],"су́мка":["حقيبة","f","حقائب"],
"письмо́":["رسالة","f","رسائل"],"де́ньги":["مال","m",""],"презента́ция":["عرض تقديمي","m","عروض تقديمية","a"],
"го́род":["مدينة","f","مدن"],"у́лица":["شارع","m","شوارع"],"центр":["مركز","m","مراكز"],"магази́н":["متجر","m","متاجر"],
"рестора́н":["مطعم","m","مطاعم"],"парк":["حديقة","f","حدائق"],"банк":["بنك","m","بنوك"],"апте́ка":["صيدلية","f","صيدليات"],
"больни́ца":["مستشفى","m","مستشفيات"],"по́чта":["مكتب بريد","m","مكاتب بريد","i"],"музе́й":["متحف","m","متاحف"],"теа́тр":["مسرح","m","مسارح"],
"мост":["جسر","m","جسور"],"ры́нок":["سوق","m","أسواق"],"рабо́та":["عمل","m",""],"о́фис":["مكتب","m","مكاتب"],
"университе́т":["جامعة","f","جامعات"],"шко́ла":["مدرسة","f","مدارس"],"уро́к":["درس","m","دروس"],"вопро́с":["سؤال","m","أسئلة"],
"авто́бус":["حافلة","f","حافلات"],"трамва́й":["ترام","m","ترامات"],"маши́на":["سيارة","f","سيارات"],"по́езд":["قطار","m","قطارات"],
"самолёт":["طائرة","f","طائرات"],"велосипе́д":["درّاجة","f","درّاجات"],"ста́нция":["محطة","f","محطات"],"остано́вка":["موقف","m","مواقف"],
"вокза́л":["محطة قطار","f","محطات قطار","i"],"аэропо́рт":["مطار","m","مطارات"],"биле́т":["تذكرة","f","تذاكر"],
"вода́":["ماء","m",""],"чай":["شاي","m",""],"молоко́":["حليب","m",""],"хлеб":["خبز","m",""],"сыр":["جبن","m",""],"мя́со":["لحم","m",""],
"ры́ба":["سمك","m",""],"суп":["حساء","m",""],"сок":["عصير","m",""],"я́блоко":["تفاحة","f","تفاحات","","تفاح"],"яйцо́":["بيضة","f","بيضات","","بيض"],
"пи́цца":["بيتزا","f","بيتزات"],"час":["ساعة","f","ساعات"],"мину́та":["دقيقة","f","دقائق"],"неде́ля":["أسبوع","m","أسابيع"],
"день":["يوم","m","أيام"],"ме́сяц":["شهر","m","أشهر"],"год":["سنة","f","سنوات"],"вре́мя":["وقت","m",""],
"рубль":["روبل","m","روبلات"],"до́ллар":["دولار","m","دولارات"],"ка́рта":["بطاقة","f","بطاقات"],
"му́зыка":["موسيقى","f",""],"поли́тика":["سياسة","f",""],"эконо́мика":["اقتصاد","m",""],"биоло́гия":["علم أحياء","m","","i"],
"психоло́гия":["علم نفس","m","","i"],"фотогра́фия":["تصوير","m",""],
"голова́":["رأس","m",""],"рука́":["يد","f","يدان","D"],"нога́":["رجل","f","رجلان","D"],"спина́":["ظهر","m",""],"живо́т":["بطن","m",""],
"зуб":["سنّ","f","أسنان"],"го́рло":["حلق","m",""],"се́рдце":["قلب","m",""],"у́хо":["أذن","f","أذنان","D"],"нос":["أنف","m",""],
"па́лец":["إصبع","m","أصابع"],"лицо́":["وجه","m",""],
"янва́рь":["يناير","m","","p"],"февра́ль":["فبراير","m","","p"],"март":["مارس","m","","p"],"апре́ль":["أبريل","m","","p"],
"май":["مايو","m","","p"],"ию́нь":["يونيو","m","","p"],"ию́ль":["يوليو","m","","p"],"а́вгуст":["أغسطس","m","","p"],
"сентя́брь":["سبتمبر","m","","p"],"октя́брь":["أكتوبر","m","","p"],"ноя́брь":["نوفمبر","m","","p"],"дека́брь":["ديسمبر","m","","p"],
"понеде́льник":["الاثنين","m","","p"],"вто́рник":["الثلاثاء","m","","p"],"среда́":["الأربعاء","m","","p"],"четве́рг":["الخميس","m","","p"],
"пя́тница":["الجمعة","f","","p"],"суббо́та":["السبت","m","","p"],"воскресе́нье":["الأحد","m","","p"],
"Москва́":["موسكو","f","","p"],"Росси́я":["روسيا","f","","p"],
"Пари́ж":["باريس","f","","p"],"Петербу́рг":["سانت بطرسبرغ","f","","p"],"Ки́ев":["كييف","f","","p"],
"Каза́нь":["قازان","f","","p"],"Татарста́н":["تتارستان","f","","p"],"Башкортоста́н":["باشكورتوستان","f","","p"],"Кавка́з":["القوقاز","m","","p"],"Дагеста́н":["داغستان","f","","p"],"Чечня́":["الشيشان","f","","p"],"Ингуше́тия":["إنغوشيا","f","","p"],
"Крым":["القرم","f","","p"],"Украи́на":["أوكرانيا","f","","p"],"Бахчисара́й":["باختشي سراي","f","","p"],"дворе́ц":["قصر","m","قصور"],"фонта́н":["نافورة","f","نوافير"],"шашлы́к":["شيش كباب","m","","i"],
"река́":["نهر","m","أنهار"],"гора́":["جبل","m","جبال"],"мече́ть":["مسجد","m","مساجد"],"база́р":["بازار","m","بازارات"],"карма́н":["جيب","m","جيوب"],"сунду́к":["صندوق","m","صناديق"],"хала́т":["رداء","m","أردية"],"каранда́ш":["قلم رصاص","m","أقلام رصاص","i"],"арбу́з":["بطّيخة","f","بطّيخات","","بطّيخ"],"ло́шадь":["حصان","m","أحصنة"],
"не́бо":["سماء","f",""],"со́лнце":["شمس","f",""],"ла́мпа":["مصباح","m","مصابيح"],"ча́шка":["فنجان","m","فناجين"],
"ло́жка":["ملعقة","f","ملاعق"],"вино́":["نبيذ","m",""],"ку́бик":["حجر نرد","m","أحجار نرد","i"],"фи́шка":["قطعة لعب","f","قطع لعب","i"],
"оте́ль":["فندق","m","فنادق"],"тюрьма́":["سجن","m",""],"аре́нда":["إيجار","m",""],"игра́":["لعبة","f","ألعاب"],
"семья́":["عائلة","f","عائلات"],"звезда́":["نجمة","f","نجوم"],"луна́":["قمر","m",""],"шар":["كرة","f","كرات"],"сло́во":["كلمة","f","كلمات"],"и́мя":["اسم","m",""],"тишина́":["هدوء","m",""],"пе́сня":["أغنية","f","أغانٍ"],"расска́з":["قصّة","f","قصص"],"апельси́н":["برتقالة","f","برتقالات","","برتقال"],"мо́ре":["بحر","m",""],"ребёнок":["طفل","m","","h"],"челове́к":["شخص","m","أشخاص","h"],"мужчи́на":["رجل","m","رجال","h"],"же́нщина":["امرأة","f","نساء","h"],"учени́ца":["تلميذة","f","تلميذات","h"],"писа́тельница":["كاتبة","f","كاتبات","h"],"писа́тель":["كاتب","m","كتّاب","h"],"колле́га":["زميلة","f","زميلات","h"],"рис":["أرزّ","m",""],"са́хар":["سكّر","m",""],"соль":["ملح","m",""],"фру́кты":["فواكه","f","","P"],"о́вощи":["خضار","f","","P"],"за́втрак":["فطور","m",""],"обе́д":["غداء","m",""],"у́жин":["عشاء","m",""],"еда́":["طعام","m",""],"ва́нная":["حمّام","m",""],"туале́т":["دورة مياه","f","دورات مياه","i"],"вход":["مدخل","m","مداخل"],"вы́ход":["مخرج","m","مخارج"],"доро́га":["طريق","m","طرق"],"перехо́д":["ممرّ عبور","m","ممرّات عبور","i"],"рейс":["رحلة جوية","f","رحلات جوية","a"],"ка́сса":["صندوق دفع","m","صناديق دفع","i"],"глаз":["عين","f","عينان","D"],"рот":["فم","m",""],"во́лосы":["شعر","m",""],"ше́я":["رقبة","f",""],"плечо́":["كتف","f","كتفان","D"],"цена́":["سعر","m",""],"информа́ция":["معلومات","f","","P"],"ситуа́ция":["وضع","m",""],"револю́ция":["ثورة","f",""],"эмо́ция":["عاطفة","f",""],"реа́кция":["ردّ فعل","m","","i"],"тради́ция":["تقليد","m",""],"организа́ция":["منظّمة","f",""],"диску́ссия":["نقاش","m",""],"оптими́зм":["تفاؤل","m",""],"техноло́гия":["تكنولوجيا","f",""],"профе́ссия":["مهنة","f",""],"интерне́т":["إنترنت","m",""],"любо́вь":["حبّ","m",""],"жизнь":["حياة","f",""],"разгово́р":["محادثة","f",""],"ход":["نقلة","f",""],"счёт":["حساب","m",""],"у́тро":["صباح","m",""],"ве́чер":["مساء","m",""],"ночь":["ليلة","f",""],"зима́":["شتاء","m",""],"весна́":["ربيع","m",""],"ле́то":["صيف","m",""],"о́сень":["خريف","m",""],"океа́н":["محيط","m",""]
},
arAdjs:{"جيد":["جيدون","جيدات"],"سيئ":["سيئون","سيئات"],"كبير":["كبار","كبيرات"],"صغير":["صغار","صغيرات"],"جديد":["جدد","جديدات"],
"قديم":["قدامى","قديمات"],"جميل":["جميلون","جميلات"],"مثير للاهتمام":["مثيرون للاهتمام","مثيرات للاهتمام"],"روسي":["روس","روسيات"],
"ساخن":["ساخنون","ساخنات"],"بارد":["باردون","باردات"]},
arVerbs:{
"знать":"أعرف تعرفين تعرف يعرف نعرف تعرفون يعرفون تعرفان",
"понима́ть":"أفهم تفهمين تفهم يفهم نفهم تفهمون يفهمون تفهمان",
"говори́ть":"أتكلّم تتكلّمين تتكلّم يتكلّم نتكلّم تتكلّمون يتكلّمون تتكلّمان",
"жить":"أسكن تسكنين تسكن يسكن نسكن تسكنون يسكنون تسكنان",
"рабо́тать":"أعمل تعملين تعمل يعمل نعمل تعملون يعملون تعملان",
"чита́ть":"أقرأ تقرئين تقرأ يقرأ نقرأ تقرؤون يقرؤون تقرآن",
"писа́ть":"أكتب تكتبين تكتب يكتب نكتب تكتبون يكتبون تكتبان",
"учи́ть":"أتعلّم تتعلّمين تتعلّم يتعلّم نتعلّم تتعلّمون يتعلّمون تتعلّمان",
"идти́":"أذهب تذهبين تذهب يذهب نذهب تذهبون يذهبون تذهبان",
"е́хать":"أذهب تذهبين تذهب يذهب نذهب تذهبون يذهبون تذهبان",
"есть":"آكل تأكلين تأكل يأكل نأكل تأكلون يأكلون تأكلان",
"пить":"أشرب تشربين تشرب يشرب نشرب تشربون يشربون تشربان",
"ждать":"أنتظر تنتظرين تنتظر ينتظر ننتظر تنتظرون ينتظرون تنتظران",
"спать":"أنام تنامين تنام ينام ننام تنامون ينامون تنامان",
"мочь":"أستطيع تستطيعين تستطيع يستطيع نستطيع تستطيعون يستطيعون تستطيعان",
"ви́деть":"أرى ترين ترى يرى نرى ترون يرون تريان",
"ду́мать":"أظنّ تظنّين تظنّ يظنّ نظنّ تظنّون يظنّون تظنّان",
"люби́ть":"أحبّ تحبّين تحبّ يحبّ نحبّ تحبّون يحبّون تحبّان",
"хоте́ть":"أريد تريدين تريد يريد نريد تريدون يريدون تريدان",
"обе́дать":"أتغدّى تتغدّين تتغدّى يتغدّى نتغدّى تتغدّون يتغدّون تتغدّيان",
"отдыха́ть":"أرتاح ترتاحين ترتاح يرتاح نرتاح ترتاحون يرتاحون ترتاحان",
"игра́ть":"ألعب تلعبين تلعب يلعب نلعب تلعبون يلعبون تلعبان",
"покупа́ть":"أشتري تشترين تشتري يشتري نشتري تشترون يشترون تشتريان",
"плати́ть":"أدفع تدفعين تدفع يدفع ندفع تدفعون يدفعون تدفعان",
"обнима́ть":"أعانق تعانقين تعانق يعانق نعانق تعانقون يعانقون تعانقان",
"целова́ть":"أقبّل تقبّلين تقبّل يقبّل نقبّل تقبّلون يقبّلون تقبّلان"
},

/* ============ words: [russian, English, Arabic, topic, principles] ============ */
words: [
/* hello */
["здра́вствуйте","hello (polite)","مرحبًا (رسمي)","hello",""],
["приве́т","hi","أهلًا","hello",""],
["до свида́ния","goodbye","مع السلامة","hello",""],
["пока́","bye","إلى اللقاء","hello",""],
["спаси́бо","thank you","شكرًا","hello","stress"],
["пожа́луйста","please / you're welcome","من فضلك / عفوًا","hello","stress"],
["да","yes","نعم","hello",""],
["нет","no","لا","hello",""],
["извини́те","excuse me / sorry","عفوًا / ⟦آسفة|آسف⟧","hello",""],
["хорошо́","good / fine","جيد / حسنًا","hello","stress"],
["как","how","كيف","hello",""],
["что","what","ماذا","hello",""],
["где","where","أين","hello",""],
["кто","who","من","hello",""],
["э́то","this / it is","هذا","hello","no-is"],
["я","I","أنا","hello",""],
["ты","you (a friend)","أنتِ / أنتَ (لصديقة أو صديق)","hello",""],
["вы","you (polite, or many)","حضرتك / أنتم","hello",""],
["он","he","هو","hello",""],
["она́","she","هي","hello",""],
["мы","we","نحن","hello",""],
["они́","they","هم","hello",""],
["и","and","و","hello",""],
["а","and, while (contrast)","وَ، أمّا","hello",""],
["но","but","لكن","hello",""],
["вот","here is, there is","ها هو، هذا","hello",""],
["то́же","too, also","أيضًا","hello",""],
["мно́го","a lot","كثير","hello","numbers"],
["ма́ло","a little, few","قليل","hello","numbers"],
["коне́чно","of course","طبعًا","hello",""],
["всё","everything","كل شيء","hello",""],
["когда́","when","متى","hello",""],
["и́ли","or","أو","hello",""],
["куда́","where to","إلى أين","hello",""],

/* people */
["ма́ма","mum","أمّ","people","acc-fem moy-tvoy"],
["па́па","dad","أب","people","acc-fem moy-tvoy"],
["брат","brother","أخ","people","acc-masc"],
["сестра́","sister","أخت","people","acc-fem"],
["сын","son","ابن","people","acc-masc"],
["дочь","daughter","ابنة","people","moy-tvoy acc-fem"],
["муж","husband","زوج","people","acc-masc"],
["жена́","wife","زوجة","people","acc-fem"],
["подру́га","friend (woman)","صديقة","people","acc-fem"],
["друг","friend (man)","صديق","people","acc-masc"],
["семья́","family","عائلة","people","moy-tvoy"],
["ребёнок","child","طفل","people",""],
["де́ти","children","أطفال","people",""],
["роди́тели","parents","الوالدان","people",""],
["ба́бушка","grandmother","جدّة","people",""],
["де́душка","grandfather","جدّ","people","moy-tvoy"],
["челове́к","person","إنسان / شخص","people",""],
["лю́ди","people","ناس","people",""],
["мужчи́на","man","رجل","people","moy-tvoy"],
["же́нщина","woman","امرأة","people",""],
["сосе́дка","neighbour (woman)","جارة","people","acc-fem"],
["сосе́д","neighbour (man)","جار","people","acc-masc"],
["любо́вь","love","حبّ","people","roots"],

/* food */
["вода́","water","ماء","food","acc-fem stress"],
["чай","tea","شاي","food",""],
["ко́фе","coffee","قهوة","food","moy-tvoy acc-masc"],
["молоко́","milk","حليب","food","stress"],
["хлеб","bread","خبز","food",""],
["сыр","cheese","جبن","food",""],
["мя́со","meat","لحم","food",""],
["ры́ба","fish","سمك","food","acc-fem"],
["рис","rice","أرز","food",""],
["суп","soup","حساء","food",""],
["сок","juice","عصير","food",""],
["са́хар","sugar","سكّر","food",""],
["соль","salt","ملح","food",""],
["я́блоко","apple","تفاحة","food",""],
["фру́кты","fruit","فواكه","food",""],
["о́вощи","vegetables","خضار","food",""],
["яйцо́","egg","بيضة","food",""],
["за́втрак","breakfast","فطور","food",""],
["обе́д","lunch","غداء","food","roots"],
["у́жин","dinner","عشاء","food",""],
["пи́цца","pizza","بيتزا","food","acc-fem"],
["вку́сно","tasty","لذيذ","food",""],
["еда́","food","طعام","food","roots"],
["вино́","wine","نبيذ","food",""],

/* home */
["дом","house / building","بيت / مبنى","home","acc-masc"],
["кварти́ра","flat","شقّة","home","stress"],
["ко́мната","room","غرفة","home","v-prep stress"],
["ку́хня","kitchen","مطبخ","home","v-prep"],
["ва́нная","bathroom","حمّام","home",""],
["туале́т","toilet","دورة المياه","home",""],
["окно́","window","نافذة","home","moy-tvoy"],
["дверь","door","باب","home","moy-tvoy"],
["стол","table","طاولة","home","v-prep"],
["стул","chair","كرسي","home",""],
["крова́ть","bed","سرير","home",""],
["дива́н","sofa","أريكة","home",""],
["холоди́льник","fridge","ثلّاجة","home",""],
["телефо́н","phone","هاتف","home","acc-masc moy-tvoy"],
["компью́тер","computer","حاسوب","home",""],
["кни́га","book","كتاب","home","acc-fem moy-tvoy"],
["ключ","key","مفتاح","home",""],
["кот","cat (male)","قطّ","home","acc-masc"],
["ко́шка","cat (female)","قطّة","home",""],
["письмо́","letter","رسالة","home","roots"],
["ла́мпа","lamp","مصباح","home","acc-fem moy-tvoy"],
["ча́шка","cup","فنجان","home","acc-fem moy-tvoy"],
["ло́жка","spoon","ملعقة","home","acc-fem moy-tvoy"],

/* city */
["го́род","city","مدينة","city","acc-masc stress"],
["у́лица","street","شارع","city","v-prep"],
["центр","centre","مركز","city",""],
["магази́н","shop","متجر","city","v-prep"],
["рестора́н","restaurant","مطعم","city","v-prep lookalike"],
["кафе́","café","مقهى","city","v-prep"],
["парк","park","حديقة عامة","city","v-prep"],
["банк","bank","بنك","city",""],
["апте́ка","pharmacy","صيدلية","city","lookalike"],
["больни́ца","hospital","مستشفى","city",""],
["по́чта","post office","مكتب البريد","city",""],
["музе́й","museum","متحف","city",""],
["теа́тр","theatre","مسرح","city","lookalike"],
["мост","bridge","جسر","city",""],
["вход","entrance","مدخل","city","hod"],
["вы́ход","exit","مخرج","city","hod"],
["нале́во","to the left","إلى اليسار","city",""],
["напра́во","to the right","إلى اليمين","city",""],
["пря́мо","straight ahead","إلى الأمام","city",""],
["здесь","here","هنا","city",""],
["там","there","هناك","city",""],
["Москва́","Moscow","موسكو","city","v-prep"],
["Пари́ж","Paris","باريس","city","v-prep"],
["Петербу́рг","St Petersburg","سانت بطرسبرغ","city","v-prep"],
["кино́","cinema, the movies","سينما","city",""],

/* transport */
["метро́","metro","مترو","transport","v-prep"],
["авто́бус","bus","حافلة","transport","acc-masc v-prep"],
["трамва́й","tram","ترام","transport",""],
["такси́","taxi","تاكسي","transport","v-prep"],
["маши́на","car","سيارة","transport","acc-fem"],
["по́езд","train","قطار","transport","stress"],
["самолёт","plane","طائرة","transport",""],
["велосипе́д","bicycle","درّاجة","transport",""],
["ста́нция","station","محطة","transport","tion v-prep"],
["остано́вка","stop (bus, tram)","موقف","transport","stress"],
["вокза́л","railway station","محطة القطار","transport",""],
["аэропо́рт","airport","مطار","transport",""],
["биле́т","ticket","تذكرة","transport",""],
["доро́га","road","طريق","transport","stress"],
["перехо́д","crossing / underpass","ممرّ عبور","transport","hod"],
["пешко́м","on foot","مشيًا","transport",""],
["рейс","flight","رحلة جوية","transport",""],

/* body */
["голова́","head","رأس","body","stress"],
["лицо́","face","وجه","body",""],
["глаз","eye","عين","body",""],
["глаза́","eyes","عينان","body","nravitsya"],
["у́хо","ear","أذن","body",""],
["нос","nose","أنف","body",""],
["рот","mouth","فم","body",""],
["зуб","tooth","سنّ","body",""],
["во́лосы","hair","شعر","body",""],
["ше́я","neck","رقبة","body",""],
["плечо́","shoulder","كتف","body",""],
["рука́","hand / arm","يد","body","acc-fem"],
["па́лец","finger","إصبع","body",""],
["спина́","back","ظهر","body",""],
["живо́т","belly","بطن","body",""],
["нога́","leg / foot","رِجل / قدم","body",""],
["се́рдце","heart","قلب","body",""],
["го́рло","throat","حلق","body",""],
["бо́льно","it hurts / painful","يؤلم / مؤلم","body",""],

/* days */
["сего́дня","today","اليوم","days","stress"],
["за́втра","tomorrow","غدًا","days",""],
["вчера́","yesterday","أمس","days",""],
["сейча́с","now","الآن","days",""],
["у́тро","morning","صباح","days",""],
["день","day","يوم / نهار","days","moy-tvoy"],
["ве́чер","evening","مساء","days",""],
["ночь","night","ليل","days",""],
["час","hour","ساعة","days","numbers"],
["мину́та","minute","دقيقة","days","numbers"],
["неде́ля","week","أسبوع","days",""],
["вре́мя","time","وقت","days","moy-tvoy u-menya"],
["понеде́льник","Monday","الاثنين","days",""],
["вто́рник","Tuesday","الثلاثاء","days",""],
["среда́","Wednesday","الأربعاء","days","acc-fem"],
["четве́рг","Thursday","الخميس","days",""],
["пя́тница","Friday","الجمعة","days","acc-fem stress"],
["суббо́та","Saturday","السبت","days","acc-fem stress"],
["воскресе́нье","Sunday","الأحد","days",""],

/* months */
["янва́рь","January","يناير","months","v-prep"],
["февра́ль","February","فبراير","months","v-prep"],
["март","March","مارس","months","v-prep"],
["апре́ль","April","أبريل","months","v-prep"],
["май","May","مايو","months","v-prep"],
["ию́нь","June","يونيو","months","v-prep"],
["ию́ль","July","يوليو","months","v-prep"],
["а́вгуст","August","أغسطس","months","v-prep"],
["сентя́брь","September","سبتمبر","months","v-prep"],
["октя́брь","October","أكتوبر","months","v-prep"],
["ноя́брь","November","نوفمبر","months","v-prep"],
["дека́брь","December","ديسمبر","months","v-prep"],
["ме́сяц","month","شهر","months",""],
["год","year","سنة","months","numbers"],
["зима́","winter","شتاء","months",""],
["весна́","spring","ربيع","months",""],
["ле́то","summer","صيف","months",""],
["о́сень","autumn","خريف","months",""],
["со́лнце","sun","شمس","months",""],
["не́бо","sky","سماء","months",""],

/* numbers */
["оди́н","one","واحد","numbers","numbers"],
["два","two","اثنان","numbers","numbers"],
["три","three","ثلاثة","numbers","numbers"],
["четы́ре","four","أربعة","numbers","numbers"],
["пять","five","خمسة","numbers","numbers"],
["шесть","six","ستة","numbers","numbers"],
["семь","seven","سبعة","numbers",""],
["во́семь","eight","ثمانية","numbers",""],
["де́вять","nine","تسعة","numbers",""],
["де́сять","ten","عشرة","numbers","numbers"],
["два́дцать","twenty","عشرون","numbers","numbers"],
["сто","a hundred","مئة","numbers",""],
["пятьсо́т","five hundred","خمسمئة","numbers",""],
["ты́сяча","a thousand","ألف","numbers",""],

/* verbs (the I-form, as you'd say it) */
["ви́жу","I see","أرى","verbs","ya-form"],
["люблю́","I love","أحبّ","verbs","ya-form roots"],
["хочу́","I want","أريد","verbs","ya-form"],
["зна́ю","I know","أعرف","verbs","ya-form"],
["понима́ю","I understand","أفهم","verbs","ya-form"],
["говорю́","I speak / I say","أتكلّم / أقول","verbs","ya-form roots"],
["живу́","I live","أسكن","verbs","ya-form roots"],
["рабо́таю","I work","أعمل","verbs","ya-form roots"],
["чита́ю","I read","أقرأ","verbs","ya-form roots"],
["пишу́","I write","أكتب","verbs","ya-form roots"],
["иду́","I'm going (on foot)","أذهب (مشيًا)","verbs","ya-form"],
["е́ду","I'm going (by transport)","أذهب (بوسيلة نقل)","verbs","ya-form"],
["ем","I eat","آكل","verbs","roots"],
["пью","I drink","أشرب","verbs","ya-form"],
["жду","I wait","أنتظر","verbs","ya-form"],
["сплю","I sleep","أنام","verbs","ya-form"],
["могу́","I can","أستطيع","verbs","ya-form"],
["учу́","I learn, I teach","أتعلّم / أعلّم","verbs","ya-form roots"],
["обе́даю","I have lunch","أتغدّى","verbs","ya-form roots"],
["отдыха́ю","I rest","أرتاح","verbs","ya-form"],
["ду́маю","I think","أفكّر","verbs","ya-form"],

/* describe */
["хоро́ший","good","جيد","describe",""],
["плохо́й","bad","سيئ","describe",""],
["большо́й","big","كبير","describe",""],
["ма́ленький","small","صغير","describe",""],
["но́вый","new","جديد","describe",""],
["ста́рый","old","قديم","describe",""],
["краси́вый","beautiful","جميل","describe",""],
["интере́сный","interesting","مثير للاهتمام","describe",""],
["горя́чий","hot (to touch)","ساخن","describe",""],
["холо́дный","cold","بارد","describe",""],
["хо́лодно","it's cold","الجو بارد","describe",""],
["тепло́","it's warm","الجو دافئ","describe",""],
["о́чень","very","جدًّا","describe",""],
["ру́сский","Russian","روسي","describe","moy-tvoy"],
["пло́хо","badly, it is bad","سيئ، بشكل سيئ","describe","nravitsya"],
["интере́сно","it is interesting","مثير للاهتمام","describe","nravitsya"],
["темно́","it's dark","الجو مظلم","describe",""],
["лу́чше","better","أفضل","describe",""],
 /* joining words (1.49) */
 ["почему́", "why", "لماذا", "links", ""],
 ["потому́ что", "because", "لأنّ", "links", "join"],
 ["е́сли", "if", "إذا", "links", "join"],
 ["пото́м", "then, later", "ثمّ، لاحقًا", "links", "join"],
 ["то́лько", "only, just", "فقط", "links", "join"],
 ["уже́", "already", "بالفعل", "links", "join"],
 ["ещё", "still, more", "ما زال، المزيد", "links", "join"],
 ["без", "without", "بدون", "links", "u-menya"],
 ["для", "for", "من أجل", "links", "u-menya"],
 ["по́сле", "after", "بعد", "links", "u-menya"],

/* shop */
["де́ньги","money","مال / نقود","shop",""],
["до́ллар","dollar","دولار","shop",""],
["рубль","rouble","روبل","shop","numbers"],
["цена́","price","سعر","shop",""],
["ка́рта","card","بطاقة","shop",""],
["ры́нок","market","سوق","shop",""],
["ка́сса","till","صندوق الدفع","shop","lookalike"],
["су́мка","bag","حقيبة","shop",""],
["до́рого","expensive","غالٍ","shop",""],
["дёшево","cheap","رخيص","shop",""],
["ско́лько","how much / how many","كم","shop",""],
["купи́ть","to buy","يشتري","shop",""],

/* work */
["рабо́та","work / job","عمل","work","v-prep stress roots"],
["о́фис","office","مكتب","work",""],
["университе́т","university","جامعة","work","v-prep"],
["шко́ла","school","مدرسة","work",""],
["учи́тельница","teacher (woman)","معلّمة","work","doer roots"],
["учи́тель","teacher (man; formally a woman too)","معلّم","work","doer acc-masc roots"],
["учени́ца","pupil (girl)","تلميذة","work","roots"],
["учени́к","pupil (boy)","تلميذ","work","doer roots"],
["студе́нтка","student (woman)","طالبة","work","acc-fem no-is"],
["студе́нт","student (man)","طالب","work","acc-masc no-is"],
["врач","doctor","طبيب","work","acc-masc no-is"],
["писа́тельница","writer (woman)","كاتبة","work","doer roots"],
["писа́тель","writer (man)","كاتب","work","doer roots"],
["води́тель","driver","سائق","work","doer"],
["колле́га","colleague","زميل","work",""],
["уро́к","lesson","درس","work",""],
["вопро́с","question","سؤال","work","u-menya"],
["отве́т","answer","جواب","work",""],
["профе́ссия","profession","مهنة","work","tion"],
["язы́к","language","لغة","work",""],

/* ideas: international words */
["информа́ция","information","معلومات","ideas","tion"],
["ситуа́ция","situation","موقف / وضع","ideas","tion"],
["револю́ция","revolution","ثورة","ideas","tion"],
["эмо́ция","emotion","عاطفة","ideas","tion"],
["реа́кция","reaction","ردّ فعل","ideas","tion"],
["тради́ция","tradition","تقليد","ideas","tion"],
["организа́ция","organisation","منظمة","ideas","tion"],
["презента́ция","presentation","عرض تقديمي","ideas","tion"],
["диску́ссия","discussion","نقاش","ideas","tion"],
["тури́стка","tourist (woman)","سائحة","ideas","ism-ist"],
["тури́ст","tourist (man)","سائح","ideas","ism-ist"],
["журнали́стка","journalist (woman)","صحفية","ideas","ism-ist"],
["журнали́ст","journalist (man)","صحفي","ideas","ism-ist"],
["оптими́зм","optimism","تفاؤل","ideas","ism-ist"],
["техноло́гия","technology","تكنولوجيا","ideas","logy"],
["психоло́гия","psychology","علم النفس","ideas","logy"],
["фотогра́фия","photo","صورة","ideas","logy"],
["поли́тика","politics","سياسة","ideas","logy"],
["эконо́мика","economy","اقتصاد","ideas","logy"],
["му́зыка","music","موسيقى","ideas","logy acc-fem"],
["интерне́т","internet","إنترنت","ideas",""],
["жизнь","life","حياة","ideas","roots"],
["разгово́р","conversation","محادثة","ideas","roots"],

/* monopoly: playing the board game (у́лица, дом, банк, де́ньги and рубль come from other topics) */
["игра́","game","لعبة","monopoly","roots"],
["игра́ю","I play","ألعب","monopoly","ya-form roots"],
["ход","move, turn (in a game)","دور، نقلة (في اللعب)","monopoly","hod"],
["ходи́","your move! go! (to a friend)","العبي / العبْ دورك (لصديقة أو صديق)","monopoly","ya-form:imp hod"],
["ку́бик","die (dice)","حجر النرد","monopoly",""],
["фи́шка","playing piece","قطعة اللعب","monopoly",""],
["счёт","score; the bill; account","النتيجة؛ الحساب","monopoly",""],
["покупа́ю","I buy, I'm buying","أشتري","monopoly","ya-form"],
["покупа́й","buy! (to a friend)","اشتري / اشترِ (أمر لصديقة أو صديق)","monopoly","ya-form:imp"],
["плачу́","I pay","أدفع","monopoly","ya-form"],
["плати́","pay! (to a friend)","ادفعي / ادفعْ (أمر لصديقة أو صديق)","monopoly","ya-form:imp"],
["тюрьма́","prison, jail","سجن","monopoly",""],
["аре́нда","rent","إيجار","monopoly",""],
["оте́ль","hotel","فندق","monopoly",""],


/* Muslim regions of Russia: seven words a lesson, each lesson with its note (topics, above) */
["Каза́нь","Kazan","قازان","regions","v-prep"],
["Татарста́н","Tatarstan","تتارستان","regions","v-prep"],
["Башкортоста́н","Bashkortostan","باشكورتوستان","regions","v-prep"],
["река́","river","نهر","regions",""],
["мече́ть","mosque","مسجد","regions","v-prep"],
["тата́рка","Tatar (woman)","تترية","regions",""],
["по-тата́рски","in Tatar","بالتترية","regions",""],
["Кавка́з","the Caucasus","القوقاز","regions","v-prep"],
["Дагеста́н","Dagestan","داغستان","regions","v-prep"],
["Чечня́","Chechnya","الشيشان","regions","v-prep acc-fem"],
["Ингуше́тия","Ingushetia","إنغوشيا","regions","v-prep"],
["респу́блика","republic","جمهورية","regions",""],
["гора́","mountain","جبل","regions",""],
["наро́д","a people, nation","شعب","regions",""],
["Крым","Crimea","القرم","regions","v-prep:tricky"],
["Украи́на","Ukraine","أوكرانيا","regions","v-prep acc-fem"],
["Бахчисара́й","Bakhchisaray (a town in Crimea)","باختشي سراي (مدينة في القرم)","regions","v-prep"],
["дворе́ц","palace","قصر","regions",""],
["фонта́н","fountain","نافورة","regions",""],
["шашлы́к","shashlik (meat grilled on skewers)","شيش كباب","regions",""],
["ро́дина","homeland","وطن","regions",""],
["база́р","bazaar, market","بازار، سوق","regions","v-prep"],
["карма́н","pocket","جيب","regions","v-prep"],
["сунду́к","chest (for storing things)","صندوق","regions","v-prep"],
["хала́т","dressing gown, robe","رداء، روب","regions",""],
["каранда́ш","pencil","قلم رصاص","regions",""],
["арбу́з","watermelon","بطّيخ","regions",""],
["ло́шадь","horse","حصان","regions",""],
/* songs: taught in the Songs tab, not on the path. Learned there, they count as known everywhere. */
["мечта́","dream","حلم","songs",""],
["душа́","soul","روح","songs",""],
["жить","to live","أن يعيش / يسكن","songs","","verbs"],
["люби́ть","to love","أن يحبّ","songs","","verbs"],
["уби́ть","to kill","أن يقتل","songs","","verbs"],
["тебя́","you (as the object)","ـكِ / ـكَ (مفعولًا به)","songs","","hello"],
["твой","your (to a friend)","ـكِ / ـكَ (لصديقة أو صديق)","songs","","hello"],
["отча́янно","desperately","بيأس","songs","","describe"],
["неопра́вданно","without good reason","بلا مبرّر","songs","","describe"],
["неосо́знанно","without realising","دون وعي","songs","","describe"],
["океа́н","ocean","محيط","songs",""],
["города́","cities","مدن","songs","","city"],
["ого́нь","fire","نار","songs",""],
["огни́","lights (of a city)","أضواء","songs","","city"],
["меня́","me (as the object)","ـني (مفعولًا به)","songs","","hello"],
["отпусти́","let go! (to a friend)","اتركي / اتركْ (أمر لصديقة أو صديق)","songs","","verbs"],
["обними́","hug! (to a friend)","عانقي / عانِقْ (أمر لصديقة أو صديق)","songs","","verbs"],
["всё равно́","all the same, I don't mind","سيّان، لا يهمّ","songs","","hello"],
["хо́чешь","you want (to a friend)","تريدين / تريد (لصديقة أو صديق)","songs","","verbs"],
["вме́сто","instead of","بدلًا من","songs","","hello"],
["око́шко","little window","نافذة صغيرة","songs","","home"],
["живи́","live! (to a friend)","عيشي / عِشْ (أمر لصديقة أو صديق)","songs","","verbs"],
["звук","sound","صوت","songs","","ideas"],
["вы́ше","higher","أعلى","songs","","describe"],
["кры́ша","roof","سطح","songs","","home"],
["где́-то","somewhere","في مكانٍ ما","songs","","hello"],
["Ки́ев","Kyiv","كييف","songs","","city"],
["бра́тья","brothers","إخوة","songs","","people"],
["ба́бушки","grandmothers","جدّات","songs","","people"],
["неве́сты","brides","عرائس","songs","","people"],
["ми́лый","dear, sweet","عزيز، لطيف","songs","","describe"],
["ме́сто","place, seat","مكان، مقعد","songs","","city"],
["му́ха","fly","ذبابة","songs",""],
["нелегко́","it's not easy","ليس سهلًا","songs","","describe"],
["немно́жко","a little bit","قليلًا","songs","","describe"],
["тебе́","to you (to a friend)","لكِ / لكَ","songs","","hello"],
["помогу́","I'll help","سأساعد","songs","","verbs"],
["пожале́й","have pity! (to a friend)","ارحمي / ارحَمْ (أمر لصديقة أو صديق)","songs","","verbs"],
["переле́й","pour it over! (to a friend)","اسكبي / اسكُبْ (أمر لصديقة أو صديق)","songs","","verbs"],
["всегда́","always","دائمًا","songs","","hello"],
["пусть","let (there be), may","لِيَكُن، عسى","songs","","hello"],
["бу́дет","will be","سيكون","songs","","hello"],
["мир","peace; the world","السلام؛ العالم","songs","","ideas"],
["слон","elephant","فيل","songs",""],
["ка́ша","porridge, kasha","عصيدة","songs","","food"],
["ка́шка","porridge (said fondly, to a child)","عصيدة (بلطف، للأطفال)","songs","","food"],
["гре́чневая","buckwheat (as in buckwheat porridge)","من الحنطة السوداء","songs","","food"],
["алло́","hello? (on the phone)","ألو (على الهاتف)","songs","","hello"],
["шокола́д","chocolate","شوكولاتة","songs","","food"],
["что тако́е","what is…? what does … mean?","ما هو…؟ ما معنى…؟","songs","","hello"],
["о́сенью","in autumn","في الخريف","songs","","months"],
["дождь","rain","مطر","songs","","months"],
["фона́рь","street lamp","فانوس، مصباح الشارع","songs","","city"],
["свет","light","ضوء","songs","","city"],
["но́чью","at night","في الليل","songs","","days"],
["ваго́н","train carriage","عربة قطار","songs","","transport"],
["голубо́й","light blue, sky blue","أزرق فاتح، سماوي","songs","","describe"],
["си́ний","dark blue","أزرق غامق","songs","","describe"],
["ме́дленно","slowly","ببطء","songs","","describe"],
["медве́дь","bear","دبّ","songs",""],
["медве́ди","bears","دببة","songs",""],
["моро́з","hard frost","صقيع شديد","songs","","months"],
["ми́лая","dear, sweet (a woman)","عزيزة، لطيفة","songs","","describe"],
["со́лнышко","little sun; sweetheart","شُمَيسة؛ يا حبيبتي","songs",""],
["лес","forest","غابة","songs",""],
["нра́вится","pleases, is liked","يُعجب","songs","","hello"],
["пе́сня","song","أغنية","songs","","ideas"],
["звезда́","star","نجمة","songs",""],
["апельси́н","orange (the fruit)","برتقالة","songs","","food"],
["сла́дкий","sweet","حلو","songs","","food"],
["расска́з","story","قصّة","songs","","ideas"],
["дли́нный","long","طويل","songs","","describe"],
["мо́ре","sea","بحر","songs",""],
["рай","paradise","الجنّة","songs","","ideas"],
["все звёзды","all the stars","كلّ النجوم","songs",""],
["огро́мный","huge","ضخم","songs","","describe"],
["спать","to sleep","أن أنام / النوم","songs","","verbs"],
["наш","our","ـنا (لنا)","songs","","hello"],
["тяжёлый","heavy","ثقيل","songs","","describe"],
["шар","ball, sphere","كرة","songs",""],
["сло́во","word","كلمة","songs","","ideas"],
["игра́ть слова́ми","to play with words","التلاعب بالكلمات","songs","","verbs"],
["и́мя","name","اسم","songs","","people"],
["не́жный","tender, gentle","رقيق","songs","","describe"],
["обнима́ть","to hug","أن أعانق / العناق","songs","","verbs"],
["целова́ть","to kiss","أن أقبّل / التقبيل","songs","","verbs"],
["больна́","ill (about a woman)","مريضة","songs","","body"],
["днём","in the daytime","في النهار","songs","","days"],
["тишина́","silence, quiet","هدوء، صمت","songs",""],
["никогда́","never","أبدًا","songs","","hello"],
["луна́","moon","قمر","songs",""],
["аллилу́йя","hallelujah","هللويا","songs",""],
["по и́мени","called, by the name of","اسمه، يُدعى","songs","","hello"],
["война́","war","حرب","songs","","ideas"],
["монопо́лия","monopoly (also the game)","احتكار (واسم اللعبة)","songs","","monopoly"],
["ме́тод","method","طريقة، منهج","songs","","ideas"],
["ко́сти","dice (in a game)","زهر النرد","songs","","monopoly"],
["дубль","doubles (two dice the same)","رقمان متشابهان في النرد","songs","","monopoly"],
["ка́рточка","card (small)","بطاقة","songs","","monopoly"],
["депута́т","member of parliament","نائب في البرلمان","songs","","work"],
["взя́тка","bribe","رشوة","songs","","shop"],
["рэ́кет","racket (extortion)","ابتزاز، إتاوة","songs","","ideas"],
["шампа́нское","champagne, sparkling wine","شمبانيا","songs","","food"],
["ёлка","New Year tree, fir tree","شجرة رأس السنة","songs","","months"],
["сча́стье","happiness","سعادة","songs","","people"],
["друзья́","friends","أصدقاء","songs","","people"],
["ба́ня","banya, bathhouse","حمّام روسي","songs","","city"],
["Ленингра́д","Leningrad (now St Petersburg)","لينينغراد (سانت بطرسبرغ اليوم)","songs","","city"],
["подожди́те","wait! (polite)","انتظروا! (للاحترام)","songs","","hello"],
["ничего́","it's nothing, never mind","لا بأس، لا شيء","songs","","hello"],
["неве́ста","fiancée, bride","خطيبة، عروس","songs","","people"],
["жени́х","fiancé, groom","خطيب، عريس","songs","","people"],
["хиру́рг","surgeon","جرّاح","songs","","work"],
["уходи́те","go away! leave! (polite)","اذهبوا! ارحلوا! (للاحترام)","songs","","hello"],
/* «Служе́бный рома́н» */
["нача́льница","boss (woman)","مديرة، رئيسة","songs","","work"],
["секрета́рша","secretary (woman)","سكرتيرة","songs","","work"],
["отчёт","report","تقرير","songs","","work"],
["стати́стика","statistics","إحصاء، إحصائيات","songs","","ideas"],
["ци́фры","digits, figures","أرقام","songs","","numbers"],
["ма́льчик","boy","ولد، صبي","songs","","people"],
["де́вочка","girl (a child)","بنت، فتاة صغيرة","songs","","people"],
["вечери́нка","party","حفلة، سهرة","songs","","people"],
["стихи́","poems, poetry","شِعر، قصائد","songs","","ideas"],
["грибы́","mushrooms","فطر","songs","","food"],
["мы́мра","old grump, frump (an insult)","امرأة عابسة كئيبة (إهانة)","songs","","people"],
["мо́да","fashion","موضة","songs","","ideas"],
["сапоги́","boots","جزمة، حذاء طويل","songs","","shop"],
["ту́фли","shoes (for dressing up)","حذاء أنيق","songs","","shop"],
["пла́тье","dress","فستان","songs","","shop"],
["пого́да","weather","طقس","songs","","months"],
["снег","snow","ثلج","songs","","months"],
["ве́тер","wind","ريح","songs","","months"],
["приро́да","nature","طبيعة","songs","","months"],
["цветы́","flowers","زهور","songs","","shop"],
["пра́вда","truth","حقيقة","songs","","ideas"],
/* seven more for Culture (1.51) */
["наде́жда","hope","أمل","songs","","ideas"],
["певи́ца","singer (woman)","مغنّية","songs","","work"],
["принце́сса","princess","أميرة","songs","","people"],
["ёжик","hedgehog","قنفذ","songs",""],
["медвежо́нок","bear cub","دبّ صغير","songs",""],
["тума́н","fog","ضباب","songs","","months"],
["соба́ка","dog","كلب","songs","","home"],
["варе́нье","jam","مربّى","songs","","food"],
["о́блако","cloud","غيمة، سحابة","songs","","months"],
["прости́","forgive me (to a friend)","سامحيني / سامحْني (لصديقة أو صديق)","songs","","hello"],
["волна́","wave","موجة","songs","","months"],
["поко́й","peace, calm","سكينة، هدوء","songs","","ideas"],
["кого́-то","someone (I see, I'm waiting for…)","أحدًا ما (أرى، أنتظر…)","songs","","hello"],
["найти́","to find","أن أجد","songs","","verbs"],
["бе́лый","white","أبيض","songs","","describe"],
["быть","to be","أن أكون","songs","","verbs"],
["че́стно","honestly","بصدق، بصراحة","songs","","hello"]
],

/* ============ phrases: same shape ============ */
phrases: [
["Как дела́?","How are you?","كيف حالك؟","hello","chunks"],
["Хорошо́, спаси́бо.","Fine, thanks.","بخير، شكرًا.","hello",""],
["Меня́ зову́т Ами́ра.","My name is Amira.","اسمي أميرة.","hello","chunks"],
["Как тебя́ зову́т?","What's your name?","ما اسمك؟","hello","chunks"],
["О́чень прия́тно.","Nice to meet you.","تشرّفنا.","hello","chunks"],
["Я не понима́ю.","I don't understand.","لا أفهم.","hello","ya-form"],
["Повтори́те, пожа́луйста.","Please say that again.","أعِد من فضلك.","hello","chunks"],
["Вы говори́те по-англи́йски?","Do you speak English?","هل تتكلّمين الإنجليزية؟","hello","chunks ya-form:i"],

["У меня́ есть брат.","I have a brother.","عندي أخ.","people","u-menya"],
["Э́то моя́ сестра́.","This is my sister.","هذه أختي.","people","moy-tvoy no-is"],
["Я люблю́ ма́му.","I love my mum.","أحب أمي.","people","acc-fem ya-form"],
["Я жду дру́га.","I'm waiting for a friend.","أنتظر صديقي.","people","acc-masc ya-form"],
["У тебя́ есть де́ти?","Do you have children?","هل عندك أطفال؟","people","u-menya"],
["Мой па́па — врач.","My dad is a doctor.","أبي طبيب.","people","no-is moy-tvoy"],

["Я хочу́ ко́фе.","I want coffee.","أريد قهوة.","food","acc-masc ya-form"],
["Ко́фе с молоко́м, пожа́луйста.","Coffee with milk, please.","قهوة بالحليب من فضلك.","food","chunks:more"],
["Э́то о́чень вку́сно!","This is very tasty!","هذا لذيذ جدًّا!","food","no-is"],
["Счёт, пожа́луйста.","The bill, please.","الحساب من فضلك.","food","chunks:more"],
["Я не ем мя́со.","I don't eat meat.","لا آكل اللحم.","food","ya-form:i"],
["Мне нра́вится чай.","I like tea.","يعجبني الشاي.","food","nravitsya"],

["Кни́га на столе́.","The book is on the table.","الكتاب على الطاولة.","home","v-prep no-is"],
["Я до́ма.","I'm at home.","أنا في البيت.","home","no-is"],
["Па́па на ку́хне.","Dad is in the kitchen.","أبي في المطبخ.","home","v-prep"],
["Где мои́ ключи́?","Where are my keys?","أين مفاتيحي؟","home","moy-tvoy"],
["Э́то твоя́ ко́мната?","Is this your room?","هل هذه غرفتك؟","home","moy-tvoy"],
["У меня́ есть кот.","I have a cat.","عندي قطّ.","home","u-menya"],

["Где метро́?","Where is the metro?","أين المترو؟","city","no-is"],
["Я живу́ в Москве́.","I live in Moscow.","أسكن في موسكو.","city","v-prep ya-form"],
["Вы́ход нале́во.","The exit is on the left.","المخرج على اليسار.","city","hod no-is"],
["Где здесь апте́ка?","Is there a pharmacy near here?","أين توجد صيدلية هنا؟","city","no-is"],
["Мне нра́вится э́тот го́род.","I like this city.","تعجبني هذه المدينة.","city","nravitsya moy-tvoy:this"],

["Я е́ду на метро́.","I'm going by metro.","أذهب بالمترو.","transport","v-prep:tricky ya-form"],
["Я е́ду на авто́бусе.","I'm going by bus.","أذهب بالحافلة.","transport","v-prep:tricky"],
["Оди́н биле́т, пожа́луйста.","One ticket, please.","تذكرة واحدة من فضلك.","transport","numbers"],
["Где остано́вка?","Where is the stop?","أين الموقف؟","transport","no-is"],
["Когда́ по́езд?","When is the train?","متى القطار؟","transport","no-is"],
["Я иду́ пешко́м.","I'm walking.","أمشي على قدميّ.","transport","ya-form chunks:more"],

["У меня́ боли́т голова́.","I have a headache.","رأسي يؤلمني.","body","u-menya:net"],
["У тебя́ краси́вые глаза́.","You have beautiful eyes.","عيناك جميلتان.","body","u-menya moy-tvoy:adj"],
["Мне на́до к врачу́.","I need to see a doctor.","يجب أن أذهب إلى الطبيب.","body","chunks:more nravitsya:state"],
["Мне бо́льно.","It hurts.","أشعر بالألم.","body","nravitsya:state"],
["Где бо́льно?","Where does it hurt?","أين يؤلمك؟","body","no-is nravitsya:state"],

["Кото́рый час?","What time is it?","كم الساعة؟","days","chunks:more"],
["До́брое у́тро!","Good morning!","صباح الخير!","days","chunks moy-tvoy:adj"],
["До́брый ве́чер!","Good evening!","مساء الخير!","days","chunks moy-tvoy:adj"],
["У меня́ нет вре́мени.","I have no time.","ليس عندي وقت.","days","u-menya:net"],
["До за́втра!","See you tomorrow!","إلى الغد!","days","chunks"],
["Я рабо́таю в сре́ду.","I work on Wednesday.","أعمل يوم الأربعاء.","days","acc-fem:days ya-form"],

["Мой день рожде́ния в ма́рте.","My birthday is in March.","عيد ميلادي في مارس.","months","v-prep moy-tvoy chunks:more"],
["В январе́ хо́лодно.","It's cold in January.","الجو بارد في يناير.","months","v-prep nravitsya:state"],
["Мне нра́вится о́сень.","I like autumn.","يعجبني الخريف.","months","nravitsya"],

["Мне два́дцать пять лет.","I'm twenty-five.","عمري خمسة وعشرون عامًا.","numbers","numbers:age"],
["Два рубля́.","Two roubles.","روبلان.","numbers","numbers"],

["Я хочу́ спать.","I want to sleep.","أريد أن أنام.","verbs","ya-form:inf"],
["Я не зна́ю.","I don't know.","لا أعرف.","verbs","ya-form"],
["Я тебя́ люблю́.","I love you.","أحبّك.","verbs","ya-form acc-masc:pron"],
["Я ви́жу мо́ре.","I see the sea.","أرى البحر.","verbs","ya-form"],

["Здесь хо́лодно.","It's cold here.","الجو بارد هنا.","describe","nravitsya:state"],
["Э́то о́чень интере́сно.","That's very interesting.","هذا مثير جدًّا للاهتمام.","describe","no-is nravitsya:state"],
 ["Почему́ ты не спишь?", "Why aren't you sleeping?", "لماذا لا ⟦تنامين|تنام⟧؟", "links", "ya-form"],
 ["Потому́ что я рабо́таю.", "Because I'm working.", "لأنني أعمل.", "links", "join ya-form"],
 ["Е́сли хо́чешь.", "If you like.", "إن ⟦شئتِ|شئت⟧.", "links", "join ya-form"],
 ["Я ещё не зна́ю.", "I don't know yet.", "لا أعرف بعد.", "links", "join:time ya-form"],
 ["Я уже́ иду́!", "I'm on my way!", "أنا ⟦قادمة|قادم⟧ الآن!", "links", "join:time ya-form"],
 ["Ещё чай, пожа́луйста.", "More tea, please.", "المزيد من الشاي من فضلك.", "links", "join:time"],
 ["Ко́фе без са́хара, пожа́луйста.", "Coffee without sugar, please.", "قهوة بدون سكّر من فضلك.", "links", "u-menya:of"],
 ["Э́то для тебя́.", "This is for you.", "هذا ⟦لكِ|لك⟧.", "links", "u-menya:of"],

["Ско́лько сто́ит?","How much is it?","بكم؟","shop","chunks:more"],
["Э́то до́рого.","That's expensive.","هذا غالٍ.","shop","no-is"],
["Мо́жно ка́ртой?","Can I pay by card?","هل يمكن الدفع بالبطاقة؟","shop","chunks:more"],
["Пять рубле́й.","Five roubles.","خمسة روبلات.","shop","numbers"],

["Я рабо́таю в о́фисе.","I work in an office.","أعمل في مكتب.","work","ya-form v-prep"],
["Кем вы рабо́таете?","What do you do for work?","ما عملك؟","work","chunks:more"],
["Я ⟦студе́нтка|студе́нт⟧.","I'm a student.","أنا ⟦طالبة|طالب⟧.","work","no-is"],
["У меня́ вопро́с.","I have a question.","عندي سؤال.","work","u-menya"],

["Э́то интере́сная информа́ция.","This is interesting information.","هذه معلومات مثيرة للاهتمام.","ideas","tion moy-tvoy:adj"],
["Я ⟦журнали́стка|журнали́ст⟧.","I'm a journalist.","أنا ⟦صحفية|صحفي⟧.","ideas","ism-ist no-is"],
["Я люблю́ му́зыку.","I love music.","أحب الموسيقى.","ideas","acc-fem ya-form"],
["Кака́я ситуа́ция!","What a situation!","يا له من موقف!","ideas","tion chunks:more"],

/* monopoly */
["Твой ход!","Your move!","دورك!","monopoly","moy-tvoy"],
["Мой ход?","Is it my move?","هل هو دوري؟","monopoly","moy-tvoy"],
["Мы игра́ем в «Монопо́лию».","We're playing Monopoly.","نلعب المونوبولي.","monopoly","ya-form"],
["Ты покупа́ешь у́лицу?","Are you buying the street?","هل تشترين الشارع؟","monopoly","ya-form acc-fem"],
["Да, покупа́ю!","Yes, I'm buying it!","نعم، أشتريه!","monopoly","ya-form"],
["Покупа́й дом!","Buy a house!","اشتري بيتًا!","monopoly","ya-form:imp"],
["Плати́ аре́нду!","Pay the rent!","ادفعي الإيجار!","monopoly","ya-form:imp acc-fem"],
["Иди́ в тюрьму́!","Go to jail!","اذهبي إلى السجن!","monopoly","ya-form:imp v-prep:to"],
["Я в тюрьме́.","I'm in jail.","أنا في السجن.","monopoly","v-prep no-is"],
["У меня́ два ку́бика.","I have two dice.","عندي حجرا نرد.","monopoly","u-menya numbers"],
["Где моя́ фи́шка?","Where's my piece?","أين قطعتي؟","monopoly","moy-tvoy"],
["Счёт, пожа́луйста!","The bill, please!","الحساب من فضلك!","monopoly","chunks"],
/* Muslim regions of Russia */
["Моя́ подру́га — тата́рка.","My friend is a Tatar.","صديقتي تترية.","regions","moy-tvoy no-is"],
["Татарста́н — э́то респу́блика.","Tatarstan is a republic.","تتارستان جمهورية.","regions","no-is"],
["На Кавка́зе краси́вые го́ры.","There are beautiful mountains in the Caucasus.","في القوقاز جبال جميلة.","regions","v-prep moy-tvoy:pl"],
["В Дагеста́не мно́го наро́дов.","There are many peoples in Dagestan.","في داغستان شعوب كثيرة.","regions","v-prep numbers:age"],
["Крым — моя́ ро́дина.","Crimea is my homeland.","القرم وطني.","regions","no-is moy-tvoy"],
["Где твоя́ ро́дина?","Where is your homeland?","أين وطنك؟","regions","moy-tvoy"],
["В Бахчисара́е ста́рый дворе́ц и фонта́н.","In Bakhchisaray there's an old palace and a fountain.","في باختشي سراي قصر قديم ونافورة.","regions","v-prep moy-tvoy:adj"],
["Ско́лько сто́ит арбу́з?","How much is the watermelon?","كم سعر البطّيخة؟","regions",""],
["У меня́ каранда́ш в карма́не.","I have a pencil in my pocket.","عندي قلم رصاص في جيبي.","regions","u-menya v-prep"],

/* songs */
["Э́то мой ме́тод.","This is my method.","هذه طريقتي.","songs","moy-tvoy no-is"],
["У меня́ дубль!","I rolled doubles!","رميت رقمين متشابهين!","songs","u-menya"],
["Депута́т в тюрьме́.","The MP is in jail.","النائب في السجن.","songs","v-prep no-is"],
["Монопо́лия — э́то игра́.","Monopoly is a game.","المونوبولي لعبة.","songs","no-is"],
["Жить в твое́й голове́.","To live in your head.","أن أعيش في رأسك.","songs","v-prep chunks"],
["Я люблю́ тебя́.","I love you.","أحبّك.","songs","ya-form acc-masc:pron"],
["Я хочу́ жить в Пари́же.","I want to live in Paris.","أريد أن أسكن في باريس.","songs","ya-form:inf v-prep"],
["Где ты?","Where are you?","أين أنت؟","songs",""],
["Э́то твой телефо́н?","Is this your phone?","هل هذا هاتفك؟","songs","moy-tvoy no-is"],
["Я отча́янно хочу́ спать.","I desperately want to sleep.","أريد أن أنام بشدّة.","songs","ya-form:inf"],
["Э́то неопра́вданно до́рого.","That's expensive for no good reason.","هذا غالٍ بلا مبرّر.","songs","no-is"],
["Ме́жду на́ми океа́н.","There's an ocean between us.","بيننا محيط.","songs","no-is chunks"],
["Я живу́ в Петербу́рге, а ты в Пари́же.","I live in St Petersburg, and you in Paris.","أسكن في سانت بطرسبرغ، وأنت في باريس.","songs","ya-form v-prep"],
["Моя́ любо́вь живёт в Пари́же.","My love lives in Paris.","حبّي يعيش في باريس.","songs","moy-tvoy ya-form v-prep"],
["В мое́й ко́мнате ко́фе и вино́.","In my room there's coffee and wine.","في غرفتي قهوة ونبيذ.","songs","no-is v-prep"],
["Не́бо в Петербу́рге и в Пари́же одно́.","The sky over St Petersburg and over Paris is one.","السماء فوق سانت بطرسبرغ وفوق باريس واحدة.","songs","no-is v-prep numbers"],
["Огни́ в го́роде, а я в ко́мнате.","Lights in the city, and I'm in my room.","أضواء في المدينة، وأنا في غرفتي.","songs","no-is v-prep"],
["Ко́фе и́ли вино́?","Coffee or wine?","قهوة أم نبيذ؟","songs",""],
["Я люблю́ кино́.","I love the movies.","أحبّ السينما.","songs","ya-form"],
["Ве́чером темно́.","It's dark in the evening.","المساء مظلم.","songs",""],
["Мне всё равно́.","I don't mind. / It's all the same to me.","سيّان عندي.","songs",""],
["Мне не всё равно́.","I do care.","يهمّني الأمر.","songs",""],
["Что ты ду́маешь?","What do you think?","ماذا تظنّين؟","songs","ya-form"],
["Обними́ меня́.","Hug me.","عانِقني.","songs","acc-masc:pron"],
["Хо́чешь ко́фе?","Do you want coffee?","هل تريدين قهوة؟","songs","ya-form"],
["Ты хо́чешь спать?","Do you want to sleep?","هل تريدين أن تنامي؟","songs","ya-form:inf"],
["Хо́чешь сла́дкий апельси́н?","Do you want a sweet orange?","هل تريدين برتقالة حلوة؟","songs","ya-form"],
["Я люблю́ сла́дкие апельси́ны.","I love sweet oranges.","أحبّ البرتقال الحلو.","songs","ya-form moy-tvoy:adj"],
["Э́то дли́нный расска́з.","This is a long story.","هذه قصّة طويلة.","songs","no-is"],
["Я люблю́ дли́нные расска́зы.","I love long stories.","أحبّ القصص الطويلة.","songs","ya-form moy-tvoy:adj"],
["Хо́чешь но́вые пе́сни?","Do you want new songs?","هل تريدين أغاني جديدة؟","songs","ya-form moy-tvoy:adj"],
["В голове́ му́зыка.","There's music in my head.","في رأسي موسيقى.","songs","no-is v-prep"],
["Мо́ре — э́то рай.","The sea is paradise.","البحر جنّة.","songs","no-is"],
["Хо́чешь мо́ре и все звёзды?","Do you want the sea and all the stars?","هل تريدين البحر وكلّ النجوم؟","songs","ya-form"],
["Я ви́жу все звёзды.","I see all the stars.","أرى كلّ النجوم.","songs","ya-form"],
["Э́то огро́мная любо́вь.","This is a huge love.","هذا حبّ ضخم.","songs","no-is moy-tvoy:adj"],
["Я то́же хочу́ спать.","I want to sleep too.","أنا أيضًا أريد أن أنام.","songs","ya-form:inf"],
["Хо́чешь чай вме́сто ко́фе?","Do you want tea instead of coffee?","هل تريدين شايًا بدل القهوة؟","songs","ya-form"],
["Я ви́жу со́лнце.","I see the sun.","أرى الشمس.","songs","ya-form"],
["Где ла́мпа?","Where's the lamp?","أين المصباح؟","songs",""],
["Сосе́ди спят.","The neighbours are asleep.","الجيران نائمون.","songs","ya-form"],
["Самолёт вы́ше крыш.","The plane is higher than the roofs.","الطائرة أعلى من السطوح.","songs","no-is chunks"],
["Рейс Москва́ — Пари́ж.","The Moscow–Paris flight.","رحلة موسكو – باريس.","songs",""],
["Я живу́ в Петербу́рге.","I live in St Petersburg.","أسكن في سانت بطرسبرغ.","songs","ya-form v-prep"],
["Мы е́дем в Пари́ж.","We're going to Paris.","نحن ذاهبون إلى باريس.","songs","ya-form v-prep:to"],
["В самолёте нет ме́ста.","There's no room on the plane.","لا مكان في الطائرة.","songs","v-prep u-menya:net"],
["Бра́тья и ба́бушки в самолёте.","Brothers and grandmothers are on the plane.","الإخوة والجدّات في الطائرة.","songs","no-is v-prep"],
["Ты мой ми́лый друг.","You're my dear friend.","أنت صديقي العزيز.","songs","no-is moy-tvoy:adj"],
["Му́ха в молоке́.","There's a fly in the milk.","ذبابة في الحليب.","songs","no-is v-prep"],
["Куда́ ты идёшь?","Where are you going?","إلى أين أنتِ ذاهبة؟","songs","ya-form"],
["Тебе́ хорошо́?","Are you all right?","هل أنت بخير؟","songs","nravitsya:state"],
["Мне нелегко́.","It's not easy for me.","ليس الأمر سهلًا عليّ.","songs","nravitsya:state"],
["Я не могу́.","I can't.","لا أستطيع.","songs","ya-form"],
["Я тебе́ помогу́.","I'll help you.","سأساعدك.","songs",""],
["Где ча́шка и ло́жка?","Where are the cup and the spoon?","أين الفنجان والملعقة؟","songs",""],
["Пусть всегда́ бу́дет со́лнце!","May there always be sunshine!","لتكن الشمس دائمًا!","songs",""],
["Пусть бу́дет мир!","Let there be peace!","ليكن السلام!","songs",""],
["Ма́ма всегда́ до́ма.","Mum is always at home.","أمي دائمًا في البيت.","songs","no-is"],
["Алло́, кто э́то?","Hello? Who's this?","ألو، من معي؟","songs","no-is"],
["Э́то ло́жка, а э́то ча́шка.","This is a spoon, and this is a cup.","هذه ملعقة، وهذا فنجان.","songs","no-is"],
["В ча́шке гре́чневая ка́шка.","There's buckwheat porridge in the cup.","في الفنجان عصيدة حنطة سوداء.","songs","no-is v-prep"],
["Кто говори́т?","Who's speaking?","من المتكلّم؟","songs","ya-form"],
["Слон хо́чет шокола́д.","The elephant wants chocolate.","الفيل يريد شوكولاتة.","songs","ya-form acc-masc"],
["У меня́ есть шокола́д.","I have chocolate.","عندي شوكولاتة.","songs","u-menya"],
["Что тако́е о́сень?","What is autumn?","ما الخريف؟","songs","no-is"],
["О́сень — э́то дождь.","Autumn is rain.","الخريف هو المطر.","songs","no-is"],
["О́сенью хо́лодно.","It's cold in autumn.","الجو بارد في الخريف.","songs","chunks:more"],
["Э́то хорошо́.","That's good.","هذا جيّد.","songs","no-is"],
["Э́то пло́хо.","That's bad.","هذا سيّئ.","songs","no-is"],
["Па́па, что тако́е хорошо́?","Dad, what does “good” mean?","بابا، ما معنى «جيّد»؟","songs","no-is"],
["Пять мину́т, пожа́луйста.","Five minutes, please.","خمس دقائق من فضلك.","songs","numbers"],
["Я жду пять мину́т.","I've been waiting five minutes.","أنتظر منذ خمس دقائق.","songs","numbers ya-form"],
["С Но́вым го́дом!","Happy New Year!","سنة سعيدة!","songs","chunks"],
["Но́чью на у́лице темно́.","At night it's dark in the street.","في الليل يكون الشارع مظلمًا.","songs","v-prep chunks:more"],
["Фона́рь на у́лице.","There's a street lamp in the street.","فانوس في الشارع.","songs","no-is v-prep"],
["В апте́ке свет.","There's a light on in the pharmacy.","في الصيدلية ضوء.","songs","no-is v-prep"],
["Мой ваго́н голубо́й.","My carriage is light blue.","عربتي زرقاء فاتحة.","songs","no-is moy-tvoy"],
["По́езд е́дет ме́дленно.","The train is going slowly.","القطار يسير ببطء.","songs","ya-form"],
["Э́то голубо́й и́ли си́ний?","Is this light blue or dark blue?","هل هذا أزرق فاتح أم غامق؟","songs","no-is"],
["Где́-то всегда́ хо́лодно.","Somewhere it's always cold.","في مكانٍ ما الجو بارد دائمًا.","songs","chunks:more"],
["Медве́ди спят.","The bears are asleep.","الدببة نائمة.","songs","ya-form"],
["Сего́дня моро́з.","It's freezing today.","اليوم صقيع شديد.","songs","no-is"],
["Ты моя́ ми́лая подру́га.","You're my dear friend.","أنتِ صديقتي العزيزة.","songs","no-is moy-tvoy:adj"],
["Где ты, моё со́лнышко?","Where are you, my sweetheart?","أين أنتِ يا حبيبتي؟","songs","moy-tvoy"],
["Я люблю́ лес.","I love the forest.","أحبّ الغابة.","songs","ya-form acc-masc"],
["Мне нра́вится, что вы здесь.","I like that you're here.","يعجبني أنكم هنا.","songs","nravitsya"],
["Вам нра́вится чай?","Do you like the tea?","هل يعجبكم الشاي؟","songs","nravitsya"],
["Мне о́чень нра́вится э́та пе́сня.","I really like this song.","تعجبني هذه الأغنية كثيرًا.","songs","nravitsya moy-tvoy:this"],
["Вот на́ши но́ги.","Here are our feet.","ها هي أقدامنا.","songs","moy-tvoy:pl"],
["Э́то тяжёлый шар.","This is a heavy ball.","هذه كرة ثقيلة.","songs","no-is"],
["Вот моя́ рука́ и моё се́рдце.","Here is my hand and my heart.","ها هي يدي وها هو قلبي.","songs","moy-tvoy"],
["Мне нра́вится игра́ть слова́ми.","I like playing with words.","يعجبني التلاعب بالكلمات.","songs","nravitsya"],
["И́мя не́жное моё.","My tender name.","اسمي الرقيق.","songs","moy-tvoy:adj"],
["Я обнима́ю и целу́ю ма́му.","I hug and kiss my mum.","أعانق أمّي وأقبّلها.","songs","ya-form acc-fem"],
["Она́ больна́.","She is ill.","هي مريضة.","songs","no-is"],
["Днём со́лнце, а но́чью луна́.","The sun in the daytime, and the moon at night.","في النهار الشمس، وفي الليل القمر.","songs","no-is"],
["Мне о́чень нра́вится тишина́.","I really like the quiet.","يعجبني الهدوء كثيرًا.","songs","nravitsya"],
["Я никогда́ не сплю днём.","I never sleep in the daytime.","لا أنام في النهار أبدًا.","songs","ya-form"],
["Со́лнце — э́то звезда́.","The sun is a star.","الشمس نجمة.","songs","no-is"],
["Кот по и́мени Ба́рсик.","A cat called Barsik.","قطّ اسمه بارسيك.","songs","chunks"],
["Война́ — э́то пло́хо.","War is bad.","الحرب شيء سيّئ.","songs","no-is"],
["Мо́жно на ты?","Can we say ты to each other?","هل يمكن أن نتخاطب بـ«ты»؟","songs","ty-vy"],
["Как я тебя́ люблю́!","How I love you!","كم أحبّك!","songs","acc-masc:pron"],
["С наступа́ющим!","Happy New Year! (before midnight)","سنة سعيدة مقدّمًا!","songs",""],
["За любо́вь!","To love! (a toast)","نخب الحبّ!","songs",""],
["С лёгким па́ром!","Hope you enjoyed your bath!","نعيمًا!","songs",""],
["Счастли́вого пути́!","Have a good trip!","رحلة سعيدة!","songs",""],
["Мне пора́.","I have to go.","عليّ أن أذهب.","songs",""],
["Что вы здесь де́лаете?","What are you doing here?","ماذا تفعلون هنا؟","songs",""],
["Я здесь живу́.","I live here.","أنا أسكن هنا.","songs","ya-form"],
["Э́то моя́ кварти́ра!","This is my flat!","هذه شقّتي!","songs","moy-tvoy"],
["Кто вы?","Who are you?","من أنتم؟","songs",""],
["Како́й кошма́р!","What a nightmare!","يا للكابوس!","songs",""],
["Подожди́те, пожа́луйста!","Wait, please!","انتظروا من فضلكم!","songs",""],
["Не волну́йтесь!","Don't worry!","لا تقلقوا!","songs",""],
["Не на́до!","Don't! No need!","لا داعي!","songs",""],
["Что случи́лось?","What happened?","ماذا حدث؟","songs",""],
["Я вам всё объясню́.","I'll explain everything to you.","سأشرح لكم كلّ شيء.","songs",""],
["Она́ учи́тельница, а он хиру́рг.","She's a teacher, and he's a surgeon.","هي معلّمة وهو جرّاح.","songs","no-is"],
["Э́то мой жени́х.","This is my fiancé.","هذا خطيبي.","songs","moy-tvoy"],
["Алло́! Э́то Москва́?","Hello! Is this Moscow?","ألو! هل هذه موسكو؟","songs","no-is"],
["Кака́я га́дость!","How disgusting!","يا للقرف!","songs",""],
["Не уходи́те!","Don't leave!","لا ترحلوا!","songs",""],
["Я вас люблю́.","I love you. (with вы)","أحبّكم. (بصيغة вы)","songs","acc-masc:pron"],
/* «Служе́бный рома́н» */
["Она́ моя́ нача́льница.","She's my boss.","هي مديرتي.","songs","no-is moy-tvoy"],
["Войди́те!","Come in!","تفضّلوا بالدخول!","songs",""],
["Сади́тесь, пожа́луйста!","Please sit down!","تفضّلوا بالجلوس!","songs",""],
["Где отчёт?","Where is the report?","أين التقرير؟","songs","no-is"],
["У вас есть де́ти?","Do you have children? (polite)","هل عندكم أولاد؟","songs","u-menya"],
["Ма́льчик и то́же ма́льчик.","A boy and… also a boy.","ولد و… ولد أيضًا.","songs",""],
["Ве́рочка — секрета́рша.","Verochka is a secretary.","فيروتشكا سكرتيرة.","songs","no-is"],
["Вы лю́бите стихи́?","Do you like poetry? (polite)","هل تحبّون الشعر؟","songs","ya-form"],
["Я люблю́ грибы́.","I love mushrooms.","أحبّ الفطر.","songs","acc-masc"],
["Како́й у́жас!","How awful!","يا للهول!","songs",""],
["Она́ не мы́мра!","She's not a grump!","هي ليست كئيبة!","songs","no-is"],
["У вас вме́сто се́рдца ци́фры.","You have figures instead of a heart.","عندكم أرقام بدل القلب.","songs",""],
["Прости́те меня́.","Forgive me. (polite)","سامحوني.","songs",""],
["Как вам не сты́дно!","You should be ashamed!","ألا تخجلون!","songs",""],
["Вам о́чень идёт!","It really suits you!","يليق بكم كثيرًا!","songs",""],
["Хоро́шие сапоги́, на́до брать!","Good boots, got to get them!","جزمة جيدة، لا بدّ من شرائها!","songs",""],
["Како́е краси́вое пла́тье!","What a beautiful dress!","يا له من فستان جميل!","songs","moy-tvoy:adj"],
["Идёт снег.","It's snowing.","الثلج يتساقط.","songs",""],
["Сего́дня плоха́я пого́да.","The weather is bad today.","الطقس سيّئ اليوم.","songs","moy-tvoy:adj"],
["У приро́ды нет плохо́й пого́ды.","Nature has no bad weather.","ليس في الطبيعة طقس سيّئ.","songs",""],
["Э́то вам!","This is for you! (polite)","هذا لكم!","songs",""],
["Вы мне нра́витесь.","I like you. (with вы)","تعجبونني. (بصيغة вы)","songs",""],
["Э́то пра́вда?","Is it true?","هل هذا صحيح؟","songs","no-is"],
["Я вас не понима́ю.","I don't understand you. (with вы)","لا أفهمكم. (بصيغة вы)","songs","acc-masc:pron"],
/* seven more for Culture (1.51) */
["Всё бу́дет хорошо́!","Everything will be fine!","كلّ شيء سيكون بخير!","songs",""],
["Я э́то зна́ю.","I know it.","أعرف ذلك.","songs",""],
["Есть наде́жда.","There is hope.","هناك أمل.","songs",""],
["Она́ певи́ца, а не принце́сса.","She's a singer, not a princess.","هي مغنّية وليست أميرة.","songs","no-is"],
["Ло́шадь в тума́не.","A horse in the fog.","حصان في الضباب.","songs","no-is v-prep"],
["Я в реке́.","I'm in the river.","أنا في النهر.","songs","no-is v-prep"],
["Ёжик идёт в го́сти.","The hedgehog is going to visit a friend.","القنفذ ذاهب في زيارة.","songs","ya-form"],
["Ёжик и медвежо́нок пьют чай.","The hedgehog and the bear cub are drinking tea.","القنفذ والدبّ الصغير يشربان الشاي.","songs","ya-form"],
["Мы счита́ем звёзды.","We're counting the stars.","نعدّ النجوم.","songs","ya-form"],
["Соба́ка — то́же друг.","A dog is a friend too.","الكلب أيضًا صديق.","songs","no-is"],
["Прости́ меня́!","Forgive me! (to a friend)","سامحيني! / سامحْني! (لصديقة أو صديق)","songs","acc-masc:pron"],
["Ты меня́ лю́бишь?","Do you love me?","هل تحبّينني؟ / هل تحبّني؟","songs","ya-form acc-masc:pron"],
["Я ви́жу мо́ре и во́лны.","I see the sea and the waves.","أرى البحر والأمواج.","songs","ya-form acc-masc"],
["Нас не дого́нят!","They won't catch us!","لن يلحقوا بنا!","songs",""],
["Нас дво́е.","There are two of us.","نحن اثنان.","songs",""],
["То́лько ты и я.","Only you and I.","أنت وأنا فقط.","songs",""],
["Но́чью в не́бе облака́ и звёзды.","At night there are clouds and stars in the sky.","في الليل غيوم ونجوم في السماء.","songs","no-is v-prep"],
["Мое́й душе́ поко́я нет.","My soul has no peace.","روحي لا تعرف السكينة.","songs",""],
["Я кого́-то жду.","I'm waiting for someone.","أنتظر أحدًا ما.","songs","ya-form"],
["Я не могу́ найти́ ключ.","I can't find the key.","لا أستطيع أن أجد المفتاح.","songs","ya-form:inf acc-masc"],
["Я твоя́ неве́ста.","I'm your bride.","أنا عروسك.","songs","no-is moy-tvoy"],
["Че́стно?","Honestly?","بصراحة؟","songs",""],
["Она́ здесь вме́сто меня́.","She's here instead of me.","هي هنا بدلًا منّي.","songs",""],
["Никогда́ не говори́ «никогда́»!","Never say never!","⟦لا تقولي|لا تقل⟧ «أبدًا» أبدًا!","songs",""],
["Я хочу́ быть с тобо́й.","I want to be with you.","أريد أن أكون معك.","songs","ya-form:inf with"],
["Я хочу́ быть до́ма.","I want to be at home.","أريد أن أكون في البيت.","songs","ya-form:inf"],
["В ко́мнате бе́лая дверь.","There's a white door in the room.","في الغرفة باب أبيض.","songs","no-is v-prep moy-tvoy:adj"]
],

/* ============ easy readings ============ */
readings: [
{id:"kot", en:"Where is the cat?", ar:"أين القطّ؟", topic:"home", lines:[
 ["Э́то мой дом.","This is my house.","هذا بيتي."],
 ["Э́то моя́ ко́мната.","This is my room.","هذه غرفتي."],
 ["А где кот?","And where is the cat?","وأين القطّ؟"],
 ["Кот на столе́!","The cat is on the table!","القطّ على الطاولة!"],
 ["Я ви́жу кота́.","I see the cat.","أرى القطّ."],
 ["Я люблю́ кота́.","I love the cat.","أحب القطّ."]]},
{id:"amira", en:"Amira", ar:"أميرة", topic:"hello", lines:[
 ["Меня́ зову́т Ами́ра.","My name is Amira.","اسمي أميرة."],
 ["Я живу́ в Пари́же.","I live in Paris.","أسكن في باريس."],
 ["Я студе́нтка.","I'm a student.","أنا طالبة."],
 ["Я говорю́ по-ара́бски и по-англи́йски.","I speak Arabic and English.","أتكلّم العربية والإنجليزية."],
 ["По-ру́сски я говорю́ ма́ло,","I speak a little Russian,","أتكلّم الروسية قليلًا،"],
 ["но я понима́ю мно́го!","but I understand a lot!","لكنني أفهم كثيرًا!"]]},
{id:"cafe", en:"In the café", ar:"في المقهى", topic:"food", lines:[
 ["— Здра́вствуйте! Что вы хоти́те?","— Hello! What would you like?","— مرحبًا! ماذا تريدين؟"],
 ["— Ко́фе с молоко́м, пожа́луйста.","— Coffee with milk, please.","— قهوة بالحليب من فضلك."],
 ["— И всё?","— Anything else?","— هل هذا كل شيء؟"],
 ["— И пи́ццу.","— And a pizza.","— وبيتزا."],
 ["— Хорошо́. Пятьсо́т рубле́й.","— Fine. Five hundred roubles.","— حسنًا. خمسمئة روبل."],
 ["— Мо́жно ка́ртой?","— Can I pay by card?","— هل يمكن الدفع بالبطاقة؟"],
 ["— Коне́чно.","— Of course.","— طبعًا."]]},
{id:"metro", en:"In the metro", ar:"في المترو", topic:"transport", lines:[
 ["Я е́ду на метро́.","I'm going by metro.","أذهب بالمترو."],
 ["Вот моя́ ста́нция.","Here is my station.","هذه محطتي."],
 ["Где вы́ход?","Where is the exit?","أين المخرج؟"],
 ["Вы́ход нале́во, вход напра́во.","The exit is on the left, the entrance on the right.","المخرج على اليسار، والمدخل على اليمين."],
 ["Я иду́ на у́лицу.","I go out onto the street.","أخرج إلى الشارع."],
 ["На у́лице хо́лодно!","It's cold outside!","الجو بارد في الخارج!"]]},
{id:"brat", en:"My sister the journalist", ar:"أختي الصحفية", topic:"ideas", lines:[
 ["Моя́ сестра́ — журнали́стка.","My sister is a journalist.","أختي صحفية."],
 ["Ей нра́вится поли́тика.","She likes politics.","تعجبها السياسة."],
 ["Сего́дня в Москве́ презента́ция.","Today there's a presentation in Moscow.","اليوم يوجد عرض تقديمي في موسكو."],
 ["Сестра́ на презента́ции.","My sister is at the presentation.","أختي في العرض التقديمي."],
 ["Ситуа́ция интере́сная!","The situation is interesting!","الموقف مثير للاهتمام!"]]},
{id:"year", en:"My year", ar:"سنتي", topic:"months", lines:[
 ["Мой день рожде́ния в ма́е.","My birthday is in May.","عيد ميلادي في مايو."],
 ["В ма́е тепло́.","It's warm in May.","الجو دافئ في مايو."],
 ["В январе́ хо́лодно.","It's cold in January.","الجو بارد في يناير."],
 ["Мне нра́вится ле́то.","I like summer.","يعجبني الصيف."],
 ["А тебе́?","And you?","وأنت؟"]]},
{id:"family", en:"My family", ar:"عائلتي", topic:"people", lines:[
 ["Э́то моя́ семья́.","This is my family.","هذه عائلتي."],
 ["Э́то моя́ ма́ма. Она́ врач.","This is my mum. She's a doctor.","هذه أمي. هي طبيبة."],
 ["Э́то мой па́па. Он учи́тель.","This is my dad. He's a teacher.","هذا أبي. هو معلّم."],
 ["У меня́ есть сестра́ и брат.","I have a sister and a brother.","عندي أخت وأخ."],
 ["Сестра́ живёт в Москве́, а брат в Пари́же.","My sister lives in Moscow, and my brother in Paris.","أختي تسكن في موسكو، وأخي في باريس."],
 ["Я люблю́ сестру́ и бра́та.","I love my sister and my brother.","أحب أختي وأخي."],
 ["Мы мно́го говори́м.","We talk a lot.","نتكلّم كثيرًا."]]},
{id:"grandma", en:"Grandma's cat", ar:"قطّ جدّتي", topic:"people", lines:[
 ["У ба́бушки есть кот.","Grandma has a cat.","عند جدّتي قطّ."],
 ["Кот большо́й и краси́вый.","The cat is big and beautiful.","القطّ كبير وجميل."],
 ["Ба́бушка лю́бит кота́.","Grandma loves the cat.","جدّتي تحبّ القطّ."],
 ["Ве́чером ба́бушка пьёт чай с молоко́м.","In the evening grandma drinks tea with milk.","في المساء تشرب جدّتي الشاي بالحليب."],
 ["А кот пьёт молоко́.","And the cat drinks milk.","أمّا القطّ فيشرب الحليب."],
 ["Ему́ нра́вится молоко́.","He likes milk.","يعجبه الحليب."]]},
{id:"kitchen", en:"In the kitchen", ar:"في المطبخ", topic:"home", lines:[
 ["Па́па на ку́хне.","Dad is in the kitchen.","أبي في المطبخ."],
 ["На столе́ хлеб, сыр и я́блоко.","On the table there's bread, cheese and an apple.","على الطاولة خبز وجبن وتفاحة."],
 ["В холоди́льнике молоко́ и ры́ба.","In the fridge there's milk and fish.","في الثلاجة حليب وسمك."],
 ["— Па́па, где сок?","— Dad, where's the juice?","— أبي، أين العصير؟"],
 ["— Сок в холоди́льнике.","— The juice is in the fridge.","— العصير في الثلاجة."],
 ["Я хочу́ суп. Па́па то́же хо́чет суп.","I want soup. Dad wants soup too.","أريد حساءً. وأبي يريد حساءً أيضًا."],
 ["Суп горя́чий. Э́то о́чень вку́сно!","The soup is hot. It's very tasty!","الحساء ساخن. إنه لذيذ جدًّا!"]]},
{id:"flat", en:"My new flat", ar:"شقّتي الجديدة", topic:"home", lines:[
 ["Э́то моя́ но́вая кварти́ра.","This is my new flat.","هذه شقّتي الجديدة."],
 ["Кварти́ра ма́ленькая, но краси́вая.","The flat is small but beautiful.","الشقة صغيرة لكنها جميلة."],
 ["Вот ку́хня, а вот ко́мната.","Here's the kitchen, and here's the room.","هذا المطبخ، وهذه الغرفة."],
 ["В ко́мнате есть дива́н, стол и крова́ть.","In the room there's a sofa, a table and a bed.","في الغرفة أريكة وطاولة وسرير."],
 ["Окно́ большо́е.","The window is big.","النافذة كبيرة."],
 ["Мне нра́вится моя́ кварти́ра!","I like my flat!","تعجبني شقّتي!"]]},
{id:"keys", en:"Where are my keys?", ar:"أين مفاتيحي؟", topic:"home", lines:[
 ["— Где мои́ ключи́?","— Where are my keys?","— أين مفاتيحي؟"],
 ["— На столе́?","— On the table?","— على الطاولة؟"],
 ["— Нет, на столе́ кни́га и телефо́н.","— No, there's a book and a phone on the table.","— لا، على الطاولة كتاب وهاتف."],
 ["— В су́мке?","— In the bag?","— في الحقيبة؟"],
 ["— Нет. А, вот они́! На дива́не.","— No. Oh, here they are! On the sofa.","— لا. آه، ها هي! على الأريكة."],
 ["Там спит кот.","The cat is sleeping there.","هناك ينام القطّ."]]},
{id:"walk", en:"A walk in the city", ar:"نزهة في المدينة", topic:"city", lines:[
 ["Сего́дня тепло́. Я иду́ в парк.","It's warm today. I'm going to the park.","الجو دافئ اليوم. أذهب إلى الحديقة."],
 ["Парк в це́нтре.","The park is in the centre.","الحديقة في المركز."],
 ["На у́лице я ви́жу банк, апте́ку и музе́й.","On the street I see a bank, a pharmacy and a museum.","في الشارع أرى بنكًا وصيدلية ومتحفًا."],
 ["Музе́й о́чень ста́рый и краси́вый.","The museum is very old and beautiful.","المتحف قديم جدًّا وجميل."],
 ["В па́рке я ви́жу дру́га.","In the park I see my friend.","في الحديقة أرى صديقي."],
 ["Мы идём в кафе́.","We go to a café.","نذهب إلى المقهى."],
 ["В кафе́ мы пьём ко́фе.","In the café we drink coffee.","في المقهى نشرب القهوة."]]},
{id:"pharmacy", en:"Where's the pharmacy?", ar:"أين الصيدلية؟", topic:"city", lines:[
 ["— Извини́те, где здесь апте́ка?","— Excuse me, where's a pharmacy around here?","— عفوًا، أين توجد صيدلية هنا؟"],
 ["— Апте́ка там, напра́во.","— The pharmacy is over there, on the right.","— الصيدلية هناك، على اليمين."],
 ["— А больни́ца?","— And the hospital?","— والمستشفى؟"],
 ["— Больни́ца пря́мо и нале́во.","— The hospital is straight ahead and to the left.","— المستشفى إلى الأمام ثم إلى اليسار."],
 ["— Спаси́бо!","— Thank you!","— شكرًا!"],
 ["— Пожа́луйста.","— You're welcome.","— عفوًا."]]},
{id:"doctor", en:"At the doctor's", ar:"عند الطبيب", topic:"body", lines:[
 ["— Здра́вствуйте! Что у вас боли́т?","— Hello! What hurts?","— مرحبًا! ما الذي يؤلمك؟"],
 ["— У меня́ боли́т голова́.","— I have a headache.","— رأسي يؤلمني."],
 ["— А го́рло?","— And your throat?","— وحلقك؟"],
 ["— Го́рло то́же. И спина́.","— My throat too. And my back.","— حلقي أيضًا. وظهري."],
 ["— Вам хо́лодно?","— Are you cold?","— هل تشعر⟦ين|⟧ بالبرد؟"],
 ["— Да, мне о́чень хо́лодно.","— Yes, I'm very cold.","— نعم، أشعر ببرد شديد."],
 ["— Вам на́до пить чай и спать.","— You need to drink tea and sleep.","— يجب أن تشرب⟦ي|⟧ الشاي وتنام⟦ي|⟧."]]},
{id:"bodyread", en:"Head and hands", ar:"الرأس واليدان", topic:"body", lines:[
 ["Вот голова́, вот лицо́.","Here's the head, here's the face.","هذا الرأس، وهذا الوجه."],
 ["На лице́ глаза́, нос и рот.","On the face are the eyes, the nose and the mouth.","على الوجه العينان والأنف والفم."],
 ["У меня́ две руки́ и две ноги́.","I have two hands and two legs.","عندي يدان ورجلان."],
 ["На руке́ пять па́льцев.","There are five fingers on a hand.","في اليد خمس أصابع."],
 ["Се́рдце рабо́тает и днём, и но́чью.","The heart works day and night.","القلب يعمل ليلًا ونهارًا."]]},
{id:"commute", en:"How I get to work", ar:"كيف أذهب إلى العمل", topic:"transport", lines:[
 ["Я живу́ в Петербу́рге.","I live in St Petersburg.","أسكن في سانت بطرسبرغ."],
 ["У меня́ нет маши́ны.","I don't have a car.","ليس عندي سيارة."],
 ["На рабо́ту я е́ду на метро́.","I go to work by metro.","أذهب إلى العمل بالمترو."],
 ["Ве́чером я е́ду домо́й на авто́бусе.","In the evening I go home by bus.","في المساء أعود إلى البيت بالحافلة."],
 ["А ле́том я е́ду на рабо́ту на велосипе́де.","And in summer I ride to work by bicycle.","وفي الصيف أذهب إلى العمل بالدراجة."],
 ["Мне нра́вится мой велосипе́д!","I like my bicycle!","تعجبني درّاجتي!"]]},
{id:"airport", en:"At the airport", ar:"في المطار", topic:"transport", lines:[
 ["Мы в аэропорту́.","We're at the airport.","نحن في المطار."],
 ["Самолёт в Пари́ж ве́чером.","The plane to Paris is in the evening.","الطائرة إلى باريس في المساء."],
 ["Сейча́с три часа́.","It's three o'clock now.","الساعة الآن الثالثة."],
 ["У нас есть вре́мя.","We have time.","عندنا وقت."],
 ["Мы пьём ко́фе и чита́ем.","We drink coffee and read.","نشرب القهوة ونقرأ."],
 ["У меня́ два биле́та: оди́н мой, оди́н твой.","I have two tickets: one is mine, one is yours.","عندي تذكرتان: واحدة لي وواحدة لك."]]},
{id:"taxi", en:"A taxi", ar:"سيارة أجرة", topic:"transport", lines:[
 ["— Здра́вствуйте! Мне на́до е́хать в аэропо́рт.","— Hello! I need to go to the airport.","— مرحبًا! يجب أن أذهب إلى المطار."],
 ["— Хорошо́.","— All right.","— حسنًا."],
 ["— Ско́лько сто́ит?","— How much is it?","— بكم؟"],
 ["— Ты́сяча рубле́й.","— A thousand roubles.","— ألف روبل."],
 ["— Э́то до́рого!","— That's expensive!","— هذا غالٍ!"],
 ["— Нет, э́то хоро́шая цена́.","— No, it's a good price.","— لا، هذا سعر جيد."],
 ["— Мо́жно ка́ртой? — Коне́чно.","— Can I pay by card? — Of course.","— هل يمكن الدفع بالبطاقة؟ — طبعًا."]]},
{id:"week", en:"My week", ar:"أسبوعي", topic:"days", lines:[
 ["В понеде́льник я рабо́таю.","On Monday I work.","يوم الاثنين أعمل."],
 ["Во вто́рник у меня́ уро́к.","On Tuesday I have a lesson.","يوم الثلاثاء عندي درس."],
 ["В сре́ду я иду́ в магази́н.","On Wednesday I go to the shop.","يوم الأربعاء أذهب إلى المتجر."],
 ["В четве́рг я рабо́таю до́ма.","On Thursday I work at home.","يوم الخميس أعمل في البيت."],
 ["В пя́тницу мы идём в рестора́н.","On Friday we go to a restaurant.","يوم الجمعة نذهب إلى مطعم."],
 ["А в суббо́ту и воскресе́нье я сплю!","And on Saturday and Sunday I sleep!","وفي السبت والأحد أنام!"]]},
{id:"day", en:"My day", ar:"يومي", topic:"days", lines:[
 ["У́тром я пью ко́фе.","In the morning I drink coffee.","في الصباح أشرب القهوة."],
 ["Днём я рабо́таю в о́фисе.","During the day I work in the office.","في النهار أعمل في المكتب."],
 ["Обе́д в час.","Lunch is at one o'clock.","الغداء في الساعة الواحدة."],
 ["Ве́чером я чита́ю кни́гу и пишу́ письмо́.","In the evening I read a book and write a letter.","في المساء أقرأ كتابًا وأكتب رسالة."],
 ["Но́чью я сплю.","At night I sleep.","في الليل أنام."],
 ["А мой кот спит и днём, и но́чью!","And my cat sleeps day and night!","أمّا قطّي فينام ليلًا ونهارًا!"]]},
{id:"seasons", en:"Seasons", ar:"الفصول", topic:"months", lines:[
 ["Зимо́й в Москве́ хо́лодно.","In winter it's cold in Moscow.","في الشتاء الجو بارد في موسكو."],
 ["В январе́ и феврале́ о́чень хо́лодно.","In January and February it's very cold.","في يناير وفبراير الجو بارد جدًّا."],
 ["Весно́й тепло́.","In spring it's warm.","في الربيع الجو دافئ."],
 ["Ле́том в Пари́же о́чень тепло́!","In summer in Paris it's very warm!","في الصيف يكون الجو في باريس دافئًا جدًّا!"],
 ["О́сенью я люблю́ чита́ть.","In autumn I love reading.","في الخريف أحبّ القراءة."],
 ["А что нра́вится тебе́?","And what do you like?","وأنت، ماذا يعجبك؟"]]},
{id:"birthdays", en:"Birthdays", ar:"أعياد الميلاد", topic:"months", lines:[
 ["Мой день рожде́ния в октябре́.","My birthday is in October.","عيد ميلادي في أكتوبر."],
 ["Мне два́дцать де́вять лет.","I'm twenty-nine.","عمري تسعة وعشرون عامًا."],
 ["У бра́та день рожде́ния в ию́ле.","My brother's birthday is in July.","عيد ميلاد أخي في يوليو."],
 ["Ему́ три́дцать два го́да.","He's thirty-two.","عمره اثنان وثلاثون عامًا."],
 ["Па́па говори́т, что ему́ два́дцать пять лет!","Dad says he's twenty-five!","أبي يقول إن عمره خمسة وعشرون عامًا!"]]},
{id:"market", en:"At the market", ar:"في السوق", topic:"shop", lines:[
 ["Я на ры́нке.","I'm at the market.","أنا في السوق."],
 ["Я хочу́ купи́ть ры́бу, хлеб и сыр.","I want to buy fish, bread and cheese.","أريد أن أشتري سمكًا وخبزًا وجبنًا."],
 ["— Ско́лько сто́ит ры́ба?","— How much is the fish?","— بكم السمك؟"],
 ["— Пятьсо́т рубле́й.","— Five hundred roubles.","— خمسمئة روبل."],
 ["— А хлеб? — Сто рубле́й.","— And the bread? — A hundred roubles.","— والخبز؟ — مئة روبل."],
 ["— Ры́бу и два хле́ба, пожа́луйста.","— The fish and two loaves of bread, please.","— السمك ورغيفين من الخبز، من فضلك."],
 ["Но у меня́ нет де́нег! Мо́жно ка́ртой?","But I have no cash! Can I pay by card?","لكن ليس معي نقود! هل يمكن الدفع بالبطاقة؟"]]},
{id:"office", en:"At the office", ar:"في المكتب", topic:"work", lines:[
 ["Я рабо́таю в о́фисе.","I work in an office.","أعمل في مكتب."],
 ["Моя́ колле́га О́льга — хоро́шая рабо́тница.","My colleague Olga is a good worker.","زميلتي أولغا عاملة جيدة."],
 ["Она́ мно́го рабо́тает и мно́го зна́ет.","She works a lot and knows a lot.","هي تعمل كثيرًا وتعرف كثيرًا."],
 ["Днём мы обе́даем в кафе́.","During the day we have lunch in a café.","في النهار نتغدّى في مقهى."],
 ["Мне нра́вится моя́ рабо́та.","I like my job.","يعجبني عملي."],
 ["Ве́чером я иду́ домо́й.","In the evening I go home.","في المساء أعود إلى البيت."]]},
{id:"teacher", en:"My sister the teacher", ar:"أختي المعلّمة", topic:"work", lines:[
 ["Моя́ сестра́ — учи́тельница.","My sister is a teacher.","أختي معلّمة."],
 ["Она́ рабо́тает в шко́ле.","She works at a school.","تعمل في مدرسة."],
 ["У неё де́сять учени́ков.","She has ten pupils.","عندها عشرة تلاميذ."],
 ["Её уро́ки интере́сные.","Her lessons are interesting.","دروسها مثيرة للاهتمام."],
 ["Ученики́ её лю́бят.","Her pupils love her.","تلاميذها يحبّونها."],
 ["Учи́тель — э́то хоро́шая профе́ссия.","Teacher is a good profession.","التعليم مهنة جيدة."]]},
{id:"writer", en:"My friend the writer", ar:"صديقتي الكاتبة", topic:"work", lines:[
 ["Моя́ подру́га — писа́тельница.","My friend is a writer.","صديقتي كاتبة."],
 ["Она́ пи́шет кни́ги.","She writes books.","هي تكتب كتبًا."],
 ["Я чита́ю её кни́ги. Я её ⟦чита́тельница|чита́тель⟧!","I read her books. I'm her reader!","أقرأ كتبها. أنا ⟦قارئتها|قارئها⟧!"],
 ["Её но́вая кни́га — «Жизнь и любо́вь».","Her new book is “Life and Love”.","كتابها الجديد هو «الحياة والحب»."],
 ["Мне нра́вится э́та кни́га.","I like this book.","يعجبني هذا الكتاب."],
 ["Я пишу́ ей письмо́.","I'm writing her a letter.","أكتب لها رسالة."]]},
{id:"razgovor", en:"A conversation", ar:"محادثة", topic:"hello", lines:[
 ["— Приве́т! Как дела́?","— Hi! How are you?","— أهلًا! كيف حالك؟"],
 ["— Хорошо́, спаси́бо. А у тебя́?","— Fine, thanks. And you?","— بخير، شكرًا. وأنت؟"],
 ["— То́же хорошо́. Ты говори́шь по-ара́бски?","— Fine too. Do you speak Arabic?","— بخير أيضًا. هل تتكلّم⟦ين|⟧ العربية؟"],
 ["— Да, и по-англи́йски то́же. А ты?","— Yes, and English too. And you?","— نعم، والإنجليزية أيضًا. وأنت؟"],
 ["— Я говорю́ по-ру́сски. По-ара́бски я понима́ю ма́ло.","— I speak Russian. I understand a little Arabic.","— أتكلّم الروسية. وأفهم العربية قليلًا."],
 ["— Хорошо́! Мы мо́жем говори́ть и по-ру́сски, и по-ара́бски!","— Great! We can speak both Russian and Arabic!","— رائع! نستطيع أن نتكلّم بالروسية والعربية معًا!"]]},
{id:"neighbour", en:"A new neighbour", ar:"جار جديد", topic:"people", lines:[
 ["У нас но́вый сосе́д.","We have a new neighbour.","عندنا جار جديد."],
 ["Его́ зову́т Ома́р.","His name is Omar.","اسمه عمر."],
 ["Он студе́нт в университе́те.","He's a student at the university.","هو طالب في الجامعة."],
 ["Ома́р говори́т по-ара́бски и по-англи́йски.","Omar speaks Arabic and English.","عمر يتكلّم العربية والإنجليزية."],
 ["Я ви́жу его́ у́тром на остано́вке.","I see him in the morning at the bus stop.","أراه في الصباح في الموقف."],
 ["Мы е́дем в центр на авто́бусе.","We go to the centre by bus.","نذهب إلى المركز بالحافلة."],
 ["Мне нра́вится мой но́вый сосе́д!","I like my new neighbour!","يعجبني جاري الجديد!"]]},
{id:"tourist", en:"A tourist in Moscow", ar:"⟦سائحة|سائح⟧ في موسكو", topic:"ideas", lines:[
 ["Я ⟦тури́стка|тури́ст⟧. Я в Москве́.","I'm a tourist. I'm in Moscow.","أنا ⟦سائحة|سائح⟧. أنا في موسكو."],
 ["Здесь мно́го тури́стов.","There are a lot of tourists here.","هنا سيّاح كثيرون."],
 ["Я ви́жу ста́нцию метро́.","I see a metro station.","أرى محطة مترو."],
 ["Информа́ция на ста́нции по-ру́сски и по-англи́йски.","The information at the station is in Russian and English.","المعلومات في المحطة بالروسية والإنجليزية."],
 ["Мне нра́вится э́та ста́нция. Она́ как музе́й!","I like this station. It's like a museum!","تعجبني هذه المحطة. إنها كالمتحف!"],
 ["Ситуа́ция интере́сная: я ⟦тури́стка|тури́ст⟧, но я понима́ю по-ру́сски!","Interesting situation: I'm a tourist, but I understand Russian!","موقف مثير للاهتمام: أنا ⟦سائحة|سائح⟧ لكنني أفهم الروسية!"]]},
{id:"discussion", en:"A family discussion", ar:"نقاش عائلي", topic:"ideas", lines:[
 ["Ма́ма лю́бит поли́тику и эконо́мику.","Mum loves politics and economics.","أمي تحبّ السياسة والاقتصاد."],
 ["Па́па лю́бит биоло́гию и психоло́гию.","Dad loves biology and psychology.","أبي يحبّ علم الأحياء وعلم النفس."],
 ["А я люблю́ му́зыку и фотогра́фию.","And I love music and photography.","وأنا أحبّ الموسيقى والتصوير."],
 ["Ве́чером у нас диску́ссия.","In the evening we have a discussion.","في المساء عندنا نقاش."],
 ["Ма́ма говори́т: «Эконо́мика — э́то жизнь!»","Mum says: “Economics is life!”","أمي تقول: «الاقتصاد هو الحياة!»"],
 ["Па́па говори́т: «Нет, жизнь — э́то биоло́гия!»","Dad says: “No, life is biology!”","أبي يقول: «لا، الحياة هي علم الأحياء!»"],
 ["А я говорю́: «Жизнь — э́то му́зыка!»","And I say: “Life is music!”","وأنا أقول: «الحياة هي الموسيقى!»"]]},
{id:"optimist", en:"Optimist and pessimist", ar:"متفائل ومتشائم", topic:"ideas", lines:[
 ["Мой брат — оптими́ст.","My brother is an optimist.","أخي متفائل."],
 ["У него́ нет рабо́ты, но он говори́т: «Всё хорошо́!»","He has no job, but he says: “Everything's fine!”","ليس عنده عمل، لكنه يقول: «كل شيء بخير!»"],
 ["А я ⟦пессими́стка|пессими́ст⟧. Я говорю́: «Всё пло́хо!»","And I'm a pessimist. I say: “Everything's bad!”","وأنا ⟦متشائمة|متشائم⟧. أقول: «كل شيء سيئ!»"],
 ["Брат — журнали́ст, а я — ⟦студе́нтка|студе́нт⟧.","My brother is a journalist, and I'm a student.","أخي صحفي، وأنا ⟦طالبة|طالب⟧."],
 ["Ма́ма говори́т: «А я реали́стка!»","Mum says: “And I'm a realist!”","أمي تقول: «وأنا واقعية!»"]]},
{id:"monopoly", en:"A game of Monopoly", ar:"دور في المونوبولي", topic:"monopoly", lines:[
 ["Мы игра́ем в «Монопо́лию».","We're playing Monopoly.","نلعب المونوبولي."],
 ["— Ами́ра, твой ход! Ходи́!","— Amira, your move! Go!","— أميرة، دورك! العبي!"],
 ["— Шесть! Вот у́лица Арба́т.","— Six! Here's Arbat Street.","— ستة! هذا شارع أربات."],
 ["— Ты покупа́ешь у́лицу?","— Are you buying the street?","— هل تشترين الشارع؟"],
 ["— Да, покупа́ю. Вот де́ньги.","— Yes, I'm buying it. Here's the money.","— نعم، أشتريه. تفضّل المال."],
 ["— Андре́й, твой ход.","— Andrey, your move.","— أندريه، دورك."],
 ["— Три… Арба́т! Э́то твоя́ у́лица?","— Three… Arbat! Is that your street?","— ثلاثة… أربات! هل هذا شارعك؟"],
 ["— Моя́! Плати́ аре́нду: сто рубле́й.","— Mine! Pay the rent: a hundred roubles.","— شارعي! ادفع الإيجار: مئة روبل."],
 ["— У меня́ нет де́нег!","— I have no money!","— ليس عندي مال!"],
 ["— Иди́ в банк!","— Go to the bank!","— اذهب إلى البنك!"],
 ["— Мой ход? Пять… «Иди́ в тюрьму́»!","— My move? Five… “Go to jail”!","— دوري؟ خمسة… «اذهبي إلى السجن»!"],
 ["— Ами́ра в тюрьме́, а у меня́ оте́ль!","— Amira's in jail, and I have a hotel!","— أميرة في السجن، وعندي فندق!"]]},
{id:"kazan", en:"My friend from Kazan", ar:"صديقتي من قازان", topic:"regions", lines:[
 ["Моя́ подру́га Али́я живёт в Каза́ни.","My friend Aliya lives in Kazan.","صديقتي عالية تسكن في قازان."],
 ["Каза́нь — большо́й и о́чень краси́вый го́род.","Kazan is a big and very beautiful city.","قازان مدينة كبيرة وجميلة جدًّا."],
 ["Здесь река́, ста́рая у́лица и мече́ть.","There's a river here, an old street and a mosque.","هنا نهر وشارع قديم ومسجد."],
 ["Али́я — тата́рка.","Aliya is a Tatar.","عالية تترية."],
 ["До́ма она́ говори́т по-тата́рски, а на рабо́те — по-ру́сски.","At home she speaks Tatar, and at work Russian.","في البيت تتكلّم التترية، وفي العمل الروسية."],
 ["Мы пьём чай на ку́хне.","We drink tea in the kitchen.","نشرب الشاي في المطبخ."],
 ["Мне нра́вится Каза́нь!","I like Kazan!","تعجبني قازان!"]]},
{id:"krym", en:"Grandma from Crimea", ar:"جدّة من القرم", topic:"regions", lines:[
 ["Моя́ подру́га Эльма́з живёт в Ки́еве.","My friend Elmaz lives in Kyiv.","صديقتي ألماز تسكن في كييف."],
 ["Её ба́бушка — тата́рка.","Her grandmother is a Tatar.","جدّتها تترية."],
 ["Её ро́дина — Крым.","Her homeland is Crimea.","وطنها القرم."],
 ["Ба́бушка о́чень лю́бит Бахчисара́й.","Grandma loves Bakhchisaray very much.","الجدّة تحبّ باختشي سراي كثيرًا."],
 ["Там го́ры, ста́рый дворе́ц и фонта́н.","There are mountains there, an old palace and a fountain.","هناك جبال وقصر قديم ونافورة."],
 ["Мы еди́м шашлы́к и пьём ко́фе.","We eat shashlik and drink coffee.","نأكل شيش كباب ونشرب القهوة."],
 ["Ба́бушка говори́т: «Я хочу́ домо́й, в Крым!»","Grandma says: “I want to go home, to Crimea!”","تقول الجدّة: «أريد العودة إلى البيت، إلى القرم!»"]]},
{id:"evening", en:"After work", ar:"بعد العمل", topic:"links", lines:[
  ["Уже́ ве́чер, а я ещё на рабо́те.", "It's already evening, and I'm still at work.", "حلّ المساء، وأنا ما زلتُ في العمل."],
  ["По́сле рабо́ты я иду́ домо́й.", "After work I go home.", "بعد العمل أذهب إلى البيت."],
  ["До́ма я пью чай без са́хара, а пото́м чита́ю.", "At home I drink tea without sugar, and then I read.", "في البيت أشرب الشاي بدون سكّر ثمّ أقرأ."],
  ["Ко́шка не спит, потому́ что хо́чет ры́бу.", "The cat isn't sleeping because she wants fish.", "القطّة لا تنام لأنها تريد السمك."],
  ["Ры́ба то́лько для ко́шки!", "The fish is only for the cat!", "السمك للقطّة فقط!"],
  ["Е́сли ко́шка не спит, я то́же не сплю.", "If the cat isn't sleeping, I'm not sleeping either.", "إذا كانت القطّة لا تنام، فأنا أيضًا لا أنام."]
 ]},
{id:"bazar", en:"A bazaar in Dagestan", ar:"بازار في داغستان", topic:"regions", lines:[
 ["Мы на база́ре в Дагеста́не.","We're at a bazaar in Dagestan.","نحن في بازار في داغستان."],
 ["Здесь краси́вые го́ры.","There are beautiful mountains here.","هنا جبال جميلة."],
 ["В Дагеста́не мно́го наро́дов.","There are many peoples in Dagestan.","في داغستان شعوب كثيرة."],
 ["— Ско́лько сто́ит арбу́з?","— How much is the watermelon?","— كم سعر البطّيخة؟"],
 ["— Сто рубле́й.","— A hundred roubles.","— مئة روبل."],
 ["— Хорошо́! А э́тот хала́т?","— Good! And this robe?","— حسنًا! وهذا الرداء؟"],
 ["— Ты́сяча рубле́й.","— A thousand roubles.","— ألف روبل."],
 ["— Э́то до́рого! У меня́ в карма́не сто рубле́й и каранда́ш.","— That's expensive! In my pocket I have a hundred roubles and a pencil.","— هذا غالٍ! في جيبي مئة روبل وقلم رصاص."]]}
],

/* cards: rules that share one card in the wiki. Their steps on the path stay separate, and their old addresses open the shared card. */
cards: [
{id:"objects", of:["acc-masc","acc-fem"],
 en:"Objects: бра́та, ма́му", ar:"المفعول به: бра́та، ма́му",
 can:{en:"Say who or what you see, love or want", ar:"تقول⟦ين|⟧ من أو ماذا تر⟦ين|ى⟧ أو تحب⟦ين|⟧ أو تريد⟦ين|⟧"},
 body:{en:`<p>After {ви́жу}, {люблю́}, {хочу́} the thing is an object. Two kinds of words change: she-words in {-а} and {-я}, and he-words that are alive.</p><table class="tb"><tr><th></th><th>the word</th><th>as an object</th></tr><tr><td>he, a thing</td><td>{дом}</td><td>{дом}</td></tr><tr><td>he, alive</td><td>{брат}</td><td>{бра́та}</td></tr><tr><td>she, -а</td><td>{ма́ма}</td><td>{ма́му}</td></tr><tr><td>she, -я</td><td>{ста́нция}</td><td>{ста́нцию}</td></tr><tr><td>she, -ь</td><td>{дочь}</td><td>{дочь}</td></tr><tr><td>it, -о, -е</td><td>{окно́}</td><td>{окно́}</td></tr></table><p>{Я люблю́ ма́му.} {Я ви́жу бра́та.} {Я ви́жу дом.}</p>`,
  ar:`<p>بعد {ви́жу} و{люблю́} و{хочу́} يكون الشيء مفعولًا به. نوعان من الكلمات يتغيّران: المؤنث المنتهي بـ {-а} و{-я}، والمذكّر الحيّ.</p><table class="tb"><tr><th></th><th>الكلمة</th><th>مفعولًا به</th></tr><tr><td>مذكّر، شيء</td><td>{дом}</td><td>{дом}</td></tr><tr><td>مذكّر، حيّ</td><td>{брат}</td><td>{бра́та}</td></tr><tr><td>مؤنث، ‎-а</td><td>{ма́ма}</td><td>{ма́му}</td></tr><tr><td>مؤنث، ‎-я</td><td>{ста́нция}</td><td>{ста́нцию}</td></tr><tr><td>مؤنث، ‎-ь</td><td>{дочь}</td><td>{дочь}</td></tr><tr><td>محايد، ‎-о، ‎-е</td><td>{окно́}</td><td>{окно́}</td></tr></table><p>{Я люблю́ ма́му.} أحب أمي. {Я ви́жу бра́та.} أرى أخي. {Я ви́жу дом.} أرى البيت.</p>`},
 bridge:{en:`Arabic marks every object with a fatha: <ar>رأيتُ الولدَ</ar>. Russian marks only some: {-у} on she-words, {-а} on living he-words.`,
  ar:`العربية تنصب كل مفعول به بالفتحة: <ar>رأيتُ الولدَ</ar>. الروسية تعلّم بعضها فقط: {-у} للمؤنث، و{-а} للمذكّر الحيّ.`}}
],

/* affixes: prefixes and suffixes with a card of their own: id (as shown), other forms of it, meaning, a note, the rule that teaches it,
   and its words, all from the course, the rules' own lists or the bank. tools/check.mjs checks that each word has the part. */
affixes: [
{id:"в-", en:"in", ar:"إلى الداخل", ps:"hod", words:"вход входи́ть", note:{en:"The same в as in {в дом}, into the house.", ar:"هي نفسها в في {в дом}، إلى البيت."}},
{id:"вы-", en:"out", ar:"إلى الخارج", ps:"hod", words:"вы́ход выходи́ть", note:{en:"The opposite of в-. In nouns the stress jumps onto it: {вы́ход}.", ar:"عكس в-. وفي الأسماء ينتقل النبر إليها: {вы́ход}."}},
{id:"пере-", en:"across, over", ar:"عبر، من جهة إلى أخرى", ps:"hod", words:"перехо́д переходи́ть переле́й", note:{en:"Like English trans-: from one side to the other.", ar:"مثل «عَبَرَ»: من جهة إلى أخرى."}},
{id:"при-", en:"arriving, towards", ar:"الوصول، نحو", ps:"hod", words:"приходи́ть прихо́д", note:{en:"The one who comes is here now.", ar:"القادم صار هنا الآن."}},
{id:"у-", en:"away", ar:"الابتعاد", ps:"hod", words:"уходи́ть ухо́д", note:{en:"The opposite of при-: the one who leaves is gone.", ar:"عكس при-: المغادر لم يعد هنا."}},
{id:"-тель", also:"-тельница", en:"the one who does it", ar:"مَن يقوم بالفعل", ps:"doer", words:"учи́тельница учи́тель писа́тельница писа́тель чита́тельница чита́тель води́тель зри́тель покупа́тельница покупа́тель жи́тельница жи́тель", note:{en:"Added to a verb: {писа́ть} → {писа́тель}. Arabic does it with the shape <ar>فاعل</ar>: <ar>كاتب</ar>; English with -er: writer. {-тельница} is the woman.", ar:"تُضاف إلى الفعل: {писа́ть} → {писа́тель}. العربية تفعل ذلك بوزن «فاعل»: كاتب، والإنجليزية بـ ‎-er. و{-тельница} للمرأة."}},
{id:"-ник", also:"-ница", en:"a person who has to do with it", ar:"شخص له علاقة بالأمر", ps:"doer", words:"учени́ца учени́к рабо́тница рабо́тник помо́щница помо́щник", note:{en:"{рабо́та}, work → {рабо́тник}, worker. {-ница} is the woman.", ar:"{рабо́та} عمل ← {рабо́тник} عامل. و{-ница} للمرأة."}},
{id:"-ист", also:"-истка", en:"-ist: a person by what they do or believe", ar:"شخص بحسب عمله أو فكرته", ps:"ism-ist", words:"тури́стка тури́ст журнали́стка журнали́ст пиани́стка пиани́ст гитари́ст оптими́стка оптими́ст пессими́стка пессими́ст реали́стка специали́ст программи́стка программи́ст футболи́стка футболи́ст велосипеди́стка велосипеди́ст такси́стка такси́ст экономи́стка экономи́ст активи́стка активи́ст", note:{en:"The same as English -ist. The stress is always on it. {-истка} is the woman.", ar:"مثل ‎-ist الإنجليزية، والنبر عليها دائمًا. و{-истка} للمرأة."}},
{id:"-изм", en:"-ism: an idea or a movement", ar:"فكرة أو تيار", ps:"ism-ist", words:"тури́зм оптими́зм капитали́зм реали́зм фемини́зм органи́зм пессими́зм идеали́зм", note:{en:"Arabic often has <ar>ـية</ar> here: <ar>رأسمالية</ar>, <ar>واقعية</ar>.", ar:"العربية تستعمل هنا «ـية» كثيرًا: رأسمالية، واقعية."}},
{id:"-ция", also:"-сия", en:"-tion, -sion", ar:"أسماء مثل information", ps:"tion", words:"информа́ция ситуа́ция револю́ция эмо́ция реа́кция ста́нция тради́ция организа́ция презента́ция пози́ция конститу́ция на́ция фу́нкция опера́ция мотива́ция коммуника́ция цивилиза́ция инфля́ция интона́ция профе́ссия ве́рсия ми́ссия диску́ссия пе́нсия регистра́ция комбина́ция консульта́ция репута́ция медита́ция концентра́ция", note:{en:"Every one is a she-word, and the stress falls just before the ending.", ar:"كلها مؤنثة، والنبر يقع قبل النهاية مباشرة."}},
{id:"-логия", en:"-logy: the study of", ar:"علم كذا", ps:"logy", words:"биоло́гия психоло́гия техноло́гия эколо́гия социоло́гия геоло́гия археоло́гия мифоло́гия", note:{en:"Arabic says <ar>علم</ar> first: <ar>علم النفس</ar>, {психоло́гия}.", ar:"العربية تبدأ بكلمة «علم»: علم النفس، {психоло́гия}."}},
{id:"-графия", en:"-graphy: writing or picturing", ar:"الكتابة أو التصوير", ps:"logy", words:"геогра́фия фотогра́фия биогра́фия", note:{en:"{фотогра́фия} is both the art and one photo.", ar:"{фотогра́фия} هي الفنّ والصورة الواحدة معًا."}},
{id:"-ика", en:"-ics", ar:"علم أو مجال", ps:"logy", words:"поли́тика эконо́мика фи́зика матема́тика", note:{en:"English has many here, Russian has one: {фи́зика} is a she-word in the singular.", ar:"كلمة مؤنثة مفردة: {фи́зика}، الفيزياء."}},
{id:"-ка", en:"the woman", ar:"للمؤنث", ps:"", words:"студе́нтка сосе́дка", note:{en:"{студе́нт} → {студе́нтка}, as Arabic adds <ar>ة</ar>: <ar>طالب، طالبة</ar>.", ar:"{студе́нт} → {студе́нтка}، كما تضيف العربية التاء: طالب، طالبة."}}
],

/* ============ the wiki: roots, words close in meaning, little words ============
   Wiki only: none of this is drilled or counts as progress.
   roots: a root page each (#root/ход). words: real course words (words or principle word lists), the root in [brackets]:
     "вы́[ход]" shows вы́ as the prefix, ход as the root; what follows the ] is the ending. A root may change a sound (пис → пиш): bracket what is there.
   syn: [word, word, what tells them apart in English, in Arabic]. Both must be course words. Shown on both word pages.
     Words whose meanings overlap are never offered as each other's wrong option (the app works that out from the meanings).
   gloss: words met inside phrases, readings and card examples that are not lesson words themselves, so every word can still be tapped
     and has a page: "word with stress": [English, Arabic]. */
roots: [
 {id:"ход", en:"going on foot", ar:"المشي",
  note:{en:"The prefix gives the direction: в- in, вы- out, пере- across, при- arriving, у- away, до- as far as. Arabic does it the other way round: two roots (<ar>دخل</ar>, <ar>خرج</ar>) poured into one pattern (<ar>مدخل</ar>, <ar>مخرج</ar>).",
        ar:"السابقة تعطي الاتجاه: в- إلى الداخل، вы- إلى الخارج، пере- عبر، при- الوصول، у- الابتعاد، до- حتى. والعربية تفعل العكس: جذران (دخل، خرج) في وزن واحد (مدخل، مخرج)."},
  words:"в[ход] вы́[ход] пере[хо́д] до[хо́д] пеше[хо́д] [ход] [ход]и́ [ход]и́ть в[ход]и́ть вы[ход]и́ть пере[ход]и́ть при[ход]и́ть у[ход]и́ть"},
 {id:"работ", en:"work", ar:"العمل",
  note:{en:"Built like the Arabic root <ar>ع م ل</ar>: <ar>عمل، أعمل، عاملة، عامل</ar>. Same four ideas, same way of building them.",
        ar:"تُبنى مثل الجذر العربي ع م ل: عمل، أعمل، عاملة، عامل. الأفكار الأربع نفسها، والطريقة نفسها في البناء."},
  words:"[рабо́т]а [рабо́т]аю [рабо́т]ница [рабо́т]ник"},
 {id:"уч", en:"learning and teaching", ar:"التعلّم والتعليم",
  note:{en:"One root for both learning and teaching, as Arabic <ar>ع ل م</ar> gives both <ar>تعلّم</ar> and <ar>علّم</ar>.",
        ar:"جذر واحد للتعلّم والتعليم معًا، كما يعطي الجذر العربي ع ل م «تعلّم» و«علّم»."},
  words:"[уч]у́ [уч]и́тельница [уч]и́тель [уч]ени́ца [уч]ени́к"},
 {id:"пис", en:"writing", ar:"الكتابة",
  note:{en:"с turns into ш in пишу́: a root can change a sound, as Arabic weak roots do. Arabic <ar>ك ت ب</ar> builds the same family: <ar>أكتب، كاتبة، كاتب</ar>.",
        ar:"تتحوّل с إلى ш في пишу́: قد يغيّر الجذر صوتًا، كما تفعل الجذور المعتلّة في العربية. والجذر ك ت ب يبني العائلة نفسها: أكتب، كاتبة، كاتب."},
  words:"[пиш]у́ [пис]а́тельница [пис]а́тель [пис]ьмо́"},
 {id:"чит", en:"reading", ar:"القراءة",
  note:{en:"Arabic <ar>ق ر أ</ar> does the same: <ar>أقرأ، قارئة، قارئ</ar>.",ar:"والجذر ق ر أ يفعل الشيء نفسه: أقرأ، قارئة، قارئ."},
  words:"[чит]а́ю [чит]а́тельница [чит]а́тель"},
 {id:"жив", en:"life, living", ar:"الحياة",
  note:{en:"в turns into з in жизнь. And живо́т, belly, comes from the same root: in Old Russian it meant life.",
        ar:"تتحوّل в إلى з في жизнь. وكلمة живо́т (بطن) من الجذر نفسه: كانت تعني «الحياة» في الروسية القديمة."},
  words:"[жив]у́ [жив]и́ [жиз]нь [жив]о́т"},
 {id:"люб", en:"love", ar:"الحبّ",
  note:{en:"Like Arabic <ar>ح ب ب</ar>: <ar>أحبّ، أن يحبّ، حبّ</ar>.",ar:"مثل الجذر ح ب ب: أحبّ، أن يحبّ، حبّ."},
  words:"[люб]лю́ [люб]и́ть [люб]о́вь"},
 {id:"говор", en:"speaking", ar:"الكلام",
  note:{en:"раз- + the root: a conversation is talk going back and forth.",ar:"раз- + الجذر: المحادثة كلام يذهب ويعود."},
  words:"[говор]ю́ раз[гово́р]"},
 {id:"ед", en:"eating", ar:"الأكل",
  note:{en:"обе́д, the big meal of the day, is lunch. The root shrinks to е in ем, I eat.",ar:"обе́д هو الوجبة الكبيرة في اليوم: الغداء. ويقصر الجذر إلى е في ем (آكل)."},
  words:"[е]м [ед]а́ об[е́д] об[е́д]аю"}
],
/* forms of words that are in no table: tapped, underlined and listed on the word's page, never drilled.
   Order: of, to whom, object, with, about; many: nom, of, to, with, about. */
forms: {
"ка́шка":"ка́шки ка́шке ка́шку ка́шкой ка́шке ка́шки ка́шек ка́шкам ка́шками ка́шках",
"ка́ша":"ка́ши ка́ше ка́шу ка́шей ка́ше ка́ши каш ка́шам ка́шами ка́шах"
},

syn: [
 ["извини́те","прости́","{извини́те} is a light “sorry” or “excuse me”, to someone you call {вы}. {прости́} goes deeper: forgive me, to a friend.","{извини́те} اعتذار خفيف لمن ⟦تخاطبينه|تخاطبه⟧ بـ {вы}. أمّا {прости́} فأعمق: سامحني، لصديقة أو صديق."],
["ка́ша","ка́шка","{ка́шка} is {ка́ша} said fondly, to or about a child.","{ка́шка} هي {ка́ша} بلطف، مع الأطفال أو عنهم."],
 ["большо́й","огро́мный","{большо́й} is big; {огро́мный} is much bigger: huge.","{большо́й} كبير؛ أمّا {огро́мный} فأكبر بكثير: ضخم."],
 ["обнима́ть","обними́","{обнима́ть} is to hug; {обними́} is what you say to a friend: hug (me)!","{обнима́ть} هو الفعل «أن يعانق»؛ و{обними́} ما تقوله لصديقة أو صديق: عانقي / عانِقْ!"],
 ["хорошо́","хоро́ший","Both are “good”. хорошо́ says how something is or goes (Всё хорошо́. Ты хорошо́ говори́шь.); хоро́ший describes a thing or a person, and its ending changes with them (хоро́ший го́род, хоро́шая кни́га).",
  "كلتاهما «جيد». хорошо́ تصف كيف يكون الأمر أو يجري (Всё хорошо́.)؛ أمّا хоро́ший فتصف شيئًا أو شخصًا، وتتغيّر نهايتها معه (хоро́ший го́род، хоро́шая кни́га)."],
 ["и","а","и joins two things: and. а sets them side by side to contrast: and, while. Я студе́нтка, а он врач.","и تجمع شيئين: «و». أمّا а فتضعهما جنبًا إلى جنب للمقارنة: «أمّا، بينما». Я студе́нтка, а он врач."],
 ["иду́","е́ду","иду́ is on foot; е́ду is by transport: a bus, a car, the metro.","иду́ سيرًا على الأقدام؛ وе́ду بوسيلة نقل: حافلة، سيارة، مترو."],
 ["ты","вы","ты for a friend, a child or family; вы for someone you don't know well, someone older, or several people.","ты للصديقة أو الصديق والطفل والعائلة؛ وвы لمن لا ⟦تعرفينه|تعرفه⟧ جيدًا، وللأكبر سنًا، ولعدة أشخاص."],
 ["ка́рта","ка́рточка","-очка makes a word small: ка́рточка is a small card, like a bank card or a flashcard.","-очка تُصغّر الكلمة: ка́рточка بطاقة صغيرة، مثل البطاقة المصرفية أو بطاقة الحفظ."],
 ["ми́лая","ми́лый","The same word: ми́лая to or about a woman, ми́лый to or about a man.","الكلمة نفسها: ми́лая للمرأة أو عنها، وми́лый للرجل أو عنه."]
],
gloss: {
 "наро́дов":["peoples (after many: мно́го наро́дов)","شعوب (بعد мно́го: мно́го наро́дов)"],
 "не":["not","لا، ليس"], "в":["in, to","في، إلى"], "на":["on, at","على، في"], "с":["with","مع"], "к":["to (a person)","إلى (شخص)"],
 "у":["at, by (у меня́: I have)","عند (у меня́: عندي)"],
 "мой":["my (with a masculine word)","ـي (مع كلمة مذكّرة)"], "моя́":["my (with a feminine word)","ـي (مع كلمة مؤنثة)"],
 "моё":["my (with a neuter word)","ـي (مع كلمة محايدة)"], "мои́":["my (with many)","ـي (مع الجمع)"],
 "мое́й":["my (with a feminine word, after в, у, с)","ـي (مع كلمة مؤنثة، بعد в وу وс)"],
 "э́тот":["this (masculine)","هذا"], "э́та":["this (feminine)","هذه"],
 "дела́":["affairs, how things are (Как дела́? How are you?)","الأحوال (Как дела́؟ كيف الحال؟)"],
 "зову́т":["(they) call (Меня́ зову́т… My name is…)","يُسمّون (Меня́ зову́т…: اسمي…)"],
 "прия́тно":["pleasant (О́чень прия́тно. Nice to meet you.)","لطيف (О́чень прия́тно.: تشرّفنا.)"],
 "по-англи́йски":["in English","بالإنجليزية"], "по-ара́бски":["in Arabic","بالعربية"], "по-ру́сски":["in Russian","بالروسية"],
 "боли́т":["hurts","يؤلم"], "на́до":["(it's) necessary, need to","يلزم، يجب"], "мо́жно":["may, (it's) allowed","يمكن، مسموح"],
 "рожде́ния":["of birth (день рожде́ния: birthday)","الميلاد (день рожде́ния: عيد الميلاد)"],
 "мо́ре":["sea","بحر"], "сто́ит":["costs","يكلّف"], "домо́й":["home (going home)","إلى البيت"],
 "у́тром":["in the morning","في الصباح"], "ве́чером":["in the evening","في المساء"], "ле́том":["in summer","في الصيف"],
 "три́дцать":["thirty","ثلاثون"],
 "неё":["her (after a preposition: у неё, she has)","ها (بعد حرف جرّ: у неё، عندها)"],
 "него́":["him (after a preposition: у него́, he has)","ه (بعد حرف جرّ: у него́، عنده)"],
 "нра́вятся":["are liked (мне нра́вятся цветы́: I like flowers)","تعجب (мне нра́вятся цветы́: تعجبني الزهور)"],
 "наступа́ющим":["coming, about to begin (С наступа́ющим! said before midnight)","القادم (С наступа́ющим! تُقال قبل منتصف الليل)"],
 "лёгким":["light (С лёгким па́ром! said after a bath)","خفيف (С лёгким па́ром! تُقال بعد الحمّام)"], "па́ром":["steam (С лёгким па́ром!)","بخار (С лёгким па́ром!)"],
 "счастли́вого":["happy (Счастли́вого пути́! Have a good trip!)","سعيد (Счастли́вого пути́! رحلة سعيدة!)"], "пути́":["way, trip","طريق، رحلة"],
 "пора́":["it's time (Мне пора́: I have to go)","حان الوقت (Мне пора́: عليّ أن أذهب)"],
 "де́лаете":["(you) do, are doing","تفعلون"], "кошма́р":["nightmare","كابوس"], "га́дость":["something disgusting","شيء مقرف"],
 "волну́йтесь":["worry (Не волну́йтесь! Don't worry!)","تقلقوا (Не волну́йтесь! لا تقلقوا!)"],
 "дого́нят":["(they) will catch up (Нас не дого́нят! They won't catch us!)","سيلحقون (Нас не дого́нят! لن يلحقوا بنا!)"],
 "дво́е":["two (people)","اثنان (من الناس)"], "счита́ем":["(we) count","نعدّ"],
 "го́сти":["visit, guests (идти́ в го́сти: to go and visit)","زيارة، ضيوف (идти́ в го́сти: يذهب في زيارة)"],
 "войди́те":["come in!","ادخلوا!"], "сади́тесь":["sit down!","اجلسوا!"], "у́жас":["horror","هول، رعب"],
 "се́рдца":["heart (after вме́сто: instead of a heart)","القلب (بعد вме́сто: بدل القلب)"],
 "прости́те":["forgive, excuse","سامحوا"], "сты́дно":["ashamed, shameful","عيب، مخجل"], "брать":["to take, to buy","أن يأخذ، أن يشتري"],
 "приро́ды":["nature (after у)","الطبيعة (بعد у)"], "пого́ды":["weather (after нет)","الطقس (بعد нет)"],
 "нра́витесь":["(you) are liked (Вы мне нра́витесь. I like you.)","تعجبون (Вы мне нра́витесь.: تعجبونني.)"],
 "случи́лось":["happened","حدث"], "объясню́":["(I) will explain","سأشرح"],
 "чита́й":["read! (to a friend)","اقرئي / اقرأْ (لصديقة أو صديق)"], "иди́":["go! (to a friend)","اذهبي / اذهبْ (لصديقة أو صديق)"], "говори́":["speak! say! (to a friend)","تكلّمي / تكلّمْ (لصديقة أو صديق)"], "пиши́":["write! (to a friend)","اكتبي / اكتبْ (لصديقة أو صديق)"], "жди":["wait! (to a friend)","انتظري / انتظرْ (لصديقة أو صديق)"], "отдыха́й":["rest! (to a friend)","ارتاحي / ارتحْ (لصديقة أو صديق)"], "учи́":["learn! (to a friend)","تعلّمي / تعلّمْ (لصديقة أو صديق)"], "ду́май":["think! (to a friend)","فكّري / فكّرْ (لصديقة أو صديق)"], "ваш":["your (polite, or to many; with a masculine word)","ـكم، حضرتك (مع كلمة مذكّرة)"], "ва́ша":["your (polite, or to many; with a feminine word)","ـكم، حضرتك (مع كلمة مؤنثة)"], "во":["in, on (в before some clusters: во вто́рник)","في (в قبل بعض الحروف المتجمّعة: во вто́рник)"], "со":["with (с before some clusters: со студе́нткой)","مع (с قبل بعض الحروف المتجمّعة: со студе́нткой)"], "и́мя":["name","اسم"], "э́ти":["these","هؤلاء، هذه"], "биоло́гию":["biology (as the object)","علم الأحياء (مفعولًا به)"]
},

/* little: what stands under a word in the line-by-line view of a song, for the words that depend most on the sentence.
   A form or a few words (without stress marks): [English, Arabic]. Everything else comes from the words above, then from koren-dict.json. */
little: {
"я":["I","أنا"], "ты":["you","أنت"], "он":["he","هو"], "она":["she","هي"], "оно":["it","هو / هي"], "мы":["we","نحن"], "вы":["you","أنتم"], "они":["they","هم"],
"меня":["me","ـني"], "мне":["to me","لي"], "мной":["me","ـي"], "мною":["me","ـي"], "тебя":["you","ـك"], "тебе":["to you","لك"], "тобой":["you","ـك"],
"тобою":["you","ـك"], "нас":["us","ـنا"], "нам":["to us","لنا"], "нами":["us","ـنا"], "вас":["you","ـكم"], "вам":["to you","لكم"], "вами":["you","ـكم"],
"его":["him, his","ـه"], "него":["him","ـه"], "ему":["to him","له"], "нему":["him","ـه"], "им":["them","ـهم"], "ним":["him","ـه"], "нём":["him","ـه"],
"ею":["her","ـها"], "ей":["to her","لها"], "ней":["her","ـها"], "её":["her","ـها"], "неё":["her","ـها"], "их":["them, their","ـهم"], "них":["them","ـهم"],
"ними":["them","ـهم"], "себя":["oneself","النفس"], "себе":["to oneself","للنفس"], "собой":["oneself","النفس"], "мой":["my","ـي"], "моя":["my","ـي"], "моё":["my","ـي"],
"мои":["my","ـي"], "моего":["my","ـي"], "моему":["my","ـي"], "моим":["my","ـي"], "моём":["my","ـي"], "моей":["my","ـي"], "мою":["my","ـي"], "моих":["my","ـي"],
"моими":["my","ـي"], "твой":["your","ـك"], "твоя":["your","ـك"], "твоё":["your","ـك"], "твои":["your","ـك"], "твоего":["your","ـك"], "твоему":["your","ـك"],
"твоим":["your","ـك"], "твоём":["your","ـك"], "твоей":["your","ـك"], "твою":["your","ـك"], "твоих":["your","ـك"], "твоими":["your","ـك"], "наш":["our","ـنا"],
"наша":["our","ـنا"], "наше":["our","ـنا"], "наши":["our","ـنا"], "нашего":["our","ـنا"], "нашему":["our","ـنا"], "нашим":["our","ـنا"], "нашем":["our","ـنا"],
"нашей":["our","ـنا"], "нашу":["our","ـنا"], "наших":["our","ـنا"], "нашими":["our","ـنا"], "ваш":["your","ـكم"], "ваша":["your","ـكم"], "ваше":["your","ـكم"],
"ваши":["your","ـكم"], "свой":["one's own","ـه (لصاحبه)"], "это":["this","هذا"], "этот":["this","هذا"], "эта":["this","هذه"], "эти":["these","هؤلاء"],
"этого":["this","هذا"], "этому":["this","هذا"], "этим":["this","هذا"], "этом":["this","هذا"], "этой":["this","هذه"], "эту":["this","هذه"], "этих":["these","هؤلاء"],
"этими":["these","هؤلاء"], "тот":["that","ذلك"], "та":["that","تلك"], "те":["those","أولئك"], "того":["that","ذلك"], "тому":["that","ذلك"], "тем":["that","ذلك"],
"том":["that","ذلك"], "той":["that","تلك"], "ту":["that","تلك"], "тех":["those","أولئك"], "то":["that","ذلك"], "так":["so","هكذا"], "такой":["such","مثل هذا"],
"такая":["such","مثل هذه"], "такое":["such","مثل هذا"], "такие":["such","مثل هؤلاء"], "в":["in","في"], "во":["in","في"], "на":["on","على"], "с":["with","مع"],
"со":["with","مع"], "к":["to","إلى"], "ко":["to","إلى"], "у":["at","عند"], "о":["about","عن"], "об":["about","عن"], "обо":["about","عن"], "от":["from","من"],
"из":["from","من"], "до":["until","حتى"], "за":["behind, for","خلف، من أجل"], "по":["along","على طول"], "под":["under","تحت"], "над":["above","فوق"], "при":["at","عند"],
"про":["about","عن"], "через":["through","عبر"], "между":["between","بين"], "перед":["in front of","أمام"], "без":["without","بدون"], "для":["for","من أجل"],
"после":["after","بعد"], "вместо":["instead of","بدلًا من"], "около":["near","قرب"], "вокруг":["around","حول"], "и":["and","و"], "а":["and, but","أمّا"],
"но":["but","لكن"], "или":["or","أو"], "да":["yes","نعم"], "нет":["no","لا"], "нету":["there is no","لا يوجد"], "не":["not","لا"], "ни":["not a","ولا"],
"же":["(stress)","(للتوكيد)"], "ж":["(stress)","(للتوكيد)"], "бы":["would","(لَـ)"], "б":["would","(لَـ)"], "ли":["whether","هل"], "ведь":["after all","فـ"],
"ну":["well","حسنًا"], "вот":["here","ها"], "что":["what","ماذا"], "чего":["what","ماذا"], "чему":["what","ماذا"], "чем":["than","من"], "чём":["what","ماذا"],
"чтобы":["so that","لكي"], "кто":["who","من"], "кого":["whom","من"], "кому":["to whom","لمن"], "кем":["who","من"], "как":["how","كيف"], "где":["where","أين"],
"куда":["where to","إلى أين"], "откуда":["from where","من أين"], "когда":["when","متى"], "почему":["why","لماذا"], "зачем":["what for","لأي غرض"],
"потому":["that's why","لأن"], "если":["if","إذا"], "пока":["while","بينما"], "хотя":["although","رغم أن"], "будто":["as if","كأنّ"], "словно":["as if","كأنّ"],
"только":["only","فقط"], "лишь":["only","فقط"], "уже":["already","قد"], "ещё":["still, more","ما زال"], "тоже":["too","أيضًا"], "даже":["even","حتى"],
"там":["there","هناك"], "тут":["here","هنا"], "здесь":["here","هنا"], "сюда":["here","إلى هنا"], "туда":["there","إلى هناك"], "тогда":["then","عندئذ"],
"потом":["then","ثم"], "теперь":["now","الآن"], "сейчас":["now","الآن"], "всегда":["always","دائمًا"], "никогда":["never","أبدًا"], "опять":["again","من جديد"],
"снова":["again","من جديد"], "очень":["very","جدًّا"], "всё":["everything","كلّ شيء"], "все":["everyone, all","الجميع"], "весь":["all","كلّ"], "вся":["all","كلّ"],
"всю":["all","كلّ"], "всего":["only, all","فقط، كلّ"], "всему":["all","كلّ"], "всем":["to all","للجميع"], "всех":["all","الجميع"], "всеми":["all","الجميع"],
"всей":["all","كلّ"], "никто":["nobody","لا أحد"], "ничего":["nothing","لا شيء"], "ничто":["nothing","لا شيء"], "сам":["(him)self","بنفسه"],
"сама":["(her)self","بنفسها"], "сами":["(our)selves","بأنفسنا"], "есть":["there is","يوجد"], "был":["was","كان"], "была":["was","كانت"], "было":["was","كان"],
"были":["were","كانوا"], "будет":["will be","سيكون"], "буду":["(I) will","سأكون"], "будешь":["(you) will","ستكون"], "будем":["(we) will","سنكون"],
"будете":["(you) will","ستكونون"], "будут":["will","سيكونون"], "будь":["be!","كُن"], "быть":["to be","أن يكون"], "можно":["may","يمكن"], "нельзя":["must not","ممنوع"],
"надо":["need to","يجب"], "нужно":["need to","يجب"], "пусть":["let","لـِ"], "пускай":["let","لـِ"], "давай":["let's","هيّا"], "давайте":["let's","هيّا بنا"],
"пора":["it's time","حان الوقت"], "стал":["became","صار"], "стала":["became","صارت"], "стали":["became","صاروا"], "станет":["will become","سيصير"],
"может":["can","يستطيع"], "тихо":["quietly","بهدوء"], "люди":["people","ناس"], "людей":["people","ناس"], "дети":["children","أطفال"], "детей":["children","أطفال"],
"ах":["ah","آه"], "ох":["oh","أوه"], "эх":["eh","إيه"], "ой":["oh","أوي"], "эй":["hey","يا"], "о-о":["oh","أوه"], "ла":["la","لا"], "на-на":["na-na","نا نا"],
"всё равно":["don't care","لا يهمّ"], "может быть":["maybe","ربّما"], "друг друга":["each other","بعضنا بعضًا"], "друг другу":["to each other","لبعضنا بعضًا"],
"друг с другом":["with each other","مع بعضنا"], "потому что":["because","لأنّ"], "как будто":["as if","كأنّ"], "так и":["just so","هكذا"],
"ещё раз":["once more","مرة أخرى"], "ни разу":["not once","ولا مرة"], "больше":["more","أكثر"], "меньше":["less","أقلّ"], "лучше":["better","أفضل"], "хуже":["worse","أسوأ"], "выше":["higher","أعلى"], "ниже":["lower","أدنى"],
"дальше":["further","أبعد"], "ближе":["closer","أقرب"], "раньше":["earlier","من قبل"], "позже":["later","لاحقًا"], "стоит":["stands, costs","يقف، يكلّف"], "больше не":["no longer","لم يعد"], "так как":["since","بما أنّ"],
"до сих пор":["still, until now","حتى الآن"], "с тех пор":["since then","منذ ذلك الحين"],
"в последний раз":["for the last time","للمرة الأخيرة"], "всё время":["all the time","طوال الوقت"], "не надо":["don't","لا داعي"], "то есть":["that is","أي"],
"по имени":["by the name of","يُدعى"], "для того чтобы":["in order to","لكي"]
},

/* ============ talk: what do you say, what do you answer ============
   situ: [a course phrase, the situation in English, in Arabic, group]. Wrong options come from other groups.
   replies: [a course phrase someone says to you, the course phrases that answer it]. Every phrase must be in phrases. */
situ: [
 ["Ко́фе без са́хара, пожа́луйста.","The café puts two spoons of sugar in everything. You don't take any.","المقهى يضع ملعقتي سكّر في كل شيء، و⟦أنتِ لا تريدين|أنت لا تريد⟧ أيًّا منها.","order"],
 ["Ещё чай, пожа́луйста.","Your glass is empty, and the tea was lovely.","كأسك فارغة، والشاي كان لذيذًا.","order"],
 ["Э́то для тебя́.","You hand your friend a present.","⟦تقدّمين لصديقتك هدية|تقدّم لصديقك هدية⟧.","gift"],
 ["Я уже́ иду́!","Your friend calls: everyone is waiting, where are you?","صديقتك تتّصل: الجميع ينتظر، أين أنت؟","late"],
 ["Я не понима́ю.","Someone talks fast and you're lost.","يتكلّم أحدهم بسرعة و⟦أنتِ لا تتابعين|أنت لا تتابع⟧.","lost"],
 ["Повтори́те, пожа́луйста.","You didn't catch it. Ask them to say it again.","⟦لم تسمعي جيّدًا، وتطلبين|لم تسمع جيّدًا، وتطلب⟧ الإعادة.","lost"],
 ["Я не зна́ю.","A stranger asks the way, and you have no idea.","يسألك غريب عن الطريق، وليست عندك فكرة.","lost"],
 ["Вы говори́те по-англи́йски?","Your Russian has run out. Try another language.","انتهت كلماتك الروسية، و⟦تجرّبين|تجرّب⟧ لغة أخرى.","lost"],
 ["О́чень прия́тно.","Someone has just told you their name.","أخبرك أحدهم باسمه للتوّ.","meet"],
 ["Как тебя́ зову́т?","You meet a girl your age and want to know her name.","⟦تلتقين|تلتقي⟧ بفتاة في عمرك و⟦تريدين|تريد⟧ معرفة اسمها.","meet"],
 ["Мо́жно на ты?","You're getting on well and want to drop the polite вы.","أنتما على وفاق، و⟦تريدين|تريد⟧ ترك вы الرسمية.","meet"],
 ["Счёт, пожа́луйста.","You've finished your meal and want to pay.","⟦أنهيتِ|أنهيت⟧ طعامك و⟦تريدين|تريد⟧ الدفع.","pay"],
 ["Ско́лько сто́ит?","You like a bag at the market, but there's no price on it.","أعجبتك حقيبة في السوق، ولا سعر عليها.","pay"],
 ["Мо́жно ка́ртой?","You have no cash.","ليس معك نقود.","pay"],
 ["Э́то до́рого.","The price is far too high.","السعر مرتفع جدًّا.","pay"],
 ["Э́то о́чень вку́сно!","Grandma watches you try her soup.","الجدّة تراقبك و⟦أنتِ تتذوّقين|أنت تتذوّق⟧ حساءها.","food"],
 ["Я не ем мя́со.","You're offered a meat pie, but you're vegetarian.","يُقدَّم لك فطيرة لحم، و⟦أنتِ نباتية|أنت نباتي⟧.","food"],
 ["Ко́фе с молоко́м, пожа́луйста.","The waiter is ready to take your order.","النادل مستعدّ لأخذ طلبك.","food"],
 ["Где метро́?","You're lost in the city and want to go home by train.","⟦أنتِ تائهة|أنت تائه⟧ في المدينة و⟦تريدين|تريد⟧ العودة بالقطار.","way"],
 ["Где здесь апте́ка?","You need medicine.","⟦تحتاجين|تحتاج⟧ إلى دواء.","way"],
 ["Оди́н биле́т, пожа́луйста.","You're at the ticket window, alone.","⟦أنتِ|أنت⟧ أمام شبّاك التذاكر، وحدك.","way"],
 ["Мне на́до к врачу́.","You feel really ill.","⟦تشعرين|تشعر⟧ بمرض شديد.","ill"],
 ["У меня́ боли́т голова́.","The doctor asks what's wrong. It's your head.","يسألك الطبيب عمّا بك. إنه رأسك.","ill"],
 ["У меня́ нет вре́мени.","A friend wants to chat, but you're running late.","صديقة تريد الحديث، و⟦أنتِ متأخّرة|أنت متأخّر⟧.","busy"],
 ["Я хочу́ спать.","It's past midnight and the guests won't leave.","تجاوز الوقت منتصف الليل، والضيوف لا يغادرون.","busy"],
 ["До́брое у́тро!","You come into the kitchen at eight in the morning.","⟦تدخلين|تدخل⟧ المطبخ في الثامنة صباحًا.","hello"],
 ["До́брый ве́чер!","You come into a restaurant at seven in the evening.","⟦تدخلين|تدخل⟧ مطعمًا في السابعة مساءً.","hello"],
 ["До за́втра!","You leave work. You'll see everyone tomorrow.","⟦تغادرين|تغادر⟧ العمل، و⟦سترين|سترى⟧ الجميع غدًا.","bye"],
 ["Твой ход!","You've moved your piece. Now it's your friend's turn.","⟦حرّكتِ|حرّكت⟧ قطعتك، والآن دور صديقتك.","game"]
],
replies: [
 ["Почему́ ты не спишь?",["Потому́ что я рабо́таю."]],
 ["Как дела́?",["Хорошо́, спаси́бо."]],
 ["Как тебя́ зову́т?",["Меня́ зову́т Ами́ра."]],
 ["Меня́ зову́т Ами́ра.",["О́чень прия́тно."]],
 ["Где бо́льно?",["У меня́ боли́т голова́."]],
 ["Ско́лько сто́ит?",["Пять рубле́й.","Два рубля́."]],
 ["Кем вы рабо́таете?",["Я журнали́стка."]],
 ["Где остано́вка?",["Я не зна́ю."]],
 ["Ты покупа́ешь у́лицу?",["Да, покупа́ю!"]],
 ["Вы говори́те по-англи́йски?",["Я не понима́ю."]]
],

/* means: other answers accepted when she types a word's meaning, on top of its own English and Arabic: [English, Arabic], split by |.
   noType: words whose meaning is not one definite thing to type; they are only recognised. */
means: {
 "потому́ что":["cause|since|it's because","لأنه|لأنها|لأني|بسبب"],
 "е́сли":["whether","لو|إن"],
 "пото́м":["later on|afterwards|after that|next","بعدها|بعد ذلك|بعدين"],
 "то́лько":["just|nothing but","بس|فحسب"],
 "уже́":["by now","قد|خلاص|سلفا"],
 "ещё":["yet|another|some more","لا يزال|ما زالت|بعد|مزيد|أيضا"],
 "без":["with no","بلا|دون|من دون|من غير"],
 "для":["meant for","لـ|ل|لأجل"],
 "по́сле":["afterwards|following","بعد ما|عقب"],
 "дворе́ц":["a palace","القصر"],
 "ро́дина":["motherland|native land|home country","الوطن|بلدي"],
 "шашлы́к":["kebab|shish kebab|shashlyk|barbecue","كباب|مشاوي"],
 "Бахчисара́й":["bakhchisarai|bakhchysarai","بخشي سراي|باغجه سراي"],
 "Крым":["the crimea","قرم"],
 "река́":["","النهر"],
 "мече́ть":["masjid","جامع"],
 "тата́рка":["tatar|tatar woman","تتارية"],
 "по-тата́рски":["tatar|tatar language","التترية"],
 "наро́д":["people|nation|folk","أمة|الشعب"],
 "база́р":["market|bazaar","بازار|سوق"],
 "сунду́к":["chest|trunk","خزانة"],
 "хала́т":["robe|bathrobe|dressing gown|gown","روب|ثوب"],
 "каранда́ш":["a pencil","قلم"],
 "ло́шадь":["a horse","فرس|خيل"],
 "здра́вствуйте":["good day|good afternoon","السلام عليكم|أهلا"],
 "приве́т":["hello|hey","مرحبا|هلا|سلام"],
 "до свида́ния":["bye|good bye","إلى اللقاء|وداعا"],
 "пока́":["goodbye|see you|bye bye","مع السلامة|باي|وداعا"],
 "спаси́бо":["thanks|thank you very much","شكرا جزيلا"],
 "пожа́луйста":["please|you are welcome|here you go|welcome","لو سمحت|تفضل|تفضلي|رجاء"],
 "нет":["there is no|none","كلا|لا يوجد"],
 "извини́те":["excuse me|sorry|pardon|i am sorry","المعذرة|آسف|آسفة|لو سمحت"],
 "хорошо́":["good|fine|well|ok|okay|all right|alright","جيدا|طيب|تمام|كويس|حسن"],
 "э́то":["this|it is|this is|that|it","هذه|هذا|إنه"],
 "вот":["here|here is|there is|here it is","ها هي|ها هو|تفضل"],
 "то́же":["as well|also|too","كذلك|أيضا"],
 "мно́го":["lots|many|much|lots of|lot of","كثيرا|كثيرة|الكثير"],
 "ма́ло":["few|little|not much|not many|not enough","قليلا|قليلة|القليل"],
 "коне́чно":["sure|certainly|naturally","بالطبع|بالتأكيد|أكيد"],
 "всё":["all","الكل|كل|كله"],
 "куда́":["where|where to|to where","أين|لوين|وين"],
 "где":["where is","وين"],
 "что":["what is","ما|إيش|شو"],
 "как":["like|as","مثل"],
 "ма́ма":["mom|mother|mommy|mummy|mama","ماما|أمي|والدة|الأم"],
 "па́па":["dad|father|daddy|papa","بابا|أبي|والد|الأب"],
 "сестра́":["sis","شقيقة|أختي"],
 "брат":["bro","شقيق|أخي"],
 "сын":["","ولد"],
 "дочь":["","بنت"],
 "муж":["","الزوج|بعل"],
 "жена́":["","الزوجة|امرأة"],
 "подру́га":["friend|girlfriend|female friend|girl friend","صاحبة|صديقتي"],
 "друг":["friend|male friend","صاحب|صديقي"],
 "семья́":["","أسرة|عيلة"],
 "ребёнок":["kid|baby","ولد|طفلة"],
 "де́ти":["kids","أولاد"],
 "роди́тели":["mum and dad|mom and dad|mother and father","والدان|والدين|الوالدين|أهل|أب وأم"],
 "ба́бушка":["granny|grandma|nana","ستي|تيتا|جدتي"],
 "де́душка":["grandpa|granddad|grandad","جدي|سيدي"],
 "челове́к":["human|human being|man","شخص|بشر|رجل"],
 "лю́ди":["persons|humans","الناس|أشخاص|بشر"],
 "мужчи́на":["male|gentleman","الرجل|ذكر"],
 "же́нщина":["lady|female","المرأة|سيدة|مرأة"],
 "сосе́дка":["neighbor|neighbour","جارتي"],
 "сосе́д":["neighbor|neighbour","جاري"],
 "молоко́":["","لبن"],
 "мя́со":["beef","لحمة"],
 "ры́ба":["","سمكة|سمك"],
 "рис":["","رز"],
 "суп":["","شوربة|شربة"],
 "са́хар":["","سكر"],
 "я́блоко":["","تفاح"],
 "фру́кты":["fruits","فاكهة"],
 "о́вощи":["vegetable|veggies|veg|greens","خضروات|خضراوات"],
 "яйцо́":["","بيض"],
 "за́втрак":["","إفطار|الفطور"],
 "обе́д":["midday meal","الغداء"],
 "у́жин":["supper|evening meal","العشاء"],
 "вку́сно":["delicious|yummy|it is tasty|it is delicious","طيب|لذيذة|زاكي|شهي"],
 "еда́":["meal","أكل|الأكل"],
 "вино́":["","خمر"],
 "дом":["home|house|building","منزل|مبنى|دار"],
 "кварти́ра":["apartment","شقة"],
 "ко́мната":["","حجرة|أوضة"],
 "ва́нная":["bath|bath room","الحمام"],
 "туале́т":["bathroom|restroom|wc|loo|lavatory|toilets","حمام|مرحاض|تواليت"],
 "окно́":["","شباك"],
 "стол":["desk","مكتب|طاولة"],
 "стул":["","مقعد"],
 "крова́ть":["","تخت|السرير"],
 "дива́н":["couch|settee","كنبة|كنب|صوفا"],
 "холоди́льник":["refrigerator|freezer","براد|ثلاجة"],
 "телефо́н":["telephone|mobile|mobile phone|cell phone","تلفون|تليفون|جوال|موبايل"],
 "компью́тер":["pc","كمبيوتر|حاسب"],
 "кот":["cat|male cat|tomcat|tom cat","قط|بس|هر"],
 "ко́шка":["cat|female cat","قطة|بسة|هرة"],
 "письмо́":["mail","خطاب|مكتوب"],
 "ла́мпа":["light","لمبة"],
 "ча́шка":["mug","كوب|كأس"],
 "ло́жка":["","معلقة"],
 "го́род":["town","بلدة|البلد"],
 "у́лица":["road","طريق"],
 "центр":["center|downtown|city centre","وسط|وسط المدينة|سنتر"],
 "магази́н":["store","محل|دكان"],
 "кафе́":["coffee shop|cafe","كافيه|قهوة"],
 "парк":["","حديقة|منتزه"],
 "банк":["","مصرف"],
 "апте́ка":["drugstore|chemist|chemist's|drug store|pharmacist","صيدلية"],
 "по́чта":["post|mail","بريد|البريد"],
 "теа́тр":["theater","المسرح"],
 "мост":["","كبري|جسر"],
 "вход":["way in|entry","دخول|باب الدخول"],
 "вы́ход":["way out","خروج|باب الخروج"],
 "нале́во":["left|to left|on the left","يسار|يسارا|شمال|على اليسار"],
 "напра́во":["right|to right|on the right","يمين|يمينا|على اليمين"],
 "пря́мо":["straight|straight on","على طول|مباشرة|دغري|أمام"],
 "здесь":["over here","هون"],
 "там":["over there","هنالك|هناك"],
 "Петербу́рг":["saint petersburg|petersburg|st petersburg","بطرسبرغ|سان بطرسبورغ|سانت بطرسبورغ"],
 "кино́":["movie|movies|cinema|film|movie theater|movie theatre","فيلم|السينما"],
 "метро́":["subway|underground|tube","المترو|قطار الأنفاق"],
 "авто́бус":["","باص|أوتوبيس|الحافلة"],
 "трамва́й":["streetcar|tramway|trolley","ترامواي"],
 "такси́":["cab","تكسي|سيارة أجرة"],
 "маши́на":["automobile","عربية|عربة"],
 "самолёт":["airplane|aeroplane|aircraft","طيارة"],
 "велосипе́д":["bike|cycle","عجلة|بسكليت|دراجة هوائية"],
 "ста́нция":["metro station","محطة"],
 "остано́вка":["stop|bus stop|tram stop","محطة|موقف الحافلة|موقف باص"],
 "вокза́л":["train station|station|railroad station","محطة قطار|محطة"],
 "биле́т":["","بطاقة"],
 "доро́га":["way|path","الطريق|درب|سكة"],
 "перехо́д":["crossing|underpass|passage|crosswalk|pedestrian crossing","ممر|معبر|ممر مشاة|عبور"],
 "пешко́м":["by foot|walking","على الأقدام|سيرا|مشي|على القدمين"],
 "рейс":["trip","رحلة|رحلة طيران"],
 "глаза́":["","عيون|عينين|العينان"],
 "во́лосы":["hairs","شعر"],
 "рука́":["hand|arm","ذراع|يد"],
 "спина́":["","الظهر"],
 "живо́т":["stomach|tummy|abdomen","معدة|البطن"],
 "нога́":["leg|foot","رجل|قدم|ساق"],
 "се́рдце":["","القلب"],
 "го́рло":["","حنجرة|الحلق"],
 "бо́льно":["it hurts|painful|hurts|it is painful|pain","ألم|يوجع|موجع"],
 "сего́дня":["","هذا اليوم"],
 "сейча́с":["right now|at the moment","حاليا|هلق|الحين"],
 "у́тро":["","الصباح|صبح"],
 "день":["afternoon|daytime","نهار|يوم"],
 "ночь":["","ليلة"],
 "год":["","عام"],
 "ме́сяц":["","الشهر"],
 "неде́ля":["","الأسبوع"],
 "о́сень":["fall","خريف"],
 "со́лнце":["","الشمس"],
 "не́бо":["heaven","السماء"],
 "оди́н":["1","1|واحدة"],
 "два":["2","2|اثنين|اتنين"],
 "три":["3","3|ثلاث"],
 "четы́ре":["4","4|أربع"],
 "пять":["5","5|خمس"],
 "шесть":["6","6|ست"],
 "семь":["7","7|سبع"],
 "во́семь":["8","8|ثمان|ثماني"],
 "де́вять":["9","9|تسع"],
 "де́сять":["10","10|عشر"],
 "два́дцать":["20","20|عشرين"],
 "сто":["hundred|one hundred|100","100|مائة|مية"],
 "пятьсо́т":["500","500|خمسمائة|خمس مئة"],
 "ты́сяча":["thousand|one thousand|1000","1000|الف"],
 "люблю́":["i like|like|love","أحب|يحب"],
 "зна́ю":["know","أعلم"],
 "говорю́":["i speak|i say|i talk|speak|say|talk|i am speaking|i am saying","أقول|أتحدث|أحكي|أتكلم"],
 "живу́":["i am living","أعيش|ساكن|ساكنة"],
 "рабо́таю":["i am working","أشتغل|أعمل"],
 "чита́ю":["i am reading","أنا أقرأ"],
 "пишу́":["i am writing","أنا أكتب"],
 "иду́":["i am going|i go|i walk|i am walking|i am coming|going|walking","أمشي|أنا ذاهبة|أنا ذاهب|ذاهب|ذاهبة|أذهب"],
 "е́ду":["i am going|i go|i am driving|i drive|i ride|i am riding|i am travelling|i travel|going","أذهب|أسافر|أركب|أنا ذاهب|أنا ذاهبة"],
 "ем":["i am eating","أنا آكل"],
 "пью":["i am drinking","أنا أشرب"],
 "жду":["i am waiting|i wait for|i am waiting for","أنا أنتظر|أستنى"],
 "сплю":["i am sleeping|i am asleep","أنا أنام|نائم|نائمة"],
 "могу́":["can|i am able to|i may","أقدر|يمكنني|بإمكاني"],
 "учу́":["i learn|i teach|i study|i am learning|i am teaching|i am studying","أتعلم|أعلم|أدرس"],
 "обе́даю":["i am having lunch|i eat lunch|i am eating lunch","أتناول الغداء|أنا أتغدى"],
 "отдыха́ю":["i relax|i am resting|i am relaxing","أستريح|أنا أرتاح"],
 "ду́маю":["i am thinking","أظن|أعتقد"],
 "хоро́ший":["nice","حسن|كويس|طيب"],
 "плохо́й":["","سيء|رديء|سيئة"],
 "большо́й":["large","ضخم"],
 "ма́ленький":["little|tiny","صغيرة"],
 "но́вый":["","جديدة"],
 "ста́рый":["","عجوز|كبير في السن|قديمة"],
 "краси́вый":["pretty|handsome|nice","حلو|جميلة|وسيم"],
 "интере́сный":["","ممتع|شيق|مشوق"],
 "горя́чий":["hot","حار|سخن"],
 "холо́дный":["","باردة"],
 "хо́лодно":["it is cold|cold","برد|بارد|الجو برد|الطقس بارد"],
 "тепло́":["it is warm|warm|warmth","دافئ|دفء|الطقس دافئ"],
 "о́чень":["really|very much|lot","كثيرا|جدا"],
 "пло́хо":["badly|it is bad|bad|poorly|not well","سيئ|سيء|بشكل سيئ|بشكل سيء"],
 "интере́сно":["it is interesting|interesting|interestingly","ممتع|شيق|مشوق"],
 "темно́":["it is dark|dark","مظلم|ظلام|ظلمة|معتم|الجو معتم"],
 "де́ньги":["cash","مال|نقود|فلوس|أموال|مصاري"],
 "до́ллар":["dollars","الدولار"],
 "рубль":["ruble|rubles|roubles","الروبل"],
 "цена́":["cost","ثمن"],
 "ка́рта":["bank card|credit card|map","كارت|خريطة|بطاقة بنكية"],
 "ры́нок":["bazaar","السوق"],
 "ка́сса":["checkout|cash desk|cash register|ticket office|cashier|till|cashdesk","صندوق|كاشير|الصندوق|شباك التذاكر"],
 "су́мка":["purse|handbag","شنطة"],
 "до́рого":["it is expensive|costly|dear","غالي|مكلف|ثمين"],
 "дёшево":["it is cheap|cheaply|inexpensive","رخيصة|بسعر رخيص"],
 "ско́лько":["how much|how many|how much is it","كم|بكم"],
 "купи́ть":["buy","أن يشتري|شراء|أن أشتري"],
 "рабо́та":["work|job","شغل|عمل|وظيفة"],
 "о́фис":["","المكتب"],
 "университе́т":["uni|college","الجامعة"],
 "учи́тельница":["teacher|female teacher","مدرسة|أستاذة"],
 "учи́тель":["teacher|male teacher","مدرس|أستاذ"],
 "учени́ца":["pupil|student|schoolgirl","طالبة|تلميذة"],
 "учени́к":["pupil|student|schoolboy","طالب|تلميذ"],
 "студе́нтка":["student|female student","تلميذة|طالبة جامعية"],
 "студе́нт":["student|male student","تلميذ|طالب جامعي"],
 "врач":["physician|medic","دكتور|دكتورة|طبيبة"],
 "писа́тельница":["writer|author","مؤلفة|أديبة"],
 "писа́тель":["writer|author","مؤلف|أديب"],
 "води́тель":["chauffeur","سائقة|سواق"],
 "колле́га":["coworker|co worker|workmate","زميلة|زميل عمل"],
 "уро́к":["class","حصة"],
 "вопро́с":["","السؤال"],
 "отве́т":["reply|response","إجابة|رد"],
 "профе́ссия":["occupation|job|career","وظيفة|حرفة"],
 "язы́к":["tongue","لسان"],
 "информа́ция":["info","معلومة|المعلومات"],
 "ситуа́ция":["","موقف|وضع|حالة"],
 "эмо́ция":["feeling","شعور|انفعال|إحساس"],
 "реа́кция":["response","رد فعل|ردة فعل|تفاعل"],
 "организа́ция":["organization|company","مؤسسة|تنظيم"],
 "презента́ция":["","عرض|تقديم"],
 "диску́ссия":["debate","مناقشة|حوار"],
 "тури́стка":["tourist|female tourist","سائحة"],
 "тури́ст":["tourist|male tourist","سائح"],
 "журнали́стка":["journalist|reporter","صحافية"],
 "журнали́ст":["journalist|reporter","صحافي"],
 "психоло́гия":["","سيكولوجيا|علم نفس"],
 "фотогра́фия":["photograph|picture|photography","صورة فوتوغرافية|تصوير"],
 "эконо́мика":["economics|economy","الاقتصاد"],
 "интерне́т":["net|web","نت|الإنترنت"],
 "жизнь":["","عيش"],
 "разгово́р":["talk|chat","حديث|حوار|كلام"],
 "игра́":["","اللعبة|لعب"],
 "игра́ю":["i am playing","أنا ألعب"],
 "счёт":["bill|score|account|check","حساب|فاتورة|نتيجة"],
 "покупа́ю":["i buy|i am buying|buying","أنا أشتري"],
 "покупа́й":["buy","اشتر|اشتري"],
 "плачу́":["i am paying","أنا أدفع"],
 "плати́":["pay","ادفع|ادفعي"],
 "тюрьма́":["jail|prison","حبس"],
 "аре́нда":["rental|lease","أجار|تأجير|أجرة"],
 "оте́ль":["","أوتيل"],
 "мечта́":["","الحلم|أمنية"],
 "душа́":["spirit","نفس|الروح"],
 "жить":["live|to be alive","العيش|يعيش|يسكن"],
 "люби́ть":["love|to like","الحب|يحب"],
 "уби́ть":["kill|to murder","القتل|يقتل"],
 "океа́н":["","المحيط"],
 "города́":["towns","المدن"],
 "ого́нь":["flame","حريق|لهب"],
 "огни́":["lights|city lights","أنوار|أضواء"],
 "отпусти́":["let go|let me go|release","اترك|دع|أفلت"],
 "обними́":["hug|hug me|embrace","عانق|احضن|احضني"],
 "хо́чешь":["you want|do you want","تريد|هل تريد|هل تريدين"],
 "вме́сто":["in place of|instead","عوضا عن|بدل|بدلا"],
 "живи́":["live","عش|عيشي"],
 "звук":["","الصوت"],
 "кры́ша":["rooftop","سقف"],
 "где́-то":["some place|someplace","في مكان ما"],
 "Ки́ев":["kiev","كييف"],
 "бра́тья":["","أخوان|إخوان"],
 "ме́сто":["place|seat|spot","مكان|مقعد|محل"],
 "му́ха":["","الذبابة"],
 "нелегко́":["it is not easy|not easy|it is hard|it is difficult|hard|difficult","صعب|ليس سهلا|غير سهل"],
 "немно́жко":["little|slightly","شوية|بعض الشيء"],
 "помогу́":["i will help|help|i help","أساعد|سوف أساعد"],
 "пожале́й":["have pity|pity|feel sorry for","ارحم|ارحمي|اشفق"],
 "всегда́":["all the time","دوما|على طول"],
 "бу́дет":["it will be|there will be|will be","سوف يكون|سيكون"],
 "мир":["peace|world","سلام|عالم"],
 "алло́":["hello|hi","الو|مرحبا"],
 "шокола́д":["","شوكولا|شوكلاته|شكولاتة"],
 "о́сенью":["in the autumn|in fall|in the fall","في فصل الخريف|خريفا"],
 "дождь":["it is raining","المطر"],
 "фона́рь":["lamp|lantern|streetlight|street light|lamp post|streetlamp","مصباح|فانوس|عمود إنارة|مصباح شارع"],
 "свет":["","نور|ضياء"],
 "но́чью":["at night|in the night","ليلا|بالليل"],
 "ваго́н":["carriage|train car|car|wagon","عربة|مقطورة"],
 "голубо́й":["light blue|sky blue|blue|pale blue","أزرق فاتح|سماوي|أزرق"],
 "си́ний":["dark blue|blue|navy|navy blue","أزرق غامق|كحلي|أزرق"],
 "ме́дленно":["slow","على مهل|بطيء|بهدوء"],
 "медве́дь":["","الدب"],
 "медве́ди":["","دببة"],
 "моро́з":["frost|hard frost|cold","صقيع|برد شديد|جليد"],
 "лес":["woods|wood","غاب|أحراش"],
 "нра́вится":["like|likes|pleases|i like|is liked|it pleases","يعجب|يعجبني"],
 "пе́сня":["","الأغنية|غنية"],
 "звезда́":["","نجم"],
 "апельси́н":["orange|an orange","برتقال"],
 "расска́з":["short story|tale","حكاية|قصة قصيرة"],
 "мо́ре":["the sea","البحر"],
 "рай":["heaven|eden","جنة|فردوس|الفردوس"],
 "все звёзды":["all stars|every star","كل نجوم|جميع النجوم"],
 "огро́мный":["enormous|giant|very big|gigantic","هائل|عملاق|كبير جدا"],
 "спать":["sleep","ينام|أن ينام|أن تنام|نوم"],
 "тяжёлый":["hard","ثقيلة"],
 "шар":["ball|sphere|globe|balloon","كرة|بالون"],
 "сло́во":["a word","الكلمة"],
 "игра́ть слова́ми":["play with words|playing with words","اللعب بالكلمات|ألعب بالكلمات|أن ألعب بالكلمات"],
 "и́мя":["first name|a name","الاسم"],
 "не́жный":["tender|gentle|soft|delicate","رقيق|ناعم|حنون"],
 "обнима́ть":["hug|embrace|to embrace","عانق|أعانق|يعانق|عناق|يحضن|أن أحضن"],
 "целова́ть":["kiss","قبل|أقبل|يقبل|تقبيل|يبوس"],
 "больна́":["ill|sick|she is ill|she is sick","مريضة|هي مريضة"],
 "днём":["in the day|by day|during the day|in the afternoon|daytime","نهارا|بالنهار|خلال النهار"],
 "тишина́":["silence|quiet|quietness","هدوء|صمت|سكون"],
 "никогда́":["not ever","ابدا|قط|مطلقا"],
 "луна́":["the moon","القمر"],
 "война́":["","الحرب"],
 "ме́тод":["way","أسلوب|طريقة|منهج"],
 "депута́т":["deputy|mp|member of parliament|parliamentarian|congressman","نائب|عضو برلمان"],
 "взя́тка":["bribery","الرشوة"],
 "ка́рточка":["card|small card","بطاقة صغيرة|كارت"],
 "монопо́лия":["monopoly","احتكار|مونوبولي"],
 "шампа́нское":["sparkling wine|champagne","شامبانيا"],
 "ёлка":["christmas tree|tree|fir|new year tree","شجرة|شجرة الميلاد|شجرة عيد الميلاد"],
 "сча́стье":["joy","السعادة|فرح"],
 "друзья́":["friends","الأصدقاء|صديقات|أصحاب"],
 "ба́ня":["sauna|bath house|russian bath|bath","حمام|حمام بخار|ساونا"],
 "Ленингра́д":["leningrad|st petersburg|saint petersburg","لينينغراد|سانت بطرسبرغ"],
 "подожди́те":["wait|wait please|hold on","انتظر|انتظري|انتظروا"],
 "ничего́":["nothing|its ok|its fine|no problem","لا شيء|لا بأس|ولا يهمك"],
 "неве́ста":["bride|fiancee","عروس|خطيبة|العروس"],
 "жени́х":["groom|bridegroom|fiance","عريس|خطيب|العريس"],
 "нача́льница":["boss|chief|female boss|head|manager","رئيسة|مديرة|المديرة"],
 "секрета́рша":["secretary|female secretary","سكرتيرة|السكرتيرة"],
 "отчёт":["a report","التقرير"],
 "стати́стика":["stats","إحصاء|إحصائيات|الإحصاء"],
 "ци́фры":["digits|figures|numbers|numerals","الأرقام|أعداد"],
 "ма́льчик":["a boy","صبي|ولد|الولد"],
 "де́вочка":["girl|little girl|a girl","بنت|فتاة|طفلة|البنت"],
 "вечери́нка":["a party","حفلة|سهرة|الحفلة"],
 "стихи́":["poems|poetry|verses|verse","شعر|قصائد|أشعار|الشعر"],
 "грибы́":["mushroom","الفطر|مشروم"],
 "мо́да":["a fashion","الموضة"],
 "сапоги́":["boot|high boots","جزمة|بوت|أحذية طويلة"],
 "ту́фли":["shoes|dress shoes|heels","حذاء|أحذية|كعب"],
 "пла́тье":["a dress|gown","الفستان|ثوب"],
 "пого́да":["the weather","الطقس|الجو|جو"],
 "снег":["the snow","الثلج"],
 "ве́тер":["the wind","رياح|الريح|هواء"],
 "приро́да":["the nature","الطبيعة"],
 "цветы́":["flower","أزهار|ورد|ورود|الزهور"],
 "наде́жда":["a hope","الأمل|رجاء"],
 "певи́ца":["singer|female singer|a singer","مغنية|المغنية|مطربة"],
 "принце́сса":["a princess","الأميرة"],
 "ёжик":["a hedgehog|little hedgehog","القنفذ"],
 "медвежо́нок":["bear|little bear|cub|teddy bear","دب صغير|دبدوب|دب"],
 "тума́н":["mist|the fog","الضباب"],
 "соба́ка":["a dog","الكلب|كلبة"],
 "варе́нье":["a jam|preserve","المربى|مربى"],
 "о́блако":["a cloud","سحابة|غيمة|غيم|سحاب"],
 "прости́":["forgive|forgive me|sorry|excuse me","سامحني|سامحيني|اعذرني|آسف|آسفة"],
 "волна́":["a wave","الموجة|موج"],
 "поко́й":["calm|peace|rest|quiet","هدوء|سكينة|راحة|سلام"],
 "кого́-то":["someone|somebody","أحدا ما|شخصا ما|أحد"],
 "найти́":["find","أجد|أن يجد|يجد|إيجاد|العثور"],
 "бе́лый":["a white","الأبيض|بيضاء"],
 "быть":["be","أكون|أن يكون|يكون"],
 "че́стно":["honest|truly|frankly","بصدق|بصراحة|صدقا|بأمانة"],
 "пра́вда":["the truth|true|really","الحقيقة|صحيح|صدق"],
 "уходи́те":["leave|go away|get out|go","اذهب|ارحل|اذهبي|ارحلي|اخرج"]
},
noType: ["мы́мра", "а", "пусть", "ходи́", "тебя́", "твой", "наш", "меня́", "тебе́", "ход", "ку́бик", "фи́шка", "отча́янно", "неопра́вданно", "неосо́знанно", "всё равно́", "око́шко", "ми́лый", "ми́лая", "со́лнышко", "что тако́е", "по и́мени", "ко́сти", "дубль", "рэ́кет", "переле́й", "неве́сты", "вы́ше"],
/* bank: real words that are not on the path, to work out in Practice from a part she knows and a rule she has:
   [Russian, English, Arabic, the rule, stem, ending or root, the course word it comes from ("" = the English word gives it away),
   a wrong meaning from the same stem, in English and Arabic]. Whichever way she answers, the word has then been met. */
bank: [
 ["покупа́тельница", "shopper (woman)", "زبونة، مشترية", "doer", "покупа́", "-тельница", "покупа́ю", "a purchase", "شراء"],
 ["покупа́тель", "shopper (man)", "زبون، مشترٍ", "doer", "покупа́", "-тель", "покупа́ю", "a purchase", "شراء"],
 ["жи́тельница", "resident (woman)", "ساكنة، من السكّان", "doer", "жи́", "-тельница", "живу́", "a home", "مسكن"],
 ["жи́тель", "resident (man)", "ساكن، من السكّان", "doer", "жи́", "-тель", "живу́", "a home", "مسكن"],
 ["программи́стка", "programmer (woman)", "مبرمجة", "ism-ist", "программ", "-и́стка", "", "a computer program", "برنامج حاسوب"],
 ["программи́ст", "programmer (man)", "مبرمج", "ism-ist", "программ", "-и́ст", "", "a computer program", "برنامج حاسوب"],
 ["футболи́стка", "footballer (woman)", "لاعبة كرة قدم", "ism-ist", "футбол", "-и́стка", "", "a football", "كرة قدم"],
 ["футболи́ст", "footballer (man)", "لاعب كرة قدم", "ism-ist", "футбол", "-и́ст", "", "a football", "كرة قدم"],
 ["велосипеди́стка", "cyclist (woman)", "راكبة دراجة", "ism-ist", "велосипед", "-и́стка", "велосипе́д", "cycling", "ركوب الدراجات"],
 ["велосипеди́ст", "cyclist (man)", "راكب دراجة", "ism-ist", "велосипед", "-и́ст", "велосипе́д", "cycling", "ركوب الدراجات"],
 ["такси́стка", "taxi driver (woman)", "سائقة تاكسي", "ism-ist", "такс", "-и́стка", "такси́", "a taxi ride", "رحلة بالتاكسي"],
 ["такси́ст", "taxi driver (man)", "سائق تاكسي", "ism-ist", "такс", "-и́ст", "такси́", "a taxi ride", "رحلة بالتاكسي"],
 ["экономи́стка", "economist (woman)", "خبيرة اقتصاد", "ism-ist", "эконом", "-и́стка", "эконо́мика", "saving money", "توفير المال"],
 ["экономи́ст", "economist (man)", "خبير اقتصاد", "ism-ist", "эконом", "-и́ст", "эконо́мика", "saving money", "توفير المال"],
 ["активи́стка", "activist (woman)", "ناشطة", "ism-ist", "актив", "-и́стка", "", "activity", "نشاط"],
 ["активи́ст", "activist (man)", "ناشط", "ism-ist", "актив", "-и́ст", "", "activity", "نشاط"],
 ["пессими́зм", "pessimism", "تشاؤم", "ism-ist", "пессим", "-и́зм", "", "a pessimist", "متشائم"],
 ["идеали́зм", "idealism", "مثالية", "ism-ist", "идеал", "-и́зм", "", "an idealist", "شخص مثاليّ"],
 ["регистра́ция", "registration", "تسجيل", "tion", "регистра́", "-ция", "", "to register", "أن يسجّل"],
 ["комбина́ция", "combination", "تركيبة", "tion", "комбина́", "-ция", "", "to combine", "أن يركّب"],
 ["консульта́ция", "consultation", "استشارة", "tion", "консульта́", "-ция", "", "a consultant", "مستشار"],
 ["репута́ция", "reputation", "سمعة", "tion", "репута́", "-ция", "", "a repetition", "تكرار"],
 ["медита́ция", "meditation", "تأمّل", "tion", "медита́", "-ция", "", "medicine", "دواء"],
 ["концентра́ция", "concentration", "تركيز", "tion", "концентра́", "-ция", "", "a concert", "حفلة موسيقية"],
 ["геоло́гия", "geology", "علم طبقات الأرض", "logy", "гео", "-ло́гия", "", "geometry", "هندسة رياضية"],
 ["археоло́гия", "archaeology", "علم الآثار", "logy", "архео", "-ло́гия", "", "architecture", "هندسة معمارية"],
 ["мифоло́гия", "mythology", "علم الأساطير", "logy", "мифо", "-ло́гия", "", "a myth", "أسطورة"],
 ["ухо́д", "leaving, departure", "مغادرة", "hod", "у-", "-хо́д", "", "arrival", "وصول"],
 ["прихо́д", "arrival (on foot)", "وصول، مجيء", "hod", "при-", "-хо́д", "", "leaving", "مغادرة"]
],
/* ============ word reuse ============
   Words that are in no made sentence: never (with the reason) or next (the backlog, by the kind of sentence it waits for).
   tools/check.mjs fails on a word that is in neither, and when the backlog grows. */
reuse: [
 ["next","needs the past tense, which the course leaves for later","вчера́"],
 ["never","set expressions and little words learnt inside phrases","до свида́ния · пока́ · спаси́бо · пожа́луйста · да · извини́те · вот · коне́чно · всё"],
 ["never","names of peoples and states: used only in the sentences written for them","тата́рка · наро́д · респу́блика · ро́дина"],
 ["never","songs' own words: drilled in their song's sentences","мечта́ · душа́ · уби́ть · отча́янно · неопра́вданно · неосо́знанно · ого́нь · огни́ · отпусти́ · обними́ · всё равно́ · все звёзды · вме́сто · око́шко · живи́ · звук · вы́ше · кры́ша · где́-то · неве́сты · ми́лый · ме́сто · му́ха · нелегко́ · немно́жко · тебе́ · помогу́ · пожале́й · переле́й · всегда́ · пусть · бу́дет · мир · слон · алло́ · шокола́д · что тако́е · о́сенью · дождь · фона́рь · свет · ваго́н · голубо́й · си́ний · ме́дленно · медве́дь · медве́ди · моро́з · ми́лая · со́лнышко · лес · рай · больна́ · аллилу́йя · игра́ть слова́ми · ка́ша · ка́шка · гре́чневая · по и́мени · война́ · монопо́лия · ме́тод · ко́сти · дубль · ка́рточка · депута́т · взя́тка · рэ́кет · шампа́нское · ёлка · сча́стье · ба́ня · Ленингра́д · подожди́те · ничего́ · неве́ста · жени́х · хиру́рг · уходи́те · нача́льница · секрета́рша · отчёт · стати́стика · ци́фры · ма́льчик · де́вочка · вечери́нка · стихи́ · грибы́ · мы́мра · мо́да · сапоги́ · ту́фли · пла́тье · пого́да · снег · ве́тер · приро́да · цветы́ · пра́вда · наде́жда · певи́ца · принце́сса · ёжик · медвежо́нок · тума́н · соба́ка · варе́нье · о́блако · прости́ · волна́ · поко́й · кого́-то · найти́ · бе́лый · быть · че́стно"]
],

/* ============ fun facts ============
   Every fact has one or more exact homes, and shows only there: w = Russian words (their pages; any form), p = principles
   ("with:job" = that part), t = topics (only when the fact is about the topic as a whole), r = readings, s = songs.
   It opens once one of its homes has been learnt. In a drill it follows a right answer about its own home, one a lesson, once.
   k = kind: par (parallels with Arabic and other languages), cul (culture), how (how Russian works), his (history), cas (casual speech).
   tools/check.mjs checks the homes. Never tie a fact to a rule or topic it only resembles. */
facts: [
 {id:"pochemu-potomu", k:"how", w:"почему́", p:"join", en:"The question and its answer are one pair: почему́ is по + чему́, “for what”, and потому́ is по + тому́, “for that”. Arabic does it too: لماذا is لِـ + ماذا, and لذلك is لِـ + ذلك.", ar:"السؤال وجوابه زوج واحد: почему́ هي по + чему́، «لأي شيء»، وпотому́ هي по + тому́، «لذاك». والعربية تفعل الشيء نفسه: لماذا = لِـ + ماذا، ولذلك = لِـ + ذلك."},
 {id:"potomu-potomu", k:"cul", w:"почему́", p:"join", en:"When a child asks почему́ for the tenth time, Russian grown-ups answer «Потому́ что потому́!», “Because because!”", ar:"حين يسأل طفل почему́ للمرة العاشرة، يجيب الكبار بالروسية «Потому́ что потому́!»، أي «لأنّه لأنّه!»."},
 {id:"esli-by", k:"par", w:"е́сли", p:"join", en:"A proverb for people who live on ifs: «Е́сли бы да кабы́, во рту росли́ бы грибы́», if “if” came true, mushrooms would grow in your mouth. Arabic plants them instead: زرعنا لو طلعت يا ريت, “we planted if, and I-wish came up”.", ar:"مثل لمن يعيش على كلمة «لو»: «Е́сли бы да кабы́, во рту росли́ бы грибы́»، أي لو تحقّقت كل «لو» لنبت الفطر في الفم. وفي العربية نزرعها: «زرعنا لو طلعت يا ريت»."},
 {id:"eshche-by", k:"cul", w:"ещё", p:"join:time", en:"«Ещё бы!» means “of course!”, with feeling. — Ты хо́чешь ко́фе? — Ещё бы!", ar:"«Ещё бы!» تعني «طبعًا!» بحماسة. — Ты хо́чешь ко́фе? — Ещё бы!"},
 {id:"bez-prefix", k:"how", w:"без", p:"u-menya:of", en:"без also sticks to the front of words, like English -less: безопа́сный, “without danger”, is safe. In the metro you will see безопа́сность, safety.", ar:"تلتصق без أيضًا ببداية الكلمات، مثل «بلا» أو «لا»: безопа́сный «بلا خطر» أي آمن. وفي المترو ⟦سترين|سترى⟧ كلمة безопа́сность، السلامة."},
 {id:"saray", k:"his", w:"Бахчисара́й дворе́ц",
  en:"Бахчисара́й means “garden palace”; saray is the same word as سراي. Russian borrowed it too, but there it came down in the world: a сара́й is now just a shed.",
  ar:"Бахчисара́й تعني «قصر الحديقة»، وsaray هي نفسها «سراي». استعارتها الروسية أيضًا، لكن مكانتها تدهورت: сара́й اليوم مجرّد مخزن خشبي."},
 {id:"tears", k:"cul", w:"Бахчисара́й фонта́н",
  en:"In 1820 Pushkin saw the Fountain of Tears in the khans' palace at Бахчисара́й and wrote a poem about it, «Бахчисара́йский фонта́н». In the legend, a khan built it in memory of a captive he loved.",
  ar:"في عام 1820 رأى بوشكين «نافورة الدموع» في قصر الخانات في Бахчисара́й، وكتب عنها قصيدة «Бахчисара́йский фонта́н». وتقول الأسطورة إن خانًا بناها ذكرى لأسيرة أحبّها."},
 {id:"jamala", k:"cul", w:"Крым",
  en:"Jamala, a Ukrainian singer of Crimean Tatar family, won Eurovision in 2016 with “1944”. She wrote it from her great-grandmother's story of the deportation and sings part of it in Crimean Tatar.",
  ar:"فازت جمالا، وهي مغنّية أوكرانية من عائلة تترية قرمية، بمسابقة يوروفيجن عام 2016 بأغنية «1944». كتبتها من قصة جدّة أمّها عن الترحيل، وتغنّي جزءًا منها بالتترية القرمية."},
 {id:"v-krymu", k:"how", w:"Крым", p:"v-prep:tricky",
  en:"Where? в Крыму́, with a stressed -у́, like на мосту́ and в аэропорту́.",
  ar:"أين؟ в Крыму́، بـ -у́ منبورة، مثل на мосту́ وв аэропорту́."},
 {id:"shashlik", k:"par", w:"шашлы́к",
  en:"шашлы́к came into Russian from Crimean Tatar: şış is a skewer, the same word as in شيش كباب.",
  ar:"шашлы́к دخلت الروسية من التترية القرمية: şış تعني سيخًا، وهي الكلمة نفسها في «شيش كباب»."},
 /* ---- Muslim regions of Russia ---- */
 {id:"kazan-pot", k:"his", w:"Каза́нь",
  en:"Каза́нь sounds like каза́н, the big cauldron for pilaf, from the same Turkic word. Legend says a servant dropped a cauldron into the river there; perhaps the land around it simply looked like one.",
  ar:"Каза́нь تشبه каза́н، القدر الكبيرة التي يُطبخ فيها الأرزّ، وهما من الكلمة التركية نفسها. تقول الأسطورة إن خادمًا أوقع قدرًا في النهر هناك؛ وربما كانت الأرض حولها تشبه القدر فقط."},
 {id:"ufa-rock", k:"cul", w:"Башкортоста́н", s:"kofevino osen",
  en:"Zemfira was born in Ufa, the capital of Башкортоста́н, and the rock band ДДТ began there too. Two of the strongest voices against the war in Russian music come from one city.",
  ar:"وُلدت زيمفيرا في أوفا، عاصمة Башкортоста́н، وهناك بدأت فرقة الروك ДДТ أيضًا. صوتان من أقوى الأصوات ضد الحرب في الموسيقى الروسية جاءا من مدينة واحدة."},
 {id:"rahmat", k:"par", w:"по-тата́рски",
  en:"“Thank you” in Tatar is рәхмәт: the Arabic رحمة, mercy. A book is китап, كتاب. Arabic words came into Tatar together with Islam.",
  ar:"«شكرًا» بالتترية рәхмәт، وهي كلمة «رحمة» العربية. والكتاب китап. دخلت الكلمات العربية إلى التترية مع الإسلام."},
 {id:"dag-stan", k:"how", w:"Дагеста́н гора́",
  en:"Дагеста́н means “land of mountains”: Turkic dağ, mountain, and Persian -stan, land. The same -стан is in Татарста́н and Пакиста́н.",
  ar:"Дагеста́н تعني «بلاد الجبال»: dağ بالتركية جبل، و-stan بالفارسية بلاد. والنهاية نفسها في Татарста́н وПакиста́н."},
 {id:"cranes", k:"cul", w:"Дагеста́н наро́д",
  en:"«Журавли́», one of the best-loved Russian songs about the dead of war, was first a poem in Avar, a language of Dagestan. Rasul Gamzatov wrote it after seeing the paper cranes in Hiroshima.",
  ar:"«Журавли́»، أي «الكراكي»، من أحبّ الأغاني الروسية عن قتلى الحرب، كانت أولًا قصيدة بالآفارية، إحدى لغات داغستان. كتبها رسول حمزاتوف بعد أن رأى طيور الكركي الورقية في هيروشيما."},
 {id:"caucasus-books", k:"cul", w:"Кавка́з",
  en:"Pushkin, Lermontov and Tolstoy all wrote about the Caucasus. In his late story «Хаджи́-Мура́т» Tolstoy shows the war through an Avar fighter caught between Shamil and the tsar, and spares neither of them.",
  ar:"كتب بوشكين وليرمونتوف وتولستوي عن القوقاز. وفي قصته المتأخّرة «Хаджи́-Мура́т» يُظهر تولستوي الحرب من خلال مقاتل آفاري عالق بين شامل والقيصر، ولا يجامل أيًّا منهما."},
 {id:"amman", k:"his", w:"Кавка́з",
  en:"Modern Amman was begun in 1878 by Circassians, refugees from the Russian conquest of the Caucasus. In Arabic they are الشركس, in Russian черке́сы.",
  ar:"عمّان الحديثة بدأها عام 1878 الشركس، لاجئون من الغزو الروسي للقوقاز. واسمهم بالروسية черке́сы."},
 {id:"halat", k:"how", w:"хала́т",
  en:"From хала́т Russian made хала́тный, “careless”: someone who does a job as if still in a dressing gown. Quite a fall for خلعة, a robe given as an honour!",
  ar:"من хала́т صنعت الروسية хала́тный أي «مُهمِل»: كمن يعمل وهو ما زال في رداء البيت. يا له من سقوط للـ«خلعة» التي كانت تُهدى تكريمًا!"},
 {id:"bez-bazara", k:"cas", w:"база́р",
  en:"In slang база́р is also “talk”. «Без база́ра!» means “no question, agreed!” Only among friends.",
  ar:"في العامية база́р تعني «الكلام» أيضًا. و«Без база́ра!» تعني «بلا نقاش، موافق!». بين الأصدقاء فقط."},
 /* ---- people, home, city, numbers, describe (the topics that had none) ---- */
 {id:"patronymic", k:"cul", p:"ty-vy", t:"people",
  en:"Every Russian has a middle name made from the father's name: Ива́н's daughter is А́нна Ива́новна, his son is Пётр Ива́нович. It works like bint and ibn. A teacher or a doctor is called by first name and patronymic, with вы: А́нна Ива́новна, вы…",
  ar:"لكل روسي اسم أوسط مأخوذ من اسم الأب: ابنة Ива́н هي А́нна Ива́новна، وابنه Пётр Ива́нович. إنه مثل «بنت» و«ابن». وتُنادى المعلّمة أو الطبيب بالاسم واسم الأب مع вы: А́нна Ива́новна, вы…"},
 {id:"surnames", k:"how", p:"moy-tvoy:adj", t:"people",
  en:"Surnames change with gender too: Петро́в and Петро́ва, Толсто́й and Толста́я. The -а is the same she-ending as in ма́ма, like Arabic ة.",
  ar:"الألقاب أيضًا تتغيّر مع الجنس: Петро́в وПетро́ва، Толсто́й وТолста́я. والـ -а هي نهاية المؤنث نفسها في ма́ма، مثل التاء المربوطة."},
 {id:"sasha", k:"par", t:"people",
  en:"Са́ша, Же́ня and Ва́ля can be a woman or a man: Алекса́ндра or Алекса́ндр, Евге́ния or Евге́ний, Валенти́на or Валенти́н. Like نور in Arabic.",
  ar:"Са́ша وЖе́ня وВа́ля أسماء لامرأة أو لرجل: Алекса́ндра أو Алекса́ндр، Евге́ния أو Евге́ний، Валенти́на أو Валенти́н. مثل «نور» بالعربية."},
 {id:"vocative", k:"cas", w:"ма́ма па́па",
  en:"Calling someone, Russians drop the final -а: Мам! Пап! Са́ш! It's like the Arabic ترخيم, shortening a name when you call it: يا فاطمَ for فاطمة.",
  ar:"عند النداء يحذف الروس الـ -а الأخيرة: Мам! Пап! Са́ш! إنه مثل الترخيم في العربية: «يا فاطمَ» بدل «يا فاطمة»."},
 {id:"divan", k:"par", w:"дива́н",
  en:"дива́н came from Persian divan, the same word as ديوان: first a council, then the long cushioned bench its members sat on.",
  ar:"дива́н جاءت من الفارسية «ديوان»، الكلمة نفسها في العربية: كانت أولًا مجلسًا، ثم المقعد الطويل ذا الوسائد الذي يجلس عليه أعضاؤه."},
 {id:"threshold", k:"cul", t:"home", w:"дверь",
  en:"Russians take their shoes off at the door, and a guest is handed та́почки, slippers. And never shake hands across a threshold: it's said to bring a quarrel.",
  ar:"يخلع الروس أحذيتهم عند الباب، ويُعطى الضيف та́почки، أي خفّين للبيت. ولا يتصافحون أبدًا عبر عتبة الباب: يقال إن ذلك يجلب الخصام."},
 {id:"magazin", k:"par", w:"магази́н",
  en:"магази́н is Arabic underneath: مخازن became Italian magazzino and French magasin, then Russian “shop”. English kept it as “magazine”, a storehouse of articles.",
  ar:"магази́н عربية في أصلها: «مخازن» صارت magazzino بالإيطالية وmagasin بالفرنسية، ثم «متجر» بالروسية. واحتفظت بها الإنجليزية في magazine، مخزن المقالات."},
 {id:"vokzal", k:"his", w:"вокза́л",
  en:"вокза́л, the railway station, is usually traced to Vauxhall, a London pleasure garden. In 1838 a station with a concert hall opened at Pavlovsk near Petersburg, and its name stuck to every station.",
  ar:"вокза́л، أي محطة القطار، يُرجعونها عادةً إلى Vauxhall، حديقة للنزهة في لندن. ففي عام 1838 افتُتحت محطة فيها قاعة حفلات في بافلوفسك قرب بطرسبرغ، وبقي اسمها لكل محطة."},
 {id:"flowers", k:"cul", t:"numbers", w:"семь",
  en:"Flowers come in odd numbers: three, five, seven roses. Even numbers are for funerals, so a florist will quietly add or take one away.",
  ar:"تُهدى الزهور بعدد فردي: ثلاث أو خمس أو سبع ورود. أما العدد الزوجي فللجنازات، لذلك يضيف بائع الزهور وردة أو ينقصها بهدوء."},
 {id:"blues", k:"how", w:"голубо́й си́ний",
  en:"Russian has two basic blues: голубо́й, light blue, and си́ний, dark blue, as different as pink and red in English. In experiments, Russian speakers told the shades apart faster.",
  ar:"في الروسية لونان أزرقان أساسيان: голубо́й الأزرق الفاتح، وси́ний الأزرق الداكن، والفرق بينهما كالفرق بين الوردي والأحمر. وفي التجارب ميّز الناطقون بالروسية بين الدرجتين أسرع."},
 {id:"tea", k:"par", w:"чай",
  en:"чай and شاي are one word: both come from Mandarin chá, carried overland by caravans. English “tea” came by sea, from the southern Chinese tê.",
  ar:"чай و«شاي» كلمة واحدة: كلتاهما من الصينية الشمالية chá، حملتها القوافل برًّا. أما tea الإنجليزية فجاءت بحرًا من لهجة جنوبية: tê."},
 {id:"person-end", k:"how", p:"ya-form",
  en:"Arabic puts the person at the front in the present (أكتب، تكتب) but at the end in the past (كتبتُ، كتبتِ، كتبنا). The Russian present works like the Arabic past: the ending tells you who.",
  ar:"العربية تضع علامة الفاعل في أول المضارع (أكتب، تكتب) وفي آخر الماضي (كتبتُ، كتبتِ، كتبنا). والمضارع الروسي يعمل مثل الماضي العربي: النهاية تخبرك من الفاعل."},
 {id:"bagazh", k:"cul", p:"acc-fem",
  en:"Marshak's children's poem «Бага́ж» begins with a lady checking in her luggage: дива́н, чемода́н, саквоя́ж, карти́ну, корзи́ну, карто́нку и ма́ленькую собачо́нку. The she-words all turn to -у (карти́на → карти́ну), the he-words stay as they are. Every Russian child knows the list by heart.",
  ar:"قصيدة مارشاك للأطفال «Бага́ж» تبدأ بسيدة تشحن أمتعتها: дива́н، чемода́н، саквоя́ж، карти́ну، корзи́ну، карто́нку и ма́ленькую собачо́нку. الكلمات المؤنثة كلها تنتهي بـ -у (карти́на ← карти́ну)، والمذكّرة تبقى كما هي. يحفظ القائمة كل طفل روسي."},
 {id:"tatar", k:"his", w:"язы́к",
  en:"Tatar, spoken by millions of people in Russia, was written in Arabic script for centuries. In 1927 it switched to Latin letters, and in 1939 to Cyrillic.",
  ar:"التترية، التي يتكلّمها الملايين في روسيا، كُتبت بالحرف العربي قرونًا. وفي عام 1927 انتقلت إلى الحرف اللاتيني، ثم إلى الكيريلي عام 1939."},
 {id:"pushkin-day", k:"cul", w:"ию́нь",
  en:"6 June, Pushkin's birthday, is Russian Language Day, in Russia and at the UN.",
  ar:"السادس من يونيو، يوم ميلاد بوشكين، هو يوم اللغة الروسية، في روسيا وفي الأمم المتحدة."},
 /* ---- the new cards ---- */
 {id:"vy-parents", k:"his", p:"ty-vy",
  en:"In 19th-century noble families, children said вы to their own parents. Today almost everyone says ты to family, and a prayer says ты even to God.",
  ar:"في العائلات النبيلة في القرن التاسع عشر كان الأطفال يخاطبون آباءهم بـ вы. أما اليوم فيقول الجميع تقريبًا ты للعائلة، والصلاة تخاطب الله نفسه بـ ты."},
 {id:"pushkin-slip", k:"cul", p:"ty-vy", s:"ty-i-vy",
  en:"Pushkin wrote a whole poem about a slip from вы to ты, «Ты и вы» (1828): she says ты by accident, and he is lost. Read it in Culture.",
  ar:"كتب بوشكين قصيدة كاملة عن زلّة لسان من вы إلى ты، «Ты и вы» (1828): قالت ты بالخطأ، فوقع في الحب. ⟦اقرئيها|اقرأها⟧ في قسم الثقافة."},
 {id:"gagarin", k:"his", p:"idu-edu", w:"е́ду",
  en:"On 12 April 1961, as his rocket lifted off, Yuri Gagarin said «Пое́хали!», “Let's go!”, from е́хать: riding, of course. Russians still say it to start anything, from a road trip to a meeting.",
  ar:"في 12 أبريل 1961، وصاروخه يرتفع، قال يوري غاغارين «Пое́хали!»، أي «هيا بنا!»، من е́хать: ذهابًا راكبًا طبعًا. وما زال الروس يقولونها لبدء أي شيء، من رحلة بالسيارة إلى اجتماع."},
 {id:"rain-walks", k:"how", p:"idu-edu", w:"иду́ дождь",
  en:"Rain, snow, clocks and films all walk in Russian: Идёт дождь (it's raining), Часы́ иду́т, Фильм идёт. A bus can walk its route too: Авто́бус идёт в центр.",
  ar:"المطر والثلج والساعات والأفلام كلها «تمشي» بالروسية: Идёт дождь (إنها تمطر)، Часы́ иду́т (الساعة تعمل)، Фильм идёт (الفيلم يُعرض). وحتى الحافلة «تمشي» في خطّها: Авто́бус идёт в центр."},
 {id:"metro-voices", k:"cul", w:"метро́",
  en:"On the Moscow metro, a man's voice announces the stations when the train heads into the centre, and a woman's voice when it heads out. On the ring line, the voices tell you the direction too.",
  ar:"في مترو موسكو يعلن صوت رجل المحطات حين يتّجه القطار نحو المركز، وصوت امرأة حين يبتعد عنه. وعلى الخط الدائري أيضًا يدلّك الصوت على الاتجاه."},
 {id:"sit-road", k:"cul", t:"transport", w:"доро́га",
  en:"Before a trip, the whole family sits down in silence for a moment: «присе́сть на доро́жку», “sit down for the road”: доро́жка is a little доро́га. Then someone stands up and says «Ну, пое́хали!»",
  ar:"قبل السفر تجلس العائلة كلها لحظة في صمت: «присе́сть на доро́жку»، أي «الجلوس من أجل الطريق»، وдоро́жка تصغير доро́га. ثم يقف أحدهم ويقول «Ну, пое́хали!»، هيا بنا!"},
 {id:"gena-job", k:"cul", p:"with:job",
  en:"Крокоди́л Ге́на, Cheburashka's best friend, works at the zoo as a crocodile: «рабо́тает в зоопа́рке крокоди́лом». In the evening he goes home. It's the job form, and a joke every Russian child gets.",
  ar:"Крокоди́л Ге́на، صديق تشيبوراشكا المفضّل، يعمل في حديقة الحيوان بصفة تمساح: «рабо́тает в зоопа́рке крокоди́лом». وفي المساء يعود إلى بيته. إنها صيغة المهنة، ونكتة يفهمها كل طفل روسي."},
 {id:"sandwich", k:"cul", p:"with",
  en:"In «Простоква́шино», the cat Матро́скин tells the boy he's eating his sandwich wrong: hold it «колбасо́й вниз», sausage side down, so the sausage lands right on your tongue. колбасо́й is the with-form: “by the sausage side”.",
  ar:"في «Простоква́шино» يقول القط Матро́скин للصبي إنه يأكل شطيرته بطريقة خاطئة: أمسكها «колбасо́й вниз»، والنقانق إلى الأسفل، لتقع على لسانك مباشرة. колбасо́й هي صيغة «مع»: «من جهة النقانق»."},
 /* ---- what a Russian millennial grew up with ---- */
 {id:"irony", k:"cul", p:"nravitsya", w:"кварти́ра", s:"mne-nravitsya",
  en:"Watching «Иро́ния судьбы́» on New Year's Eve feels like a Soviet tradition, but Soviet TV showed it on 31 December only twice. The habit began in the 1990s, out of nostalgia. The story: a Moscow doctor goes to the banya with friends, ends up on a plane to Leningrad by mistake, and finds the same street, the same building, the same flat number, and his key fits: Soviet blocks were all alike. Inside lives Nadya, a teacher. By morning they're in love, to the song «Мне нра́вится».",
  ar:"تبدو مشاهدة «Иро́ния судьбы́» ليلة رأس السنة تقليدًا سوفيتيًا، لكن التلفزيون السوفيتي لم يعرضه في 31 ديسمبر إلا مرتين. بدأت العادة في التسعينيات، بدافع الحنين. والقصة: طبيب من موسكو يذهب إلى الحمّام الروسي مع أصدقائه، فيجد نفسه بالخطأ في طائرة إلى لينينغراد، ويصل إلى الشارع نفسه والمبنى نفسه ورقم الشقة نفسه، ومفتاحه يفتح الباب: كانت المباني السوفيتية كلها متشابهة. وفي الشقة تعيش ناديا، وهي معلّمة. وبحلول الصباح يقعان في الحب، على أنغام «Мне нра́вится»."},
 /* ---- «Ирония судьбы»: the film explained ---- */
 {id:"film-steam", k:"par", w:"ба́ня", s:"ironiya",
  en:"The film's full title ends in «С лёгким па́ром!», “with light steam!”. You say it to someone fresh from the banya or a shower. Arabic has the same custom: نعيمًا! English has nothing like it, so subtitles struggle.",
  ar:"ينتهي عنوان الفيلم الكامل بعبارة «С лёгким па́ром!»، حرفيًا «مع بخار خفيف!». تُقال لمن خرج للتوّ من الحمّام، تمامًا مثل «نعيمًا!» بالعربية. لا مقابل لها بالإنجليزية، لذلك تحتار الترجمات."},
 {id:"film-flats", k:"his", s:"ironiya",
  en:"The joke that makes the plot possible: from the late 1950s the USSR built the same blocks of flats everywhere, and named streets alike too. Both flats are at «Тре́тья у́лица Строи́телей», Third Builders' Street, building 25, flat 12. The cartoon at the start shows officials stripping an architect's design until only a box is left. People laughed at the sameness, and yet for millions such a box was their first home of their own.",
  ar:"النكتة التي تقوم عليها القصة: منذ أواخر الخمسينيات بنى الاتحاد السوفيتي المباني نفسها في كل مكان، وتشابهت أسماء الشوارع أيضًا. الشقّتان كلتاهما في «Тре́тья у́лица Строи́телей»، شارع البنّائين الثالث، المبنى 25، الشقة 12. وفي الرسوم المتحرّكة في البداية يجرّد الموظفون تصميم المهندس حتى لا يبقى منه إلا صندوق. ضحك الناس من هذا التشابه، مع أن هذا الصندوق كان لملايين منهم أول بيت خاص بهم."},
 {id:"film-true", k:"his", s:"ironiya",
  en:"It grew out of a story the writers were told: a man came to a New Year party straight from the banya, got drunk, and his friends put him on a train to Kyiv as a prank. Emil Braginsky and Eldar Ryazanov first made it a stage play, then the film.",
  ar:"وُلدت القصة من حكاية سمعها الكاتبان: رجل جاء إلى سهرة رأس السنة من الحمّام مباشرة، فسكر، فوضعه أصدقاؤه في قطار إلى كييف على سبيل المزاح. جعلها إميل براغينسكي وإلدار ريازانوف مسرحية أولًا، ثم فيلمًا."},
 {id:"film-voices", k:"cul", s:"ironiya",
  en:"Nadya is three women. On screen it's the Polish actress Barbara Brylska. Because of her accent, the actress Valentina Talyzina speaks for her, and Alla Pugacheva sings for her. The credits didn't mention the dubbing.",
  ar:"ناديا ثلاث نساء في واحدة. على الشاشة الممثلة البولندية باربارا بريلسكا، وبسبب لهجتها تتكلّم بدلًا منها الممثلة فالنتينا تاليزينا، وتغنّي بدلًا منها آلا بوغاتشيفا. ولم تذكر شارة الفيلم هذه الدبلجة."},
 {id:"film-fish", k:"cul", w:"ры́ба", s:"ironiya",
  en:"The most quoted line is about dinner: «Кака́я га́дость э́та ва́ша заливна́я ры́ба!», “How disgusting, this fish in aspic of yours!” Fish set in cold jelly was a proud holiday dish. The actor is said to have made the line up, because the fish on set had stood for days.",
  ar:"أشهر جملة في الفيلم عن العشاء: «Кака́я га́дость э́та ва́ша заливна́я ры́ба!»، أي «يا للقرف، سمككم هذا في الهلام!». السمك في هلام بارد كان طبق أعياد يُفتخر به. ويُقال إن الممثل ارتجل الجملة لأن السمك بقي أيامًا في موقع التصوير."},
 {id:"film-ty-vy", k:"how", p:"ty-vy", s:"ironiya",
  en:"Subtitles can't show the most romantic thing in «Иро́ния судьбы́». Zhenya and Nadya shout, fight and sing at each other with the polite вы for most of the night. Listen for ты: every slip or switch means the distance between them has changed.",
  ar:"لا تستطيع الترجمة أن تُظهر أكثر ما في «Иро́ния судьбы́» رومانسية. يصرخ جينيا وناديا ويتشاجران ويغنّيان بصيغة вы المهذّبة معظم الليل. انتبه⟦ي|⟧ لـ ты: كلما ظهرت، تغيّرت المسافة بينهما."},
 {id:"film-poems", k:"cul", s:"ironiya",
  en:"The songs in this comedy are serious poems by Tsvetaeva, Pasternak, Akhmadulina and others. Pasternak had been hounded in 1958 over his novel «До́ктор Жива́го»; here the whole country heard his lines sung on New Year's night. Much of what the characters can't say to each other, they sing.",
  ar:"أغاني هذه الكوميديا قصائد جادّة لتسفيتايفا وباسترناك وأحمدولينا وغيرهم. كان باسترناك قد تعرّض لحملة عام 1958 بسبب روايته «До́ктор Жива́го»، وهنا سمع البلد كله أبياته مغنّاة في ليلة رأس السنة. وكثير ممّا لا تستطيع الشخصيات قوله، تغنّيه."},
 {id:"film-ippolit", k:"cul", w:"жени́х", s:"ironiya",
  en:"Russians still argue about this film every winter. Is it a fairy tale about two lonely people, or about a drunk stranger who won't leave a woman's flat when she tells him to? Many viewers today take the side of Ippolit, the punctual fiancé with the present, or simply of Nadya, whom nobody lets have a quiet evening.",
  ar:"ما زال الروس يتجادلون حول هذا الفيلم كل شتاء. أهو حكاية خيالية عن شخصين وحيدين، أم عن غريب سكران لا يغادر شقة امرأة تطلب منه الرحيل؟ كثيرون اليوم يتعاطفون مع إيبوليت، الخطيب الدقيق في مواعيده وفي يده هدية، أو ببساطة مع ناديا التي لا يتركها أحد تقضي مساءً هادئًا."},
 /* ---- «Служебный роман»: the film explained ---- */
 {id:"office-names", k:"par", p:"ty-vy", s:"sluzhebny",
  en:"Nobody calls the boss just Людми́ла. She is Людми́ла Проко́фьевна: first name plus father's name, “Lyudmila, daughter of Prokofy”. It's the Arabic بنت, built into everyday politeness, and it goes with вы. Listen to who uses the full name, and when it gets shorter: Ве́ра is Ве́рочка, О́льга is О́ля.",
  ar:"لا أحد ينادي المديرة Людми́ла فقط. هي Людми́ла Проко́фьевна: الاسم ثم اسم الأب، أي «لودميلا بنت بروكوفي». إنها «بنت» العربية داخل المجاملة اليومية، وترافقها вы. انتبه⟦ي|⟧ لمن يستعمل الاسم الكامل ومتى يقصر: Ве́ра هي Ве́рочка، وО́льга هي О́ля."},
 {id:"office-zero", k:"par", w:"ци́фры", s:"sluzhebny",
  en:"The heroine loves ци́фры, and the word is Arabic: صفر, zero. Through Latin it travelled across Europe and came to mean any digit. English got zero and cipher from the same صفر.",
  ar:"بطلة الفيلم تحبّ ци́фры، والكلمة عربية الأصل: «صفر». انتقلت عبر اللاتينية إلى لغات أوروبا وصارت تعني أي رقم. ومن «صفر» نفسها جاءت zero وcipher بالإنجليزية."},
 {id:"office-mymra", k:"how", w:"мы́мра", s:"sluzhebny",
  en:"Behind her back the staff call the boss «на́ша мы́мра». The word once fitted men too: a gloomy stay-at-home, or someone who mumbles. With time it stuck to women only, like many Russian insults. It's one to recognise, not to use.",
  ar:"يسمّي الموظفون المديرة من وراء ظهرها «на́ша мы́мра». كانت الكلمة تُقال للرجال أيضًا: شخص كئيب لا يغادر بيته، أو يتمتم في كلامه. ومع الوقت صارت للنساء وحدهنّ، مثل كثير من الشتائم الروسية. هي كلمة للفهم لا للاستعمال."},
 {id:"office-snow", k:"his", w:"снег", s:"sluzhebny",
  en:"The snow on green leaves is real. In September 1976 it suddenly snowed in Moscow. Ryazanov's crew dropped everything and filmed the city, and the scene got its own song, «У приро́ды нет плохо́й пого́ды».",
  ar:"الثلج على الأوراق الخضراء حقيقي. ففي سبتمبر 1976 تساقط الثلج فجأة على موسكو، فترك فريق ريازانوف كل شيء وصوّر المدينة، وصار للمشهد أغنيته: «У приро́ды нет плохо́й пого́ды»."},
 {id:"office-blake", k:"cul", w:"пого́да", s:"sluzhebny",
  en:"Ryazanov wrote the words of the weather song himself, but was shy about it. He told the composer, Andrei Petrov, that they were by William Blake. The other songs really are by poets: Robert Burns in Marshak's translation, Yevtushenko, Zabolotsky. The actors sing them themselves.",
  ar:"كتب ريازانوف كلمات أغنية الطقس بنفسه، لكنه خجل من ذلك، فقال للملحّن أندريه بتروف إنها للشاعر وليم بليك. أما الأغاني الأخرى فهي فعلًا لشعراء: روبرت بيرنز بترجمة مارشاك، ويفتوشينكو، وزابولوتسكي. ويغنّيها الممثلون بأصواتهم."},
 {id:"office-boots", k:"cul", w:"сапоги́", s:"sluzhebny",
  en:"Verochka tries on boots at work and asks the boss's opinion. “Very provocative,” says the boss. «Зна́чит, хоро́шие сапоги́, на́до брать!»: then they're good boots, I must take them. Good shoes were hard to find in the USSR, so people sold them to each other at the office, and брать, to take, meant to buy before they were gone.",
  ar:"تجرّب فيروتشكا جزمة في العمل وتسأل المديرة عن رأيها. تقول المديرة: «مثيرة جدًّا». فتجيب: «Зна́чит, хоро́шие сапоги́, на́до брать!»، أي: إذن هي جزمة جيدة ولا بدّ من أخذها. كان الحذاء الجيد نادرًا في الاتحاد السوفيتي، فكان الناس يبيعونه بعضهم لبعض في المكاتب، وбрать (أن يأخذ) تعني أن تشتري قبل أن ينفد."},
 {id:"office-bublikov", k:"cul", s:"sluzhebny",
  en:"Shura, from the trade union, walks from desk to desk collecting money: for births, birthdays, funerals. One day she collects for poor Bublikov, who has died. The boss is shocked: «Как у́мер? Я тако́го распоряже́ния не дава́ла!», “What do you mean, died? I gave no such order!” Bublikov is, in fact, perfectly alive, and furious.",
  ar:"شورا من النقابة تمرّ على المكاتب واحدًا واحدًا لتجمع المال: للمواليد وأعياد الميلاد والجنازات. وذات يوم تجمع المال من أجل المسكين بوبليكوف الذي مات. فتندهش المديرة: «Как у́мер? Я тако́го распоряже́ния не дава́ла!»، أي «كيف مات؟ أنا لم أصدر أمرًا كهذا!». والحقيقة أن بوبليكوف حيّ يُرزق، وغاضب جدًّا."},
 {id:"office-statistics", k:"cul", w:"стати́стика", s:"sluzhebny",
  en:"They all work in an institute of statistics, and the film laughs at it gently: «Е́сли бы на све́те не́ было стати́стики, мы не подозрева́ли бы да́же, как хорошо́ рабо́таем!» Without statistics, we wouldn't even suspect how well we work! Watch how much work anyone does.",
  ar:"يعمل الجميع في مؤسسة للإحصاء، والفيلم يسخر منها بلطف: «Е́сли бы на све́те не́ было стати́стики, мы не подозрева́ли бы да́же, как хорошо́ рабо́таем!»، أي لولا الإحصاء لما خطر لنا أصلًا كم نعمل جيدًا! انتبه⟦ي|⟧ كم يعمل كل واحد منهم فعلًا."},
 {id:"office-glasses", k:"cul", s:"sluzhebny",
  en:"Alisa Freindlich, one of Leningrad's great stage actresses, was made up to look like nobody's idea of a star: a shapeless suit from the studio's stores and the old glasses of the cameraman's father. Novoseltsev is Andrey Myagkov, Zhenya from «Иро́ния судьбы́», here with a moustache so that nobody would think of Zhenya.",
  ar:"أليسا فرايندليخ من أعظم ممثلات المسرح في لينينغراد، لكنهم جعلوها أبعد ما تكون عن صورة النجمة: بدلة واسعة من مخازن الاستوديو ونظّارة قديمة لوالد المصوّر. ونوفوسيلتسيف هو أندريه مياغكوف، أي جينيا من «Иро́ния судьбы́»، وهنا بشارب حتى لا يتذكّر أحد جينيا."},
 {id:"office-argue", k:"cul", w:"нача́льница", s:"sluzhebny",
  en:"Two things were fresh in 1977: the boss is a woman who really knows her job, and the man under her is raising two sons alone. What viewers argue about today is the rest. Does she really need new shoes and eyebrows to be loved? And why may the whole office read a woman's love letters?",
  ar:"شيئان كانا جديدين عام 1977: المديرة امرأة تتقن عملها فعلًا، والرجل الذي يعمل تحت إدارتها يربّي ولدين وحده. أما ما يتجادل حوله المشاهدون اليوم فهو الباقي. هل تحتاج فعلًا إلى حذاء جديد وحاجبين مرسومين كي تُحَبّ؟ ولماذا يحقّ للمكتب كله أن يقرأ رسائل حبّ كتبتها امرأة؟"},
 /* ---- Culture, 1.51 ---- */
 {id:"serd-carriage", k:"cul", w:"певи́ца", s:"serdyuchka",
  en:"Verka Serduchka doesn't exist. She is a character of the Ukrainian actor Andriy Danylko, and she began as a loud-mouthed train attendant. The silver star on her head came later, with Eurovision 2007, where she took second place for Ukraine.",
  ar:"فيركا سيردوتشكا ليست شخصية حقيقية. إنها دور يؤدّيه الممثل الأوكراني أندريه دانيلكو، وكانت في البداية مضيفة قطار سليطة اللسان. أما النجمة الفضية على رأسها فجاءت لاحقًا، مع يوروفيجن 2007، حيث نالت المركز الثاني لأوكرانيا."},
 {id:"serd-gone", k:"his", s:"serdyuchka",
  en:"On 30 December 2026 «Всё бу́дет хорошо́» disappeared from Russian streaming services, with no reason given. People in Russia had already been fined for playing her songs at parties. A song that says everything will be fine turned out to be dangerous.",
  ar:"في 30 ديسمبر 2026 اختفت «Всё бу́дет хорошо́» من خدمات الموسيقى الروسية دون ذكر السبب. وكان أناس في روسيا قد غُرّموا من قبل لأنهم شغّلوا أغانيها في الحفلات. أغنية تقول إن كل شيء سيكون بخير صارت خطيرة."},
 {id:"yozhik-fog", k:"cul", w:"тума́н", s:"yozhik",
  en:"There were no computers in 1975, and the fog is real stuff: a thin dusty film that the crew moved closer to the camera or further away, over drawings laid out on eight levels of glass. Yuri Norstein learnt to use a hammer to build the stand.",
  ar:"لم تكن هناك حواسيب عام 1975، والضباب مادّة حقيقية: غشاء رقيق مغبرّ كان الفريق يقرّبه من الكاميرا أو يبعده، فوق رسوم موزّعة على ثمانية مستويات من الزجاج. وتعلّم يوري نورشتين استعمال المطرقة ليبني هذا الجهاز."},
 {id:"yozhik-best", k:"cul", w:"ёжик", s:"yozhik",
  en:"In 2003, 140 critics and animators at a festival in Tokyo voted «Ёжик в тума́не» the best animated film of all time. It lasts about ten minutes. Since then «ёжик в тума́не» is also what Russians call themselves when they have no idea what's going on.",
  ar:"في عام 2003 اختار 140 ناقدًا ورسّامًا في مهرجان بطوكيو «Ёжик в тума́не» أفضل فيلم رسوم متحرّكة في التاريخ. ومدّته نحو عشر دقائق. ويقول الروس عن أنفسهم «ёжик в тума́не» حين لا يفهمون شيئًا ممّا يجري."},
 {id:"pmml-title", k:"how", w:"прости́", s:"pmml",
  en:"П.М.М.Л. is a riddle made of first letters: Прости́ Меня́, Моя́ Любо́вь. It gave Zemfira's second album its name too. The record came out in March 2000 and sold more than 1.5 million copies.",
  ar:"П.М.М.Л. لغز من الحروف الأولى: Прости́ Меня́, Моя́ Любо́вь، أي «سامحني يا حبّي». وهو أيضًا عنوان ألبوم زيمفيرا الثاني الذي صدر في مارس 2000 وبيع منه أكثر من مليون ونصف مليون نسخة."},
 {id:"tatu-sochi", k:"his", s:"dogonyat",
  en:"In February 2014 «Нас не дого́нят», a song about two girls in love, was heard at the opening of the Winter Olympics in Sochi. Less than a year before, Russia had banned “gay propaganda” among minors. Today the duo no longer sing their other big hit, «Я сошла́ с ума́», in Russian.",
  ar:"في فبراير 2014 صدحت «Нас не дого́нят»، وهي أغنية عن فتاتين عاشقتين، في افتتاح الألعاب الأولمبية الشتوية في سوتشي. وقبلها بأقل من عام كانت روسيا قد حظرت «الدعاية المثلية» بين القاصرين. واليوم لم يعد الثنائي يغنّي أغنيته الكبيرة الأخرى «Я сошла́ с ума́» بالروسية."},
 {id:"dusha-burns", k:"cul", w:"поко́й", s:"dusha",
  en:"This song from «Служе́бный рома́н» is over two hundred years old: a poem by the Scot Robert Burns. In Burns, the speaker already has a Somebody and would do anything for them. Samuil Marshak's Russian version is about waiting and searching, and that's why it suits two lonely people in an office.",
  ar:"هذه الأغنية من «Служе́бный рома́н» عمرها أكثر من مئتي عام: قصيدة للشاعر الاسكتلندي روبرت بيرنز. عند بيرنز للمتكلّم حبيب فعلًا، وهو مستعدّ لأي شيء من أجله. أما نسخة مارشاك الروسية فعن الانتظار والبحث، ولذلك تناسب شخصين وحيدين في مكتب."},
 {id:"nevesta-face", k:"cul", w:"неве́ста", s:"nevesta",
  en:"At first Glukoza was a cartoon: a girl with a big dog in an animated video, and nobody knew who was singing. People even guessed Zhanna Aguzarova. In 2003 a real person, Natalia Ionova, came out on stage on live TV and sang «Неве́ста».",
  ar:"كانت غلوكوزا في البداية رسومًا متحرّكة: فتاة مع كلب كبير في فيديو كليب، ولم يعرف أحد من يغنّي. حتى إن بعضهم خمّن أنها جانا أغوزاروفا. وفي عام 2003 ظهرت على المسرح في التلفزيون إنسانة حقيقية، ناتاليا إيونوفا، وغنّت «Неве́ста»."},
 {id:"nautilus-myth", k:"cul", s:"nautilus",
  en:"The song is so full of pain that fans invented a tragedy behind it: a girl who died in a fire while Butusov was in the army. None of it is true, and he never served. The words are by the poet Ilya Kormiltsev, who said he wrote the chorus in about fifteen minutes.",
  ar:"الأغنية مليئة بالألم حتى إن المعجبين اخترعوا لها مأساة: فتاة ماتت في حريق بينما كان بوتوسوف في الجيش. لا شيء من هذا صحيح، وهو لم يخدم في الجيش أصلًا. كتب الكلمات الشاعر إيليا كورميلتسيف، وقال إنه كتب اللازمة في نحو ربع ساعة."},
 {id:"new-year", k:"cul", w:"янва́рь дека́брь",
  en:"The big family holiday is New Year, not Christmas: a ёлка (tree), mandarins, оливье́ salad, and presents from Дед Моро́з and his granddaughter Снегу́рочка. Orthodox Christmas comes after, on 7 January. The Christmas tree was banned in the late 1920s and came back in 1935 as a New Year tree.",
  ar:"العيد العائلي الكبير هو رأس السنة لا الميلاد: ёлка (شجرة)، ويوسفي، وسلطة оливье́، وهدايا من Дед Моро́з وحفيدته Снегу́рочка. ويأتي عيد الميلاد الأرثوذكسي بعده في 7 يناير. مُنعت شجرة الميلاد في أواخر العشرينيات، ثم عادت عام 1935 شجرةً لرأس السنة."},
 {id:"midnight-wish", k:"cul", w:"год", s:"pyat-minut",
  en:"At midnight on 31 December the Kremlin clock strikes twelve. You write a wish on a scrap of paper, burn it, drop the ash into your glass and drink it before the last stroke.",
  ar:"عند منتصف ليلة 31 ديسمبر تدقّ ساعة الكرملين اثنتي عشرة دقة. تكتب⟦ين|⟧ أمنية على ورقة صغيرة، وتحرق⟦ين|⟧ها، وتُسقط⟦ين|⟧ الرماد في كأسك وتشرب⟦ين|⟧ه قبل الدقة الأخيرة."},
 {id:"nu-pogodi", k:"cul", p:"ya-form:imp",
  en:"«Ну, погоди́!», “Just you wait!”, is the Soviet Tom and Jerry: since 1969 a Wolf chases a Hare and yells «Ну, за́яц, погоди́!» as every plan fails. погоди́ is the telling-a-friend form. Millennials also had it as a handheld game: the Wolf catching eggs in a basket.",
  ar:"«Ну, погоди́!»، أي «انتظر فقط!»، هو «توم وجيري» السوفيتي: منذ 1969 يطارد ذئبٌ أرنبًا ويصرخ «Ну, за́яц, погоди́!» كلما فشلت خطّته. وпогоди́ صيغة الأمر للصديق. وكان لجيل الألفية أيضًا لعبة إلكترونية صغيرة منه: الذئب يلتقط البيض في سلّة."},
 {id:"birthday-song", k:"cul", w:"рожде́ния", r:"birthdays",
  en:"The Russian birthday song comes from a cartoon: Crocodile Gena plays the accordion and sings «К сожале́нию, день рожде́ния то́лько раз в году́», “Sadly, a birthday comes only once a year”. Beside him is Чебура́шка, a furry creature unknown to science, found in a crate of oranges, and later loved in Japan too.",
  ar:"أغنية عيد الميلاد الروسية جاءت من رسوم متحركة: التمساح غينا يعزف على الأكورديون ويغنّي «К сожале́нию, день рожде́ния то́лько раз в году́»، أي «للأسف، عيد الميلاد مرّة واحدة في السنة». وإلى جانبه Чебура́шка، كائن فروي لا يعرفه العلم، وُجد في صندوق برتقال، وأحبّه اليابانيون أيضًا."},
 {id:"netu", k:"cas", p:"u-menya:net",
  en:"In «Простоква́шино» (1978) a six-year-old boy called Дя́дя Фёдор moves to a village with a talking cat and dog. The postman Печкин refuses to hand over a parcel: «у вас докуме́нтов не́ту!», “you've got no papers!” (не́ту is a casual нет). Millennials still quote him at every bureaucrat.",
  ar:"في «Простоква́шино» (1978) ينتقل صبي في السادسة اسمه Дя́дя Фёдор إلى قرية مع قط وكلب يتكلّمان. ويرفض ساعي البريد Печкин تسليم طرد: «у вас докуме́нтов не́ту!»، أي «ليست عندكم أوراق!» (не́ту هي нет العامية). وما زال جيل الألفية يقتبسه أمام كل موظف بيروقراطي."},
 {id:"hedgehog", k:"how", w:"ку́бик",
  en:"Yuri Norstein's «Ёжик в тума́не» (1975), ten minutes of a little hedgehog lost in the fog, was voted the best animated film of all time by animators and critics in Tokyo in 2003. ёжик is ёж (hedgehog) + -ик, the same “little” as in ку́бик.",
  ar:"فيلم يوري نورشتاين «Ёжик в тума́не» (1975)، عشر دقائق عن قنفذ صغير تائه في الضباب، اختاره رسّامو الرسوم المتحركة والنقّاد في طوكيو عام 2003 أفضل فيلم رسوم متحركة في التاريخ. ёжик هو ёж (قنفذ) + -ик، «الصغير» نفسه في ку́бик."},
 {id:"winnie", k:"cul", w:"у́тро",
  en:"The Winnie-the-Pooh Russians quote is the Soviet one (1969), voiced by Yevgeny Leonov, not Disney's: «Кто хо́дит в го́сти по утра́м, тот поступа́ет му́дро», “whoever goes visiting in the morning is wise”.",
  ar:"ويني الدبدوب الذي يقتبسه الروس هو السوفيتي (1969) بصوت يفغيني ليونوف، لا ديزني: «Кто хо́дит в го́сти по утра́м, тот поступа́ет му́дро»، أي «من يزور الناس صباحًا فهو حكيم»."},
 {id:"leopold", k:"cul", w:"кот",
  en:"Кот Леопо́льд, a gentle cat bullied by two mice, ends every episode with «Ребя́та, дава́йте жить дру́жно!», “Guys, let's live in peace!” Russians still say it to stop any quarrel.",
  ar:"Кот Леопо́льд، قط لطيف يضايقه فأران، يختم كل حلقة بـ«Ребя́та, дава́йте жить дру́жно!»، أي «يا جماعة، لنعش بسلام!» وما زال الروس يقولونها لإنهاء أي خلاف."},
 {id:"cat-names", k:"cul", w:"ко́шка",
  en:"Almost every Russian has met a cat called Ба́рсик, Му́рка or Ва́ська. A favourite 1970s cartoon is «Котёнок по и́мени Гав», “A kitten named Woof”: по и́мени, as in Kino's «Звезда́ по и́мени Со́лнце».",
  ar:"كل روسي تقريبًا التقى قطًّا اسمه Ба́рсик أو Му́рка أو Ва́ська. ومن رسوم السبعينيات المحبوبة «Котёнок по и́мени Гав»، أي «قطيط اسمه هاو»: по и́мени كما في أغنية فرقة كينو «Звезда́ по и́мени Со́лнце»."},
 {id:"tetris", k:"his", w:"компью́тер",
  en:"Tetris was written in 1984 by Alexey Pajitnov on a Soviet computer at the Academy of Sciences in Moscow. The rights belonged to the state, and he earned nothing from it until 1996. Its Game Boy tune is the Russian folk song «Коробе́йники».",
  ar:"كتب أليكسي باجيتنوف لعبة «تتريس» عام 1984 على حاسوب سوفيتي في أكاديمية العلوم في موسكو. كانت الحقوق للدولة، فلم يكسب منها شيئًا حتى عام 1996. ولحنها على «غيم بوي» هو الأغنية الشعبية الروسية «Коробе́йники»."},
 {id:"dendy", k:"his", w:"игра́",
  en:"In the 1990s every child wanted a Де́нди: a cheap copy of the Japanese Famicom, sold with a little elephant on the box. Mario and the tank game Battle City were the playground currency.",
  ar:"في التسعينيات أراد كل طفل جهاز Де́нди: نسخة رخيصة من «فاميكوم» الياباني، على علبته فيل صغير. وكانت «ماريو» ولعبة الدبابات Battle City عملة الملعب."},
 {id:"first-sept", k:"cul", w:"шко́ла сентя́брь",
  en:"1 September is День зна́ний, Knowledge Day: children go to school in white shirts with huge bouquets, and a tall senior carries a first-grade girl on his shoulder while she rings the first bell of the year.",
  ar:"الأول من سبتمبر هو День зна́ний، يوم المعرفة: يذهب الأطفال إلى المدرسة بقمصان بيضاء وباقات زهور ضخمة، ويحمل طالب طويل من الصف الأخير تلميذة صغيرة من الصف الأول على كتفه بينما تقرع الجرس الأول في السنة."},
 {id:"dacha", k:"cul", w:"ба́бушка ле́то",
  en:"A millennial summer meant three months «у ба́бушки на да́че»: a wooden house, a vegetable patch, gooseberries, and a grandmother sure you'd lost weight. Millions of city families had a dacha plot.",
  ar:"كان صيف جيل الألفية يعني ثلاثة أشهر «у ба́бушки на да́че»، عند الجدّة في البيت الريفي: بيت خشبي، وحديقة خضار، وعنب الثعلب، وجدّة متأكدة أنك نحفت. ملايين العائلات في المدن كانت لديها قطعة أرض ريفية."},
 {id:"mama-ramu", k:"cul", w:"ма́ма",
  en:"The first sentence in the Soviet reading primer was «Ма́ма мы́ла ра́му», “Mum was washing the window frame”. Generations learned to read with it. Today it's a joke about who does the housework, and parodies flip it: «Па́па мыл ра́му».",
  ar:"أول جملة في كتاب القراءة السوفيتي كانت «Ма́ма мы́ла ра́му»، أي «كانت أمي تغسل إطار النافذة». تعلّمت أجيال القراءة بها. واليوم صارت نكتة عن مَن يقوم بأعمال البيت، والمحاكاة الساخرة تقلبها: «Па́па мыл ра́му»."},
 {id:"hottabych", k:"cul", w:"метро́",
  en:"Every Soviet child knew «Стари́к Хотта́быч» (1938): a Moscow boy finds an old vessel in the river and frees an Arab genie, Hassan Abdurrahman ibn Hottab, who grants wishes by tearing a hair from his beard and is terrified of the Moscow metro.",
  ar:"كل طفل سوفيتي عرف «Стари́к Хотта́быч» (1938): صبي من موسكو يُخرج من النهر إناءً قديمًا فيحرّر جنّيًا عربيًا اسمه حسن عبد الرحمن بن حطّاب، يحقّق الأمنيات بانتزاع شعرة من لحيته، ويرتعب من مترو موسكو."},
 {id:"tsoi-zhiv", k:"his", p:"no-is", s:"zvezda",
  en:"When the rock singer Viktor Tsoi died in 1990, fans wrote «Цой жив», “Tsoi is alive”, with no “is”, on a wall just off the Арба́т. They still keep the wall painted. Tsoi, whose father was Korean, wrote «Звезда́ по и́мени Со́лнце».",
  ar:"حين توفّي مغنّي الروك فيكتور تسوي عام 1990، كتب معجبوه «Цой жив»، أي «تسوي حيّ»، بلا «يكون»، على جدار قرب Арба́т. وما زالوا يعتنون بالجدار حتى اليوم. وتسوي، وكان أبوه كوريًا، هو كاتب «Звезда́ по и́мени Со́лнце»."},
 {id:"chaika", k:"his", p:"no-is",
  en:"In 1963 Valentina Tereshkova, a textile worker and parachutist, became the first woman in space. Her call sign was «Я — Ча́йка», “I am Seagull”: a whole sentence with no verb. (Decades later, in 2020, she proposed the amendment that let Putin stay in power.)",
  ar:"في عام 1963 أصبحت فالنتينا تيريشكوفا، عاملة النسيج والمظلّية، أول امرأة في الفضاء. كانت إشارتها اللاسلكية «Я — Ча́йка»، أي «أنا النورس»: جملة كاملة بلا فعل. (وبعد عقود، في 2020، اقترحت التعديل الذي سمح لبوتين بالبقاء في السلطة.)"},
 {id:"march-8", k:"his", w:"март же́нщина",
  en:"8 March is a public holiday: women and girls get flowers at home, at school and at work. It began as a strike of women textile workers in Petrograd in 1917, the strike that started the February Revolution.",
  ar:"الثامن من مارس عطلة رسمية: تتلقّى النساء والفتيات الزهور في البيت والمدرسة والعمل. بدأ بإضراب عاملات النسيج في بتروغراد عام 1917، الإضراب الذي أطلق ثورة فبراير."},
 {id:"wash", k:"how", p:"moy-tvoy",
  en:"мой also means “wash!” (from мыть). Chukovsky's washbasin monster Мойдоды́р is “Wash-till-holes”, and every Soviet child heard: «На́до, на́до умыва́ться по утра́м и вечера́м!»",
  ar:"мой تعني أيضًا «اغسل!» (من мыть). ووحش المغسلة عند تشوكوفسكي Мойдоды́р معناه «اغسل حتى الثقوب»، وكل طفل سوفيتي سمع: «На́до, на́до умыва́ться по утра́м и вечера́м!»، أي «يجب أن تغتسل صباحًا ومساءً!»"},
 {id:"white-sun", k:"cul", w:"со́лнце",
  en:"Before every launch, cosmonauts watch «Бе́лое со́лнце пусты́ни» (1970), a Soviet ‘Eastern’ set in the Central Asian desert. Its line «Восто́к — де́ло то́нкое», “the East is a delicate matter”, became a proverb.",
  ar:"قبل كل إطلاق يشاهد روّاد الفضاء فيلم «Бе́лое со́лнце пусты́ни» (1970)، فيلم «شرقي» سوفيتي تدور أحداثه في صحراء آسيا الوسطى. وعبارته «Восто́к — де́ло то́нкое»، أي «الشرق أمر دقيق»، صارت مثلًا."},
 {id:"alisa", k:"cul", w:"учени́ца",
  en:"In «Го́стья из бу́дущего» (1984) a schoolgirl from the year 2084, Али́са Селезнёва, lands in 1984 Moscow. She was the heroine of a generation of girls, and the film's song «Прекра́сное далёко» is still sung by school choirs.",
  ar:"في «Го́стья из бу́дущего» (1984) تصل تلميذة من عام 2084، Али́са Селезнёва، إلى موسكو عام 1984. كانت بطلة جيل كامل من الفتيات، وما زالت جوقات المدارس تغنّي أغنية الفيلم «Прекра́сное далёко»."},
 {id:"good-night", k:"cul", w:"ночь",
  en:"Since 1964, «Споко́йной но́чи, малыши́!» (Good night, little ones!) has aired every evening: the puppets Хрю́ша, a piglet, and Степа́шка, a bunny, chat with a host, there's one cartoon, and then it's time to sleep.",
  ar:"منذ 1964 يُعرض كل مساء برنامج «Споко́йной но́чи, малыши́!» (تصبحون على خير يا صغار): الدميتان Хрю́ша الخنزير الصغير وСтепа́шка الأرنب تتحدّثان مع المقدّم، ثم رسوم متحركة واحدة، ثم حان وقت النوم."},
 {id:"weekday-count", k:"par", w:"понеде́льник вто́рник четве́рг пя́тница",
  en:"Russian counts the weekdays from Monday: вто́рник comes from “second”, четве́рг from “fourth”, пя́тница from “fifth”. Arabic counts from Sunday the same way: الاثنين is “the second”, الخميس “the fifth”.",
  ar:"الروسية تعدّ أيام الأسبوع من الاثنين: вто́рник من «الثاني»، четве́рг من «الرابع»، пя́тница من «الخامس». والعربية تعدّ بالطريقة نفسها من الأحد: «الاثنين» هو الثاني، و«الخميس» هو الخامس."},
 {id:"sreda", k:"how", w:"среда́",
  en:"среда́ (Wednesday) is the “middle” of the week, related to середи́на (middle). The same word also means “environment”.",
  ar:"среда́ (الأربعاء) هي «وسط» الأسبوع، من середи́на (الوسط). والكلمة نفسها تعني أيضًا «البيئة»."},
 {id:"shabbat", k:"par", w:"суббо́та",
  en:"суббо́та and السبت share one ancestor: the Hebrew shabbat.",
  ar:"суббо́та و«السبت» من أصل واحد: كلمة «شبات» العبرية."},
 {id:"resurrection", k:"his", w:"воскресе́нье",
  en:"воскресе́нье (Sunday) literally means “resurrection”.",
  ar:"воскресе́нье (الأحد) تعني حرفيًا «القيامة»."},
 {id:"small-letters", k:"how", t:"months days",
  en:"Months and weekdays are written with a small letter in Russian: в ма́е, в понеде́льник.",
  ar:"تُكتب أسماء الشهور والأيام بحرف صغير في الروسية: в ма́е، в понеде́льник."},
 {id:"hand-arm", k:"par", w:"рука́ нога́",
  en:"рука́ is both hand and arm, and нога́ both leg and foot, just like يد and رِجل.",
  ar:"рука́ تعني اليد والذراع معًا، وнога́ الرِّجل والقدم، تمامًا مثل «يد» و«رِجل»."},
 {id:"coffee", k:"how", w:"ко́фе",
  en:"ко́фе was once ко́фий, a masculine word, so it stays masculine: мой ко́фе, горя́чий ко́фе. In casual speech many people say моё ко́фе, and dictionaries now accept it.",
  ar:"كانت ко́фе قديمًا ко́фий، وهي مذكّرة، فبقيت مذكّرة: мой ко́фе، горя́чий ко́фе. وفي الكلام العامّي يقول كثيرون моё ко́фе، والقواميس تقبلها اليوم."},
 {id:"health", k:"par", w:"здра́вствуйте",
  en:"здра́вствуйте comes from здра́вствовать, “to be healthy”: it wishes you good health, a cousin of السلام عليكم.",
  ar:"здра́вствуйте من здра́вствовать أي «أن تكون بصحة جيدة»: هي دعاء بالصحة، قريبة من «السلام عليكم»."},
 {id:"shchas", k:"cas", w:"здра́вствуйте сейча́с",
  en:"In speech здра́вствуйте often shrinks to здра́сьте, and сейча́с to щас. Both are normal, just casual.",
  ar:"في الكلام تُختصر здра́вствуйте غالبًا إلى здра́сьте، وсейча́с إلى щас. كلاهما طبيعي لكنه عامّي."},
 {id:"please", k:"how", w:"пожа́луйста",
  en:"пожа́луйста does double duty: “please” when you ask, “you're welcome” after спаси́бо.",
  ar:"пожа́луйста لها وظيفتان: «من فضلك» عند الطلب، و«عفوًا» بعد спаси́бо."},
 {id:"no-articles", k:"par", p:"no-is",
  en:"Russian has no articles: кни́га is “a book” and “the book”. Context does the job of ال.",
  ar:"لا أدوات تعريف في الروسية: кни́га تعني «كتاب» و«الكتاب». السياق يقوم بعمل «ال»."},
 {id:"na-ty", k:"par", p:"ty-vy", w:"ты вы",
  en:"ты vs вы is like a friend vs حضرتك. Russians sometimes ask “мо́жно на ты?” to switch to ты.",
  ar:"ты وвы مثل الصديق و«حضرتك». يسأل الروس أحيانًا «мо́жно на ты?» للانتقال إلى ты."},
 {id:"grandpa-old", k:"how", p:"moy-tvoy:adj", w:"па́па де́душка мужчи́на",
  en:"Men's words in -а still take masculine describing words: мой ста́рый де́душка, хоро́ший па́па.",
  ar:"الكلمات المذكّرة المنتهية بـ -а تأخذ صفات مذكّرة: мой ста́рый де́душка، хоро́ший па́па."},
 {id:"na-mostu", k:"how", p:"v-prep:tricky", w:"аэропо́рт мост",
  en:"в аэропорту́ and на мосту́ use a stressed -у́ instead of -е: a leftover of an old case. A handful of short words do it, so learn them as chunks.",
  ar:"в аэропорту́ وна мосту́ تستخدم -у́ المنبورة بدل -е: بقية من حالة إعرابية قديمة. عدد قليل من الكلمات القصيرة يفعل ذلك، فاحفظ⟦ي|⟧ها كما هي."},
 {id:"v-ukraine", k:"his", p:"v-prep", w:"Ки́ев Украи́на",
  en:"в Украи́не or на Украи́не? Countries take в (в Росси́и, в Еги́пте), while на often goes with regions, mountains and islands (на Кавка́зе, на Ки́пре). Older Russian said на Украи́не, and in 1993 independent Ukraine asked for в: a country, not a borderland. Today the little word shows a position: Ukrainians and independent Russian media say в, Russian officials and state media say на. Here we say в Украи́не.",
  ar:"в Украи́не أم на Украи́не؟ مع أسماء الدول تأتي в (в Росси́и، в Еги́пте)، أما на فتأتي كثيرًا مع المناطق والجبال والجزر (на Кавка́зе، на Ки́пре). كانت الروسية القديمة تقول на Украи́не، وفي عام 1993 طلبت أوكرانيا المستقلّة استعمال в: دولة، لا منطقة حدودية. واليوم تكشف هذه الكلمة الصغيرة موقف قائلها: الأوكرانيون ووسائل الإعلام الروسية المستقلّة يقولون в، والمسؤولون والإعلام الرسمي في روسيا يقولون на. ونحن هنا نقول в Украи́не."},
 {id:"na-places", k:"how", p:"v-prep", w:"ры́нок по́чта вокза́л ста́нция рабо́та у́лица",
  en:"на goes with places that were once open spaces or events: на ры́нке, на вокза́ле, на по́чте, на рабо́те. That's why it isn't в.",
  ar:"تأتي на مع أماكن كانت أصلًا مفتوحة أو مع الأحداث: на ры́нке، на вокза́ле، на по́чте، на рабо́те. لهذا لا نقول в."},
 {id:"est-est", k:"how", p:"u-menya", w:"ем",
  en:"есть means both “to eat” and “there is”: Я ем хлеб. У меня́ есть хлеб. The context always tells them apart.",
  ar:"есть تعني «يأكل» و«يوجد» معًا: Я ем хлеб. أنا آكل الخبز. У меня́ есть хлеб. عندي خبز. والسياق يفرّق بينهما دائمًا."},
 {id:"nrav", k:"how", p:"nravitsya",
  en:"нра́виться shares a root with нрав, “character”: something you like suits your nature.",
  ar:"нра́виться من جذر нрав أي «الطبع»: الشيء الذي يعجبك يوافق طبعك."},
 {id:"imet", k:"how", p:"u-menya",
  en:"Russian does have a verb for “to have”, име́ть, but in everyday speech it sounds formal. У меня́ есть is how people really talk.",
  ar:"في الروسية فعل «يملك» име́ть، لكنه رسمي في الكلام اليومي. У меня́ есть هو ما يقوله الناس فعلًا."},
 {id:"rouble", k:"his", w:"рубль",
  en:"рубль comes from руби́ть, “to chop”: silver bars were once chopped into pieces to pay.",
  ar:"рубль من руби́ть أي «يقطع»: كانت سبائك الفضة تُقطّع قطعًا للدفع."},
 {id:"evil-eye", k:"par", w:"глаз", t:"body",
  en:"The evil eye is сглаз, built on глаз, “eye”: the same idea as العين. To keep it away, people spit three times over the left shoulder, «тьфу-тьфу-тьфу», and knock on wood.",
  ar:"الحسد بالعين هو сглаз، من глаз أي «عين»: الفكرة نفسها في «أصابته عين». ولإبعاده يبصق الناس ثلاث مرات فوق الكتف الأيسر، «тьфу-тьфу-тьфу»، ويدقّون على الخشب."},
 {id:"red-square", k:"his", w:"краси́вый", t:"describe",
  en:"Кра́сная пло́щадь wasn't named for a colour. In old Russian кра́сный also meant “beautiful”, from the same root as краси́вый. Only later did it come to mean just “red”.",
  ar:"«الساحة الحمراء» Кра́сная пло́щадь لم تُسمَّ على اللون. في الروسية القديمة كانت кра́сный تعني «جميل» أيضًا، من جذر краси́вый نفسه، ثم صارت تعني «أحمر» فقط."},
 {id:"dengi", k:"his", w:"де́ньги", t:"shop",
  en:"де́ньги came from a Turkic word for a silver coin. Kazakhstan's money still has the same name: the tenge.",
  ar:"де́ньги جاءت من كلمة تركية قديمة تعني قطعة نقد فضية. وما زالت عملة كازاخستان تحمل الاسم نفسه: التنغي."},
 {id:"snowman", k:"how", p:"acc-masc",
  en:"In Russian grammar a snowman is alive: Я ви́жу снегови́ка. So are the chess queen (ферзя́) and the ace in a pack of cards (туза́). Whatever looks or acts like someone takes the living ending.",
  ar:"رجل الثلج «حيّ» في قواعد الروسية: Я ви́жу снегови́ка. وكذلك وزير الشطرنج (ферзя́) والآس في ورق اللعب (туза́). كل ما يشبه شخصًا أو يتصرّف مثله يأخذ نهاية الأحياء."},
 {id:"him-whom", k:"par", p:"acc-masc:pron",
  en:"English still has object forms, but only in little words: I and me, he and him, who and whom. Russian kept them for every living “he”: брат, but Я ви́жу бра́та.",
  ar:"ما زال للمفعول به أثر في الإنجليزية، لكن في الضمائر فقط: I وme، وhe وhim. أمّا الروسية فتغيّر الاسم المذكّر الحيّ نفسه: брат، لكن Я ви́жу бра́та، كما تقول العربية «أخوك» و«أرى أخاك»."},
 {id:"free-order", k:"how", p:"acc-fem",
  en:"The ending -у says who is loved, so the words may move: Ба́бушка лю́бит ма́му and Ма́му лю́бит ба́бушка both mean “Grandma loves Mum”. Arabic can do it too: أحبَّتْ أمَّها البنتُ.",
  ar:"النهاية -у تقول من هو المحبوب، لذلك يمكن أن تتبدّل أماكن الكلمات: Ба́бушка лю́бит ма́му وМа́му лю́бит ба́бушка معناهما واحد: «الجدّة تحب الأم». والعربية تفعل ذلك بالحركات: «يحبُّ الأمَّ الجدُّ»."},
 {id:"sorok", k:"his", p:"numbers", t:"numbers",
  en:"Twenty is два́дцать and thirty is три́дцать, but forty is со́рок. It was probably a bundle of forty sable furs, enough for one coat, which merchants counted as a unit.",
  ar:"عشرون два́дцать وثلاثون три́дцать، لكن أربعين со́рок. يُرجَّح أنها كانت حزمة من أربعين فرو سمّور تكفي لمعطف واحد، وكان التجار يعدّون بها."},
 {id:"da-net", k:"cas", p:"chunks",
  en:"«Да нет, наве́рное» is, word for word, “yes no probably”. It means “no, I don't think so”, and people really say it every day.",
  ar:"«Да нет, наве́рное» تعني حرفيًا «نعم لا ربما». والمقصود «لا، لا أظن»، ويقولها الناس فعلًا كل يوم."},
 {id:"ni-puha", k:"cul", p:"chunks",
  en:"Before an exam Russians wish each other «Ни пу́ха ни пера́!», “neither down nor feather”, an old hunters' wish said backwards so as not to scare off luck. The right answer isn't “thank you” but «К чёрту!», “to the devil!”.",
  ar:"قبل الامتحان يتمنّى الروس لبعضهم «Ни пу́ха ни пера́!» أي «لا زغب ولا ريش»، وهي أمنية صيّادين قديمة تُقال بالعكس حتى لا يهرب الحظ. والردّ ليس «شكرًا» بل «К чёрту!» أي «إلى الشيطان!»."},
 {id:"militsiya", k:"his", p:"tion",
  en:"Until 2011 the Russian police were called мили́ция, a name from the 1917 revolution. On 1 March 2011 they became поли́ция. One -ция took over from another.",
  ar:"حتى عام 2011 كان اسم الشرطة الروسية мили́ция، وهو اسم من ثورة 1917. وفي 1 مارس 2011 صارت поли́ция. كلمة -ция حلّت محلّ أخرى."},
 {id:"pofigizm", k:"cas", p:"ism-ist",
  en:"Russians make their own -изм words for fun. По́фиг is slang for “I couldn't care less”, so пофиги́зм is couldn't-care-less-ism, and a person like that is a пофиги́стка or a пофиги́ст.",
  ar:"يصنع الروس كلمات -изм خاصة بهم للمزاح. по́фиг بالعامية «لا يهمّني»، فصارت пофиги́зм «مذهب اللامبالاة»، وصاحبته пофиги́стка وصاحبه пофиги́ст."},
 {id:"photo-stress", k:"how", p:"logy", w:"фотогра́фия",
  en:"English moves the stress around: PHOtograph, phoTOGraphy, photoGRAPHic. Russian -гра́фия never moves: фотогра́фия, биогра́фия, геогра́фия.",
  ar:"الإنجليزية تنقل النبر من مكان إلى آخر: PHOtograph ثم phoTOGraphy. أمّا -гра́фия الروسية فنبرها ثابت: фотогра́фия، биогра́фия، геогра́фия."},
 {id:"medved", k:"his", p:"roots", w:"медве́дь",
  en:"медве́дь, the bear, is “honey-eater”: мёд (honey) + the eating root of еда́. People were probably afraid to say the bear's real name, and it has been forgotten.",
  ar:"медве́дь أي الدبّ معناها «آكل العسل»: мёд عسل + جذر الأكل في еда́. يُرجَّح أن الناس كانوا يخافون ذكر اسم الدبّ الحقيقي، حتى نُسي."},
 {id:"nedelya", k:"his", p:"roots", w:"неде́ля",
  en:"неде́ля, “week”, once meant Sunday: the day of не де́лать, not doing. That's why Monday is понеде́льник, the day after it.",
  ar:"неде́ля أي «أسبوع» كانت تعني يوم الأحد: يوم не де́лать أي «عدم العمل». لذلك اسم الاثنين понеде́льник: اليوم الذي بعده."},
 {id:"sputnik", k:"his", p:"doer",
  en:"спу́тник is с (with) + путь (road) + -ник: someone who shares your road. A fellow traveller first, then a moon, and in 1957 the first satellite, the Earth's travelling companion.",
  ar:"спу́тник هي с (مع) + путь (طريق) + -ник: من يشاركك الطريق. كانت تعني رفيق السفر، ثم القمر التابع، وفي 1957 أول قمر صناعي: رفيق الأرض في رحلتها."},
 {id:"yo", k:"his", p:"stress",
  en:"The letter ё is always the stressed one. Princess Yekaterina Dashkova, head of the Russian Academy, proposed it in 1783, and it has a monument in Ulyanovsk. Most books still print a plain е.",
  ar:"الحرف ё هو المنبور دائمًا. اقترحته عام 1783 الأميرة يكاترينا داشكوفا، رئيسة الأكاديمية الروسية، وله نصب في مدينة أوليانوفسك. ومعظم الكتب ما زالت تطبع е بلا نقطتين."},
 {id:"cccp", k:"his", p:"lookalike",
  en:"The CCCP on old hockey shirts and rockets isn't “see-see-see-pee”. It's СССР, read “es-es-es-er”: the Russian for USSR.",
  ar:"الحروف CCCP على قمصان الهوكي القديمة والصواريخ ليست لاتينية. إنها СССР وتُقرأ «إس إس إس إر»: الاتحاد السوفييتي بالروسية."},
 {id:"tsiya", k:"his", p:"tion",
  en:"Most -ция words reached Russian through Polish and German centuries ago, which is why they end in -ция, close to Polish -cja and Latin -tio.",
  ar:"وصلت معظم كلمات -ция إلى الروسية عبر البولندية والألمانية قبل قرون، لذلك تنتهي بـ -ция، قريبة من البولندية -cja واللاتينية -tio."},
 {id:"ist-stress", k:"how", p:"ism-ist", w:"журнали́ст тури́ст",
  en:"English stresses JOURnalist and TOURist; Russian always stresses the -и́ст: журнали́ст, тури́ст.",
  ar:"الإنجليزية تنبر أول الكلمة، أما الروسية فتنبر -и́ст دائمًا: журнали́ст، тури́ст."},
 {id:"ika", k:"how", p:"logy", w:"эконо́мика поли́тика",
  en:"-ика words are all feminine, so describing words take -ая: э́та поли́тика, но́вая эконо́мика.",
  ar:"كلمات -ика كلها مؤنثة: э́та поли́тика، но́вая эконо́мика."},
 {id:"obed", k:"how", p:"roots", w:"обе́д еда́",
  en:"обе́д is об- + е(д): the same eating root as еда́ and ем. The verb обе́дать means “to have lunch”.",
  ar:"обе́д هي об- + е(д): جذر الأكل نفسه في еда́ وем. والفعل обе́дать يعني «يتغدّى»."},
 {id:"peshehod", k:"how", p:"hod", w:"пешко́м",
  en:"пешехо́д is two roots: пеш- (on foot) + ход (going), “one who goes on foot”.",
  ar:"пешехо́д جذران: пеш- (على القدمين) + ход (المشي)، أي «من يمشي على قدميه»."},
 {id:"teacher", k:"cas", p:"doer", w:"учи́тельница учи́тель",
  en:"A woman teacher is учи́тель in formal speech and учи́тельница in everyday talk.",
  ar:"المعلّمة تُسمّى учи́тель في الكلام الرسمي وучи́тельница في الكلام اليومي."},
 {id:"zamok", k:"how", p:"stress",
  en:"Stress alone can change the word: за́мок is a castle, замо́к is a lock.",
  ar:"النبر وحده قد يغيّر الكلمة: за́мок قلعة، وзамо́к قفل."},
 {id:"cyrillic", k:"his", p:"lookalike",
  en:"Cyrillic grew out of the Greek alphabet in the 9th–10th centuries, named after Saint Cyril. Greek is also where Latin letters come from, which is why so many letters look familiar.",
  ar:"نشأت الأبجدية الكيريلية من الأبجدية اليونانية في القرنين التاسع والعاشر، وسُمّيت باسم القديس كيريل. ومن اليونانية جاءت الحروف اللاتينية أيضًا، لذلك تبدو حروف كثيرة مألوفة."},
/* playing Monopoly */
 {id:"schyot", k:"par", w:"счёт",
  en:"счёт comes from счита́ть, “to count”: the score, the bill in a café and a bank account are all one word. Arabic does the same with حساب, from حسب “to count”.",
  ar:"счёт من счита́ть أي «يعدّ»: النتيجة والحساب في المقهى والحساب في البنك كلها كلمة واحدة. والعربية تفعل الشيء نفسه بكلمة «حساب» من «حسب»."},
 {id:"hod", k:"how", p:"hod", w:"ход ходи́",
  en:"ход is the root ход, “going”, on its own. In a game it's your move: Твой ход! is دورك!, or English “your go”. The same root gives вход and вы́ход.",
  ar:"ход هو الجذر ход («المشي») وحده. في اللعب هو دورك: Твой ход! أي «دورك!». ومن الجذر نفسه вход (مدخل) وвы́ход (مخرج)."},
 {id:"bank", k:"par", w:"банк",
  en:"банк, بنك and bank are one word: Italian banco, the bench where money-changers sat.",
  ar:"банк و«بنك» وbank كلمة واحدة: من الإيطالية banco، أي المقعد الذي كان يجلس عليه الصرّافون."},
 {id:"dice", k:"how", w:"ку́бик ко́сти",
  en:"ку́бик is a “little cube” (куб + -ик). Dice are also called ко́сти, “bones”: the first dice were made of bone.",
  ar:"ку́бик تعني «مكعّب صغير» (куб + -ик). ويُسمّى النرد أيضًا ко́сти أي «عظام»، لأن أول أحجار النرد صُنعت من العظم."},
/* proverbs with Arabic twins */
 {id:"silver", k:"par", p:"no-is",
  en:"Сло́во — серебро́, молча́ние — зо́лото: “speech is silver, silence is gold”. Not a single verb, and word for word the Arabic إذا كان الكلام من فضة فالسكوت من ذهب.",
  ar:"Сло́во — серебро́, молча́ние — зо́лото: «الكلام فضة والسكوت ذهب». بلا فعل واحد، وهو حرفيًا المثل العربي «إذا كان الكلام من فضة فالسكوت من ذهب»."},
 {id:"friend", k:"par", w:"друг",
  en:"A proverb: Друг познаётся в беде́, “a friend is known in trouble”. The twin of الصديق وقت الضيق.",
  ar:"مثل روسي: Друг познаётся в беде́، أي «الصديق يُعرف في الشدّة». وهو توأم «الصديق وقت الضيق»."},
 {id:"slowly", k:"par", w:"е́ду",
  en:"Ти́ше е́дешь — да́льше бу́дешь: “the quieter you go, the further you'll get”. Arabic says في التأني السلامة وفي العجلة الندامة.",
  ar:"Ти́ше е́дешь — да́льше бу́дешь: «كلما سرت أهدأ وصلت أبعد». وبالعربية: «في التأني السلامة وفي العجلة الندامة»."},
 {id:"field", k:"par", w:"оди́н",
  en:"Оди́н в по́ле не во́ин: “one person in a field is no army”, nobody manages alone. Arabic says يد واحدة لا تصفق.",
  ar:"Оди́н в по́ле не во́ин: «واحد في الحقل ليس جيشًا»، أي لا ينجح المرء وحده. وبالعربية: «يد واحدة لا تصفق»."},
 {id:"apple", k:"par", w:"я́блоко",
  en:"Я́блоко от я́блони недалеко́ па́дает: “the apple doesn't fall far from the apple tree”. Arabic says ابن الوز عوام: the gosling swims.",
  ar:"Я́блоко от я́блони недалеко́ па́дает: «التفاحة لا تسقط بعيدًا عن شجرتها». وبالعربية: «ابن الوز عوام»."},
 {id:"fish", k:"par", w:"ры́ба",
  en:"Без труда́ не вы́ловишь и ры́бку из пруда́: “without effort you won't even pull a little fish out of the pond”. Arabic says من جد وجد.",
  ar:"Без труда́ не вы́ловишь и ры́бку из пруда́: «بلا تعب لا تُصطاد حتى سمكة صغيرة من البركة». وبالعربية: «من جدّ وجد»."},
 {id:"home-better", k:"cul", w:"лу́чше",
  en:"В гостя́х хорошо́, а до́ма лу́чше: “it's nice to be a guest, but home is better”, like English “East or West, home is best”.",
  ar:"В гостя́х хорошо́, а до́ма лу́чше: «عند الضيوف جميل، لكن في البيت أجمل»."},
 {id:"hundred", k:"cul", p:"numbers", w:"сто",
  en:"Не име́й сто рубле́й, а име́й сто друзе́й: “don't have a hundred roubles, have a hundred friends”. Notice рубле́й and друзе́й: from five up, the counted word takes its “many of” form.",
  ar:"Не име́й сто рубле́й, а име́й сто друзе́й: «لا تملك مئة روبل، بل املك مئة صديق». لاحظ⟦ي|⟧ рубле́й وдрузе́й: من الخمسة فما فوق يأخذ المعدود صيغة «الكثير من»."},
 {id:"bread", k:"par", w:"хлеб",
  en:"Хлеб — всему́ голова́: “bread is the head of everything”. In Egyptian Arabic bread is simply عيش, “life”.",
  ar:"Хлеб — всему́ голова́: «الخبز رأس كل شيء». وفي العامية المصرية يُسمّى الخبز ببساطة «عيش»، أي الحياة."}
],

/* ============ songs ============
   A song (or a poem, kind:"poem") page: the official video if any, short notes, and small lessons built from its words.
   Lyrics are NOT in the app (copyright): the learner pastes them on the song page and they stay on that phone.
   lessons[].words / phrases: Russian exactly as in words / phrases above. Song-only words use the topic "songs",
   with an optional 6th field naming the topic they belong to (["кры́ша",…,"songs","","home"]), so they show there too;
   which is not on the path; once learned in a song, a word counts as known everywhere (path, practice, readings).
   Phrases are drilled only after their principle cards are done on the path, like everywhere else.
   notes and lesson bodies: {…} marks Russian, <ar>…</ar> marks Arabic, as in principles. */
/* Everything in Culture, from easiest to hardest, judged on the whole text, not just the chorus. The path follows the same
   order: its "s:" steps are these lessons, each after the cards its sentences need (tools/check.mjs checks both). */
songs: [
/* films (kind:"film") have no text to paste, and their page always shows all their facts */
{id:"serdyuchka", ru:"Всё бу́дет хорошо́", by:"Ве́рка Сердю́чка", en:"Everything will be fine", ar:"كلّ شيء سيكون بخير", year:2003,
 ps:["chunks","no-is"],
 notes:[
  {id:"before", en:"Before you listen", ar:"قبل أن تستمع",
   body:{en:`<p>You already know the whole chorus: {хорошо́}, {всё бу́дет хорошо́}, and then {я э́то зна́ю}, I know it. It comes back so many times that you'll be singing on the first listen.</p>
<p>The verses are fast and silly. Let them go by, and dance.</p>`,
         ar:`<p>اللازمة كلها ⟦تعرفينها|تعرفها⟧ تقريبًا: {хорошо́} ثم {всё бу́дет хорошо́} ثم {я э́то зна́ю}، أعرف ذلك. وهي تتكرّر كثيرًا حتى إنك ست⟦غنّينها|غنّيها⟧ من أول مرة.</p>
<p>المقاطع سريعة ومرحة. ⟦دعيها|دعها⟧ تمرّ، و⟦ارقصي|ارقص⟧.</p>`}},
  {id:"who", en:"Who is Verka", ar:"من هي فيركا",
   body:{en:`<p>Verka is a Ukrainian star in drag: a big, loud, generous woman played by Andriy Danylko. Everyone who grew up in the 2000s from Kyiv to Vladivostok has danced to her at somebody's wedding.</p>`,
         ar:`<p>فيركا نجمة أوكرانية يؤدّي دورها رجل بأزياء نسائية، أندريه دانيلكو: امرأة ضخمة الحضور، عالية الصوت، كريمة القلب. كل من كبر في العقد الأول من الألفية، من كييف إلى فلاديفوستوك، رقص على أغانيها في عرس ما.</p>`}}
 ],
 lessons:[
  {en:"Everything will be fine", ar:"كلّ شيء سيكون بخير",
   body:{en:`<ul><li>{Всё бу́дет хорошо́!} = Everything will be fine! {бу́дет} is “will be”. Learn the line whole: Russians say it to comfort each other.</li>
<li>{Есть наде́жда.} = There is hope.</li>
<li>{певи́ца} is a singer, {принце́сса} a princess. Both turn up in the song.</li></ul>`,
         ar:`<ul><li>{Всё бу́дет хорошо́!} = كلّ شيء سيكون بخير! و{бу́дет} تعني «سيكون». احفظ⟦ي|⟧ الجملة كاملة: بها يواسي الروس بعضهم بعضًا.</li>
<li>{Есть наде́жда.} = هناك أمل.</li>
<li>{певи́ца} مغنّية، و{принце́сса} أميرة. وكلتاهما في الأغنية.</li></ul>`},
   words:["всё","бу́дет","хорошо́","со́лнце","наде́жда","певи́ца","принце́сса"],
   phrases:["Всё бу́дет хорошо́!","Я э́то зна́ю.","Есть наде́жда.","Она́ певи́ца, а не принце́сса."]}
 ]},
{id:"solntse", ru:"Пусть всегда́ бу́дет со́лнце", by:"Тама́ра Миансаро́ва", en:"May there always be sunshine", ar:"لتكن الشمس دائمًا", year:1962,
 video:"paxlqGUxffw",
 ps:["no-is","chunks"],
 notes:[
  {id:"before", en:"Before you listen", ar:"قبل أن تستمع",
   body:{en:`<p>The easiest song in Russian. The chorus is four wishes: {со́лнце} (the sun), {не́бо} (the sky), {ма́ма} (mum) and {я} (me), each after the same words, {пусть всегда́ бу́дет}: may there always be.</p>
<p>On the first listen, catch the four words. By the second, you'll be singing along.</p>`,
         ar:`<p>أسهل أغنية بالروسية. اللازمة أربع أمنيات: {со́лнце} (الشمس)، {не́бо} (السماء)، {ма́ма} (الأم) و{я} (أنا)، وكل واحدة بعد الكلمات نفسها {пусть всегда́ бу́дет}: ليكن دائمًا.</p>
<p>في الاستماع الأول التقط⟦ي|⟧ الكلمات الأربع. وفي الثاني ستغنّ⟦ين|ي⟧ معها.</p>`}},
  {id:"story", en:"A four-year-old wrote the chorus", ar:"طفل في الرابعة كتب اللازمة",
   body:{en:`<p>In 1928 a four-year-old boy in Moscow made up a little rhyme of four wishes. The children's poet Korney Chukovsky put it in his book about how children talk, «От двух до пяти́» (From two to five). Decades later the poet Lev Oshanin saw it on a poster and built a song around it, with music by Arkady Ostrovsky.</p>
<p>Tamara Miansarova made it famous in 1962–63. It is a Soviet children's song against war, and it still sounds like the wish older Russians often say: «лишь бы не́ было войны́», “as long as there's no war”.</p>`,
         ar:`<p>في عام 1928 ألّف طفل في الرابعة من عمره في موسكو أبياتًا صغيرة من أربع أمنيات. وضعها شاعر الأطفال كورني تشوكوفسكي في كتابه عن كلام الأطفال «От двух до пяти́» (من سنتين إلى خمس). وبعد عقود رآها الشاعر ليف أوشانين على ملصق فبنى حولها أغنية، ولحّنها أركادي أوستروفسكي.</p>
<p>جعلتها تمارا ميانساروفا مشهورة في 1962–1963. إنها أغنية أطفال سوفيتية ضد الحرب، وما زالت تشبه الأمنية التي يردّدها كبار السنّ في روسيا: «лишь бы не́ было войны́»، أي «المهم ألّا تكون حرب».</p>`}}
 ],
 lessons:[
  {en:"Four wishes", ar:"أربع أمنيات",
   body:{en:`<ul><li>{пусть} = let, may: it turns a sentence into a wish. {Пусть бу́дет мир!} = Let there be peace!</li>
<li>{бу́дет} = will be. Learn {пусть бу́дет} whole.</li>
<li>{всегда́} = always: {Ма́ма всегда́ до́ма.}</li>
<li>{мир} means both peace and the world.</li></ul>`,
         ar:`<ul><li>{пусть} = لِيَكُن، عسى: تجعل الجملة أمنية. {Пусть бу́дет мир!} = ليكن السلام!</li>
<li>{бу́дет} = سيكون. احفظ⟦ي|⟧ {пусть бу́дет} كاملة.</li>
<li>{всегда́} = دائمًا: {Ма́ма всегда́ до́ма.} أمي دائمًا في البيت.</li>
<li>{мир} تعني السلام والعالم معًا.</li></ul>`},
   bridge:{en:`{пусть} works like the Arabic <ar>لِـ</ar> of wishing: <ar>لِتَكُنِ الشمسُ دائمًا</ar>. Both put the wish at the front.`,
           ar:`{пусть} تعمل مثل لام الأمر في العربية: <ar>لِتَكُنِ الشمسُ دائمًا</ar>. وكلتاهما تضع الأمنية في أول الجملة.`},
   words:["пусть","бу́дет","всегда́","со́лнце","не́бо","ма́ма","мир"],
   phrases:["Пусть всегда́ бу́дет со́лнце!","Пусть бу́дет мир!","Ма́ма всегда́ до́ма."]}
 ]},
{id:"lozhka", kind:"poem", ru:"Э́то — ло́жка", by:"Де́тский сти́шок", en:"This is a spoon", ar:"هذه ملعقة",
 ps:["no-is","v-prep"],
 notes:[
  {id:"before", en:"Before you read", ar:"قبل أن تقرأ",
   body:{en:`<p>A tiny rhyme for feeding small children. It names what is on the table, one thing at a time: a spoon, a cup, and the porridge in the cup.</p>
<p>Say it aloud and point at each thing as you name it.</p>`,
         ar:`<p>أنشودة صغيرة تُقال عند إطعام الأطفال. تسمّي ما على المائدة شيئًا فشيئًا: ملعقة، وفنجان، والعصيدة في الفنجان.</p>
<p>⟦قوليها|قلها⟧ بصوت عالٍ و⟦أشيري|أشر⟧ إلى كل شيء وأنت ⟦تسمّينه|تسمّيه⟧.</p>`}}
 ],
 lessons:[
  {en:"On the table", ar:"على المائدة",
   body:{en:`<ul><li>{э́то} + a thing = this is…: {Э́то ло́жка.} No “is”, no “a”.</li>
<li>{ча́шка → в ча́шке} = in the cup: the {-а} turns into {-е}.</li>
<li>{ка́ша} is porridge, a daily food. {ка́шка} is the same word said fondly, to a child.</li>
<li>{гре́чневая ка́ша} = buckwheat porridge, a Russian favourite.</li></ul>`,
         ar:`<ul><li>{э́то} + شيء = هذا / هذه: {Э́то ло́жка.} هذه ملعقة. بلا فعل «يكون»، كالجملة الاسمية.</li>
<li>{ча́шка → в ча́шке} = في الفنجان: تتحوّل {-а} إلى {-е}.</li>
<li>{ка́ша} عصيدة، طعام يومي. و{ка́шка} هي الكلمة نفسها بلطف، عند مخاطبة طفل.</li>
<li>{гре́чневая ка́ша} = عصيدة الحنطة السوداء، من الأكلات المحبوبة عند الروس.</li></ul>`},
   words:["э́то","ло́жка","ча́шка","ка́ша","ка́шка","гре́чневая"],
   phrases:["Э́то ло́жка, а э́то ча́шка.","В ча́шке гре́чневая ка́шка."]}
 ]},
{id:"yozhik", kind:"film", ru:"Ёжик в тума́не", by:"Ю́рий Норште́йн", en:"Hedgehog in the Fog", ar:"القنفذ في الضباب", year:1975,
 ps:["v-prep","no-is","ya-form"],
 notes:[
  {id:"before", en:"Before you watch", ar:"قبل المشاهدة",
   body:{en:`<p>A cartoon of about ten minutes, and the gentlest Russian on film. Every evening {Ёжик} goes to see his friend {Медвежо́нок}. They drink tea from a samovar and count the stars. Tonight he carries raspberry jam in a little bundle, and on the way he sees a white horse in the fog. He goes in to see what it's like there.</p>
<p>Few words, long silences. Watch it in the evening, with the lights off.</p>`,
         ar:`<p>فيلم رسوم متحرّكة مدّته نحو عشر دقائق، وفيه ألطف روسية على الشاشة. كل مساء يذهب {Ёжик} إلى صديقه {Медвежо́нок}، فيشربان الشاي من السماور ويعدّان النجوم. والليلة يحمل مربّى التوت في صُرّة صغيرة، وفي الطريق يرى حصانًا أبيض في الضباب، فيدخل ليعرف كيف الحال هناك.</p>
<p>كلمات قليلة وصمت طويل. ⟦شاهديه|شاهده⟧ في المساء، والأنوار مطفأة.</p>`}},
  {id:"listen", en:"Catch these by ear", ar:"⟦التقطيها|التقطها⟧ بالسمع",
   body:{en:`<p>{ёжик}, {медвежо́нок}, {ло́шадь}, {тума́н}, {звёзды}. And a small sentence said very calmly: {Я в реке́.}</p>`,
         ar:`<p>{ёжик} و{медвежо́нок} و{ло́шадь} و{тума́н} و{звёзды}. وجملة صغيرة تُقال بهدوء شديد: {Я в реке́.}</p>`}}
 ],
 lessons:[
  {en:"Into the fog", ar:"إلى الضباب",
   body:{en:`<ul><li>{ёжик} is a little {ёж}, a hedgehog. {медвежо́нок} is a little {медве́дь}, a bear.</li>
<li>{тума́н} is fog: {в тума́не}, in the fog.</li>
<li>{идти́ в го́сти} = to go and visit someone. Learn it whole.</li></ul>`,
         ar:`<ul><li>{ёжик} تصغير {ёж}، القنفذ. و{медвежо́нок} صغير {медве́дь}، الدبّ.</li>
<li>{тума́н} الضباب، و{в тума́не} في الضباب.</li>
<li>{идти́ в го́сти} = أن يذهب في زيارة. احفظ⟦ي|⟧ها كاملة.</li></ul>`},
   words:["ёжик","медвежо́нок","тума́н","ло́шадь","бе́лый","река́"],
   phrases:["Ёжик идёт в го́сти.","Ло́шадь в тума́не.","Я в реке́."]},
  {en:"Tea, jam and stars", ar:"شاي ومربّى ونجوم",
   body:{en:`<ul><li>{варе́нье} is jam with whole berries, eaten with a spoon beside the tea.</li>
<li>{соба́ка} is a dog. Every {соба́ка} is “she” in Russian, whatever its name.</li>
<li>{Мы счита́ем звёзды.} = We're counting the stars.</li></ul>`,
         ar:`<ul><li>{варе́нье} مربّى بحبّات التوت الكاملة، يؤكل بالملعقة مع الشاي.</li>
<li>{соба́ка} كلب، وهي كلمة مؤنّثة بالروسية مهما كان اسمه.</li>
<li>{Мы счита́ем звёзды.} = نعدّ النجوم.</li></ul>`},
   words:["звезда́","варе́нье","чай","соба́ка","друг","ночь"],
   phrases:["Ёжик и медвежо́нок пьют чай.","Мы счита́ем звёзды.","Соба́ка — то́же друг."]}
 ]},
{id:"kofevino", ru:"Кофеви́но", by:"Земфи́ра", en:"Coffee-wine", ar:"قهوة-نبيذ", year:2013,
 video:"YYGFmctvy0o",
 ps:["nravitsya","acc-masc:pron","ya-form","chunks"],
 notes:[
  {id:"before", en:"Before you listen", ar:"قبل أن تستمع",
   body:{en:`<p>From the same 2013 album as «Жить в твое́й голове́». The chorus is almost only two words, {ко́фе} and {вино́}, over and over, so this is the easiest song to start with.</p>
<p>It's about not being able to choose and wanting to be let go, while still caring what one person thinks. On the first listen, just count how many times you hear {ко́фе} and {вино́}.</p>`,
         ar:`<p>من ألبوم 2013 نفسه الذي فيه «Жить в твое́й голове́». اللازمة تكاد تكون كلمتين فقط، {ко́фе} و{вино́}، تتكرّران مرة بعد مرة، لذلك هذه أسهل أغنية للبداية.</p>
<p>الأغنية عن العجز عن الاختيار والرغبة في التحرّر، مع الاهتمام برأي شخص واحد. في الاستماع الأول ⟦عُدّي|عُدّ⟧ فقط كم مرة تسمع⟦ين|⟧ {ко́фе} و{вино́}.</p>`}},
  {id:"who", en:"Who is Zemfira", ar:"من هي زيمفيرا",
   body:{en:`<p>Zemfira Ramazanova comes from Ufa and broke through in the late 1990s. She writes, arranges and produces her own music, and she is one of the most influential voices in Russian-language rock.</p>`,
         ar:`<p>زيمفيرا رامازانوفا من مدينة أوفا، واشتهرت في أواخر التسعينيات. تكتب موسيقاها وتوزّعها وتنتجها بنفسها، وهي من أكثر الأصوات تأثيرًا في موسيقى الروك باللغة الروسية.</p>`}},
  {id:"kino", en:"«Кино́» in the song", ar:"«Кино́» في الأغنية",
   body:{en:`<p>{кино́} means the movies, but the song also names «Кино́», the band of Viktor Tsoi, the biggest name in Soviet rock of the 1980s. Coffee, wine and Kino: a whole mood in three words.</p>`,
         ar:`<p>{кино́} تعني السينما، لكن الأغنية تذكر أيضًا «Кино́»، فرقة فيكتور تسوي، أشهر اسم في الروك السوفيتي في الثمانينيات. قهوة ونبيذ و«كينو»: مزاج كامل في ثلاث كلمات.</p>`}}
 ],
 lessons:[
  {en:"Coffee, wine, the movies", ar:"القهوة والنبيذ والسينما",
   body:{en:`<p>Most words here you can almost guess:</p>
<ul><li>{ко́фе} came to Russian through Dutch and Turkish from Arabic <ar>قهوة</ar>. It's a “he” word: {мой ко́фе}.</li>
<li>{вино́}, {кино́}, {окно́}: words ending in {-о} are “it” words.</li>
<li>{и́ли} = or: {Ко́фе и́ли вино́?} A question needs only a rising voice.</li>
<li>{темно́} = it's dark, like {хо́лодно}, it's cold. {Ве́чером темно́.}</li></ul>`,
         ar:`<p>معظم الكلمات هنا تكاد⟦ين|⟧ تخمّن⟦ين|⟧ها:</p>
<ul><li>{ко́фе} دخلت الروسية عبر الهولندية والتركية من العربية <ar>قهوة</ar>. وهي مذكّرة: {мой ко́фе}.</li>
<li>{вино́}، {кино́}، {окно́}: الكلمات المنتهية بـ {-о} محايدة.</li>
<li>{и́ли} = أو / أم: {Ко́фе и́ли вино́?} قهوة أم نبيذ؟ السؤال يحتاج فقط إلى رفع الصوت.</li>
<li>{темно́} = الجو مظلم، مثل {хо́лодно} الجو بارد. {Ве́чером темно́.} المساء مظلم.</li></ul>`},
   words:["ко́фе","вино́","кино́","и́ли","окно́","темно́","о́чень"],
   phrases:["Ко́фе и́ли вино́?","Я хочу́ ко́фе.","Я люблю́ кино́.","Ве́чером темно́."]},
  {en:"Let me go, hug me", ar:"اتركيني، عانقيني",
   body:{en:`<ul><li>{отпусти́ меня́} = let me go, {обними́ меня́} = hug me. Asking a friend to do something often ends in {-и}. Learn these two whole.</li>
<li>{меня́} is “me” as the object, the twin of {тебя́}.</li>
<li>{мне всё равно́} = it's all the same to me, I don't mind. It's built like {мне хо́лодно}: “to me” + a state. The chorus turns it around: {мне не всё равно́}, I do care.</li>
<li>{ду́маешь} = you think: the ты-ending {-ешь}, as in {живёшь}. {Что ты ду́маешь?}</li></ul>`,
         ar:`<ul><li>{отпусти́ меня́} = اتركيني، {обними́ меня́} = عانقيني. الطلب من صديق ينتهي غالبًا بـ {-и}. احفظ⟦ي|⟧ هاتين كاملتين.</li>
<li>{меня́} هي «ـني» مفعولًا به، توأم {тебя́}.</li>
<li>{мне всё равно́} = سيّان عندي، لا يهمّني. مبنية مثل {мне хо́лодно}: «لي» + حالة. واللازمة تقلبها: {мне не всё равно́} يهمّني.</li>
<li>{ду́маешь} = تفكّرين / تظنّين: نهاية «أنت» {-ешь} كما في {живёшь}. {Что ты ду́маешь?} ماذا تظنّين؟</li></ul>`},
   bridge:{en:`{Мне не всё равно́} is <ar>يهمّني</ar>: “it matters to me”, with “me” in the to-whom form, exactly like Arabic.`,
           ar:`{Мне не всё равно́} هي <ar>يهمّني</ar>: الأمر يعنيني، و«أنا» في صيغة «لِمَن»، تمامًا كما في العربية.`},
   words:["меня́","отпусти́","обними́","всё равно́","ду́маю","что","пожа́луйста"],
   phrases:["Мне всё равно́.","Мне не всё равно́.","Что ты ду́маешь?","Обними́ меня́."]}
 ]},
{id:"pmml", ru:"П.М.М.Л.", by:"Земфи́ра", en:"Forgive me, my love", ar:"سامحني يا حبّي", year:2000,
 ps:["acc-masc:pron","moy-tvoy"],
 notes:[
  {id:"before", en:"Before you listen", ar:"قبل أن تستمع",
   body:{en:`<p>The title is four first letters, and the chorus spells them out: {прости́ меня́, моя́ любо́вь}. You know every one of these words already, or nearly.</p>
<p>Around it there's a sea: waves, wind, wet clothes, two people drifting apart. On the first listen, wait for {прости́}.</p>`,
         ar:`<p>العنوان أربعة حروف أولى، واللازمة تكشفها: {прости́ меня́, моя́ любо́вь}، سامحني يا حبّي. ⟦تعرفين|تعرف⟧ هذه الكلمات كلها تقريبًا.</p>
<p>وحولها بحر: أمواج وريح وثياب مبلّلة وشخصان يتباعدان. في الاستماع الأول ⟦انتظري|انتظر⟧ {прости́}.</p>`}}
 ],
 lessons:[
  {en:"Forgive me", ar:"سامحيني",
   body:{en:`<ul><li>{прости́} = forgive, to a friend. To someone you call {вы}: {прости́те}.</li>
<li>{меня́} is “me”: {Прости́ меня́!}, {Ты меня́ лю́бишь?}</li>
<li>{волна́} is a wave, {во́лны} waves.</li></ul>`,
         ar:`<ul><li>{прости́} = سامحيني / سامحني، لصديقة أو صديق. ولمن تخاطبه بـ {вы}: {прости́те}.</li>
<li>{меня́} هي ضمير المفعول «ـني»: {Прости́ меня́!} و{Ты меня́ лю́бишь?}</li>
<li>{волна́} موجة، و{во́лны} أمواج.</li></ul>`},
   words:["прости́","меня́","любо́вь","мо́ре","волна́"],
   phrases:["Прости́ меня́!","Ты меня́ лю́бишь?","Я ви́жу мо́ре и во́лны."]}
 ]},
{id:"khochesh", ru:"Хо́чешь?", by:"Земфи́ра", en:"Do you want…?", ar:"هل تريدين…؟", year:2000,
 video:"xpJ_fYyAeYk",
 lyrics:"https://lyricstranslate.com/en/%D1%85%D0%BE%D1%87%D0%B5%D1%88%D1%8C-khochesh-do-you-want.html-0",
 ps:["ya-form","ya-form:inf","no-is"],
 notes:[
  {id:"before", en:"Before you listen", ar:"قبل أن تستمع",
   body:{en:`<p>One of Zemfira's best-known songs, from 2000. Almost every line is an offer that starts with the same word, {хо́чешь}: do you want…? Some offers are tender, some are wild.</p>
<p>On the first listen, catch {хо́чешь} each time, and two things: {со́лнце} (the sun) and {ла́мпа} (a lamp).</p>`,
         ar:`<p>من أشهر أغاني زيمفيرا، من عام 2000. كل سطر تقريبًا عرض يبدأ بالكلمة نفسها، {хо́чешь}: هل تريدين…؟ بعض العروض رقيق وبعضها جامح.</p>
<p>في الاستماع الأول التقط⟦ي|⟧ {хо́чешь} كل مرة، وشيئين: {со́лнце} (الشمس) و{ла́мпа} (المصباح).</p>`}},
  {id:"who", en:"Who is Zemfira", ar:"من هي زيمفيرا",
   body:{en:`<p>Zemfira Ramazanova comes from Ufa and broke through in the late 1990s. She writes, arranges and produces her own music, and she is one of the most influential voices in Russian-language rock.</p>`,
         ar:`<p>زيمفيرا رامازانوفا من مدينة أوفا، واشتهرت في أواخر التسعينيات. تكتب موسيقاها وتوزّعها وتنتجها بنفسها، وهي من أكثر الأصوات تأثيرًا في موسيقى الروك باللغة الروسية.</p>`}}
 ],
 lessons:[
  {en:"Do you want…?", ar:"هل تريدين…؟",
   body:{en:`<ul><li>{хочу́ → хо́чешь}: “want” is irregular, worth knowing by heart: {хочу́, хо́чешь, хо́чет, хоти́м, хоти́те, хотя́т}.</li>
<li>A question needs no extra word, only a rising voice on the key word: {Хо́чешь ко́фе?}</li>
<li>{вме́сто} = instead of: {чай вме́сто ко́фе}.</li>
<li>{око́шко} is a small, dear {окно́}: {-шко} makes things small and warm.</li>
<li>{живи́} = live! Asking a friend ends in {-и}, like {обними́} in «Кофеви́но».</li></ul>`,
         ar:`<ul><li>{хочу́ ← хо́чешь}: فعل «يريد» شاذّ، يستحق الحفظ: {хочу́, хо́чешь, хо́чет, хоти́м, хоти́те, хотя́т}.</li>
<li>السؤال لا يحتاج إلى كلمة إضافية، فقط رفع الصوت على الكلمة المهمّة: {Хо́чешь ко́фе?} هل تريدين قهوة؟</li>
<li>{вме́сто} = بدلًا من: {чай вме́сто ко́фе} شاي بدل القهوة.</li>
<li>{око́шко} نافذة صغيرة عزيزة من {окно́}: {-шко} تصغّر الشيء وتحبّبه.</li>
<li>{живи́} = عيشي! الطلب من صديق ينتهي بـ {-и}، مثل {обними́} في «Кофеви́но».</li></ul>`},
   bridge:{en:`{око́шко} works like the Arabic diminutive: <ar>كتاب ← كُتيّب</ar>, <ar>بيت ← بُيَيت</ar>. Arabic changes the inside of the word; Russian adds an ending.`,
           ar:`{око́шко} مثل التصغير في العربية: <ar>كتاب ← كُتيّب</ar>، <ar>بيت ← بُيَيت</ar>. العربية تغيّر داخل الكلمة، والروسية تضيف نهاية.`},
   words:["хо́чешь","хочу́","со́лнце","ла́мпа","вме́сто","око́шко","живи́","сосе́д"],
   phrases:["Хо́чешь ко́фе?","Ты хо́чешь спать?","Хо́чешь чай вме́сто ко́фе?","Я ви́жу со́лнце.","Где ла́мпа?","Сосе́ди спят."]},
  {en:"Sweet oranges, long stories", ar:"برتقال حلو وقصص طويلة",
   body:{en:`<ul><li>One and many: {апельси́н → апельси́ны}, {расска́з → расска́зы}, {пе́сня → пе́сни}.</li>
<li>The describing word changes with them: {сла́дкий апельси́н}, {сла́дкие апельси́ны}; {дли́нный расска́з}, {дли́нные расска́зы}; {но́вая пе́сня}, {но́вые пе́сни}.</li>
<li>In the song you hear {сла́дких} and {дли́нных}. They are the same words, {сла́дкий} and {дли́нный}: catch them by how they start.</li></ul>`,
         ar:`<ul><li>المفرد والجمع: {апельси́н ← апельси́ны}، {расска́з ← расска́зы}، {пе́сня ← пе́сни}.</li>
<li>والصفة تتغيّر معها: {сла́дкий апельси́н} و{сла́дкие апельси́ны}؛ {дли́нный расска́з} و{дли́нные расска́зы}؛ {но́вая пе́сня} و{но́вые пе́сни}.</li>
<li>في الأغنية تسمع⟦ين|⟧ {сла́дких} و{дли́нных}. إنهما الكلمتان نفسهما، {сла́дкий} و{дли́нный}: ⟦التقطيهما|التقطهما⟧ من بدايتهما.</li></ul>`},
   bridge:{en:`Oranges carry the name of a faraway place. {апельси́н} came through Dutch and means “apple from China”; Arabic <ar>برتقال</ar> comes from Portugal.`,
           ar:`يحمل البرتقال اسم بلد بعيد: {апельси́н} جاءت عبر الهولندية ومعناها «تفاحة من الصين»، و<ar>برتقال</ar> بالعربية من اسم البرتغال.`},
   words:["апельси́н","сла́дкий","расска́з","дли́нный","пе́сня","му́зыка","но́вый"],
   phrases:["Хо́чешь сла́дкий апельси́н?","Я люблю́ сла́дкие апельси́ны.","Э́то дли́нный расска́з.","Я люблю́ дли́нные расска́зы.","Хо́чешь но́вые пе́сни?","В голове́ му́зыка."]},
  {en:"The sea and all the stars", ar:"البحر وكلّ النجوم",
   body:{en:`<ul><li>{звезда́ → звёзды}: one star, many stars. The stress moves and {е} becomes {ё}. {все} = all: {все звёзды}.</li>
<li>{огро́мный} is more than {большо́й}: huge. {любо́вь} is a she-word, so {огро́мная любо́вь}.</li>
<li>{спать} = to sleep. It stays as it is after {хочу́}: {Я хочу́ спать.}</li>
<li>{то́же} = too. It comes before the verb: {Я то́же хочу́ спать.}</li></ul>`,
         ar:`<ul><li>{звезда́ ← звёзды}: نجمة ونجوم. ينتقل النبر وتصير {е} حرف {ё}. و{все} = كلّ: {все звёзды}.</li>
<li>{огро́мный} أكثر من {большо́й}: ضخم. و{любо́вь} كلمة مؤنثة، لذلك {огро́мная любо́вь}.</li>
<li>{спать} = أن ينام. تبقى كما هي بعد {хочу́}: {Я хочу́ спать.}</li>
<li>{то́же} = أيضًا. تأتي قبل الفعل: {Я то́же хочу́ спать.}</li></ul>`},
   words:["мо́ре","рай","все звёзды","огро́мный","любо́вь","голова́","спать","то́же"],
   phrases:["Мо́ре — э́то рай.","Хо́чешь мо́ре и все звёзды?","Я ви́жу все звёзды.","Э́то огро́мная любо́вь.","Я то́же хочу́ спать."]}
 ]},
{id:"dogonyat", ru:"Нас не дого́нят", by:"«Тату́»", en:"They won't catch us", ar:"لن يلحقوا بنا", year:2001,
 ps:["v-prep","chunks"],
 notes:[
  {id:"before", en:"Before you listen", ar:"قبل أن تستمع",
   body:{en:`<p>Three words, shouted again and again: {нас не дого́нят}. Two girls in love run away from everyone who won't accept them, through the night, past the lights of an airport, into the clouds.</p>
<p>The pictures in between are short and simple: {ночь}, {не́бо}, {огни́}, {то́лько}.</p>`,
         ar:`<p>ثلاث كلمات تُصرخ مرة بعد مرة: {нас не дого́нят}. فتاتان عاشقتان تهربان من كل من لا يقبل بهما، عبر الليل، بمحاذاة أضواء مطار، إلى الغيوم.</p>
<p>والصور بينها قصيرة وبسيطة: {ночь} و{не́бо} و{огни́} و{то́лько}.</p>`}},
  {id:"story", en:"The story and the singers", ar:"القصة والمغنّيتان",
   body:{en:`<p>The love story was a producer's invention: Lena Katina and Yulia Volkova weren't a couple. Yet for a generation of girls it was the first song in Russian about them.</p>
<p>Neither singer has spoken publicly about the war. Volkova has performed in occupied Crimea and in 2021 tried to run for parliament with the ruling party. The song has gone further than its singers.</p>`,
         ar:`<p>كانت قصة الحبّ من اختراع المنتج: لم تكن لينا كاتينا ويوليا فولكوفا حبيبتين. ومع ذلك كانت لجيل من الفتيات أول أغنية بالروسية عنهنّ.</p>
<p>لم تتحدّث أيّ منهما علنًا عن الحرب. وغنّت فولكوفا في القرم المحتلّة، وحاولت عام 2021 الترشّح للبرلمان مع الحزب الحاكم. لقد ذهبت الأغنية أبعد من مغنّيتيها.</p>`}}
 ],
 lessons:[
  {en:"Night, lights, clouds", ar:"ليل وأضواء وغيوم",
   body:{en:`<ul><li>{Нас не дого́нят!} = They won't catch us! Nobody is named: Russian just says “won't catch”.</li>
<li>{Нас дво́е.} = There are two of us. {То́лько ты и я.} = Only you and I.</li>
<li>{о́блако} is a cloud, {облака́} clouds.</li></ul>`,
         ar:`<ul><li>{Нас не дого́нят!} = لن يلحقوا بنا! ولا يُذكر من هم: تكتفي الروسية بالفعل.</li>
<li>{Нас дво́е.} = نحن اثنان. و{То́лько ты и я.} = أنت وأنا فقط.</li>
<li>{о́блако} غيمة، و{облака́} غيوم.</li></ul>`},
   words:["то́лько","ночь","но́чью","не́бо","о́блако","огни́","звезда́"],
   phrases:["Нас не дого́нят!","Нас дво́е.","То́лько ты и я.","Но́чью в не́бе облака́ и звёзды."]}
 ]},
{id:"dusha", ru:"Мое́й душе́ поко́я нет", by:"Али́са Фре́йндлих", en:"My soul has no peace", ar:"روحي لا تعرف السكينة", year:1977,
 ps:["ya-form:inf","ya-form","u-menya:net"],
 notes:[
  {id:"before", en:"Before you listen", ar:"قبل أن تستمع",
   body:{en:`<p>The main song of «Служе́бный рома́н», sung by the actress who plays the boss. Someone can't sleep and waits all day for {кого́-то}, someone, and doesn't even know who.</p>
<p>It's slow and every word is clear. Count how many times you hear {кого́-то}.</p>`,
         ar:`<p>الأغنية الرئيسية في «Служе́бный рома́н»، تغنّيها الممثلة التي تؤدّي دور المديرة. شخص لا ينام، وينتظر طوال اليوم {кого́-то}، أحدًا ما، ولا يعرف حتى من هو.</p>
<p>الأغنية بطيئة وكل كلمة واضحة. ⟦عُدّي|عُدّ⟧ كم مرة ⟦تسمعين|تسمع⟧ {кого́-то}.</p>`}}
 ],
 lessons:[
  {en:"Waiting for someone", ar:"في انتظار أحد ما",
   body:{en:`<ul><li>{кого́-то} = someone, when you see, love or wait for them: {Я кого́-то жду.} г sounds like в.</li>
<li>{поко́й} is peace, calm. {поко́я нет}: there is none.</li>
<li>{найти́} = to find. Useful every morning: {Я не могу́ найти́ ключ.}</li></ul>`,
         ar:`<ul><li>{кого́-то} = أحدًا ما، حين تراه أو تحبّه أو تنتظره: {Я кого́-то жду.} وحرف г يُلفظ в.</li>
<li>{поко́й} السكينة والهدوء. و{поко́я нет}: لا وجود لها.</li>
<li>{найти́} = أن يجد. كلمة مفيدة كل صباح: {Я не могу́ найти́ ключ.}</li></ul>`},
   words:["душа́","поко́й","кого́-то","жду","день","мир","могу́","найти́"],
   phrases:["Я кого́-то жду.","Я не могу́ найти́ ключ.","Мое́й душе́ поко́я нет."]}
 ]},
{id:"milaya", ru:"Ми́лая моя́", by:"Ю́рий Ви́збор", en:"My dear", ar:"يا عزيزتي",
 video:"jlvrx6PZSXw",
 ps:["moy-tvoy","moy-tvoy:adj"],
 notes:[
  {id:"before", en:"Before you listen", ar:"قبل أن تستمع",
   body:{en:`<p>The campfire song: many Russians can sing it with a guitar. It's slow, and every word is clear. The chorus calls a beloved woman {ми́лая моя́} and {со́лнышко лесно́е}, my little forest sun.</p>
<p>Listen for {ми́лая}, {моя́} and {со́лнышко}.</p>`,
         ar:`<p>أغنية نار المخيّم: كثير من الروس يستطيعون غناءها مع الغيتار. بطيئة، وكل كلمة فيها واضحة. اللازمة تنادي امرأة حبيبة {ми́лая моя́} و{со́лнышко лесно́е}: شُمَيستي في الغابة.</p>
<p>استمع⟦ي|⟧ لـ {ми́лая} و{моя́} و{со́лнышко}.</p>`}},
  {id:"who", en:"Who is Vizbor", ar:"من هو فيزبور",
   body:{en:`<p>Yuri Vizbor (1934–1984) was a journalist, mountaineer and bard: one of the poets who sang their own poems with a guitar in the 1960s and 70s. Their songs spread on home tape recordings, outside the official radio.</p>`,
         ar:`<p>يوري فيزبور (1934–1984) صحفي ومتسلّق جبال وشاعر مغنٍّ: من الشعراء الذين غنّوا قصائدهم مع الغيتار في الستينيات والسبعينيات. انتشرت أغانيهم على تسجيلات منزلية، بعيدًا عن الإذاعة الرسمية.</p>`}}
 ],
 lessons:[
  {en:"My dear, my little sun", ar:"يا عزيزتي، يا شُمَيستي",
   body:{en:`<ul><li>{ми́лый → ми́лая}: a describing word follows the word it describes: {ми́лый друг}, {ми́лая подру́га}.</li>
<li>{со́лнышко} is a small, dear {со́лнце}: {-ышко}, like {-шко} in {око́шко}. Russians call someone they love {со́лнышко}.</li>
<li>{лес} = forest; {лесно́й} = of the forest.</li></ul>`,
         ar:`<ul><li>{ми́лый → ми́лая}: الصفة تتبع الموصوف: {ми́лый друг}، {ми́лая подру́га}.</li>
<li>{со́лнышко} شمس صغيرة عزيزة من {со́лнце}: {-ышко} مثل {-шко} في {око́шко}. ينادي الروس من يحبّون {со́лнышко}.</li>
<li>{лес} = غابة؛ {лесно́й} = من الغابة.</li></ul>`},
   bridge:{en:`Arabic calls a loved one the moon, <ar>يا قمر</ar>; Russian calls her the sun, {со́лнышко}. And <ar>يا عمري</ar> sits close to {ми́лая моя́}.`,
           ar:`العربية تنادي الحبيبة بالقمر: <ar>يا قمر</ar>؛ والروسية تناديها بالشمس: {со́лнышко}. و<ar>يا عمري</ar> قريبة من {ми́лая моя́}.`},
   words:["ми́лая","ми́лый","со́лнышко","со́лнце","лес","подру́га"],
   phrases:["Ты моя́ ми́лая подру́га.","Где ты, моё со́лнышко?","Я люблю́ лес."]}
 ]},
{id:"nevesta", ru:"Неве́ста", by:"Глюко́за", en:"Bride", ar:"عروس", year:2003,
 ps:["moy-tvoy","chunks"],
 notes:[
  {id:"before", en:"Before you listen", ar:"قبل أن تستمع",
   body:{en:`<p>A cartoon punk in boots decides to be your bride {вме́сто} somebody else. The chorus hammers one word, {вме́сто}, and then {твоя́ неве́ста}. Pure 2003: short, rude, impossible to get out of your head.</p>`,
         ar:`<p>فتاة بانك من عالم الرسوم المتحرّكة تقرّر أن تكون عروسك {вме́сто}، أي بدلًا من أخرى. تكرّر اللازمة كلمة واحدة، {вме́сто}، ثم {твоя́ неве́ста}. إنه عام 2003 خالصًا: أغنية قصيرة ووقحة ولا تخرج من الرأس.</p>`}}
 ],
 lessons:[
  {en:"Instead of her", ar:"بدلًا منها",
   body:{en:`<ul><li>{вме́сто} = instead of: {вме́сто меня́}, instead of me.</li>
<li>{че́стно} = honestly. {Че́стно?} is “really? no lying?”.</li>
<li>{никогда́} goes with {не}: {Никогда́ не говори́ «никогда́»!}</li></ul>`,
         ar:`<ul><li>{вме́сто} = بدلًا من: {вме́сто меня́} بدلًا منّي.</li>
<li>{че́стно} = بصراحة. و{Че́стно?} تعني «حقًّا؟ بلا كذب؟».</li>
<li>{никогда́} ترافقها {не}: {Никогда́ не говори́ «никогда́»!}</li></ul>`},
   words:["неве́ста","вме́сто","че́стно","никогда́","твой","жени́х"],
   phrases:["Я твоя́ неве́ста.","Че́стно?","Она́ здесь вме́сто меня́.","Никогда́ не говори́ «никогда́»!"]}
 ]},
{id:"vagon", ru:"Голубо́й ваго́н", by:"Влади́мир Шаи́нский", en:"The light-blue carriage", ar:"العربة الزرقاء", year:1974,
 video:"gCTFXHJ0ro8",
 ps:["ya-form","no-is","idu-edu"],
 notes:[
  {id:"before", en:"Before you listen", ar:"قبل أن تستمع",
   body:{en:`<p>Crocodile Gena sings this at the end of the cartoon «Шапокля́к» (1974), riding a train with his friends. A light-blue carriage rolls on, and the days roll away behind it. Russians sing it at goodbyes and graduations.</p>
<p>Listen for {голубо́й ваго́н} and for {ме́дленно}: slowly.</p>`,
         ar:`<p>يغنّيها التمساح غينا في نهاية فيلم الرسوم المتحركة «Шапокля́к» (1974)، وهو يركب القطار مع أصدقائه. عربة زرقاء فاتحة تمضي، والأيام تمضي خلفها. يغنّيها الروس في الوداع وحفلات التخرّج.</p>
<p>استمع⟦ي|⟧ لـ {голубо́й ваго́н} ولـ {ме́дленно}: ببطء.</p>`}},
  {id:"blues", en:"Two blues", ar:"لونان أزرقان",
   body:{en:`<p>Russian has two basic blues: {голубо́й}, the light blue of the sky, and {си́ний}, dark blue. For Russians they are two different colours, like red and pink in English, and studies found Russian speakers tell them apart faster than English speakers.</p>
<p>Arabic has <ar>أزرق</ar> and <ar>سماوي</ar> too, but treats them as shades of one colour.</p>`,
         ar:`<p>في الروسية لونان أزرقان أساسيان: {голубо́й} الأزرق الفاتح لون السماء، و{си́ний} الأزرق الغامق. هما عند الروس لونان مختلفان، مثل الأحمر والوردي، ووجدت دراسات أن الناطقين بالروسية يميّزون بينهما أسرع من الناطقين بالإنجليزية.</p>
<p>في العربية أيضًا <ar>أزرق</ar> و<ar>سماوي</ar>، لكنهما درجتان للون واحد.</p>`}}
 ],
 lessons:[
  {en:"The carriage rolls on", ar:"العربة تمضي",
   body:{en:`<ul><li>{ваго́н} = a train carriage; {по́езд} = the whole train.</li>
<li>{голубо́й} and {си́ний}: light blue and dark blue.</li>
<li>{ме́дленно} = slowly: {-о} turns a describing word into “how”, like {отча́янно} in Zemfira's song.</li>
<li>{е́дет} = is going (by transport): {По́езд е́дет.}</li></ul>`,
         ar:`<ul><li>{ваго́н} = عربة القطار؛ {по́езд} = القطار كله.</li>
<li>{голубо́й} و{си́ний}: الأزرق الفاتح والأزرق الغامق.</li>
<li>{ме́дленно} = ببطء: {-о} تجعل الصفة حالًا، مثل {отча́янно} في أغنية زيمفيرا.</li>
<li>{е́дет} = يسير (بمركبة): {По́езд е́дет.}</li></ul>`},
   words:["ваго́н","по́езд","голубо́й","си́ний","ме́дленно"],
   phrases:["Мой ваго́н голубо́й.","По́езд е́дет ме́дленно.","Э́то голубо́й и́ли си́ний?"]}
 ]},
{id:"medvedi", ru:"Пе́сенка о медве́дях", by:"А́ида Веди́щева", en:"The song about bears", ar:"أغنية الدببة", year:1967,
 video:"eqhH-kbhbfE",
 ps:["no-is","chunks:more"],
 notes:[
  {id:"before", en:"Before you listen", ar:"قبل أن تستمع",
   body:{en:`<p>A gentle waltz from the comedy «Кавка́зская пле́нница» (1967). Somewhere at the end of the world, where it's always frosty, bears rub their backs against the Earth's axis, and that is why the Earth turns.</p>
<p>Listen for {где́-то}, {всегда́} and {медве́ди}.</p>`,
         ar:`<p>فالس رقيق من الكوميديا «Кавка́зская пле́нница» (1967). في مكانٍ ما في آخر الدنيا، حيث الصقيع دائمًا، تحكّ الدببة ظهورها بمحور الأرض، ولهذا تدور الأرض.</p>
<p>استمع⟦ي|⟧ لـ {где́-то} و{всегда́} و{медве́ди}.</p>`}},
  {id:"voice", en:"The voice behind the actress", ar:"الصوت خلف الممثلة",
   body:{en:`<p>On screen the song is sung by the actress Natalya Varley, but the voice is Aida Vedishcheva's. The film's title nods to Pushkin's and Tolstoy's stories «Кавка́зский пле́нник», about a Russian officer held captive in the Caucasus; Tolstoy's is still read in Russian schools.</p>`,
         ar:`<p>على الشاشة تغنّي الممثلة ناتاليا فارلي، لكن الصوت صوت آيدا فيديشيفا. وعنوان الفيلم يحيل إلى قصّتَي بوشكين وتولستوي «Кавка́зский пле́нник» عن ضابط روسي أسير في القوقاز، وقصة تولستوي ما زالت تُقرأ في المدارس الروسية.</p>`}}
 ],
 lessons:[
  {en:"Somewhere it's always cold", ar:"في مكانٍ ما برد دائم",
   body:{en:`<ul><li>{где́-то} = somewhere, {всегда́} = always: {Где́-то всегда́ хо́лодно.}</li>
<li>{медве́дь → медве́ди} = bear, bears.</li>
<li>{моро́з} = hard frost: {Сего́дня моро́з.} New Year presents come from {Дед Моро́з}, Grandfather Frost.</li></ul>`,
         ar:`<ul><li>{где́-то} = في مكانٍ ما، {всегда́} = دائمًا: {Где́-то всегда́ хо́лодно.}</li>
<li>{медве́дь → медве́ди} = دبّ، دببة.</li>
<li>{моро́з} = صقيع شديد: {Сего́дня моро́з.} وهدايا رأس السنة يأتي بها {Дед Моро́з}، «جدّ الصقيع».</li></ul>`},
   words:["медве́дь","медве́ди","где́-то","всегда́","моро́з"],
   phrases:["Где́-то всегда́ хо́лодно.","Медве́ди спят.","Сего́дня моро́з."]}
 ]},
{id:"nautilus", ru:"Я хочу́ быть с тобо́й", by:"Наути́лус Помпи́лиус", en:"I want to be with you", ar:"أريد أن أكون معك", year:1987,
 ps:["ya-form:inf","with"],
 notes:[
  {id:"before", en:"Before you listen", ar:"قبل أن تستمع",
   body:{en:`<p>One plain sentence, sung like a spell: {я хочу́ быть с тобо́й}. The verses are dark, full of broken glass and a love that can't be left behind. The chorus is the easy part, and the whole hall always sings it.</p>`,
         ar:`<p>جملة واحدة بسيطة تُغنّى كأنها تعويذة: {я хочу́ быть с тобо́й}. المقاطع قاتمة، فيها زجاج مكسور وحبّ لا فكاك منه. أما اللازمة فهي الجزء السهل، والقاعة كلها تغنّيها دائمًا.</p>`}},
  {id:"who", en:"The band", ar:"الفرقة",
   body:{en:`<p>Nautilus Pompilius came from Sverdlovsk, now Yekaterinburg, and became one of the great bands of perestroika. Vyacheslav Butusov sang and wrote the music; the poet Ilya Kormiltsev wrote most of the words. In 2014 Butusov joined an antiwar appeal; after February 2022 he moved away from that side.</p>`,
         ar:`<p>جاءت فرقة ناوتيلوس بومبيليوس من سفيردلوفسك، يكاترينبورغ اليوم، وصارت من أكبر فرق زمن البيريسترويكا. كان فياتشيسلاف بوتوسوف يغنّي ويلحّن، وكتب الشاعر إيليا كورميلتسيف معظم الكلمات. في عام 2014 شارك بوتوسوف في نداء ضد الحرب، وبعد فبراير 2022 ابتعد عن هذا الموقف.</p>`}}
 ],
 lessons:[
  {en:"To be with you", ar:"أن أكون معك",
   body:{en:`<ul><li>{быть} = to be. There's no “is” in the present, but after {хочу́} you need it: {Я хочу́ быть до́ма.}</li>
<li>{с тобо́й} = with you.</li>
<li>{бе́лый} is white, {наде́жда} is hope: both are in the song.</li></ul>`,
         ar:`<ul><li>{быть} = أن يكون. لا فعل «يكون» في المضارع، لكن بعد {хочу́} لا بدّ منه: {Я хочу́ быть до́ма.}</li>
<li>{с тобо́й} = معك.</li>
<li>{бе́лый} أبيض، و{наде́жда} أمل: وكلتاهما في الأغنية.</li></ul>`},
   bridge:{en:`Arabic does the same: <ar>أنا في البيت</ar> has no verb, but <ar>أريد أن أكون في البيت</ar> does.`,
           ar:`العربية تفعل الشيء نفسه: <ar>أنا في البيت</ar> بلا فعل، لكن <ar>أريد أن أكون في البيت</ar> بفعل.`},
   words:["быть","хочу́","ко́мната","бе́лый","огни́","наде́жда","любо́вь"],
   phrases:["Я хочу́ быть с тобо́й.","Я хочу́ быть до́ма.","В ко́мнате бе́лая дверь."]}
 ]},
{id:"osen", ru:"Что тако́е о́сень", by:"ДДТ", en:"What is autumn", ar:"ما الخريف", year:1991,
 video:"7VtUM8jsFSQ",
 ps:["no-is","chunks:more"],
 notes:[
  {id:"before", en:"Before you listen", ar:"قبل أن تستمع",
   body:{en:`<p>One of the best-loved Russian rock songs. The singer keeps asking {Что тако́е о́сень?} and answers with pictures, each built like {Э́то не́бо.}: no verb, just like the Arabic nominal sentence.</p>
<p>On the first listen, catch {о́сень}, {э́то} and {не́бо}.</p>`,
         ar:`<p>من أحبّ أغاني الروك الروسية. المغنّي يسأل مرة بعد مرة {Что тако́е о́сень?} ويجيب بصور، كل منها مبني مثل {Э́то не́бо.}: بلا فعل، مثل الجملة الاسمية تمامًا.</p>
<p>في الاستماع الأول التقط⟦ي|⟧ {о́сень} و{э́то} و{не́бо}.</p>`}},
  {id:"who", en:"Who are DDT", ar:"من هي فرقة «ДДТ»",
   body:{en:`<p>DDT is a rock band from Ufa, Zemfira's home city, led by Yuri Shevchuk since 1980. Shevchuk is known for speaking his mind: in 2022 he was fined after speaking against the war in Ukraine at a concert.</p>`,
         ar:`<p>«ДДТ» فرقة روك من أوفا، مدينة زيمفيرا، يقودها يوري شيفتشوك منذ 1980. شيفتشوك معروف بصراحته: في 2022 فُرضت عليه غرامة بعد أن تكلّم ضد الحرب في أوكرانيا في حفلة.</p>`}}
 ],
 lessons:[
  {en:"What is…? It's…", ar:"ما هو…؟ هو…",
   body:{en:`<ul><li>{Что тако́е…?} = What is…? It asks what something is, or what a word means: {Что тако́е «рейс»?}</li>
<li>The answer needs no verb: {О́сень — э́то дождь.} The dash stands where English says “is”.</li>
<li>{о́сень → о́сенью} = in autumn, with no {в}: {О́сенью хо́лодно.}</li>
<li>{дождь} = rain.</li></ul>`,
         ar:`<ul><li>{Что тако́е…?} = ما هو…؟ تسأل عن الشيء أو عن معنى الكلمة: {Что тако́е «рейс»?}</li>
<li>الجواب لا يحتاج إلى فعل: {О́сень — э́то дождь.} الشَّرطة مكان «هو».</li>
<li>{о́сень → о́сенью} = في الخريف، بلا {в}: {О́сенью хо́лодно.}</li>
<li>{дождь} = مطر.</li></ul>`},
   bridge:{en:`The answer is a pure nominal sentence: <ar>الخريف هو المطر</ar>. Russian {э́то} plays the part of the Arabic <ar>هو</ar>.`,
           ar:`الجواب جملة اسمية خالصة: <ar>الخريف هو المطر</ar>. و{э́то} الروسية تقوم بدور <ar>هو</ar>.`},
   words:["что тако́е","о́сень","о́сенью","не́бо","дождь","э́то"],
   phrases:["Что тако́е о́сень?","О́сень — э́то дождь.","О́сенью хо́лодно."]}
 ]},
{id:"zvezda", ru:"Звезда́ по и́мени Со́лнце", by:"Кино́", en:"A star called the Sun", ar:"نجمة اسمها الشمس", year:1989,
 video:"NfM9eg7OAcw",
 ps:["no-is","chunks"],
 notes:[
  {id:"before", en:"Before you listen", ar:"قبل أن تستمع",
   body:{en:`<p>The title song of Kino's 1989 album. Viktor Tsoi sings slowly and very clearly, which makes Kino a favourite of Russian learners. The song looks down on a city and on a war that has gone on for two thousand years with no real reason: an antiwar picture.</p>
<p>Listen for {звезда́}, {со́лнце} and {го́род}.</p>`,
         ar:`<p>أغنية العنوان في ألبوم «كينو» لعام 1989. يغنّي فيكتور تسوي ببطء وبوضوح شديد، ولهذا يحبّ متعلّمو الروسية فرقة «كينو». الأغنية تنظر من فوق إلى مدينة وإلى حرب مستمرة منذ ألفي عام بلا سبب حقيقي: صورة ضد الحرب.</p>
<p>استمع⟦ي|⟧ لـ {звезда́} و{со́лнце} و{го́род}.</p>`}},
  {id:"who", en:"Who was Viktor Tsoi", ar:"من كان فيكتور تسوي",
   body:{en:`<p>Viktor Tsoi (1962–1990), Korean-Russian, was the voice of the last Soviet generation. He died in a car crash at 28. In Moscow a wall on the Arbat is still covered with fans' messages: {Цой жив}, Tsoi lives. You already met the band's name in «Кофеви́но».</p>`,
         ar:`<p>فيكتور تسوي (1962–1990)، روسي من أصل كوري، كان صوت آخر جيل سوفيتي. مات في حادث سيارة في الثامنة والعشرين. وفي موسكو ما زال جدار في شارع أربات مغطّى برسائل المعجبين: {Цой жив}، أي «تسوي حيّ». وقد ⟦صادفتِ|صادفتَ⟧ اسم الفرقة في «Кофеви́но».</p>`}}
 ],
 lessons:[
  {en:"A star, a name, a war", ar:"نجمة، واسم، وحرب",
   body:{en:`<ul><li>{звезда́} = star: {Со́лнце — э́то звезда́.}</li>
<li>{по и́мени} = called, by the name of: {Кот по и́мени Ба́рсик.}</li>
<li>{война́} = war, {мир} = peace: {Война́ — э́то пло́хо.}</li></ul>`,
         ar:`<ul><li>{звезда́} = نجمة: {Со́лнце — э́то звезда́.}</li>
<li>{по и́мени} = اسمه، يُدعى: {Кот по и́мени Ба́рсик.} قطّ اسمه بارسيك.</li>
<li>{война́} = حرب، {мир} = سلام: {Война́ — э́то пло́хо.}</li></ul>`},
   words:["звезда́","со́лнце","по и́мени","война́","мир","го́род"],
   phrases:["Со́лнце — э́то звезда́.","Кот по и́мени Ба́рсик.","Война́ — э́то пло́хо."]}
 ]},
{id:"mne-nravitsya", ru:"Мне нра́вится", by:"А́лла Пугачёва", en:"I like it", ar:"يعجبني", year:1975,
 video:"NHhFjFkJeYE",
 ps:["nravitsya","nravitsya:state","ty-vy","with"],
 pd:"Tsvetaeva died in 1941; written in 1915. The film sings most of the poem",
 text:`Мне нра́вится, что вы больны́ не мной,
Мне нра́вится, что я больна́ не ва́ми,
Что никогда́ тяжёлый шар земно́й
Не уплывёт под на́шими нога́ми.
Мне нра́вится, что мо́жно быть смешно́й —
Распу́щенной — и не игра́ть слова́ми,
И не красне́ть уду́шливой волно́й,
Слегка́ соприкосну́вшись рукава́ми.

Мне нра́вится ещё, что вы при мне
Споко́йно обнима́ете другу́ю,
Не про́чите мне в а́довом огне́
Горе́ть за то, что я не вас целу́ю.
Что и́мя не́жное моё, мой не́жный, не
Упомина́ете ни днём, ни но́чью — всу́е…
Что никогда́ в церко́вной тишине́
Не пропою́т над на́ми: аллилу́йя!

Спаси́бо вам и се́рдцем и руко́й
За то, что вы меня́ — не зна́я са́ми! —
Так лю́бите: за мой ночно́й поко́й,
За ре́дкость встреч зака́тными часа́ми,
За на́ши не-гуля́нья под луно́й,
За со́лнце, не у нас над голова́ми, —
За то, что вы больны́ — увы́! — не мной,
За то, что я больна́ — увы́! — не ва́ми!`,
 notes:[
  {id:"before", en:"Before you listen", ar:"قبل أن تستمع",
   body:{en:`<p>From the New Year film «Иро́ния судьбы́» (1975), which Russian TV still shows every 31 December. The words are a poem Marina Tsvetaeva wrote in 1915, and almost every line starts with {мне нра́вится}: I like (it that)…</p>
<p>The poem speaks to someone as {вы}, at a respectful distance. Listen for {мне нра́вится} and {вы}.</p>`,
         ar:`<p>من فيلم رأس السنة «Иро́ния судьбы́» (1975)، الذي ما زال التلفزيون الروسي يعرضه كل 31 ديسمبر. الكلمات قصيدة كتبتها مارينا تسفيتايفا عام 1915، وكل سطر تقريبًا يبدأ بـ {мне нра́вится}: يعجبني (أنّ)…</p>
<p>القصيدة تخاطب الشخص بـ {вы}، بمسافة من الاحترام. استمع⟦ي|⟧ لـ {мне нра́вится} و{вы}.</p>`}},
  {id:"who", en:"Tsvetaeva and Pugacheva", ar:"تسفيتايفا وبوغاتشيفا",
   body:{en:`<p>Marina Tsvetaeva (1892–1941) is one of the great Russian poets. She left Russia after the revolution and came back in 1939; her husband and daughter were arrested soon after. Alla Pugacheva, who sings the heroine's songs in the film, became the biggest pop star of the Soviet Union. In 2022 she asked to be named a “foreign agent” too, in solidarity with her husband, who had been labelled one for speaking against the war.</p>`,
         ar:`<p>مارينا تسفيتايفا (1892–1941) من كبار الشعراء الروس. غادرت روسيا بعد الثورة وعادت عام 1939، واعتُقل زوجها وابنتها بعد عودتها بقليل. أمّا آلا بوغاتشيفا، التي تغنّي أغاني البطلة في الفيلم، فصارت أكبر نجمة بوب في الاتحاد السوفيتي. وفي 2022 طلبت أن تُصنَّف «عميلة أجنبية» هي أيضًا، تضامنًا مع زوجها الذي صُنّف كذلك لأنه عارض الحرب.</p>`}}
 ],
 lessons:[
  {en:"I like that…", ar:"يعجبني أنّ…",
   body:{en:`<ul><li>{мне нра́вится, что…} = I like (it) that…: {Мне нра́вится, что вы здесь.}</li>
<li>To someone you call {вы}: {Вам нра́вится чай?}</li>
<li>{пе́сня} = song: {Мне нра́вится э́та пе́сня.}</li></ul>`,
         ar:`<ul><li>{мне нра́вится, что…} = يعجبني أنّ…: {Мне нра́вится, что вы здесь.}</li>
<li>لمن ⟦تخاطبينه|تخاطبه⟧ بـ {вы}: {Вам нра́вится чай?}</li>
<li>{пе́сня} = أغنية: {Мне нра́вится э́та пе́сня.}</li></ul>`},
   bridge:{en:`Exactly <ar>يعجبني أنّ…</ar>: the thing does the pleasing, and the person who likes it is “to me”.`,
           ar:`تمامًا مثل <ar>يعجبني أنّ…</ar>: الشيء هو الذي يُعجب، ومن يحبّه في صيغة «لي».`},
   words:["нра́вится","вы","что","пе́сня","о́чень"],
   phrases:["Мне нра́вится, что вы здесь.","Вам нра́вится чай?","Мне о́чень нра́вится э́та пе́сня."]},
  {en:"Hand, heart and a heavy ball", ar:"اليد والقلب وكرة ثقيلة",
   body:{en:`<ul><li>{наш} = our. It changes like {мой}: {наш дом}, {на́ша ма́ма}, {на́ше се́рдце}, {на́ши но́ги}.</li>
<li>{шар} is a ball. The {тяжёлый шар} in the poem is the Earth itself, which will never float away from under our feet.</li>
<li>In the song these words come with other endings: {нога́ми}, {руко́й}, {се́рдцем}, {голова́ми}. Catch them by how they start: {нога́}, {рука́}, {се́рдце}, {голова́}.</li></ul>`,
         ar:`<ul><li>{наш} = ـنا. تتغيّر مثل {мой}: {наш дом} بيتنا، {на́ша ма́ма} أمّنا، {на́ше се́рдце} قلبنا، {на́ши но́ги} أقدامنا.</li>
<li>{шар} كرة. و{тяжёлый шар} في القصيدة هي الأرض نفسها، التي لن تسبح أبدًا بعيدًا من تحت أقدامنا.</li>
<li>في الأغنية تأتي هذه الكلمات بنهايات أخرى: {нога́ми}، {руко́й}، {се́рдцем}، {голова́ми}. ⟦التقطيها|التقطها⟧ من بدايتها: {нога́}، {рука́}، {се́рдце}، {голова́}.</li></ul>`},
   bridge:{en:`To propose marriage in Russian is to offer “hand and heart”, {рука́ и се́рдце}. Arabic asks only for the hand: <ar>طلب يدها</ar>.`,
           ar:`عرض الزواج بالروسية هو تقديم «اليد والقلب»: {рука́ и се́рдце}. والعربية تكتفي باليد: <ar>طلب يدها</ar>.`},
   words:["наш","нога́","рука́","се́рдце","голова́","тяжёлый","шар"],
   phrases:["Вот на́ши но́ги.","Э́то тяжёлый шар.","Вот моя́ рука́ и моё се́рдце."]},
  {en:"My tender name", ar:"اسمي الرقيق",
   body:{en:`<ul><li>{и́мя не́жное моё}: my tender name. Poems may put {моё} last; in everyday speech it is {моё не́жное и́мя}. {и́мя} ends in {-я} but goes with {моё}.</li>
<li>{обнима́ть} → {я обнима́ю}, {вы обнима́ете}. {целова́ть} → {я целу́ю}, {вы целу́ете}: {-ова-} turns into {-у-}.</li>
<li>{больна́} = ill, about a woman. About a man it is {бо́лен}; with {вы} it is {больны́}. In the poem it means lovesick: “ill, but not with me”.</li></ul>`,
         ar:`<ul><li>{и́мя не́жное моё}: اسمي الرقيق. في الشعر قد تأتي {моё} في الآخر؛ وفي الكلام اليومي {моё не́жное и́мя}. {и́мя} تنتهي بـ {-я} لكنها تأتي مع {моё}.</li>
<li>{обнима́ть} ← {я обнима́ю}، {вы обнима́ете}. {целова́ть} ← {я целу́ю}، {вы целу́ете}: تتحوّل {-ова-} إلى {-у-}.</li>
<li>{больна́} = مريضة. وللرجل {бо́лен}، ومع {вы} تصير {больны́}. والمقصود في القصيدة مرض الحبّ: «مريض، لكن ليس بي».</li></ul>`},
   bridge:{en:`{игра́ть слова́ми}, to play with words, is the same picture as Arabic <ar>التلاعب بالكلمات</ar>.`,
           ar:`{игра́ть слова́ми} هي الصورة نفسها في العربية: <ar>التلاعب بالكلمات</ar>.`},
   words:["и́мя","не́жный","сло́во","игра́ть слова́ми","обнима́ть","целова́ть","больна́"],
   phrases:["И́мя не́жное моё.","Мне нра́вится игра́ть слова́ми.","Я обнима́ю и целу́ю ма́му.","Она́ больна́."]},
  {en:"Day, night, silence", ar:"النهار والليل والهدوء",
   body:{en:`<ul><li>{днём} = in the daytime, {но́чью} = at night. The poem says {ни днём, ни но́чью}: neither by day nor by night.</li>
<li>{никогда́} = never. The verb still needs {не}: {Я никогда́ не сплю днём.}</li>
<li>{тишина́} = silence. {аллилу́йя} is sung in church; here it belongs to a wedding that will never be.</li></ul>`,
         ar:`<ul><li>{днём} = في النهار، {но́чью} = في الليل. وتقول القصيدة {ни днём, ни но́чью}: لا في النهار ولا في الليل.</li>
<li>{никогда́} = أبدًا. ويبقى الفعل بحاجة إلى {не}: {Я никогда́ не сплю днём.} كما في «لا أنام أبدًا».</li>
<li>{тишина́} = الهدوء. و{аллилу́йя} تُرتَّل في الكنيسة؛ وهي هنا لعرس لن يكون.</li></ul>`},
   bridge:{en:`In Russian the moon is “she”, {луна́}, and the sun is neither, {со́лнце}. Arabic has it the other way: <ar>القمر</ar> is “he” and <ar>الشمس</ar> is “she”.`,
           ar:`القمر بالروسية مؤنث، {луна́}، والشمس محايدة، {со́лнце}. والعربية بالعكس: <ar>القمر</ar> مذكّر و<ar>الشمس</ar> مؤنثة.`},
   words:["днём","но́чью","со́лнце","луна́","тишина́","никогда́","аллилу́йя"],
   phrases:["Днём со́лнце, а но́чью луна́.","Мне о́чень нра́вится тишина́.","Я никогда́ не сплю днём."]}
 ]},
{id:"telefon", kind:"poem", ru:"Телефо́н", by:"Корне́й Чуко́вский", en:"The telephone", ar:"الهاتف", year:1926,
 ps:["u-menya","no-is"],
 notes:[
  {id:"before", en:"Before you read", ar:"قبل أن تقرأ",
   body:{en:`<p>Every Russian child knows this poem. The phone keeps ringing, and one animal after another calls with a funny request: an elephant, a crocodile, bunnies, monkeys, a bear. It opens with words you already know: {у меня́} and {телефо́н}.</p>
<p>Read the start aloud as a dialogue. Listen for {Кто говори́т?} and the answer, {Слон.}</p>`,
         ar:`<p>كل طفل روسي يعرف هذه القصيدة. الهاتف يرنّ بلا توقّف، وحيوان بعد حيوان يتّصل بطلب مضحك: فيل وتمساح وأرانب وقرود ودبّ. تبدأ بكلمات ⟦تعرفينها|تعرفها⟧: {у меня́} و{телефо́н}.</p>
<p>⟦اقرئي|اقرأ⟧ البداية بصوت عالٍ كحوار. انتبه⟦ي|⟧ لـ {Кто говори́т?} وللجواب {Слон.}</p>`}},
  {id:"who", en:"Who is Chukovsky", ar:"من هو تشوكوفسكي",
   body:{en:`<p>Korney Chukovsky (1882–1969) is the best-loved Russian poet for children. He was also a translator and a scholar of how small children speak: his book «От двух до пяти́» collects the words toddlers invent. He wrote «Телефо́н» in 1926, in short lines that are easy to say.</p>`,
         ar:`<p>كورني تشوكوفسكي (1882–1969) أحبّ شعراء الأطفال إلى الروس. كان أيضًا مترجمًا وباحثًا في كلام الصغار: كتابه «От двух до пяти́» يجمع الكلمات التي يخترعها الأطفال. كتب «Телефо́н» عام 1926، بأسطر قصيرة سهلة النطق.</p>`}}
 ],
 lessons:[
  {en:"Who's calling?", ar:"من المتّصل؟",
   body:{en:`<ul><li>The poem begins “at me rang the phone”: {у меня́} + a thing, as in {У меня́ есть кот.}</li>
<li>{Кто говори́т?} = Who's speaking? A phone question. Today people answer the phone with {Алло́!} or simply {Да?}</li>
<li>{слон} = elephant, {шокола́д} = chocolate: the elephant asks for a lot of it.</li></ul>`,
         ar:`<ul><li>تبدأ القصيدة بـ«عندي رنّ الهاتف»: {у меня́} + شيء، كما في {У меня́ есть кот.}</li>
<li>{Кто говори́т?} = من المتكلّم؟ سؤال الهاتف. واليوم يردّ الناس على الهاتف بـ {Алло́!} أو ببساطة {Да?}</li>
<li>{слон} = فيل، {шокола́д} = شوكولاتة: الفيل يطلب منها الكثير.</li></ul>`},
   words:["телефо́н","кто","слон","алло́","шокола́д"],
   phrases:["Алло́, кто э́то?","Кто говори́т?","Слон хо́чет шокола́д.","У меня́ есть шокола́д."]}
 ]},
{id:"mukha", kind:"poem", ru:"Му́ха", by:"О́сип Мандельшта́м", en:"The fly", ar:"الذبابة",
 lyrics:"https://www.culture.ru/poems/41716/mukha",
 ps:["nravitsya:state","v-prep:to","ya-form","acc-masc:pron","idu-edu"],
 notes:[
  {id:"before", en:"Before you read", ar:"قبل أن تقرأ",
   body:{en:`<p>A tiny poem for children by one of the greatest Russian poets. Twelve short lines: someone asks a fly that has fallen into the milk how it's doing, and the fly answers and asks for help.</p>
<p>It's a dialogue, so read it aloud in two voices. Listen for {молоко́}, {ты} and {тебе́}.</p>`,
         ar:`<p>قصيدة صغيرة للأطفال كتبها أحد أعظم الشعراء الروس. اثنا عشر سطرًا قصيرًا: شخص يسأل ذبابة وقعت في الحليب عن حالها، فتجيب الذبابة وتطلب المساعدة.</p>
<p>إنها حوار، ⟦فاقرئيها|فاقرأها⟧ بصوت عالٍ بصوتين. انتبه⟦ي|⟧ لـ {молоко́} و{ты} و{тебе́}.</p>`}},
  {id:"who", en:"Who is Mandelstam", ar:"من هو ماندلشتام",
   body:{en:`<p>Osip Mandelstam (1891–1938) is one of the great Russian poets of the 20th century. In the 1920s, when he could hardly publish his own poems, he wrote small, playful books for children. He was arrested twice for his poetry and died in a Soviet transit camp near Vladivostok.</p>`,
         ar:`<p>أوسيب ماندلشتام (1891–1938) من كبار الشعراء الروس في القرن العشرين. في العشرينيات، حين كان نشر قصائده شبه مستحيل، كتب كتبًا صغيرة مرحة للأطفال. اعتُقل مرتين بسبب شعره، ومات في معسكر عبور سوفيتي قرب فلاديفوستوك.</p>`}}
 ],
 lessons:[
  {en:"A fly in the milk", ar:"ذبابة في الحليب",
   body:{en:`<ul><li>{в молоко́} = into the milk: going into something. {в молоке́} = in the milk: being there. For an “it” word the where-to form doesn't change.</li>
<li>{куда́?} = where to? {где?} = where? Russian keeps them apart, like <ar>إلى أين</ar> and <ar>أين</ar>.</li>
<li>{Тебе́ хорошо́?} = are you all right? Word for word: “to you, good?”. It's built like {мне хо́лодно}. {нелегко́} = not easy: {не} + {легко́}.</li>
<li>{немно́жко} = a little bit, a warm form of {немно́го}.</li></ul>`,
         ar:`<ul><li>{в молоко́} = إلى داخل الحليب: الذهاب إلى داخل شيء. {в молоке́} = في الحليب: الوجود هناك. في الكلمة المحايدة لا تتغيّر صيغة «إلى أين».</li>
<li>{куда́?} = إلى أين؟ {где?} = أين؟ الروسية تفرّق بينهما مثل <ar>إلى أين</ar> و<ar>أين</ar>.</li>
<li>{Тебе́ хорошо́?} = هل أنت بخير؟ حرفيًا: «لك، جيد؟». مبنية مثل {мне хо́лодно}. {нелегко́} = ليس سهلًا: {не} + {легко́}.</li>
<li>{немно́жко} = قليلًا، صيغة حانية من {немно́го}.</li></ul>`},
   bridge:{en:`{Тебе́ хорошо́?} is close to <ar>هل يطيب لك؟</ar> or <ar>هل أنت مرتاح؟</ar>: the person who feels it stands in the “to whom” form, like <ar>لك</ar>.`,
           ar:`{Тебе́ хорошо́?} قريبة من <ar>هل يطيب لك؟</ar>: صاحب الشعور في صيغة «لِمَن»، مثل <ar>لك</ar>.`},
   words:["му́ха","молоко́","куда́","хорошо́","нелегко́","немно́жко","тебе́"],
   phrases:["Му́ха в молоке́.","Куда́ ты идёшь?","Тебе́ хорошо́?","Мне нелегко́."]},
  {en:"Help me!", ar:"ساعدني!",
   body:{en:`<ul><li>{не могу́} = I can't. {помогу́} = I'll help: one finished action, so it's the future.</li>
<li>Requests to a friend: after a vowel they end in {-й}: {пожале́й} (have pity), {переле́й} (pour it over). Otherwise in {-и}, like {обними́}.</li>
<li>{ча́шка} = cup, {ло́жка} = spoon. {лу́чше} = better.</li></ul>`,
         ar:`<ul><li>{не могу́} = لا أستطيع. {помогу́} = سأساعد: فعل واحد مكتمل، لذلك هو للمستقبل.</li>
<li>الطلب من صديق: بعد حرف علّة ينتهي بـ {-й}: {пожале́й} (ارحمي)، {переле́й} (اسكبي). وإلا فبـ {-и} مثل {обними́}.</li>
<li>{ча́шка} = فنجان، {ло́жка} = ملعقة. {лу́чше} = أفضل.</li></ul>`},
   words:["могу́","помогу́","пожале́й","переле́й","ча́шка","ло́жка","лу́чше","меня́"],
   phrases:["Я не могу́.","Я тебе́ помогу́.","Где ча́шка и ло́жка?"]}
 ]},
{id:"noch", kind:"poem", ru:"Ночь, у́лица, фона́рь, апте́ка…", by:"Алекса́ндр Блок", en:"Night, street, street lamp, pharmacy…", ar:"ليل، شارع، فانوس، صيدلية…", year:1912,
 ps:["no-is","v-prep"],
 pd:"Blok died in 1921; written in 1912",
 text:`Ночь, у́лица, фона́рь, апте́ка,
Бессмы́сленный и ту́склый свет.
Живи́ ещё хоть че́тверть ве́ка —
Всё бу́дет так. Исхо́да нет.

Умрёшь — начнёшь опя́ть снача́ла
И повтори́тся всё, как встарь:
Ночь, ледяна́я рябь кана́ла,
Апте́ка, у́лица, фона́рь.`,
 notes:[
  {id:"before", en:"Before you read", ar:"قبل أن تقرأ",
   body:{en:`<p>Eight lines, and one of the most quoted Russian poems. The first line is just four city nouns, with no verb: night, street, street lamp, pharmacy. The poem ends where it began, with the same four words.</p>
<p>Listen for {ночь}, {у́лица}, {фона́рь} and {апте́ка}. The rest of the poem is for listening: its words are glossed, not taught.</p>`,
         ar:`<p>ثمانية أسطر، ومن أكثر القصائد الروسية اقتباسًا. السطر الأول أربعة أسماء من المدينة بلا فعل: ليل، شارع، فانوس، صيدلية. وتنتهي القصيدة حيث بدأت، بالكلمات الأربع نفسها.</p>
<p>استمع⟦ي|⟧ لـ {ночь} و{у́лица} و{фона́рь} و{апте́ка}. بقية القصيدة للاستماع: كلماتها مشروحة، لا للحفظ.</p>`}},
  {id:"who", en:"Who is Blok", ar:"من هو بلوك",
   body:{en:`<p>Alexander Blok (1880–1921) was the great poet of St Petersburg. He wrote this poem in 1912. Russian poets love lines without verbs: Fet wrote a whole twelve-line poem with none, «Шёпот, ро́бкое дыха́нье».</p>`,
         ar:`<p>ألكسندر بلوك (1880–1921) شاعر سانت بطرسبرغ الكبير، كتب هذه القصيدة عام 1912. يحبّ الشعراء الروس الأسطر بلا أفعال: كتب فيت قصيدة كاملة من اثني عشر سطرًا بلا فعل واحد، «Шёпот, ро́бкое дыха́нье».</p>`}}
 ],
 lessons:[
  {en:"Four nouns, one picture", ar:"أربعة أسماء، صورة واحدة",
   body:{en:`<ul><li>Four nouns in a row make a whole picture: no verb needed.</li>
<li>{ночь → но́чью} = at night, like {о́сень → о́сенью}.</li>
<li>{на у́лице} = in the street (Russian says “on the street”), {в апте́ке} = in the pharmacy.</li>
<li>{фона́рь} = street lamp, {свет} = light.</li></ul>`,
         ar:`<ul><li>أربعة أسماء متتالية ترسم صورة كاملة: لا حاجة إلى فعل.</li>
<li>{ночь → но́чью} = في الليل، مثل {о́сень → о́сенью}.</li>
<li>{на у́лице} = في الشارع (الروسية تقول «على الشارع»)، {в апте́ке} = في الصيدلية.</li>
<li>{фона́рь} = فانوس الشارع، {свет} = ضوء.</li></ul>`},
   bridge:{en:`Four nouns and no verb is the Arabic nominal style at its barest: <ar>ليلٌ، شارعٌ، فانوسٌ، صيدليةٌ</ar> sounds just as natural.`,
           ar:`أربعة أسماء بلا فعل هي الأسلوب الاسمي في أبسط صوره: <ar>ليلٌ، شارعٌ، فانوسٌ، صيدليةٌ</ar> تبدو طبيعية بالعربية أيضًا.`},
   words:["ночь","но́чью","у́лица","фона́рь","апте́ка","свет"],
   phrases:["Но́чью на у́лице темно́.","Фона́рь на у́лице.","В апте́ке свет."]}
 ]},
{id:"pyat-minut", ru:"Пять мину́т", by:"Людми́ла Гу́рченко", en:"Five minutes", ar:"خمس دقائق", year:1956,
 video:"jH8HCdDcRjI",
 ps:["numbers","chunks","with"],
 notes:[
  {id:"before", en:"Before you listen", ar:"قبل أن تستمع",
   body:{en:`<p>From the New Year comedy «Карнава́льная ночь» (1956). Five minutes before midnight, the heroine sings that a lot can happen in five minutes. Russians still play it every 31 December.</p>
<p>The title comes back again and again: listen for {пять мину́т}.</p>`,
         ar:`<p>من الكوميديا الخاصة برأس السنة «Карнава́льная ночь» (1956). قبل منتصف الليل بخمس دقائق تغنّي البطلة أن أشياء كثيرة يمكن أن تحدث في خمس دقائق. وما زال الروس يشغّلونها كل 31 ديسمبر.</p>
<p>العنوان يعود مرة بعد مرة: استمع⟦ي|⟧ لـ {пять мину́т}.</p>`}},
  {id:"who", en:"Gurchenko and the New Year", ar:"غورتشينكو ورأس السنة",
   body:{en:`<p>Lyudmila Gurchenko (1935–2011) became a star overnight with this film, at 21. New Year, not Christmas, is the biggest holiday in Russia: the tree, the presents and the family dinner all belong to the night of 31 December.</p>`,
         ar:`<p>صارت ليودميلا غورتشينكو (1935–2011) نجمة بين ليلة وضحاها بهذا الفيلم، في الحادية والعشرين. رأس السنة، لا عيد الميلاد، هو أكبر عيد في روسيا: الشجرة والهدايا وعشاء العائلة كلها لليلة 31 ديسمبر.</p>`}}
 ],
 lessons:[
  {en:"Five minutes", ar:"خمس دقائق",
   body:{en:`<ul><li>After {пять} and higher, the counted word takes its “many of” form: {мину́та → пять мину́т}, {рубль → пять рубле́й}.</li>
<li>{С Но́вым го́дом!} = Happy New Year! Learn it whole.</li>
<li>{час} = hour, {мину́та} = minute.</li></ul>`,
         ar:`<ul><li>بعد {пять} وما فوقها يأخذ المعدود صيغة «الكثير من»: {мину́та → пять мину́т}، {рубль → пять рубле́й}.</li>
<li>{С Но́вым го́дом!} = سنة سعيدة! احفظ⟦ي|⟧ها كاملة.</li>
<li>{час} = ساعة، {мину́та} = دقيقة.</li></ul>`},
   bridge:{en:`Arabic also changes the counted word after numbers: <ar>ثلاث دقائق</ar> but <ar>عشرون دقيقة</ar>. Russian switches at five, Arabic at eleven.`,
           ar:`العربية أيضًا تغيّر المعدود بعد الأعداد: <ar>ثلاث دقائق</ar> لكن <ar>عشرون دقيقة</ar>. الروسية تتغيّر عند الخمسة، والعربية عند الحادي عشر.`},
   words:["пять","мину́та","час","но́вый","год"],
   phrases:["Пять мину́т, пожа́луйста.","Я жду пять мину́т.","С Но́вым го́дом!"]}
 ]},
{id:"ironiya", kind:"film", ru:"Иро́ния судьбы́", by:"Эльда́р Ряза́нов", en:"The Irony of Fate", ar:"سخرية القدر", year:1975,
 ps:["ty-vy","no-is","moy-tvoy","chunks"],
 notes:[
  {id:"before", en:"Before you watch", ar:"قبل المشاهدة",
   body:{en:`<p>A New Year fairy tale for adults, in two parts, about three hours. On 31 December the Moscow surgeon {Же́ня} goes to the banya with his friends, as every year. They drink too much, and he is put on a plane to Leningrad by mistake. He gives a taxi his address, and the street, the building and even the key all fit. Then the woman who lives there, {На́дя}, comes home, and her fiancé {Ипполи́т} is on his way.</p>
<p>It starts slowly and stays in two flats. Don't wait for action: it's all in the talk, the pauses and the songs.</p>`,
         ar:`<p>حكاية رأس سنة للكبار، في جزأين ونحو ثلاث ساعات. في 31 ديسمبر يذهب الجرّاح {Же́ня} من موسكو إلى الحمّام الروسي مع أصدقائه، ككل عام. يفرطون في الشرب، فيوضع بالخطأ في طائرة إلى لينينغراد. يعطي سائق التاكسي عنوانه، فإذا الشارع والمبنى وحتى المفتاح كلها مطابقة. ثم تعود صاحبة الشقة {На́дя}، وخطيبها {Ипполи́т} في الطريق.</p>
<p>يبدأ الفيلم ببطء ويبقى في شقّتين. لا تنتظر⟦ي|⟧ الأحداث السريعة: كل شيء في الكلام والصمت والأغاني.</p>`}},
  {id:"listen", en:"Catch these by ear", ar:"⟦التقطيها|التقطها⟧ بالسمع",
   body:{en:`<p>Short lines that come back again and again: {С наступа́ющим!}, {С Но́вым го́дом!}, {Подожди́те!}, {Не на́до!}, {Что вы здесь де́лаете?}, {Како́й кошма́р!}, {спаси́бо}, {коне́чно}.</p>`,
         ar:`<p>جمل قصيرة تتكرّر مرة بعد مرة: {С наступа́ющим!} و{С Но́вым го́дом!} و{Подожди́те!} و{Не на́до!} و{Что вы здесь де́лаете?} و{Како́й кошма́р!} و{спаси́бо} و{коне́чно}.</p>`}},
  {id:"why", en:"Why every New Year", ar:"لماذا كل رأس سنة",
   body:{en:`<p>It was first shown on 1 January 1976 and was a huge hit. It became a New Year's Eve habit only in the 1990s. Now it plays while the salads are cut, and everyone knows the lines. The idea is the one in the title. Life is arranged to be the same for everybody, everything is planned, even the wedding, and then one absurd accident lets two people choose for themselves.</p>`,
         ar:`<p>عُرض أول مرة في 1 يناير 1976 ونجح نجاحًا كبيرًا، لكنه لم يصبح عادة في ليلة رأس السنة إلا في التسعينيات. واليوم يعمل في الخلفية أثناء تقطيع السلطات، والجميع يحفظون جمله. والفكرة في العنوان، «سخرية القدر»: الحياة مرتّبة لتكون متشابهة للجميع، وكل شيء مخطّط حتى الزواج، ثم تأتي مصادفة عبثية تتيح لشخصين أن يختارا بنفسيهما.</p>`}}
 ],
 lessons:[
  {en:"It's New Year's Eve", ar:"إنها ليلة رأس السنة",
   body:{en:`<ul><li>{С наступа́ющим!} = Happy New Year, said before midnight: “with the coming one”. After midnight: {С Но́вым го́дом!}</li>
<li>{За любо́вь!} = To love! {за} opens a toast. They also drink to {сча́стье}, happiness.</li>
<li>{ёлка} is the New Year tree. {шампа́нское} is opened at midnight.</li></ul>`,
         ar:`<ul><li>{С наступа́ющим!} = سنة سعيدة، تُقال قبل منتصف الليل: «بالعام القادم». وبعد منتصف الليل: {С Но́вым го́дом!}</li>
<li>{За любо́вь!} = نخب الحبّ! بكلمة {за} يبدأ النخب. ويشربون أيضًا نخب {сча́стье}، السعادة.</li>
<li>{ёлка} شجرة رأس السنة. و{шампа́нское} تُفتح عند منتصف الليل.</li></ul>`},
   words:["но́вый","год","ёлка","шампа́нское","сча́стье","любо́вь"],
   phrases:["С наступа́ющим!","С Но́вым го́дом!","За любо́вь!"]},
  {en:"The banya and the plane", ar:"الحمّام والطائرة",
   body:{en:`<ul><li>{С лёгким па́ром!} is said to someone who has just washed: “with light steam”. It's in the film's title.</li>
<li>{Мне пора́.} = I have to go. {Счастли́вого пути́!} = Have a good trip!</li>
<li>{Ленингра́д} was the Soviet name of {Петербу́рг}, until 1991.</li></ul>`,
         ar:`<ul><li>{С лёгким па́ром!} تُقال لمن اغتسل للتوّ، حرفيًا «مع بخار خفيف». وهي في عنوان الفيلم.</li>
<li>{Мне пора́.} = عليّ أن أذهب. {Счастли́вого пути́!} = رحلة سعيدة!</li>
<li>{Ленингра́д} هو الاسم السوفيتي لمدينة {Петербу́рг} حتى عام 1991.</li></ul>`},
   bridge:{en:`{С лёгким па́ром!} is <ar>نعيمًا!</ar>`,
           ar:`{С лёгким па́ром!} هي <ar>نعيمًا!</ar>`},
   words:["ба́ня","друзья́","самолёт","аэропо́рт","Москва́","Ленингра́д"],
   phrases:["С лёгким па́ром!","Мне пора́.","Счастли́вого пути́!"]},
  {en:"Whose flat is it?", ar:"لمن هذه الشقة؟",
   body:{en:`<ul><li>Two people, one flat. Each asks the other: {Что вы здесь де́лаете?} What are you doing here?</li>
<li>Each is sure: {Я здесь живу́.} I live here. {Э́то моя́ кварти́ра!}</li>
<li>{Како́й кошма́р!} = What a nightmare! {како́й} makes an exclamation: what a…!</li></ul>`,
         ar:`<ul><li>شخصان وشقة واحدة. كلّ منهما يسأل الآخر: {Что вы здесь де́лаете?} ماذا تفعلون هنا؟</li>
<li>وكلّ منهما متأكّد: {Я здесь живу́.} أنا أسكن هنا. {Э́то моя́ кварти́ра!}</li>
<li>{Како́й кошма́р!} = يا للكابوس! و{како́й} للتعجّب: يا له من…!</li></ul>`},
   words:["кварти́ра","у́лица","дом","дверь","ключ","здесь"],
   phrases:["Кто вы?","Что вы здесь де́лаете?","Я здесь живу́.","Э́то моя́ кварти́ра!","Како́й кошма́р!"]},
  {en:"Wait, I'll explain!", ar:"انتظروا، سأشرح!",
   body:{en:`<ul><li>The words of the whole night: {подожди́те}, wait; {извини́те}, sorry; {Я вам всё объясню́.} I'll explain everything.</li>
<li>{Не на́до!} = Don't! or No need! {Не волну́йтесь!} = Don't worry!</li>
<li>{ничего́} is nothing, and also “it's all right”. г sounds like в: “nichevo”.</li></ul>`,
         ar:`<ul><li>كلمات الليلة كلها: {подожди́те} انتظروا، و{извини́те} عذرًا، و{Я вам всё объясню́.} سأشرح لكم كلّ شيء.</li>
<li>{Не на́до!} = لا تفعل! أو لا داعي! و{Не волну́йтесь!} = لا تقلقوا!</li>
<li>{ничего́} تعني «لا شيء»، وأيضًا «لا بأس». وحرف г فيها يُلفظ в.</li></ul>`},
   words:["подожди́те","извини́те","пожа́луйста","спаси́бо","коне́чно","ничего́","почему́"],
   phrases:["Подожди́те, пожа́луйста!","Что случи́лось?","Не на́до!","Не волну́йтесь!","Я вам всё объясню́."]},
  {en:"Who's who", ar:"من هو من",
   body:{en:`<ul><li>{Же́ня} is a surgeon in Moscow and lives with his {ма́ма}. {Га́ля} hopes to be his {неве́ста}.</li>
<li>{На́дя} is a teacher in Leningrad. {Ипполи́т} is her {жени́х}, or nearly.</li>
<li>They keep phoning the other city: {Алло́! Э́то Москва́?}</li></ul>`,
         ar:`<ul><li>{Же́ня} جرّاح في موسكو ويسكن مع {ма́ма}. و{Га́ля} تأمل أن تكون {неве́ста}، خطيبته.</li>
<li>{На́дя} معلّمة في لينينغراد. و{Ипполи́т} هو {жени́х}، خطيبها، أو يكاد.</li>
<li>ويتّصلون دائمًا بالمدينة الأخرى: {Алло́! Э́то Москва́?}</li></ul>`},
   words:["ма́ма","неве́ста","жени́х","хиру́рг","врач","учи́тельница","подру́га"],
   phrases:["Она́ учи́тельница, а он хиру́рг.","Э́то мой жени́х.","Алло́! Э́то Москва́?"]},
  {en:"Go! No, stay!", ar:"ارحلوا! لا، ابقوا!",
   body:{en:`<ul><li>{Уходи́те!} = Go away! With {не} it turns around: {Не уходи́те!} Don't leave! The root is {ход}, as in {вы́ход}.</li>
<li>{Кака́я га́дость!} = How disgusting! It's about the fish.</li>
<li>{Я вас люблю́.} = I love you, still with {вы}.</li></ul>`,
         ar:`<ul><li>{Уходи́те!} = ارحلوا! ومع {не} ينقلب المعنى: {Не уходи́те!} لا ترحلوا! والجذر {ход} كما في {вы́ход}.</li>
<li>{Кака́я га́дость!} = يا للقرف! والكلام عن السمك.</li>
<li>{Я вас люблю́.} = أحبّكم، وما زالت بصيغة {вы}.</li></ul>`},
   words:["уходи́те","ры́ба","люблю́","жизнь","у́тро","хорошо́"],
   phrases:["Не уходи́те!","Кака́я га́дость!","Я вас люблю́."]}
 ]},
{id:"sluzhebny", kind:"film", ru:"Служе́бный рома́н", by:"Эльда́р Ряза́нов", en:"Office Romance", ar:"قصة حبّ في المكتب", year:1977,
 ps:["ty-vy","nravitsya","acc-masc:pron","u-menya"],
 notes:[
  {id:"before", en:"Before you watch", ar:"قبل المشاهدة",
   body:{en:`<p>Moscow, autumn, an institute of statistics. {Новосе́льцев} is shy, clumsy and always short of money: he is bringing up two boys alone. An old friend, now a big man in the office, has an idea. To get promoted, he should be charming to the boss. But the boss is {Людми́ла Проко́фьевна}, strict, grey and frightening, and he has no talent for charm.</p>
<p>Two parts, a little over two and a half hours. It's a talking film, like «Иро́ния судьбы́», by the same director. People speak clearly and politely, because they're at work.</p>`,
         ar:`<p>موسكو، الخريف، مؤسسة للإحصاء. {Новосе́льцев} خجول ومرتبك ولا يكفيه المال أبدًا: يربّي ولدين وحده. صديق قديم صار مسؤولًا كبيرًا في المكتب يقترح عليه فكرة: كي يترقّى، عليه أن يتودّد إلى المديرة. لكن المديرة هي {Людми́ла Проко́фьевна}، صارمة ورمادية ومخيفة، وهو لا يعرف كيف يتودّد.</p>
<p>جزآن، أكثر قليلًا من ساعتين ونصف. إنه فيلم حوار مثل «Иро́ния судьбы́» وللمخرج نفسه. يتكلّم الناس فيه بوضوح وأدب، لأنهم في العمل.</p>`}},
  {id:"listen", en:"Catch these by ear", ar:"⟦التقطيها|التقطها⟧ بالسمع",
   body:{en:`<p>Office phrases you'll hear in real life too: {здра́вствуйте}, {Войди́те!}, {Сади́тесь!}, {извини́те}, {пожа́луйста}, {до свида́ния}.</p>
<p>And one name, again and again, in every tone from fear to love: {Людми́ла Проко́фьевна}.</p>`,
         ar:`<p>عبارات المكتب، وستسمع⟦ين|⟧ها في الحياة أيضًا: {здра́вствуйте} و{Войди́те!} و{Сади́тесь!} و{извини́те} و{пожа́луйста} و{до свида́ния}.</p>
<p>واسم واحد يتكرّر بكل نبرة، من الخوف إلى الحبّ: {Людми́ла Проко́фьевна}.</p>`}},
  {id:"why", en:"Why everyone knows it", ar:"لماذا يعرفه الجميع",
   body:{en:`<p>About 58 million people saw it in the cinema, more than any other Soviet film that year. The plot is a fairy tale, and Ryazanov's first title said so: “The tale of Cinderella the boss”. What stays is everything around it: packed trams in the morning, make-up at the desk, the queue, the gossip, and Moscow in yellow leaves. It is a portrait of lonely people who see each other every day.</p>`,
         ar:`<p>شاهده في السينما نحو 58 مليون شخص، أكثر من أي فيلم سوفيتي آخر في ذلك العام. القصة حكاية خيالية، وهذا ما قاله عنوان ريازانوف الأول: «حكاية سندريلا المديرة». لكن ما يبقى في الذاكرة هو كل ما حولها: الترام المزدحم صباحًا، والماكياج على المكتب، والطابور، والنميمة، وموسكو بأوراقها الصفراء. إنه صورة لأناس وحيدين يرى بعضهم بعضًا كل يوم.</p>`}}
 ],
 lessons:[
  {en:"At the office", ar:"في المكتب",
   body:{en:`<ul><li>{нача́льница} is a woman boss. A man is {нача́льник}.</li>
<li>{отчёт} is a report. Novoseltsev's is late and full of mistakes. {ци́фры} are the figures in it.</li>
<li>{Войди́те!} = Come in! {Сади́тесь!} = Sit down! Both are polite: {-те} goes with {вы}.</li></ul>`,
         ar:`<ul><li>{нача́льница} مديرة، وللرجل {нача́льник}.</li>
<li>{отчёт} تقرير. وتقرير نوفوسيلتسيف متأخّر ومليء بالأخطاء. و{ци́фры} هي الأرقام التي فيه.</li>
<li>{Войди́те!} = تفضّلوا بالدخول! و{Сади́тесь!} = تفضّلوا بالجلوس! وكلتاهما مهذّبة: {-те} ترافق {вы}.</li></ul>`},
   bridge:{en:`{ци́фра} comes from Arabic <ar>صفر</ar>, zero.`,
           ar:`{ци́фра} أصلها العربية <ar>صفر</ar>.`},
   words:["рабо́та","нача́льница","колле́га","отчёт","стати́стика","ци́фры"],
   phrases:["Она́ моя́ нача́льница.","Войди́те!","Сади́тесь, пожа́луйста!","Где отчёт?"]},
  {en:"Who's who", ar:"من هو من",
   body:{en:`<ul><li>{Ве́рочка} is the {секрета́рша}. She knows everything: clothes, gossip, how to walk.</li>
<li>{О́ля} is Novoseltsev's old {подру́га} from university. She writes a {письмо́}, and then another.</li>
<li>Asked about his children, Novoseltsev is so nervous that he says: {Ма́льчик и то́же ма́льчик.}</li></ul>`,
         ar:`<ul><li>{Ве́рочка} هي {секрета́рша}. تعرف كل شيء: الملابس والنميمة وكيف تمشي المرأة.</li>
<li>{О́ля} {подру́га} قديمة لنوفوسيلتسيف من أيام الجامعة. تكتب {письмо́}، ثم أخرى.</li>
<li>حين يُسأل نوفوسيلتسيف عن أولاده يرتبك حتى يقول: {Ма́льчик и то́же ма́льчик.}</li></ul>`},
   words:["секрета́рша","ма́льчик","де́вочка","де́ти","подру́га","письмо́"],
   phrases:["Ве́рочка — секрета́рша.","У вас есть де́ти?","Ма́льчик и то́же ма́льчик."]},
  {en:"A party, mushrooms, poetry", ar:"حفلة وفطر وشعر",
   body:{en:`<ul><li>{вечери́нка} is a party at home. The root is {ве́чер}, evening.</li>
<li>He has to start a conversation with the boss. He tries {грибы́}, mushrooms. Then {стихи́}, poems. Then, alas, singing.</li>
<li>{Како́й у́жас!} = How awful! Like {Како́й кошма́р!}</li></ul>`,
         ar:`<ul><li>{вечери́нка} حفلة في البيت. والجذر {ве́чер}، مساء، مثل «سهرة».</li>
<li>عليه أن يبدأ حديثًا مع المديرة. يجرّب {грибы́}، الفطر. ثم {стихи́}، الشعر. ثم، للأسف، الغناء.</li>
<li>{Како́й у́жас!} = يا للهول! مثل {Како́й кошма́р!}</li></ul>`},
   words:["вечери́нка","ве́чер","у́жин","грибы́","стихи́","пе́сня"],
   phrases:["Вы лю́бите стихи́?","Я люблю́ грибы́.","Како́й у́жас!"]},
  {en:"The insult and the apology", ar:"الإهانة والاعتذار",
   body:{en:`<ul><li>{мы́мра} is what the office calls her: an old grump. He says worse: {У вас вме́сто се́рдца ци́фры.}</li>
<li>{Как вам не сты́дно!} = You should be ashamed! A whole Soviet childhood is in this phrase.</li>
<li>{Прости́те меня́.} is deeper than {извини́те}: forgive me.</li></ul>`,
         ar:`<ul><li>{мы́мра} هي ما يسمّيها به المكتب: كئيبة عابسة. ويقول لها ما هو أسوأ: {У вас вме́сто се́рдца ци́фры.}</li>
<li>{Как вам не сты́дно!} = ألا تخجلون! في هذه العبارة طفولة سوفيتية كاملة.</li>
<li>{Прости́те меня́.} أعمق من {извини́те}: سامحوني.</li></ul>`},
   words:["мы́мра","се́рдце","вме́сто","голова́","извини́те"],
   phrases:["Она́ не мы́мра!","У вас вме́сто се́рдца ци́фры.","Как вам не сты́дно!","Прости́те меня́."]},
  {en:"Boots, shoes, a new dress", ar:"جزمة وحذاء وفستان جديد",
   body:{en:`<ul><li>{сапоги́} are boots. {ту́фли} are smart shoes. {пла́тье} is a dress.</li>
<li>{Вам о́чень идёт!} = It really suits you! Word for word: it walks to you very much.</li>
<li>{Хоро́шие сапоги́, на́до брать!} is Verochka's line. People still say it about anything worth grabbing.</li></ul>`,
         ar:`<ul><li>{сапоги́} جزمة، و{ту́фли} حذاء أنيق، و{пла́тье} فستان.</li>
<li>{Вам о́чень идёт!} = يليق بكم كثيرًا! وحرفيًا: «يمشي إليكم كثيرًا».</li>
<li>{Хоро́шие сапоги́, на́до брать!} جملة فيروتشكا، وما زالت تُقال عن أي شيء يستحقّ الشراء.</li></ul>`},
   words:["мо́да","сапоги́","ту́фли","пла́тье","краси́вый"],
   phrases:["Вам о́чень идёт!","Како́е краси́вое пла́тье!","Хоро́шие сапоги́, на́до брать!"]},
  {en:"Snow in September", ar:"ثلج في سبتمبر",
   body:{en:`<ul><li>{пого́да} is the weather. {снег} is snow, {ве́тер} is wind, {дождь} is rain.</li>
<li>Snow walks too: {Идёт снег.} It's snowing.</li>
<li>{У приро́ды нет плохо́й пого́ды.} Nature has no bad weather: the first line of the film's best-known song. Russians say it when it pours.</li></ul>`,
         ar:`<ul><li>{пого́да} الطقس. و{снег} ثلج، و{ве́тер} ريح، و{дождь} مطر.</li>
<li>والثلج «يمشي» أيضًا: {Идёт снег.} الثلج يتساقط.</li>
<li>{У приро́ды нет плохо́й пого́ды.} ليس في الطبيعة طقس سيّئ: مطلع أشهر أغاني الفيلم، ويقولها الروس حين ينهمر المطر.</li></ul>`},
   words:["пого́да","снег","ве́тер","дождь","приро́да","о́сень"],
   phrases:["Идёт снег.","Сего́дня плоха́я пого́да.","У приро́ды нет плохо́й пого́ды."]},
  {en:"Flowers on the desk", ar:"زهور على المكتب",
   body:{en:`<ul><li>{Э́то вам!} = This is for you! Said with {цветы́}, flowers.</li>
<li>{Вы мне нра́витесь.} = I like you, still with {вы}. To a friend: {Ты мне нра́вишься.}</li>
<li>{пра́вда} is the truth. {Э́то пра́вда?} = Is it true? Somebody at the office always knows.</li></ul>`,
         ar:`<ul><li>{Э́то вам!} = هذا لكم! تُقال مع {цветы́}، الزهور.</li>
<li>{Вы мне нра́витесь.} = تعجبونني، وما زالت بصيغة {вы}. وللصديقة أو الصديق: {Ты мне нра́вишься.}</li>
<li>{пра́вда} الحقيقة. {Э́то пра́вда?} = هل هذا صحيح؟ وفي المكتب دائمًا من يعرف.</li></ul>`},
   words:["цветы́","пра́вда","любо́вь","жизнь","почему́"],
   phrases:["Э́то вам!","Вы мне нра́витесь.","Э́то пра́вда?","Я вас не понима́ю."]}
 ]},
{id:"golova", ru:"Жить в твое́й голове́", by:"Земфи́ра", en:"To live in your head", ar:"أن أعيش في رأسك", year:2013,
 video:"lfLBb-Q4hlc",
 lyrics:"https://lyricstranslate.com/en/zhit-v-tvoey-golove-%D0%B6%D0%B8%D1%82%D1%8C-%D0%B2-%D1%82%D0%B2%D0%BE%D0%B5%D0%B9-%D0%B3%D0%BE%D0%BB%D0%BE%D0%B2%D0%B5-live-your-head.html",
 ps:["no-is","v-prep","moy-tvoy","acc-masc:pron","ya-form","ya-form:inf","chunks","with"],
 notes:[
  {id:"before", en:"Before you listen", ar:"قبل أن تستمع",
   body:{en:`<p>This is the title song of Zemfira's sixth album, released in February 2013, and the first song on it. The black-and-white video was directed by her long-time collaborator, the film-maker Renata Litvinova.</p>
<p>The song is about living inside another person's thoughts. It sounds calm, but the feelings in it are strong, and not all of them are gentle. On the first listen, don't try to follow every word. Catch three: {жить}, {голове́}, {тебя́}.</p>`,
         ar:`<p>هذه هي الأغنية التي يحمل اسمَها الألبومُ السادس لزيمفيرا، الصادر في فبراير 2013، وهي أولى أغانيه. أخرجت الفيديو بالأبيض والأسود شريكتها الفنية منذ سنوات، المخرجة ريناتا ليتفينوفا.</p>
<p>الأغنية عن العيش داخل أفكار شخص آخر. تبدو هادئة، لكن مشاعرها قوية، وليست كلها لطيفة. في الاستماع الأول لا تحاول⟦ي|⟧ أن تتابع⟦ي|⟧ كل كلمة. التقط⟦ي|⟧ ثلاثًا فقط: {жить}، {голове́}، {тебя́}.</p>`}},
  {id:"who", en:"Who is Zemfira", ar:"من هي زيمفيرا",
   body:{en:`<p>Zemfira Ramazanova comes from Ufa and broke through in the late 1990s. She writes, arranges and produces her own music, and she is one of the most influential voices in Russian-language rock.</p>`,
         ar:`<p>زيمفيرا رامازانوفا من مدينة أوفا، واشتهرت في أواخر التسعينيات. تكتب موسيقاها وتوزّعها وتنتجها بنفسها، وهي من أكثر الأصوات تأثيرًا في موسيقى الروك باللغة الروسية.</p>`}},
  {id:"sounds", en:"Sounds to listen for", ar:"أصوات انتبه⟦ي|⟧ لها",
   body:{en:`<ul><li>The {ж} of {жить} is the <ar>ج</ar> of Levantine and Maghrebi Arabic, as in <ar>جميل</ar>.</li>
<li>Only a stressed {о} sounds like о. In {голова́} the first two sound like а.</li>
<li>{ь} has no sound of its own. It makes the т at the end of {жить} soft and light.</li>
<li>Hard {л} is the heavy <ar>ل</ar> of <ar>الله</ar>; soft {ль} is the light <ar>ل</ar> of <ar>ليل</ar>. You hear both in {люби́ть}, {голова́}.</li></ul>`,
         ar:`<ul><li>حرف {ж} في {жить} هو <ar>ج</ar> كما تُنطق في الشام والمغرب، مثل <ar>جميل</ar>.</li>
<li>الـ {о} المنبورة وحدها تُنطق о. في {голова́} تُنطق الأوليان مثل а.</li>
<li>{ь} لا صوت لها. هي تجعل الـ т في آخر {жить} رقيقة وخفيفة.</li>
<li>الـ {л} الصلبة هي اللام المفخّمة في <ar>الله</ar>، والـ {ль} الليّنة هي اللام المرقّقة في <ar>ليل</ar>. تسمع⟦ين|⟧هما في {люби́ть} و{голова́}.</li></ul>`}}
 ],
 lessons:[
  {en:"From the title", ar:"من العنوان",
   body:{en:`<p>{Жить в твое́й голове́} means “to live in your head”. Three building blocks are inside:</p>
<ul><li>{жить} is the dictionary form, ending in {-ть}: “to live”. After {хочу́} it stays like this: {Я хочу́ жить в Пари́же.}</li>
<li>{голова́ → в голове́}: after {в}, a place word takes the where-ending {-е}.</li>
<li>{твоя́ → твое́й}: “your” takes a where-ending too when the word after {в} is feminine. Learn {в твое́й} and {в мое́й} whole for now.</li></ul>
<p>{тебя́} is “you” as the object: {Я люблю́ тебя́.} The order is free: {Я тебя́ люблю́} means the same.</p>`,
         ar:`<p>{Жить в твое́й голове́} تعني «أن أعيش في رأسك». في العنوان ثلاث قطع بناء:</p>
<ul><li>{жить} صيغة المصدر، تنتهي بـ {-ть}: «أن يعيش». وبعد {хочу́} تبقى كما هي: {Я хочу́ жить в Пари́же.} أريد أن أسكن في باريس.</li>
<li>{голова́ → в голове́}: بعد {в} تأخذ كلمة المكان نهاية المكان {-е}.</li>
<li>{твоя́ → твое́й}: كلمة «ـكِ / ـكَ» تأخذ نهاية المكان أيضًا إذا كانت الكلمة بعد {в} مؤنثة. احفظ⟦ي|⟧ {в твое́й} و{в мое́й} كاملتين الآن.</li></ul>
<p>{тебя́} هي «ـكِ / ـكَ» مفعولًا به: {Я люблю́ тебя́.} أحبّك. والترتيب حرّ: {Я тебя́ люблю́} بالمعنى نفسه.</p>`},
   bridge:{en:`After <ar>في</ar> Arabic changes the ending too: <ar>في الرأسِ</ar>. And <ar>أحبّك</ar> glues “you” to the verb, where Russian keeps it as its own word, {тебя́}.`,
           ar:`بعد <ar>في</ar> تتغيّر النهاية في العربية أيضًا: <ar>في الرأسِ</ar>. و<ar>أحبّك</ar> تلصق الضمير بالفعل، أمّا الروسية فتجعله كلمة مستقلّة: {тебя́}.`},
   words:["жить","голова́","ты","тебя́","твой","люби́ть","и"],
   phrases:["Жить в твое́й голове́.","Я люблю́ тебя́.","Я хочу́ жить в Пари́же.","Где ты?","Э́то твой телефо́н?","У меня́ боли́т голова́."]},
  {en:"The strong words", ar:"الكلمات القوية",
   body:{en:`<p>The song's strongest words are long, but they are built from pieces:</p>
<ul><li>{-о} at the end turns a describing word into “how”: {отча́янно} desperately, {неосо́знанно} without realising.</li>
<li>{не-} at the front flips the meaning, like un- or in-: {неопра́вданно} = without good reason.</li>
<li>The song puts {люби́ть} and {уби́ть} side by side: to love and to kill, one sound apart.</li></ul>`,
         ar:`<p>أقوى كلمات الأغنية طويلة، لكنها مبنية من قطع:</p>
<ul><li>{-о} في آخر الصفة تجعلها حالًا تجيب عن «كيف»: {отча́янно} بيأس، {неосо́знанно} دون وعي.</li>
<li>{не-} في أولها تقلب المعنى، مثل <ar>غير</ar> و<ar>لا</ar>: {неопра́вданно} = بلا مبرّر.</li>
<li>الأغنية تضع {люби́ть} و{уби́ть} جنبًا إلى جنب: أن يحبّ وأن يقتل، بينهما صوت واحد.</li></ul>`},
   bridge:{en:`Arabic marks “how” with an ending as well: <ar>سريعًا</ar>, <ar>فجأةً</ar>. Russian {-о} does the same job.`,
           ar:`العربية تضع علامة الحال في الآخر أيضًا: <ar>سريعًا</ar>، <ar>فجأةً</ar>. والـ {-о} الروسية تقوم بالعمل نفسه.`},
   words:["уби́ть","отча́янно","неопра́вданно","неосо́знанно"],
   phrases:["Я отча́янно хочу́ спать.","Э́то неопра́вданно до́рого."]},
  {en:"Around us: city, sky, ocean", ar:"حولنا: المدينة والسماء والمحيط",
   body:{en:`<p>Everyday words for the next songs, in sentences about a city, a room and a long distance:</p>
<ul><li>{го́род → города́}: in the plural the stress jumps to the end.</li>
<li>{ого́нь} is fire; {огни́} are lights, like the lights of a city at night.</li>
<li>{Ме́жду на́ми} = between us. Learn it whole.</li>
<li>{не́бо} is an “it” word, so “one” is {одно́}: {Не́бо одно́.}</li></ul>`,
         ar:`<p>كلمات يومية للأغاني القادمة، في جمل عن مدينة وغرفة ومسافة بعيدة:</p>
<ul><li>{го́род → города́}: في الجمع يقفز النبر إلى الآخر.</li>
<li>{ого́нь} نار، و{огни́} أضواء، مثل أضواء المدينة في الليل.</li>
<li>{Ме́жду на́ми} = بيننا. احفظ⟦ي|⟧ها كاملة.</li>
<li>{не́бо} كلمة محايدة، لذلك «واحدة» هي {одно́}: {Не́бо одно́.} السماء واحدة.</li></ul>`},
   words:["океа́н","го́род","города́","любо́вь","ко́мната","не́бо","ого́нь","огни́","вино́"],
   phrases:["Ме́жду на́ми океа́н.","Я живу́ в Петербу́рге, а ты в Пари́же.","Моя́ любо́вь живёт в Пари́же.","В мое́й ко́мнате ко́фе и вино́.","Не́бо в Петербу́рге и в Пари́же одно́.","Огни́ в го́роде, а я в ко́мнате."]}
 ]},
{id:"ty-i-vy", kind:"poem", ru:"Ты и вы", by:"Алекса́ндр Пу́шкин", en:"Thou and you", ar:"«ты» و«вы»", year:1828,
 ps:["ty-vy","with"],
 pd:"Pushkin died in 1837; written in 1828",
 text:`Пусто́е вы серде́чным ты
Она́, обмо́лвясь, замени́ла,
И все счастли́вые мечты́
В душе́ влюблённой возбуди́ла.
Пред ней заду́мчиво стою́,
Свести́ оче́й с неё нет си́лы;
И говорю́ ей: как вы ми́лы!
И мы́слю: как тебя́ люблю́!`,
 notes:[
  {id:"before", en:"Before you read", ar:"قبل أن تقرأ",
   body:{en:`<p>Eight lines about a slip of the tongue. The woman he loves says {ты} to Pushkin instead of {вы}, by accident, and that one word sets him dreaming. Out loud he still answers politely, with {вы}. Inside, he says {ты}.</p>
<p>Catch the last two lines: {как вы ми́лы!}, how sweet you are (polite), and {как тебя́ люблю́!}, how I love you (close).</p>`,
         ar:`<p>ثمانية أسطر عن زلّة لسان. المرأة التي يحبّها تقول لبوشكين {ты} بدل {вы}، بالخطأ، وهذه الكلمة الواحدة تطلق أحلامه. بصوت عالٍ ما زال يجيبها بأدب، بـ{вы}. وفي داخله يقول {ты}.</p>
<p>انتبه⟦ي|⟧ إلى السطرين الأخيرين: {как вы ми́лы!}، ما ألطف حضرتك (باحترام)، و{как тебя́ люблю́!}، كم أحبّك (بقرب).</p>`}},
  {id:"who", en:"Who is Pushkin", ar:"من هو بوشكين",
   body:{en:`<p>Alexander Pushkin (1799–1837) is to Russian what Shakespeare is to English, or al-Mutanabbi to Arabic: everyone quotes him, often without knowing it. His great-grandfather, Abram Gannibal, was born in Africa, taken as a boy to Istanbul and then to the court of Peter the Great. In 1824 Pushkin wrote «Подража́ния Кора́ну», nine poems after verses of the Quran. His birthday, 6 June, is Russian Language Day.</p>`,
         ar:`<p>ألكسندر بوشكين (1799–1837) هو للروسية ما شكسبير للإنجليزية، أو المتنبي للعربية: الجميع يقتبسونه، وكثيرًا دون أن يعرفوا. وُلد جدّ أمّه، أبرام غانيبال، في أفريقيا، وأُخذ صبيًّا إلى إسطنبول ثم إلى بلاط بطرس الأكبر. وفي عام 1824 كتب بوشكين «Подража́ния Кора́ну»، تسع قصائد مستوحاة من آيات القرآن. ويوم ميلاده، 6 يونيو، هو يوم اللغة الروسية.</p>`}}
 ],
 lessons:[
  {en:"ты inside, вы outside", ar:"ты في الداخل، вы في الخارج",
   body:{en:`<ul><li>She switched from {вы} to {ты}; out loud, he didn't.</li>
<li>{как вы ми́лы!} how sweet you are · {как тебя́ люблю́!} how I love you</li>
<li>{серде́чным ты}: “with a heartfelt ты”, the with-form. She replaced вы with ты.</li>
<li>{мечта́} dream · {душа́} soul, and {в душе́} in the soul, the where-form.</li></ul>`,
         ar:`<ul><li>انتقلت هي من {вы} إلى {ты}؛ أما هو فلم ينتقل بصوت عالٍ.</li>
<li>{как вы ми́лы!} ما ألطف حضرتك · {как тебя́ люблю́!} كم أحبّك</li>
<li>{серде́чным ты}: «بـ ты قلبية»، صيغة «مع». استبدلت ты بـ вы.</li>
<li>{мечта́} حلم · {душа́} روح، و{в душе́} في الروح، صيغة المكان.</li></ul>`},
   bridge:{en:`Arabic love poetry slides between <ar>أنتِ</ar> and the distant third person (<ar>هي</ar>, <ar>ليلى</ar>) the same way: how you address someone is how close you dare to be.`,
           ar:`الغزل العربي يتنقّل بالطريقة نفسها بين <ar>أنتِ</ar> وضمير الغائب البعيد (<ar>هي</ar>، <ar>ليلى</ar>): طريقة المخاطبة تقول كم تجرؤ على الاقتراب.`},
   words:["ты","вы","мечта́","душа́"],
   phrases:["Мо́жно на ты?","Как я тебя́ люблю́!"]}
 ]},
{id:"monopoliya", ru:"Монопо́лия", by:"Моне́точка", en:"Monopoly", ar:"مونوبولي", year:2024,
 video:"vwsSW-xXikw",
 ps:["ya-form:imp","v-prep","u-menya:net","no-is"],
 notes:[
  {id:"before", en:"Before you listen", ar:"قبل أن تستمع",
   body:{en:`<p>From the same 2024 album as «Вы́ше крыш», «Моли́твы. Анекдо́ты. То́сты.» A friendly board game slowly turns into “wild capitalism”, the name Russians give the 1990s: deals, bribes and friends in high places, sung with a wink.</p>
<p>The verses are fast. The chorus keeps returning to two words, {монопо́лия} and {ме́тод}. On the first listen, catch the game words you know: {банк}, {у́лица}, {тюрьма́}, {счёт}.</p>`,
         ar:`<p>من ألبوم 2024 نفسه الذي فيه «Вы́ше крыш»، «Моли́твы. Анекдо́ты. То́сты.». لعبة لوحية ودّية تتحوّل شيئًا فشيئًا إلى «الرأسمالية المتوحّشة»، وهو الاسم الذي يطلقه الروس على التسعينيات: صفقات ورشاوى وأصدقاء في المناصب العليا، بنبرة ساخرة.</p>
<p>المقاطع سريعة. واللازمة تعود دائمًا إلى كلمتين: {монопо́лия} و{ме́тод}. في الاستماع الأول التقط⟦ي|⟧ كلمات اللعبة التي تعرف⟦ين|⟧ها: {банк}، {у́лица}، {тюрьма́}، {счёт}.</p>`}},
  {id:"film", en:"In a Spider-Man film", ar:"في فيلم «الرجل العنكبوت»",
   body:{en:`<p>In 2026 the song played in the Marvel film «Челове́к-пау́к. Но́вый день» (Spider-Man: New Day), a rare Russian-language song in a Hollywood blockbuster. In Ukrainian cinemas the scene was cut by the distributor.</p>
<p>Monetochka also put out a video made with AI image tools, styled like a 1990s VHS clip. Many fans criticised the use of AI; she hid it for a while, then brought it back, saying the idea still came from people.</p>`,
         ar:`<p>في عام 2026 ظهرت الأغنية في فيلم مارفل «Челове́к-пау́к. Но́вый день» (الرجل العنكبوت: يوم جديد)، وهي حالة نادرة لأغنية بالروسية في فيلم هوليوودي ضخم. وفي دور السينما الأوكرانية حذف الموزّع هذا المشهد.</p>
<p>وأصدرت مونيتوتشكا أيضًا فيديو صُنع بأدوات الصور بالذكاء الاصطناعي على طراز مقاطع الفيديو في التسعينيات. انتقد كثير من المعجبين استخدام الذكاء الاصطناعي، فأخفته فترة ثم أعادته، وقالت إن الفكرة ما زالت من صنع البشر.</p>`}}
 ],
 lessons:[
  {en:"Around the board", ar:"حول اللوحة",
   body:{en:`<ul><li>{банк}, {у́лица}, {тюрьма́}: the board in three words. {в тюрьме́} = in jail.</li>
<li>One die is a {ку́бик}, a “little cube”. Dice are also {ко́сти}, “bones”. Two the same is a {дубль}.</li>
<li>{ка́рточка} is a small card: {ка́рта} with the small, friendly ending {-очка}.</li>
<li>{счёт} is the score, a bank account and the bill in a café.</li></ul>`,
         ar:`<ul><li>{банк}، {у́лица}، {тюрьма́}: اللوحة في ثلاث كلمات. {в тюрьме́} = في السجن.</li>
<li>حجر النرد الواحد {ку́бик}، أي «مكعّب صغير». ويُسمّى النرد أيضًا {ко́сти}، أي «عظام». ورقمان متشابهان {дубль}.</li>
<li>{ка́рточка} بطاقة صغيرة: {ка́рта} مع نهاية التصغير والتحبّب {-очка}.</li>
<li>{счёт} هو النتيجة والحساب في البنك والحساب في المقهى.</li></ul>`},
   bridge:{en:`{счёт} is <ar>حساب</ar> exactly: both come from “to count”, and both mean the score, the account and the bill.`,
           ar:`{счёт} هي <ar>حساب</ar> تمامًا: كلتاهما من «العدّ»، وكلتاهما تعني النتيجة والحساب في البنك وفاتورة المقهى.`},
   words:["банк","у́лица","тюрьма́","ку́бик","ко́сти","дубль","ка́рточка","счёт"],
   phrases:["У меня́ дубль!","Я в тюрьме́.","Твой ход!"]},
  {en:"The method", ar:"الطريقة",
   body:{en:`<ul><li>{монопо́лия} ends in {-ия}, so it's a “she” word, like {информа́ция}.</li>
<li>{ме́тод} = method, stressed on the first syllable.</li>
<li>{депута́т} = a member of parliament.</li>
<li>{взя́тка} = a bribe. {рэ́кет} = a protection racket, a word every Russian links with the 1990s.</li></ul>`,
         ar:`<ul><li>{монопо́лия} تنتهي بـ {-ия}، فهي كلمة مؤنثة مثل {информа́ция}.</li>
<li>{ме́тод} = طريقة، والنبر على المقطع الأول.</li>
<li>{депута́т} = نائب في البرلمان.</li>
<li>{взя́тка} = رشوة. {рэ́кет} = ابتزاز وإتاوة، كلمة يربطها كل روسي بالتسعينيات.</li></ul>`},
   bridge:{en:`Arabic borrowed the game's name (<ar>مونوبولي</ar>), but for the idea it has its own word: <ar>احتكار</ar>, from <ar>حكر</ar>, “to hoard”.`,
           ar:`استعارت العربية اسم اللعبة (<ar>مونوبولي</ar>)، لكن للفكرة كلمتها الخاصة: <ar>احتكار</ar> من <ar>حكر</ar>.`},
   words:["монопо́лия","ме́тод","депута́т","взя́тка","рэ́кет","игра́"],
   phrases:["Монопо́лия — э́то игра́.","Э́то мой ме́тод.","Депута́т в тюрьме́."]}
 ]},
{id:"vyshe", ru:"Вы́ше крыш", by:"Моне́точка", en:"Higher than the roofs", ar:"أعلى من السطوح", year:2024,
 video:"FypH_UrpMSU",
 lyrics:"https://lyricstranslate.com/en/monetochka-vyshe-krysh-lyrics",
 translation:"https://lyricstranslate.com/en/monetochka-vyshe-krysh-english",
 ps:["no-is","v-prep","v-prep:to","u-menya:net","moy-tvoy:adj","ya-form","idu-edu"],
 notes:[
  {id:"before", en:"Before you listen", ar:"قبل أن تستمع",
   body:{en:`<p>The last song on Monetochka's 2024 album «Моли́твы. Анекдо́ты. То́сты.» Somewhere above the roofs, a full plane flies between four cities. Reviewers heard it as a hopeful picture of a time when people travel freely again.</p>
<p>The verses are fast and full of words; don't chase them. The chorus comes back three times: listen for the four cities, {Москва́}, {Пари́ж}, {Ки́ев}, {Петербу́рг}, and for who is on board.</p>`,
         ar:`<p>آخر أغنية في ألبوم مونيتوتشكا لعام 2024 «Моли́твы. Анекдо́ты. То́сты.». في مكانٍ ما فوق السطوح تطير طائرة ممتلئة بين أربع مدن. رأى النقّاد فيها صورة متفائلة لزمن يسافر فيه الناس بحرية من جديد.</p>
<p>المقاطع سريعة ومليئة بالكلمات، فلا تلاحق⟦ي|⟧ها. اللازمة تعود ثلاث مرات: استمع⟦ي|⟧ للمدن الأربع، {Москва́} و{Пари́ж} و{Ки́ев} و{Петербу́рг}، ولمن في الطائرة.</p>`}},
  {id:"who", en:"Who is Monetochka", ar:"من هي مونيتوتشكا",
   body:{en:`<p>Liza Monetochka, from Yekaterinburg, became famous in 2017–2018 with witty, ironic songs about growing up. After speaking out against the war in Ukraine she left Russia; she now lives in Lithuania.</p>`,
         ar:`<p>ليزا مونيتوتشكا من مدينة يكاترينبورغ، اشتهرت في 2017–2018 بأغانٍ ذكية وساخرة عن الكبر. بعد أن عارضت الحرب في أوكرانيا غادرت روسيا، وتعيش الآن في ليتوانيا.</p>`}}
 ],
 lessons:[
  {en:"The flight", ar:"الرحلة",
   body:{en:`<ul><li>{вы́ше крыш} = higher than the roofs. After {вы́ше} (higher) the thing you compare with takes its “of” form: {кры́ша → крыш}. Learn it whole.</li>
<li>{где́-то} = somewhere. {-то} turns a question word into “some-”.</li>
<li>{рейс} = a flight, {самолёт} = a plane, {звук} = sound.</li>
<li>{Рейс Москва́ — Пари́ж.}: on tickets and boards the dash means “to”.</li></ul>`,
         ar:`<ul><li>{вы́ше крыш} = أعلى من السطوح. بعد {вы́ше} (أعلى) يأخذ ما نقارن به صيغة «مِن»: {кры́ша → крыш}. احفظ⟦ي|⟧ها كاملة.</li>
<li>{где́-то} = في مكانٍ ما. {-то} تجعل كلمة السؤال «ما»: أين ← في مكانٍ ما.</li>
<li>{рейс} = رحلة جوية، {самолёт} = طائرة، {звук} = صوت.</li>
<li>{Рейс Москва́ — Пари́ж.}: على التذاكر واللوحات تعني الشَّرطة «إلى».</li></ul>`},
   words:["самолёт","рейс","звук","вы́ше","кры́ша","где́-то"],
   phrases:["Самолёт вы́ше крыш.","Рейс Москва́ — Пари́ж."]},
  {en:"Four cities", ar:"أربع مدن",
   body:{en:`<ul><li>City names take the where-ending like any word: {в Москве́}, {в Пари́же}, {в Ки́еве}, {в Петербу́рге}.</li>
<li>Going there: {Мы е́дем в Пари́ж.} No change after {в} when you go somewhere in a “he” word.</li>
<li>People often call St Petersburg simply {Пи́тер}.</li></ul>`,
         ar:`<ul><li>أسماء المدن تأخذ نهاية المكان مثل أي كلمة: {в Москве́}، {в Пари́же}، {в Ки́еве}، {в Петербу́рге}.</li>
<li>الذهاب إليها: {Мы е́дем в Пари́ж.} نحن ذاهبون إلى باريس. لا تغيير بعد {в} عند الذهاب إلى كلمة مذكّرة.</li>
<li>كثيرًا ما يسمّي الناس سانت بطرسبرغ ببساطة {Пи́тер}.</li></ul>`},
   words:["Москва́","Пари́ж","Ки́ев","Петербу́рг"],
   phrases:["Я живу́ в Петербу́рге.","Мы е́дем в Пари́ж."]},
  {en:"Everyone on board", ar:"الجميع على متن الطائرة",
   body:{en:`<ul><li>Many: {ба́бушка → ба́бушки}, {неве́ста → неве́сты}: most {-а} words end in {-ы} or {-и}. {брат → бра́тья} is irregular.</li>
<li>{нет ме́ста} = there's no room: after {нет}, the “of” form, like {нет вре́мени}.</li>
<li>{мой ми́лый друг} = my dear friend: {ми́лый} follows {друг}, a “he” word.</li></ul>`,
         ar:`<ul><li>الجمع: {ба́бушка → ба́бушки}، {неве́ста → неве́сты}: معظم الكلمات المنتهية بـ {-а} تنتهي بـ {-ы} أو {-и}. و{брат → бра́тья} شاذّة.</li>
<li>{нет ме́ста} = لا مكان: بعد {нет} تأتي صيغة «مِن»، مثل {нет вре́мени}.</li>
<li>{мой ми́лый друг} = صديقي العزيز: {ми́лый} تتبع {друг} المذكّرة.</li></ul>`},
   words:["бра́тья","ба́бушки","неве́сты","друг","ми́лый","коне́чно","ме́сто"],
   phrases:["В самолёте нет ме́ста.","Бра́тья и ба́бушки в самолёте.","Ты мой ми́лый друг."]}
 ]},
{id:"khorosho", kind:"poem", ru:"Что тако́е хорошо́ и что тако́е пло́хо?", by:"Влади́мир Маяко́вский", en:"What is good and what is bad?", ar:"ما الجيّد وما السيّئ؟", year:1925,
 ps:["no-is"],
 pd:"Mayakovsky died in 1930; written in 1925",
 text:`Кро́шка сын к отцу́ пришёл,
и спроси́ла кро́ха:
— Что тако́е хорошо́
и что тако́е пло́хо? —

У меня́ секре́тов нет, —
слу́шайте, дети́шки, —
па́пы э́того отве́т
помеща́ю в кни́жке.

— Е́сли ве́тер кры́ши рвёт,
е́сли град загро́хал, —
ка́ждый зна́ет — э́то вот
для прогу́лок пло́хо.

Дождь пока́пал и прошёл.
Со́лнце в це́лом све́те.
Э́то — о́чень хорошо́
и больши́м и де́тям.

Е́сли сын черне́е но́чи,
грязь лежи́т на ро́жице, —
я́сно, э́то пло́хо о́чень
для ребя́чьей ко́жицы.

Е́сли ма́льчик лю́бит мы́ло
и зубно́й порошо́к,
э́тот ма́льчик о́чень ми́лый,
поступа́ет хорошо́.

Е́сли бьёт дрянно́й драчу́н
сла́бого мальчи́шку,
я тако́го не хочу́
да́же вста́вить в кни́жку.

Э́тот вот кричи́т: — Не тро́жь
тех, кто ме́ньше ро́стом! —
Э́тот ма́льчик так хоро́ш,
загляде́нье про́сто!

Е́сли ты порва́л подря́д
кни́жицу и мя́чик,
октября́та говоря́т:
плохова́тый ма́льчик.

Е́сли ма́льчик лю́бит труд,
ты́чет в кни́жку па́льчик,
про тако́го пи́шут тут:
он хоро́ший ма́льчик.

От воро́ны карапу́з
убежа́л, зао́хав.
Ма́льчик э́тот про́сто трус.
Э́то о́чень пло́хо.

Э́тот, хоть и сам с вершо́к,
спо́рит с гро́зной пти́цей.
Хра́брый ма́льчик, хорошо́,
в жи́зни пригоди́тся.

Э́тот в грязь поле́з и рад,
что грязна́ руба́ха.
Про тако́го говоря́т:
он плохо́й, неря́ха.

Э́тот чи́стит ва́ленки,
мо́ет сам гало́ши.
Он хотя́ и ма́ленький,
но вполне́ хоро́ший.

По́мни э́то ка́ждый сын.
Знай любо́й ребёнок:
вы́растет из сы́на свин,
е́сли сын — свинёнок.

Ма́льчик ра́достный пошёл,
и реши́ла кро́ха:
«Бу́ду де́лать хорошо́,
и не бу́ду — пло́хо».`,
 notes:[
  {id:"before", en:"Before you read", ar:"قبل أن تقرأ",
   body:{en:`<p>A rhymed dialogue for children: a little son comes to his father and asks what is good and what is bad. The father answers with small scenes: a storm, a dirty boy and a clean one, a bully and a brave boy. The lines are short and full of everyday words.</p>
<p>Listen for {хорошо́} and {пло́хо}.</p>`,
         ar:`<p>حوار مقفّى للأطفال: ابن صغير يأتي إلى أبيه ويسأله ما الجيّد وما السيّئ. يجيب الأب بمشاهد صغيرة: عاصفة، وولد متّسخ وآخر نظيف، وولد يتنمّر وآخر شجاع. الأسطر قصيرة ومليئة بالكلمات اليومية.</p>
<p>انتبه⟦ي|⟧ لـ {хорошо́} و{пло́хо}.</p>`}},
  {id:"who", en:"Who is Mayakovsky", ar:"من هو ماياكوفسكي",
   body:{en:`<p>Vladimir Mayakovsky (1893–1930) was the loud, bold poet of the Russian avant-garde and the revolution. He also wrote gentle books for children, and lines from this one became sayings.</p>`,
         ar:`<p>فلاديمير ماياكوفسكي (1893–1930) شاعر الطليعة الروسية والثورة، بصوته العالي وجرأته. وكتب أيضًا كتبًا رقيقة للأطفال، وصارت أسطر من هذه القصيدة أقوالًا مأثورة.</p>`}}
 ],
 lessons:[
  {en:"Good and bad", ar:"الجيّد والسيّئ",
   body:{en:`<ul><li>{хорошо́} = good, well; {пло́хо} = bad, badly. Both answer “how?”: {Э́то хорошо́.}</li>
<li>{Что тако́е хорошо́?} = What does “good” mean? The same {что тако́е} as in «Что тако́е о́сень».</li>
<li>{сын} = son, {па́па} = dad: the poem is a talk between them.</li></ul>`,
         ar:`<ul><li>{хорошо́} = جيّد، جيّدًا؛ {пло́хо} = سيّئ، سيّئًا. كلتاهما تجيب عن «كيف؟»: {Э́то хорошо́.} هذا جيّد.</li>
<li>{Что тако́е хорошо́?} = ما معنى «جيّد»؟ وهي {что тако́е} نفسها في «Что тако́е о́сень».</li>
<li>{сын} = ابن، {па́па} = بابا: القصيدة حديث بينهما.</li></ul>`},
   words:["хорошо́","пло́хо","что тако́е","сын","па́па"],
   phrases:["Э́то хорошо́.","Э́то пло́хо.","Па́па, что тако́е хорошо́?"]}
 ]}
]
};
