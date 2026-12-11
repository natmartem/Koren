# Корень

A small installable web app for learning Russian, made for people who speak Arabic and English. It is the Russian twin of [Jidr](https://github.com/natmartem/jidr): it teaches how the language is built and leans on what the learner already knows. It runs fully offline once opened, and progress stays on the device.

The course has two dimensions:

- **Topics** — everyday vocabulary: hello, family, food, in the house, the city, transport, the body, days, months, numbers, verbs, describing, shopping, work, international words, playing Monopoly.
- **Principles** — how Russian is built: no “is” in the present, verb endings for every person (with не, verb + verb, and telling a friend: чита́й, иди́, покупа́й), в/на + where and where to, objects (masculine alive or not, feminine -у, me/you/him), мой/моя with adjectives, plurals and этот, мне нравится and мне холодно, у меня есть / нет, numbers 1/2–4/5+, chunks to learn whole, -tion → -ция, -ism/-ist, -logy/-ics, root families, the root ход with prefixes, the doer (-тель), stress, and Latin look-alike letters.

Every word names its topic and the principles it shows, so each principle points to real words inside the topics.

**How the app is organised.**
- **Path** — one line of small lessons that covers the whole course: every principle card, every word (topics are split into lessons of about seven words), every phrase and every reading. A phrase is taught at the first step where its topic has been reached and its grammar explained. Progress comes from drills only: a word lesson is done once each new word and phrase has been answered right at least once; a principle or reading step is done when most of its answers were right (otherwise the end screen offers one more round). Opening a card or a reading counts for nothing. The end screen goes straight to the next step.
- **Culture** — learn Russian through songs and poems, from easiest to hardest (Пусть всегда будет солнце, Кофевино, Чуковский's «Телефон», Что такое осень, Маяковский's «Что такое хорошо и что такое плохо?», Пять минут, Мандельштам's «Муха», Блок's «Ночь, улица, фонарь, аптека», Голубой вагон, Хочешь?, Песенка о медведях, Милая моя, Мне нравится, Звезда по имени Солнце, Жить в твоей голове, Монополия, Выше крыш): the official video, short notes in English and Arabic, and small lessons built from the song's words. Song words live in the topic “Words from songs”, which is not on the path. Once learned in a song, a word counts as known everywhere: the path doesn't introduce it again, Practice reviews it, and drill sentences built on it appear. A song's sentences are drilled only after their principle cards are done on the path.
- **Practice** — review only: a mixed pool of what the path has already taught (words and phrases answered right at least once, drilled readings, practised principles and their combinations), by principle or by topic. Nothing new.
- **Topics** and **Principles** — reference: word lists, readings, explanation cards.
- **Listen** (Practice → Listen, or “Listen and repeat” on the path, a reading or a song) — hands-free listen and repeat for the street or the bus. The app plays recordings in a set order and leaves a pause after each one for the learner to say it aloud. Nothing is checked, scored or counted as progress. Sessions: today's mix (words you know, what's next on the path, sentences, a text, a quick second round, a few song lines), any text or dialogue (whole → line by line with pauses → whole again), any song or poem (the song → line by line → the song again) and any topic. Settings: pause length (short / medium / long; the pause also grows with the length of what you hear), how many times you hear each item (1–3×, voice 1 then voice 2), and whether today's mix includes a song.

The order of the path is `path` in `course.js`.

**Combinations.** `course.js` also holds tables of noun forms (with their plural), adjectives and verb forms. The app crosses them with the principles to generate drill sentences (about 6,500 at the moment): every noun in every frame and case it fits, every adjective with every noun it suits, every verb with every person, with and without не. Wrong options are always the same word in other forms. Add a noun or verb to a table and it appears in every principle it fits.

**Arabic for every sentence.** In Arabic mode every meaning is shown in Arabic, generated sentences included: `arNouns`, `arAdjs` and `arVerbs` in `course.js` give the Arabic gender, plural and verb forms, and the app builds the sentence with agreement, possessives (أبوك / أباك), duals (والداي, يداي), men's plurals (معلّميّ) and Arabic number rules (خمسة بيوت, خمس غرف, إحدى وعشرون ساعة). The learner's "you" (ты) is a woman by default (تعرفين). A new noun or verb needs its Arabic row too: `tools/check.mjs` fails on any sentence without Arabic, and on English left in an Arabic meaning. English appears in Arabic mode only inside explanations, as an example.

