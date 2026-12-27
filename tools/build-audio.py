"""Record every Chinese string of a unit as MP3 with Microsoft's Mandarin voices (edge-tts).
   python3 tools/build-audio.py public/reviews/<unit>      only new or changed strings are recorded
   All of a lesson's clips are kept in one file, assets/audio/pack.js (tools/audiopack.py).
   Only the lesson's Chinese text is sent. Needs: pip install edge-tts"""
import asyncio, hashlib, json, os, pathlib, subprocess, sys
import certifi
if os.environ.get("SSL_CERT_FILE"): certifi.where = lambda: os.environ["SSL_CERT_FILE"]
import edge_tts, re, audiopack
def spoken(t):  # phone numbers digit by digit, 1 as yāo
    return re.sub(r"\d{7,}", lambda m: "，".join("".join("零幺二三四五六七八九"[int(c)] for c in m[0][i:i + 4]) for i in range(0, len(m[0]), 4)), t)
unit = pathlib.Path(sys.argv[1]); out = unit / "assets/audio"; out.mkdir(parents=True, exist_ok=True)
here = pathlib.Path(__file__).parent
have = {**audiopack.read(unit), **audiopack.loose(unit)}  # recorded before: not recorded again
rows = json.loads(subprocess.check_output(["node", str(here / "unit.mjs"), "spoken", str(unit)]))
async def one(r, sem):
    # a lone syllable reads clearer a little slower; whole sentences stay close to natural speed
    rate = "-25%" if len(r["t"]) <= 2 else "-15%"
    name = hashlib.sha1(f'{r["voice"]}|{rate}|{r["t"]}'.encode()).hexdigest()[:10] + ".mp3"
    p = out / name; r["file"] = f"assets/audio/{name}"
    if len(have.get(r["file"], b"")) > 900: return
    async with sem:
        for k in range(4):
            try: await edge_tts.Communicate(spoken(r["t"]), r["voice"], rate=rate).save(str(p)); return
            except Exception as e:
                if k == 3: raise
                await asyncio.sleep(1 + k)
async def main():
    sem = asyncio.Semaphore(6); await asyncio.gather(*(one(r, sem) for r in rows))
asyncio.run(main())
have.update(audiopack.loose(unit))
clips = {r["file"]: have[r["file"]] for r in rows}
audiopack.write(unit, clips)
(unit / "assets/js/audio.js").write_text("/* made by tools/build-audio.py: Chinese text → recording */\nwindow.PCA_AUDIO = " + json.dumps({r["key"]: r["file"] for r in rows}, ensure_ascii=False, indent=0) + ";\n", encoding="utf8")
print(len(rows), "strings,", len(clips), "clips,", sum(map(len, clips.values())) // 1024, "KB")
