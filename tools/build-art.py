"""Blank placeholders + the prompt list. python3 -I tools/build-art.py tools/art.json public/reviews/<unit> <font.ttf>
   A picture that is no longer a placeholder is never overwritten (placeholders are marked in assets/img/.blank.json)."""
import json, pathlib, sys, hashlib, html
from PIL import Image, ImageDraw, ImageFont
A = json.load(open(sys.argv[1], encoding="utf8")); unit = pathlib.Path(sys.argv[2]); out = unit / "assets/img"; out.mkdir(parents=True, exist_ok=True)
mark = out / ".blank.json"; blanks = json.loads(mark.read_text()) if mark.exists() else {}
sha = lambda p: hashlib.sha1(p.read_bytes()).hexdigest()
rows = []
for a in A["art"]:
    p = out / f'{a["n"]}.webp'; w, h = a["s"]; t = a["p"]
    for k, v in A["cast"].items(): t = t.replace("{%s}" % k, v)
    rows.append({**a, "text": f'{t} {A["style"]}' + (" Transparent background." if a.get("cut") else "")})
    if p.exists() and blanks.get(a["n"]) != sha(p): continue          # a real picture: keep it
    im = Image.new("RGBA" if a.get("cut") else "RGB", (w, h), (0, 0, 0, 0) if a.get("cut") else "#f9d5cf"); d = ImageDraw.Draw(im)
    if a.get("cut"): d.rounded_rectangle([6, 6, w - 6, h - 6], 60, fill="#f9d5cf")
    big = ImageFont.truetype(sys.argv[3], int(min(w, h) * .062)); small = ImageFont.truetype(sys.argv[3], int(min(w, h) * .042))
    y = h * (.26 if a["n"] == "hero" else .34 if a["n"].startswith("scene") else .5)
    if a["n"].startswith("face"):
        [d.text((w / 2, h * (.4 + .2 * i)), t2, font=ImageFont.truetype(sys.argv[3], int(w * (.13 if len(t2) < 7 else .11))), fill="#8a3a3f", anchor="mm") for i, t2 in enumerate(a["n"].split("-"))]
    else:
        lines = [a["vi"]] if d.textlength(a["vi"], small) < w * .86 else None
        d.text((w / 2, y - h * .035), a["n"] + ".webp", font=big, fill="#8a3a3f", anchor="mm")
        if lines: d.text((w / 2, y + h * .045), a["vi"], font=small, fill="#8a3a3f", anchor="mm")
        else:
            ws = a["vi"].split(); m = len(ws) // 2
            for i, s in enumerate([" ".join(ws[:m]), " ".join(ws[m:])]): d.text((w / 2, y + h * (.045 + .055 * i)), s, font=small, fill="#8a3a3f", anchor="mm")
    im.save(p, "WEBP", quality=70, method=6); blanks[a["n"]] = sha(p)
mark.write_text(json.dumps(blanks, indent=0))
md = [f'# Picture prompts: {A["title"]}', "", f'{len(rows)} pictures. Every file in `assets/img/` is a blank placeholder now. Make each picture from its prompt, export it at the size given, save it as WebP under **the same file name** and overwrite the placeholder. The review page and the presentation pick it up with no code change.', "",
  "- Each prompt is complete (characters and style included), so it can be pasted as it is.", "- Make `face-wang`, `face-xiaoyu` and `face-students` first and give them to the image tool as references, so the characters stay the same in every picture.",
  "- `xiaoyu.webp` needs a transparent background. In `hero.webp` the lower 45% is covered by the red title panel.", "- No text or Chinese characters in the pictures: image tools draw them wrongly, and the page shows the real ones.", ""]
for r in rows: md += [f'## `{r["n"]}.webp` ({r["s"][0]} × {r["s"][1]})', "", f'{r["vi"]}. Dùng cho: {r["use"]}.', "", "```text", r["text"], "```", ""]
(unit / "ART-PROMPTS.md").write_text("\n".join(md), encoding="utf8")
(unit / "assets/js/art-prompts.js").write_text("window.PCA_ART = " + json.dumps([{"n": r["n"], "s": r["s"], "vi": r["vi"], "use": r["use"], "t": r["text"]} for r in rows], ensure_ascii=False, indent=0) + ";\n", encoding="utf8")
print(len(rows), "pictures;", sum(1 for r in rows if blanks.get(r["n"]) == sha(out / f'{r["n"]}.webp')), "still blank;", sum(f.stat().st_size for f in out.glob("*.webp")) // 1024, "KB")
