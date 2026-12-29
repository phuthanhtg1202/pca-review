/* Fill a new unit.js from the lessons already written: node tools/expand-unit.mjs public/reviews/<unit>
   CAST("liwen", "jiayue") becomes those people's entries; every word of earlier lessons that occurs in the unit joins its lexicon. */
import fs from "node:fs"; import path from "node:path"; import vm from "node:vm";
/* people who first speak in HSK 3 */
const NEW = {
  driver: { zh: "小李", vi: "Tiểu Lý", image: "../_cast/assets/img/face-driver.webp", voice: "zh-CN-YunjianNeural" },
  classmate: { zh: "同学", vi: "Bạn cùng lớp", image: "../_cast/assets/img/face-classmate.webp", voice: "zh-CN-YunxiaNeural" },
  li: { zh: "李老师", vi: "Cô Lý", image: "../_cast/assets/img/face-li.webp", voice: "zh-CN-XiaoxiaoNeural" },
  colleague: { zh: "同事", vi: "Đồng nghiệp", image: "../_cast/assets/img/face-colleague.webp", voice: "zh-CN-XiaoxiaoNeural" },
  auntzhang: { zh: "张阿姨", vi: "Cô Trương", image: "../_cast/assets/img/face-auntzhang.webp", voice: "zh-CN-XiaoyiNeural" },
  uncleli: { zh: "李叔叔", vi: "Chú Lý", image: "../_cast/assets/img/face-uncleli.webp", voice: "zh-CN-YunjianNeural" },
  teacher: { zh: "老师", vi: "Cô giáo", image: "../_cast/assets/img/face-teacher.webp", voice: "zh-CN-XiaoyiNeural" },
  landlord: { zh: "房东", vi: "Chủ nhà", image: "../_cast/assets/img/face-landlord.webp", voice: "zh-CN-YunjianNeural" },
  passer: { zh: "路人", vi: "Người qua đường", image: "../_cast/assets/img/face-passer.webp", voice: "zh-CN-XiaoyiNeural" },
  neighbor: { zh: "邻居", vi: "Cô hàng xóm", image: "../_cast/assets/img/face-neighbor.webp", voice: "zh-CN-XiaoyiNeural" },
  nurse: { zh: "护士", vi: "Y tá", image: "../_cast/assets/img/face-nurse.webp", voice: "zh-CN-XiaoyiNeural" },
};
/* the children's books; their faces are in _cast too */
const Y = (id, zh, vi, voice) => ({ zh, vi, image: `../_cast/assets/img/face-${id}.webp`, voice: `zh-CN-${voice}Neural` });
const KIDS = { xingxing: Y("xingxing", "星星", "Tinh Tinh", "Yunxia"), yueyue: Y("yueyue", "月月", "Nguyệt Nguyệt", "Xiaoyi"), teacher: Y("yct-teacher", "老师", "Cô giáo", "Xiaoxiao"), mama: Y("yct-mama", "妈妈", "Mẹ", "Xiaoxiao"), baba: Y("yct-baba", "爸爸", "Bố", "Yunjian"),
  jiejie: Y("yct-jiejie", "姐姐", "Chị gái", "Xiaoyi"), didi: Y("yct-didi", "弟弟", "Em trai", "Yunxia"), mingming: Y("yct-mingming", "明明", "Minh Minh", "Yunxia"), david: Y("yct-david", "大卫", "David", "Yunxia"), mali: Y("yct-mali", "玛丽", "Mary", "Xiaoyi"),
  /* YCT 6 */ xiaoming: Y("yct-xiaoming", "小明", "Tiểu Minh", "Yunxia"), dali: Y("yct-dali", "大力", "Đại Lực", "Yunxi"), xiaoli: Y("yct-xiaoli", "小力", "Tiểu Lực", "Yunxia"), jieke: Y("yct-jieke", "杰克", "Jack", "Yunxi"), xiaohai: Y("yct-xiaohai", "小海", "Tiểu Hải", "Yunxia") };
const dir = process.argv[2], me = path.basename(dir), root = path.dirname(dir), lex = {}, cast = /^yct/.test(me) ? { ...KIDS } : { ...NEW };
const series = me.match(/^[a-z]+/)[0];   /* pinyin from every book; people only from the same series (HSK or YCT) */
for (const d of fs.readdirSync(root).filter((x) => /^(hsk|yct)\d/.test(x) && x !== me)) { const f = path.join(root, d, "assets/js/unit.js"); if (!fs.existsSync(f)) continue; const w = {}; w.window = w; try { vm.runInNewContext(fs.readFileSync(f, "utf8"), w); } catch { continue; } for (const [k, v] of Object.entries(w.PCA_UNIT.lexicon)) lex[k] ??= v; if (d.startsWith(series)) for (const [k, v] of Object.entries(w.PCA_UNIT.cast)) cast[k] ??= v; }
const f = path.join(dir, "assets/js/unit.js"); let t = fs.readFileSync(f, "utf8").normalize("NFC");
t = t.replace(/CAST\(([^)]*)\)/, (_, a) => `{\n${a.match(/\w+/g).map((k) => { const c = cast[k]; return `      ${k}: { zh: ${JSON.stringify(c.zh)}, vi: ${JSON.stringify(c.vi.replace(/ \(.*/, ""))}, image: ${JSON.stringify(c.image)}, voice: ${JSON.stringify(c.voice)} },`; }).join("\n")}\n    }`);
const all = t + ["page.js", "present.js", "play.js"].map((x) => path.join(dir, "assets/js", x)).filter(fs.existsSync).map((x) => fs.readFileSync(x, "utf8")).join("\n");
const block = /\n\s*\/\* earlier lessons \*\/[^\n]*/; const own = t.replace(block, ""), names = Object.values(cast).map((c) => c.zh);
const need = Object.entries(lex).filter(([k]) => (all.includes(k) || names.includes(k) || ["同学", "同学们", "再见", "我", "你", "好"].includes(k)) && !own.includes(`"${k}": "`));
t = own.replace(/lexicon: \{/, `lexicon: {\n      /* earlier lessons */ ${need.map(([k, v]) => `${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(", ")},`);
fs.writeFileSync(f, t); console.log(`${need.length} words from earlier lessons`);
/* single characters that only occur inside longer words (writing practice, blanks): read them from those words */
const { load } = await import("./unit.mjs"); const { U, K } = load(dir); const walk = (x) => { if (typeof x === "string") K.rich(x); else if (x && typeof x === "object") for (const k in x) if (k !== "lexicon" && k !== "design") walk(x[k]); }; walk(U); K.pinyinOf(all.replace(/lexicon: \{[\s\S]*?\n    \},/, ""));
const one = {}; for (const c of K.missing) { const n = {}; for (const [w, r] of Object.entries({ ...lex, ...U.lexicon })) { const y = r.split(" "); [...w].forEach((h, i) => { if (h === c && y[i]) { const q = y[i].toLowerCase(); n[q] = (n[q] || 0) + (q === q.normalize("NFD").replace(/[\u0300\u0301\u0304\u030c]/g, "") ? 0.1 : 1); } }); } const best = Object.entries(n).sort((a, b) => b[1] - a[1])[0]; if (best) one[c] = best[0]; }
if (Object.keys(one).length) { t = fs.readFileSync(f, "utf8").replace(/(\/\* earlier lessons \*\/)/, `$1 ${Object.entries(one).map(([k, v]) => `"${k}": "${v}"`).join(", ")},`); fs.writeFileSync(f, t); console.log("single characters:", Object.entries(one).flat().join(" ")); }