**Nothing before it's taught.** Every sentence, wrong option, gap and tile is checked word by word before it is shown: each word must be known (answered right at least once, or shown on a card whose step is done) and each ending must be explained (a form like `сестру́` needs the card for objects, `кни́ги` the card for many). A lesson may also use what it is teaching right now. So a drill can never ask about something the learner hasn't met, and as she learns more, every new word and ending is mixed into everything she already knows. `tools/order.mjs` walks the path the way a learner would and fails the build if a phrase, a reading (below 95% known words) or a principle step (fewer than 8 usable drills) would need something taught later. In `path`, `"t:hello:3"` places one lesson of a topic and `"t:hello"` places the rest.

**Writing and reading drills.** Typed gaps, building sentences from word tiles (with one wrong form mixed in), gap-fills in real sentences, listen-and-type, and a “Practise this text” mode on every reading.

**Typing by ear counts.** A typed answer that sounds exactly like the answer is right: unstressed о/а and е/и (малако́), б/п-type pairs at the end of a word (хлеп), silent letters (здраствуйте), double letters, -тся/-ться, one slipped key in a longer word. The spelling is shown with the reason and a link to its card. It is still wrong when it spells another real word or form (кни́ги for кни́ге), and short words must be exact. In listening and stress drills, the meaning is shown once she has answered.

**Tap a word in a song or poem.** Every word in a song or poem text is tappable: the course's own words show their meaning in English or Arabic, the card for their ending and their word page; other words come from `koren-dict.json`, an open Russian–English dictionary (OpenRussian.org, CC BY-SA 4.0, see `DICT-LICENSE.md`) with the dictionary form, stress and which form it is. The file loads the first time a word is tapped. Line translations come from the text itself: `Russian | translation` on each line, or the translation pasted after the Russian, in the app or in the recorder, and they travel in the recordings file.

