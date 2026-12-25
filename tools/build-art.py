"""Blank placeholders + the prompt list. python3 -I tools/build-art.py public/reviews/<unit> <font.ttf>   (prompts: tools/art/<unit>.json)
   A picture that is no longer a placeholder is never overwritten (placeholders are marked in assets/img/.blank.json)."""
import json, pathlib, sys, hashlib, html
from PIL import Image, ImageDraw, ImageFont
unit = pathlib.Path(sys.argv[1]); A = json.load(open(pathlib.Path(__file__).parent / "art" / f"{unit.resolve().name}.json", encoding="utf8")); FONT = sys.argv[2]; A["cast"] = {**json.load(open(pathlib.Path(__file__).parent / "art/_cast.json", encoding="utf8"))["cast"], **A.get("cast", {})}; PAPER, INK = A["paper"], A["ink"]; out = unit / "assets/img"; out.mkdir(parents=True, exist_ok=True)
mark = out / ".blank.json"; blanks = json.loads(mark.read_text()) if mark.exists() else {}
sha = lambda p: hashlib.sha1(p.read_bytes()).hexdigest()
rows = []
for a in A["art"]:
    p = out / f'{a["n"]}.webp'; w, h = a["s"]; t = a["p"]
    for k, v in A["cast"].items(): t = t.replace("{%s}" % k, v)
    rows.append({**a, "text": f'{t} {A["style"]}' + (" Transparent background." if a.get("cut") else "")})
    if p.exists() and blanks.get(a["n"]) != sha(p): continue          # a real picture: keep it
    im = Image.new("RGBA" if a.get("cut") else "RGB", (w, h), (0, 0, 0, 0) if a.get("cut") else PAPER); d = ImageDraw.Draw(im)
    if a.get("cut"): d.rounded_rectangle([6, 6, w - 6, h - 6], 60, fill=PAPER)
    big = ImageFont.truetype(FONT, int(min(w, h) * .062)); small = ImageFont.truetype(FONT, int(min(w, h) * .042))
    y = h * (.26 if a["n"] == "hero" else .34 if a["n"].startswith("scene") else .5)
    if a.get("row"):                                                   # several things in one row: a label in each part
        for i, t2 in enumerate(a["row"]):
            c = w / len(a["row"]); i and d.line([(c * i, 0), (c * i, h)], fill=INK, width=3)
            d.text((c * (i + .5), h * .5), t2, font=small, fill=INK, anchor="mm")
        d.text((w / 2, h * .08), a["n"] + ".webp", font=big, fill=INK, anchor="mm")
    elif a["n"].startswith("face"):
        [d.text((w / 2, h * (.4 + .2 * i)), t2, font=ImageFont.truetype(FONT, int(w * (.13 if len(t2) < 7 else .11))), fill=INK, anchor="mm") for i, t2 in enumerate(a["n"].split("-"))]
    else:
        lines = [a["vi"]] if d.textlength(a["vi"], small) < w * .86 else None
        d.text((w / 2, y - h * .035), a["n"] + ".webp", font=big, fill=INK, anchor="mm")
        if lines: d.text((w / 2, y + h * .045), a["vi"], font=small, fill=INK, anchor="mm")
        else:
            ws = a["vi"].split(); m = len(ws) // 2
            for i, s in enumerate([" ".join(ws[:m]), " ".join(ws[m:])]): d.text((w / 2, y + h * (.045 + .055 * i)), s, font=small, fill=INK, anchor="mm")
    im.save(p, "WEBP", quality=70, method=6); blanks[a["n"]] = sha(p)
mark.write_text(json.dumps(blanks, indent=0))
md = [f'# Picture prompts: {A["title"]}', "", f'{len(rows)} pictures. Every file in `assets/img/` is a blank placeholder now. Make each picture from its prompt, export it at the size given, save it as WebP under **the same file name** and overwrite the placeholder. The review page and the presentation pick it up with no code change.', "",
  "- Each prompt is complete (characters and style included), so it can be pasted as it is.", *[f"- {t}" for t in A["tips"]],
  "- No text or Chinese characters in the pictures: image tools draw them wrongly, and the page shows the real ones.", ""]
for r in rows: md += [f'## `{r["n"]}.webp` ({r["s"][0]} × {r["s"][1]})', "", f'{r["vi"]}. Dùng cho: {r["use"]}.', "", "```text", r["text"], "```", ""]
(unit / "ART-PROMPTS.md").write_text("\n".join(md), encoding="utf8")
(unit / "assets/js").mkdir(parents=True, exist_ok=True); (unit / "assets/js/art-prompts.js").write_text("window.PCA_ART = " + json.dumps([{"n": r["n"], "s": r["s"], "vi": r["vi"], "use": r["use"], "t": r["text"]} for r in rows], ensure_ascii=False, indent=0) + ";\n", encoding="utf8")
print(len(rows), "pictures;", sum(1 for r in rows if blanks.get(r["n"]) == sha(out / f'{r["n"]}.webp')), "still blank;", sum(f.stat().st_size for f in out.glob("*.webp")) // 1024, "KB")
