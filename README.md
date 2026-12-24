# PCA Review Library

Chinese review pages for the book HSK 1 (新HSK教程 1), a sister of the PEA and Cali review libraries. A static site: open `public/index.html`, or publish `public/` (see `wrangler.jsonc`). No build step.

- `public/index.html`, `public/assets/lessons.js`: the library page and its list of 15 lessons. Give a lesson an `href` to open it.
- `public/reviews/_kit/`: shared by all lessons. `pca-kit.js` (pinyin, tones, sound, strokes, saving, questions), `present-kit.js` and `present-base.css` (class presentation), `hanzi-writer`.
- `public/reviews/hsk1-lesson1-first-day/`: Lesson 1. `index.html` review page, `present.html` class presentation, `art-prompts.html` picture prompts with copy buttons (also in `ART-PROMPTS.md`).
  - `assets/js/unit.js` all content; `tone-line.js` and `tone-line.css` this lesson's look; `present.js` the order of the slides.

Presentation keys: → or Space next, ← back, 1 to 5 jump to a part, F full screen, P pinyin, V meaning, A autoplay, S say again, M or H map, Esc close.

## Lesson size

One book lesson is taught in one class session, so keep a presentation to about 50 slides: every text, word and task of the book once, then only the extras that beginners need. About 28 questions, 4 per part in the lesson practice. `flow` in `present.js` sets the slides.

## Pictures

The pictures are blank placeholders. Save a finished picture over the placeholder in `assets/img/` with the same name and size. No code changes. `tools/build-art.py` never overwrites a finished picture.

## After changing the text

`U=public/reviews/hsk1-lesson1-first-day`

```bash
python3 tools/build-audio.py $U                      # new recordings (edge-tts)
node tools/build-strokes.mjs $U <hanzi-writer-data>   # npm package hanzi-writer-data, unpacked
python3 -I tools/build-fonts.py LXGWWenKaiGB-Medium.ttf $U/assets/fonts/pca-kai.woff2 $U public/reviews/_kit
node tools/check.mjs $U                              # pinyin, sound, pictures, questions
node tools/smoke.cjs $U                              # opens every slide and view, plays the games (needs Playwright)
```

Every Chinese character must be in `lexicon` in `unit.js`, or `check.mjs` fails. The hanzi font holds only the characters in use, so rebuild it when new ones appear (the library page has its own copy: read `public/index.html public/assets/lessons.js`, write `public/assets/fonts/pca-kai.woff2`).

## Licences

LXGW WenKai GB, Andika and Dela Gothic One: SIL Open Font License. hanzi-writer: MIT. Stroke data: Arphic Public License (`_kit/*.LICENSE.txt`). Recordings: Microsoft neural voices through edge-tts.
