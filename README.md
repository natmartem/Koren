# Корень · root · جذر

A small installable web app for learning everyday Russian, made for people who speak Arabic and English. Корень means "root": the course teaches how the language is built and leans on what the learner already knows. It works offline once opened, and progress stays on your device.

**Try it:** https://natmartem.github.io/Koren/

It is the Russian twin of [Jidr](https://github.com/natmartem/jidr), an app for learning Arabic.

## Guiding principles

- **Russian for daily life.** Speaking, listening, reading and texting, not exams. No rare forms, no lists of exceptions.
- **Arabic carries the grammar, English carries the alphabet.** عندي is у меня́ есть, يعجبني is мне нра́вится, and neither Russian nor Arabic says "is".
- **Learn something, then use it everywhere.** The app builds new sentences from the words and endings you already know, in as many combinations as make sense.
- **Nothing before it is taught.** Every word and every ending in a question, right or wrong options included, has had its lesson.
- **Drills test Russian, not test-taking.** The answer never gives itself away by its look, its length or what the other options share.
- **Each way of knowing has its own memory.** Meaning, stress, hearing, typing and using a form in a sentence are practised separately, and each form of a word is remembered on its own.
- **Mistakes steer practice.** The option you picked shows what slipped, and pairs you mix up come back side by side. Typing that sounds right counts as right.
- **No manipulation.** No streaks, points, locks or "due today". A break costs nothing.
- **Women by default.** The app speaks to a woman unless you change it, and jobs and chores are shared.
- **Real voices.** Recordings by people come first; stress marks show what no spelling does.
- **Language comes with its world.** Songs, poems, facts and memory tricks, each next to the words it belongs to.
- **Calm design.** One screen, one main job.

## What is inside

- **Home**, a winter courtyard whose windows light up as you go, offers what is most useful now: the next lesson, Practice or Listen.
- **Path**: short lessons in order, all open, with songs, poems, films and short texts along the way.
- **Practice** runs until you stop, and picks what needs it most.
- **Listen**: hands-free, with English or with pauses to repeat, also with the screen locked. Plays until you stop it, or until the sleep timer does.
- **Culture**: songs, poems and films from easy to hard, with notes, small lessons built from their words, and every line translated word by word.
- **Wiki**: a page for every word, root, prefix, suffix, topic and rule. Tap any Russian word to open its page over what you are doing.
- **More**: feedback, recordings, settings, backup and adding your own lessons.

The whole app is in English and in Arabic, every sentence included.

## Files

- `index.html`: the app
- `course.js`: all lessons and content; its format is described at the top of the file
- `koren-dict.json`: the Russian–English dictionary behind the words of songs and poems
- `record.html`: a page where a native speaker records the words (`?speaker=2` for a second voice); `lyrics.js`: how it and the app split a song into lines; `forms.js`: forms of the course's words for tapping, made by `tools/make-forms.mjs`
- `sw.js`, `manifest.webmanifest`, `icons/`, `fonts/`: offline use, installing, self-hosted fonts
- `audio/en/`: English meanings as mp3, made with `tools/make-en-audio.py`
- `tools/`: checks that run on every push. `check.mjs` (content, the order of the path, the memories, and every kind of question against the principles above; its contract is `drilling.json`) and `ui-check.mjs` (every screen in Chrome at phone width). The last needs `npm i --no-save puppeteer-core`.

Song lyrics are not in this repository, because they are copyrighted: you paste them in the app, and they stay on your device. Poems in the public domain are included.

## Licenses

Different parts of this project are under different licenses:

| Part | License |
|---|---|
| Code: `index.html`, `record.html`, `lyrics.js`, `sw.js`, `manifest.webmanifest`, `tools/` | [GNU AGPL-3.0-or-later](LICENSE) |
| Course content: `course.js` (lesson selection, order, explanations, translations) | [CC BY-NC-SA 4.0](LICENSE-CONTENT.txt) |
| English meaning audio in `audio/en/` (made with Kokoro-82M, Apache-2.0) | [CC BY-NC-SA 4.0](LICENSE-CONTENT.txt), like the lessons it reads |
| Dictionary: `koren-dict.json` (from OpenRussian.org) | [CC BY-SA 4.0](DICT-LICENSE.txt) |
| Fonts in `fonts/` (Onest, Unbounded, Noto Naskh Arabic, Oranienbaum) | SIL Open Font License 1.1, see `fonts/LICENSE-*.txt` |
| Audio recordings (`koren-audio*.json`, if present) | Not licensed. All rights remain with the person who recorded them. |

In short:
- **Code:** you may use, change and share it, including on a server, as long as your changed version stays under the AGPL and its source is offered to its users.
- **Lessons:** you may share and adapt them for non-commercial purposes, with credit, under the same license.
- **Recordings:** do not reuse them without the speaker's permission.

## Credits

- Dictionary: [OpenRussian.org](https://en.openrussian.org), built from Wiktionary with corrections by its team and users.
- English meaning audio: generated with the Kokoro-82M text-to-speech model by hexgrad (Apache-2.0), voice af_heart.
- Extra Russian word recordings, fetched by your device from Wikimedia Commons: the Shtooka Project (CC BY) and other contributors, each credited in the app.
- Spaced review: the FSRS-4.5 memory model and its default parameters, by Jarrett Ye and the open-spaced-repetition contributors (MIT), https://github.com/open-spaced-repetition. It runs on a practice clock: time is counted in answers, never in days.
- The «Зимний вечер» look is named after the mood of the song «Кухни» by Бонд с кнопкой.

## How it was made

Built with AI assistance (Claude, by Anthropic). The design, learning approach and lesson selection were directed by natmartem, who also reviews and curates every change and tests the app on a real device. Purely machine-written parts may not be protected by copyright in some countries; the licenses above apply to everything that is.

Copyright © 2026 natmartem.
