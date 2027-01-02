# PCA Review Library

Chinese review pages for the books HSK 1, HSK 2, HSK 3, HSK 4A and HSK 4B (新HSK教程 1, 2, 3, 4上, 4下) and the children's books YCT 1 to YCT 6 (YCT标准教程 1–6), a sister of the PEA and Cali review libraries. A static site: open `public/index.html`, or publish `public/` (see `wrangler.jsonc`). No build step.

- `public/index.html`, `public/assets/lessons.js`: the library page and its list of lessons: 15 each for HSK 1 and HSK 2, 18 for HSK 3, 10 for HSK 4A, 10 for HSK 4B, 12 each for YCT 1 to YCT 4, 15 each for YCT 5 and YCT 6. Give a lesson an `href` to open it.
- `public/reviews/_kit/`: shared by all lessons. `pca-kit.js` (pinyin, tones, sound, strokes, saving, questions), `review-kit.js` with `review-base.css` (the review page), `present-kit.js` with `present-base.css` (the class presentation), `art-page.js`, `fonts/`, `hanzi-writer`. `yct-kit.js` with `yct.css` adds the parts of the children's books: dialogue, story in pictures, role cards and the test sheets. `yct-test.js` with `yct-test.css` (a unit with `tests: true` in `meta`, as all of YCT 6) adds the four exercises of the YCT 6 test pages: `hear3`, `gaps`, `compose`, `chars`.
- `public/reviews/basic/`: the Basic tab, 16 slide decks for beginners (sounds, characters, classroom phrases), one page each: `<slug>.html`. The order is in `assets/js/list.js`, the text of a deck in `assets/js/topics/<slug>.js`, the slide kinds in `_kit/basic-kit.js` with `basic.css`; the decks run on the same `present-kit.js` as the lessons. `art-prompts.html` has the picture prompts (`tools/art/basic/<slug>.json`). Until a picture is made, its file in `assets/img/` is a copy of a lesson picture, so save the finished one over it. After changing a deck: `tools/build-basic.sh <slug> [folder for screenshots]`. The cards of the tab are in `public/assets/lessons.js`. The `yct-*` decks are the simpler version for children (tab Basic YCT, `BASIC_KIDS` in `list.js`): their slide kinds are in `_kit/basic-kids.js`, their look in `basic-kids.css`, and they take YCT 1 pictures first.
- `public/reviews/_cast/`: the faces of the people in the books, used by every lesson, with their own prompt page. Make these pictures first. YCT 1 adds 星星 (`face-xingxing`), 月月 (`face-yueyue`) and the children's teacher (`face-yct-teacher`). YCT 1 Lesson 5, YCT 2 and YCT 6 add more faces, all on the same prompt page.
- `public/reviews/hsk1-lesson1-first-day/` to `hsk1-lesson15-airport/`, `hsk2-lesson1-roast-duck/` to `hsk2-lesson15-suitcase/`, `hsk3-lesson1-arrivals/` to `hsk3-lesson18-dumpling-table/`, `hsk4-lesson1-little-city/` to `hsk4-lesson10-north-south/` (4A), `hsk4-lesson11-piano-keys/` to `hsk4-lesson20-long-scroll/` (4B), and `yct1-lesson1-hello/` to `yct1-lesson12-review/`, `yct2-lesson1-library/` to `yct2-lesson12-review/`, `yct3-lesson1-third-grade/` to `yct3-lesson12-review/`, `yct4-lesson1-hundred/` to `yct4-lesson12-review/`, `yct5-lesson1-kung-fu/` to `yct5-lesson15-review/`, `yct6-lesson1-zodiac/` to `yct6-lesson15-review/`: one folder per lesson. A YCT lesson sets `course: "YCT 1"`, `"YCT 2"` or `"YCT 3"` in `meta`, so its back link opens that shelf. YCT 1 Lesson 5 and all YCT 2 and YCT 3 lessons also set `kit: "yct"` to use the children's kit, `digits: true` to read numbers aloud, and keep their own games in `play.js`. In a test sheet, `bank` is the bank of pictures or words and `bank2` a second one for the reading questions. `index.html` review page, `present.html` class presentation, `art-prompts.html` picture prompts with copy buttons (also in `ART-PROMPTS.md`).
  - `assets/audio/pack.js` every recording of the lesson in one file, so the whole site stays under the 20,000 files of Cloudflare's free plan. `tools/audiopack.py` packs loose MP3s. The Basic decks keep one file per sentence.
  - `assets/js/unit.js` all content; `page.js` and `page.css` the look of the review page; `present.js` and `present.css` the order and look of the slides.
- `tools/art/<lesson>.json`: the picture list and prompts of each lesson.

Presentation keys: → or Space next, ← back, 1 to 5 jump to a part, F full screen, P pinyin, V meaning, A autoplay, S say again, M or H map, Esc close.

Every slide that tells a lesson's text (talk, reading, picture story, diary days) has "Toàn bài đọc", "Nghe cả bài" and "Đọc chậm"; `whole()` in `present-kit.js` adds them.

## Lesson size

YCT 1, YCT 2 and YCT 3 are for children of about 6 to 10: shorter sentences, bigger pictures and games, Vietnamese a child can read, about 24 questions per lesson.

One book lesson is taught in one class session, so keep a presentation to about 50 slides: every text, word and task of the book once, then only the extras that beginners need. About 28 questions, 4 per part in the lesson practice. `flow` in `present.js` sets the slides.

## Pictures

Every illustration is a picture file made from a prompt; nothing is drawn in code. HSK 1, HSK 2, YCT 1 and YCT 3 have all their finished pictures, the small ones for the HSK drills included; the other lessons are mostly blank placeholders. Save a finished picture over the placeholder in `assets/img/` with the same name and size. No code changes. `tools/build-art.py` never overwrites a finished picture.

## After changing the text

```bash
node tools/expand-unit.mjs public/reviews/<lesson>   # fills in people and pinyin known from earlier lessons
tools/build.sh <lesson> [folder for screenshots]     # pictures, pages, strokes, recordings, font, checks, opens every slide
tools/preview.sh <folder>                            # a copy for the online preview
```

`tools/build.sh` says at its top which tools and fonts it needs. It records only sentences that are new.

Every Chinese character must be in `lexicon` in `unit.js`, or `check.mjs` fails. The hanzi font holds only the characters in use, so rebuild it when new ones appear (the library page has its own copy: read `public/index.html public/assets/lessons.js`, write `public/assets/fonts/pca-kai.woff2`).

## Licences

LXGW WenKai GB, Andika and the heading fonts in `_kit/fonts/`: SIL Open Font License. hanzi-writer: MIT. Stroke data: Arphic Public License (`_kit/*.LICENSE.txt`). Recordings: Microsoft neural voices through edge-tts.
