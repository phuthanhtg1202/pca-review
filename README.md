# PCA Review Library

Chinese review pages for the books HSK 1, HSK 2, HSK 3, HSK 4A and HSK 4B (新HSK教程 1, 2, 3, 4上, 4下) and the children's books YCT 1 and YCT 3 (YCT标准教程 1, 3), a sister of the PEA and Cali review libraries. A static site: open `public/index.html`, or publish `public/` (see `wrangler.jsonc`). No build step.

- `public/index.html`, `public/assets/lessons.js`: the library page and its list of lessons: 15 each for HSK 1 and HSK 2, 18 for HSK 3, 10 for HSK 4A, 10 for HSK 4B, 12 each for YCT 1 and YCT 3. Give a lesson an `href` to open it.
- `public/reviews/_kit/`: shared by all lessons. `pca-kit.js` (pinyin, tones, sound, strokes, saving, questions), `review-kit.js` with `review-base.css` (the review page), `present-kit.js` with `present-base.css` (the class presentation), `art-page.js`, `fonts/`, `hanzi-writer`. `yct-parts.js` with `yct-parts.css` holds the children's parts (matching, rhyme, picture story, look and say, the book's listening and reading test, a lesson's own game) for both pages; a lesson asks for it with `kit: ["yct-parts"]` in `meta`, and the head of the file lists the fields.
- `public/reviews/_cast/`: the faces of the people in the books, used by every lesson, with their own prompt page. Make these pictures first. YCT 1 adds 星星 (`face-xingxing`), 月月 (`face-yueyue`) and the children's teacher (`face-yct-teacher`). YCT 3 adds the family, 明明, the panda and the monkey (`face-yct-…`).
- `public/reviews/hsk1-lesson1-first-day/` to `hsk1-lesson15-airport/`, `hsk2-lesson1-roast-duck/` to `hsk2-lesson15-suitcase/`, `hsk3-lesson1-arrivals/` to `hsk3-lesson18-dumpling-table/`, `hsk4-lesson1-little-city/` to `hsk4-lesson10-north-south/` (4A), `hsk4-lesson11-piano-keys/` to `hsk4-lesson20-long-scroll/` (4B), `yct1-lesson1-hello/` to `yct1-lesson12-review/` and `yct3-lesson1-grade/` to `yct3-lesson12-review/`: one folder per lesson. A YCT lesson sets `course: "YCT 1"` in `meta`, so its back link opens the YCT 1 shelf. `index.html` review page, `present.html` class presentation, `art-prompts.html` picture prompts with copy buttons (also in `ART-PROMPTS.md`).
  - `assets/js/unit.js` all content; `page.js` and `page.css` the look of the review page; `present.js` and `present.css` the order and look of the slides; `game.js` and `game.css`, in lessons that have them, the lesson's own game, loaded by both pages. After adding or removing `game.js` run `node tools/pages.mjs <lesson folder>`.
- `tools/art/<lesson>.json`: the picture list and prompts of each lesson.

Presentation keys: → or Space next, ← back, 1 to 5 jump to a part, F full screen, P pinyin, V meaning, A autoplay, S say again, M or H map, Esc close.

## Lesson size

YCT 1 and YCT 3 are for children of about 6 to 10: shorter sentences, bigger pictures and games, Vietnamese a child can read, 24 questions per lesson. A YCT 3 lesson has about 45 slides (the review lesson about 30), and every text, word and task of the book appears once.

One book lesson is taught in one class session, so keep a presentation to about 50 slides: every text, word and task of the book once, then only the extras that beginners need. About 28 questions, 4 per part in the lesson practice. `flow` in `present.js` sets the slides.

## Pictures

Every illustration is a picture file made from a prompt; nothing is drawn in code. Most pictures are still blank placeholders. HSK 1 lesson 1 uses public domain and CC0 photos, listed in its `PICTURE-CREDITS.md`. Save a finished picture over the placeholder in `assets/img/` with the same name and size. No code changes. `tools/build-art.py` never overwrites a finished picture.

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
