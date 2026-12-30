"""A lesson's recordings in one file, assets/audio/pack.js, so the site host counts one file and not one per sentence.
   python3 tools/audiopack.py public/reviews/<unit> ...   moves any loose .mp3 files into the unit's pack
   A script and not a sound file, so it also loads when a page is opened straight from a folder."""
import base64, json, pathlib, sys
HEAD = "/* made by tools/audiopack.py: every recording of this lesson, as base64 MP3 */\nwindow.PCA_PACK = "
def read(unit):
    p = unit / "assets/audio/pack.js"
    if not p.exists(): return {}
    t = p.read_text(encoding="utf8")
    return {k: base64.b64decode(v) for k, v in json.loads(t[t.index("{"):t.rindex("}") + 1]).items()}
def loose(unit): return {f"assets/audio/{f.name}": f.read_bytes() for f in (unit / "assets/audio").glob("*.mp3")}
def write(unit, clips):
    """clips: {"assets/audio/<name>.mp3": bytes}, the same names assets/js/audio.js points to. Then the loose files go."""
    out = unit / "assets/audio"; p = out / "pack.js"
    if clips:
        tmp = out / "pack.tmp"
        tmp.write_text(HEAD + json.dumps({k: base64.b64encode(clips[k]).decode() for k in sorted(clips)}, indent=0) + ";\n", encoding="utf8"); tmp.replace(p)
    elif p.exists(): p.unlink()
    for f in out.glob("*.mp3"): f.unlink()
if __name__ == "__main__":
    for unit in map(pathlib.Path, sys.argv[1:]):
        if not (unit / "assets/js/audio.js").exists(): continue  # not a lesson (the Basic decks keep loose files)
        new = loose(unit)
        if new: write(unit, {**read(unit), **new}); print(unit.name, len(new), "recordings packed")
