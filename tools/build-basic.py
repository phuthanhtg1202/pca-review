"""Pictures, font and recordings of one Basic deck: python3 tools/build-basic.py <slug> <LXGWWenKaiGB-Medium.ttf>
   Pictures: tools/art/basic/<slug>.json. Until a new picture is made, its file is a copy of the library picture named in "from";
   assets/img/.stand-in.json marks those copies, and a finished picture is never overwritten.
   Needs: pip install edge-tts fonttools brotli pillow pypinyin"""
import asyncio, hashlib, json, os, pathlib, re, subprocess, sys
slug, ttf = sys.argv[1:3]; here = pathlib.Path(__file__).parent; D = here.parent / "public/reviews/basic"; J = D / "assets/js"
sha = lambda p: hashlib.sha1(p.read_bytes()).hexdigest()
def art():
    from PIL import Image, ImageOps
    A = json.loads((here / f"art/basic/{slug}.json").read_text("utf8")); cast = json.loads((here / "art/_cast.json").read_text("utf8"))["cast"]; style = json.loads((here / "art/basic/_style.json").read_text("utf8"))["kids" if slug.startswith("yct-") else "style"]
    t = (J / "pics.js").read_text("utf8"); dirs = json.loads(re.search(r"BASIC_DIRS = (\{.*?\});", t)[1]); mark = D / f"assets/img/.stand-in-{slug}.json"; old = json.loads(mark.read_text()) if mark.exists() else {}; new = {}; rows = []
    for a in A["art"]:
        n = f'{slug}-{a["n"]}'; p = D / f"assets/img/{n}.webp"; text = a["p"]
        for k, v in cast.items(): text = text.replace("{%s}" % k, v)
        if re.search(r"\{[A-Z]", text): raise SystemExit(f"unknown person in prompt {n}: {text[:200]}")
        rows.append({"n": n, "s": a["s"], "vi": a["vi"], "use": a["use"], "t": f"{text} {style}"})
        if p.exists() and old.get(n) != sha(p): continue
        d, f = a["from"].split("/"); s = D.parent / dirs[d] / f"assets/img/{f}.webp"; ImageOps.fit(Image.open(s).convert("RGB"), [x // 2 for x in a["s"]]).save(p, "WEBP", quality=78, method=6); new[n] = sha(p)
    mark.write_text(json.dumps(new, indent=0)); (J / f"art/{slug}.js").write_text(f"(window.BASIC_ART ??= {{}})[{json.dumps(slug)}] = " + json.dumps(rows, ensure_ascii=False, indent=0) + ";\n", "utf8"); print(len(rows), "pictures,", len(new), "stand-ins")
def audio():
    import certifi
    if os.environ.get("SSL_CERT_FILE"): certifi.where = lambda: os.environ["SSL_CERT_FILE"]
    import edge_tts
    from pypinyin import pinyin, Style
    rows = json.loads(subprocess.check_output(["node", str(here / "basic.mjs"), "says", slug])); out = {}
    async def one(t, sem):
        rate = "-25%" if len(t) <= 2 else "-15%"; v = "zh-CN-XiaoxiaoNeural"; n = hashlib.sha1(f"{v}|{rate}|{t}".encode()).hexdigest()[:10] + ".mp3"; p = D / "assets/audio" / n; out[t] = f"assets/audio/{n}"
        if p.exists() and p.stat().st_size > 900: return
        async with sem:
            for k in range(5):
                try: await edge_tts.Communicate(t, v, rate=rate).save(str(p)); return
                except Exception:
                    if k == 4: raise
                    await asyncio.sleep(1 + 2 * k)
    async def go(): sem = asyncio.Semaphore(3); await asyncio.gather(*(one(r["t"], sem) for r in rows))
    asyncio.run(go()); (J / f"audio/{slug}.js").write_text("/* made by tools/build-basic.py: Chinese text → recording */\nwindow.PCA_AUDIO = " + json.dumps(dict(sorted(out.items())), ensure_ascii=False, indent=0) + ";\n", "utf8"); print(len(out), "recordings")
    for r in rows:   # a second opinion on the pinyin: look at every line it prints
        p = " ".join(x[0] for x in pinyin(re.sub(r"[^\u3400-\u9fff]", "", r["t"]), style=Style.TONE)); q = re.sub(r"[, ]+", " ", r["py"]).strip()
        if p != q.lower(): print(f'  pinyin? {r["t"]}: deck "{q}", pypinyin "{p}"')
def font():
    files = [J / f"topics/{slug}.js", J / "list.js", *(D.parent / "_kit" / f for f in ("present-kit.js", "basic-kit.js", "basic-kids.js", "basic-unit.js", "pca-kit.js"))]
    subprocess.run([sys.executable, "-I", str(here / "build-fonts.py"), ttf, str(D / f"assets/fonts/{slug}.woff2"), *map(str, files)], check=True)
art(); audio(); font()