**Word pages: a wiki to wander in.** Every word has a page (› next to it in a topic, or “Word page” after tapping it anywhere). It opens with the songs and poems the word is in, in any of its forms, with the line it appears in (from the text the learner pasted, otherwise from the song's lessons), then fun facts about it, the word it is a form of (хо́чешь → хочу́), its forms (an ending card is linked once where it is first needed, not on every row), its root family, and sentences, phrases and readings that use it. Every Russian word on these pages, in songs, sentences, facts and card examples, can be tapped for its meaning and its own page, so one word leads to the next. A principle card also lists the songs and poems that show it off (from `ps` on each song), its facts and the cards before and after it on the path; a song page lists more by the same artist. Back returns along the trail. Reading the wiki never counts as progress. Song words also appear under their real topic (кры́ша in the house), from an optional 6th field in `words`. A topic can also list words from other topics that it reuses (`also` in `topics`: Playing Monopoly shows у́лица, дом, банк, де́ньги and рубль), and its Practice includes them.

**Calmer wiki pages (1.23, after Jidr).** A topic page: its level word, how many words you've met, one row per way (what holds it back in bold), ▶ practise, its steps on the path, then one table of its words grouped by step (meaning in view, not-yet-met in grey, tap for the word page), its phrases and readings. It no longer lists every principle its sentences touch. A word page: the word, its meaning and sound up top, the tapped form outlined; its forms in a compact grid (tap to hear) with no card chip on each row; then songs, close in meaning, same root, sentences (phrases first) and readings; the principles behind the word and its endings are listed once, by their full names, under How it works.

**Wiki (1.22, after Jidr).** Topics and Principles are one tab, Wiki: one search, Topics then Principles (with roots, readings and the “How it's going” folds), and two buttons at the top to jump between them. `#topics` and `#principles` still work and open the Wiki at that section; pages link back to it. Tabs: Home, Culture, Wiki, More.

**Home (1.21, after Jidr).** The first screen has three cards, all alike: the next step on the path, a practice drill (a short mixed review) and Listen and repeat, with the silent-mode switch under them. The path follows below as a quiet timeline (numbered dots on a line, no cards). There is no Practice tab any more: practice by topic or principle is a ▶ on each topic and principle row, and the answer lines (“How it's going”) fold away at the bottom of those tabs; by kind of question is on Principles. A drill started from a tab returns to it.

**Silent mode (1.19).** For when the learner can't listen (no headphones, a quiet room): a switch on the Practice screen, in More → Settings, and a Sound / Silent pill at the top of every drill, so it can be flipped mid-lesson. While it's on there are no listening or dictation drills (they turn into the same item to read, graded the same way; stress drills are asked from memory), nothing plays by itself (not even the right answer after a mistake), and the “Hear it” hint is hidden. Speaker buttons still play if tapped on purpose. Saved as `S.quiet`; it gates `canHear()` and `autoSnd()` in `index.html`.

**More in the wiki (1.18, borrowed from Jidr).**
- **Tap words in the answer.** Once a drill question is answered, every Russian word in the answer card can be tapped for its meaning and its page.
- **The tapped form.** A word page opened from a form (сестру́ in a sentence) says “You tapped сестру́: its object form”, links the card for that ending and highlights its row in Its forms. In every forms table the ending is coloured.
- **Search** on the Topics and Principles tabs: Russian with or without stress marks (ё or е), English or Arabic, across words, little words, phrases, principles, topics, roots, songs and readings.
- **Root pages** (`#root/ход`): every real word a root makes, with the prefix, root and ending in three colours, grouped by prefix, with an Arabic parallel. Words not met yet are grey. Wiki only: nothing on them is drilled. They are `roots` in `course.js`, and the Principles tab, word pages and word-building cards link to them.
- **Close in meaning** (`syn` in `course.js`): хорошо́ / хоро́ший, и / а, иду́ / е́ду… on both word pages, with one line on what tells them apart. Separately, a word whose meaning overlaps another's in the language shown (“good / fine” and “good”) is never offered as its wrong option, in picks or in matching.
- **For a woman / for a man:** word pages link студе́нтка ↔ студе́нт (found from the meanings “(woman)” / “(man)”).
- **Your mix-ups** on principle and topic pages: the right one first, then what was picked instead.
- **Grey for not yet met** in topic word lists, root pages and close-meaning lists. Everything still opens.
- **No word is a dead end.** Little words met only inside phrases, readings and card examples (в, на, мой, зову́т…) have a page too (`#f/на`): meaning (`gloss` in `course.js`), the cards that explain it, and the phrases, readings, songs and poems it is in.

**Memory per word × form (1.26, after Jidr 3.23).** One progress model, and nothing else under it. Every item keeps one memory per way of knowing it: meaning, finding it among look-alikes, stress, by ear, typing it from memory, in a sentence. Each memory is scheduled by FSRS-4.5 (the free scheduler in Anki, MIT licence), which predicts the chance of recall from two numbers. Grades come from the answer, never from buttons: wrong is Again; right but slow (over 12 s to choose, 25 s for tiles, 40 s to type, plus 4 s a word in dictation) is Hard; right is Good; typed right fast is Easy; typed right only by ear (малако́) is Hard. A right answer on a harder way also reviews the easier ones below it, only where those are already fading; a miss counts only where it slipped (книги for книгу is a miss on the object form of кни́га and on the -у ending, not on its meaning). A way is asked only once the way below it is held.
- **Sentences carry the practice; forms hold the memory.** The ~6,500 generated sentences have no memory of their own. A sentence answer credits the word form it tested (`F:сестра|acc`, сестру́ as an object), the ending behind it and, where they're fading, the meanings of its other words. When a form comes back, it comes back in a different sentence.
- **Review** (the Home practice card, about 14 questions): matching first, then the last few steps in their weakest way, fading memories (lowest recall first), up to four ways never asked, one or two solid ones, a sentence on the weakest ending, and always the mix-ups side by side (a pair confused twice in 30 days comes back with both as the options, until it is answered right on a later day) and one by ear (two learnt, recorded words one letter apart). Forms are at most about 40% of a round. Recall chance only ranks, in silence.
- **Levels, never numbers.** A word is Needs practice until its meaning holds 3 days, Developing until every needed way (meaning, typing, stress, and by ear when recorded) holds a week, then Known, and Solid at three weeks. Phrases need meaning and a sentence; forms need a sentence and typing. A topic's level word comes from the average level of what has been met in it, with one row per way and what holds it back (the topic drill asks about half its questions that way). Endings and word patterns are skills read from their last 10 answers, rules and kinds of question from their last 20; 90% right is the top. Word pages say how well each way and each form is known.
- **Stress marks fade from the stress memory** (held a week), never from a box, and never where the mark is the only difference between two forms (ру́ки / руки́, о́кна / окна́).
- **Drill this ending** (on ending cards): its forms, weakest first, each in a new sentence, plus a word or two from the next steps on the path to guess from the rule, with the meaning shown; a guess changes nothing.
- **Moved over once** (state v3): review boxes became memories (box 0–6 → 0.5–32 days), the kinds of practice became the ways, a generated sentence's box went to its word form, and the old boxes, kinds, pills and direction labels are gone.

**Every principle has several kinds of drill, easy to hard.** Grammar sentences: pick the form → hear the sentence and pick the form → build it from tiles → type the form → write the whole sentence from dictation. Stress: hear it and pick → from memory, then hear → “which one is stressed on the first / last syllable?”. Signs: read the sign → hear it and pick the sign → which sign says this. Word-building rules: English → Russian, meaning, type it. Inside a lesson the drills go from recognising to producing; in Practice each item gets the kind that fits how well it's known. Objects are also drilled with other people doing things (Ты ви́дишь бра́та? Мы ждём авто́бус.), once the verb endings are learned.

**Зимний вечер.** The default look, after the song «Кухни» by Бонд с кнопкой: a dim, grey winter dusk in a courtyard of хрущёвки, warm kitchen windows, dirty snow and a little film grain. On Home the courtyard lights one window for each share of the path you finish. More → Settings → Look switches to Classic, which follows the phone's light or dark mode. Oranienbaum (used unmodified, for a few headings only, since it has no stress mark) is under the SIL Open Font License.

**Women by default.** The Arabic speaks to the learner in the feminine, and the Russian she says about herself is feminine (Я студе́нтка). More → Settings → “Speak to me as” switches both to the masculine. In `course.js` this is written ⟦feminine|masculine⟧; `tools/check.mjs` checks both versions and flags Arabic commands written only in the masculine. Pairs like тури́стка / тури́ст and учи́тельница / учи́тель are listed feminine first, and the readings share jobs and chores between women and men.

## Rules for changes

- **Keys never change.** A word's or phrase's Russian is its audio and progress key; a page's address (`#w/…`, `#p/…`, `#root/…`) stays the same. If a page type is retired, its old address must open its new home.
- **State changes are migrated once**, behind a flag in the saved state, so no progress is lost.
- **Each link appears once per page.** An ending card is linked where it is first needed, not on every row.
- **Reading never counts as progress**, and nothing is locked: what isn't learned yet is grey.
- **One progress model.** Everything reads the memories (`S.fx`); no second score, box or counter runs underneath. Content added to a finished step is not learnt: the step opens again (“new phrases added”) until it's taught.
- **Every push is checked twice:** `tools/check.mjs` (content, path order, Arabic, the wiki, the memories) and `tools/ui-check.mjs` (every screen at phone width; locally `npm i --no-save puppeteer-core` first, then `CHROME=/path/to/chrome node tools/ui-check.mjs`, or `--quick`).

## Files

- `index.html` — the app
- `course.js` — the lessons (topics, principles with explanations in English and Arabic, words, phrases, readings, fun facts)
- `record.html` — a page for a native speaker to record pronunciations (`record.html?speaker=2` for a second voice)
- `sw.js`, `manifest.webmanifest`, `icons/` — offline support and install on the home screen
- `fonts/` — self-hosted fonts
- `tools/ui-check.mjs` — opens every screen in Chrome at 360 and 390 px, in English and Arabic (feminine and masculine), for a new learner and one 40 steps in, and fails on covered or cut-off buttons, squeezed labels, sideways scrolling, “undefined” or a ⟦…⟧ mark on screen, fonts that don't load, and script errors
- `tools/memory-check.mjs` — checks the FSRS numbers (first Good 3.7 days, then 14.8, then a miss 3.2), moves an old saved state over, walks 40 steps the real way and lives 50 days of Review with some wrong answers: nothing asked before it's taught, a form not asked in the same sentence twice running, memories growing, only-difference stress marks kept, no errors
- `tools/check.mjs` — checks the lessons (stress marks on every word and form, valid topics and principles, table shapes, drill answers that differ, the path order via `tools/order.mjs`, and the memories via `tools/memory-check.mjs`); runs on GitHub after every push. `node tools/order.mjs --all` shows every step: how many of its drills use only known words and endings, and how much of each reading is known

## Putting it online (GitHub Pages)

1. Create a new public repository, for example `koren`, and upload all these files (keep the folders).
2. Settings → Pages → Source: “Deploy from a branch”, branch `main`, folder `/ (root)`.
3. After a minute the app is at `https://<your-name>.github.io/koren/`.
4. On iPhone: open that link in Safari → Share → Add to Home Screen.

## Adding recordings

The speaker opens `record.html`, records, and taps **Send recordings**. That makes one file, `koren-audio.json` (or `koren-audio-2.json` for the second voice), with everything recorded: words, sentences, readings, song and poem lines, and the text of each song whose lines were recorded. It is shared privately (for example a shared folder), and the learner imports it on her phone: More → Import a recordings file. Importing it again later replaces the earlier copy, so the speaker can keep recording and send the whole file each time. Without recordings the app uses the phone's Russian voice.

The file is **not uploaded to GitHub**, because it contains song lyrics, which are copyrighted. (The app can still read a lyrics-free `koren-audio.json` from the site root, but that route isn't used.)

## Adding lessons

Either edit `course.js` (the format is described at the top of the file) and run `node tools/check.mjs`, or ask Claude for a **lesson pack** (JSON with `id`, `title` and any of `topics`, `principles`, `words`, `phrases`, `readings`, `songs`) and paste it in More → Add a lesson pack. Progress is never touched by either route. Do not change the Russian of an item that already has a recording: that is its audio key.

**Two listening styles.** *Repeat aloud* leaves a pause after each item to say it. *Easy, with English* is for half-attending: known words and sentences go Russian → a moment to recall → English → Russian again; new ones go English → Russian → Russian; texts go line by line (Russian → English → Russian) and then whole, twice, in Russian only. Why: see the project doc "Passive listening and shadowing — evidence and advice".

**English voice.** The English meanings are pre-made mp3s in `audio/en/` (voice: Kokoro-82M, Apache-2.0), named by a hash of the text, with `audio/en/index.json` listing them, so they play with the screen locked like the recordings. After adding or changing lessons, run `python3 tools/make-en-audio.py <model> <voices>` (setup steps are at the top of the script); it only makes the new ones. A meaning without a clip uses the phone's English voice. Song translations are never pre-made (lyrics stay private).

## Voices

- **Personal recordings first.** Voice 1 and voice 2 come from the recorder page and always win wherever they exist; nothing about autoplay changed.
- **Shtooka where there is no personal recording.** The Shtooka Project's free native recordings of Russian words (shtooka.net, CC BY) are served by Wikimedia Commons as `Ru-<word>.ogg`. When the app is opened online, it looks up each course word once, saves the mp3 it finds on the phone (IndexedDB, key `sht`), and then it works offline. Words with no recording are asked again after a month; More → "Look for more words" checks now. Commons may also hold a few recordings by other contributors under the same naming; the app keeps the credit for each one.
- **Choosing a voice.** Where a word has two or more recordings, small buttons under the speaker play a specific one: 1 and 2 are personal voices, Ш is Shtooka. The speaker itself plays as before.
- **Listening drills only where she'll hear something.** A listen-and-pick, listen-and-type or listening form drill is built only when the item has a recording, or the phone has a Russian voice (the phone-voice switch alone isn't enough: without a Russian voice the phone stays silent). Stress drills are heard only from real recordings, because the phone voice often puts the stress in the wrong place; otherwise she answers from memory, then listens. If a clip won't play on this phone, the next voice is tried, then the phone voice; if nothing plays, the drill turns into its reading twin with a short note, graded the same way. Every listening drill also has a quiet "No sound? Read it instead" button (for a muted phone, for example).
- **English.** Once a meaning is revealed, an EN button reads it aloud (the pre-made clips in `audio/en/`, or the phone's English voice).

## Skills, and reading the mistake

- **Every answer goes into rows.** Each drill question knows what it tests: a skill (word meaning, noun endings, verb endings, agreement, stress, listening, typing, phrases and sentences), the principle card it belongs to, and its topic. Each row keeps its last 40 answers on the phone (`S.rows`).
- **What you can do.** A card in Practice draws each row against a line at 85%, roughly where learning is fastest (Wilson et al., 2019); 90% for stress, where one slip changes the word, and 80% for typing, which is checked letter by letter. Each row shows a level word (Needs practice, Developing, Known, Solid) read from the same window as its bar: the last 10 answers on an ending or a word pattern, the last 20 on a rule or a kind of question. Topics have no row here: their level comes from the memories of their words, on the topic page.
- **Every row opens a page:** the bar and the last answers as squares, what the row is, why the line sits there, one tip, the learner's mix-ups, the weakest items, and **Drill this**, which drills the weakest items in the row's own kind of question (filled up from what she has learned) and comes back to the page. Reading a page never changes progress.
- **Reading the mistake.** Wrong options differ from the answer in one thing, so the option picked says what slipped: another case (with the card that teaches the right one), another person on the verb, ты or вы, the other motion verb, gender agreement, the stress, a sound pair (п/б, в/ф, ш/щ, и/ы, unstressed о/а) or a soft sign. A typed answer that is another real form of the same word is read the same way. The answer shows one line, "🔎 You chose X…", the miss also counts against the skill that slipped, and the pair goes to the mix-up log (`S.mx`, last 60). A plain meaning mix-up gets no label: no false precision. Forms are told apart by their stress where the spelling is the same (аэропо́рту / аэропорту́).

## How Listen plays sound

Recorded items are put together on the phone into one audio track per block of up to four minutes (recording, pause, recording, pause, with a soft two-note chime between parts), trimmed of silence and evened out in volume. Because it is one ordinary audio track, it keeps playing with the screen locked, and the lock screen and headphone buttons can pause and skip. Items without a recording use the phone's Russian voice, which needs the screen on. A song plays from the learner's own audio file if she adds one on the Listen page (it stays on the phone and also plays with the screen locked), otherwise from the video, which needs the screen on and the internet (tap it if it doesn't start by itself).

**Song and poem lines.** The speaker records them line by line on the recorder page, from the lyrics added in the app on that phone or pasted on the recorder page. They go out in the same recordings file as everything else, together with the song text. The recorder splits pasted lyrics with the app's own parser (`lyrics.js`), so every recorded line matches a line the learner sees. Loading the file on the speaker's new phone (Moving to another phone?) brings the song text back too. Older separate `koren-song-lines.json` files still import.

## Songs, poems and lyrics

Songs and poems are `songs` in `course.js` (the format is described above the list; a poem has `kind:"poem"`). Lyrics are **not** in the repository, because they are copyrighted. The exception is a poem in the public domain (Blok, Mayakovsky, Tsvetaeva): its text ships in `course.js` as `text`, with stress marks and a `pd` note saying why it is free, so it appears on every phone without pasting, and the speaker records its lines like any other item. A text the learner pastes still replaces it on her phone. The learner adds them on the song page: copy the Russian text from a lyrics site and tap **Paste lyrics**, then (optionally) copy a translation and tap **Paste a translation**, which lines up with the Russian lines by itself. Any common format works: Russian only, `Russian | translation`, alternating lines, Russian first and the translation after, or LyricsTranslate's side-by-side copy; section labels like [Припев] are kept and bits lyrics sites add are dropped. They stay in that phone's storage only. They are never uploaded or added to feedback notes; backup files include them so they move with you to a new phone. Words the learner already knows are underlined in the lyrics.

To add a song, ask Claude for a lesson pack with `songs`, `words` (topic `songs`) and `phrases`, or edit `course.js` and run `node tools/check.mjs`.

The recordings file a speaker sends from `record.html` carries the song text they used. Importing it on the learner's phone fills in the lyrics for any song that has none yet, so every recorded line matches; lyrics the learner already added are kept. The file is shared privately and never goes to GitHub.

## Licenses

| Part | License |
|---|---|
| Code: `index.html`, `record.html`, `sw.js`, `manifest.webmanifest`, `tools/` | [GNU AGPL-3.0-or-later](LICENSE) |
| Course content: `course.js` | [CC BY-NC-SA 4.0](LICENSE-CONTENT.txt) |
| Fonts in `fonts/` (Onest, Unbounded, Noto Naskh Arabic, Oranienbaum) | SIL Open Font License 1.1, see `fonts/LICENSE-*.txt` |
| Audio recordings (`koren-audio*.json`, if present) | Not licensed. All rights remain with the person who recorded them. |

## How it was made

Built with AI assistance (Claude, by Anthropic). The design, learning approach and lesson selection were directed by natmartem, who reviews and curates every change and tests the app on a real device. Purely machine-written parts may not be protected by copyright in some countries; the licenses above apply to everything that is.

Copyright © 2026 natmartem.
