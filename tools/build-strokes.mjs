/* stroke data for the characters a unit writes: node tools/build-strokes.mjs <unit-dir> <hanzi-writer-data dir> */
import fs from "node:fs"; import path from "node:path"; import { load } from "./unit.mjs";
const [dir, data] = process.argv.slice(2), { U } = load(dir), chars = [...new Set(U.lessons.flatMap((L) => L.strokes))];
const out = Object.fromEntries(chars.map((c) => [c, JSON.parse(fs.readFileSync(path.join(data, `${c}.json`), "utf8"))]));
fs.writeFileSync(path.join(dir, "assets/js/strokes.js"), `/* stroke order from hanzi-writer-data (Arphic Public License, ../../_kit/stroke-data.LICENSE.txt) */\nwindow.PCA_STROKES = ${JSON.stringify(out)};\n`);
console.log(chars.length, "characters", chars.join(""));
