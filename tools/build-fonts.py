"""Cut the Kaiti font down to the characters a page uses.
   python3 -I tools/build-fonts.py <LXGWWenKaiGB-Medium.ttf> <out.woff2> <files or folders to read …>
   Font: LXGW WenKai GB (SIL Open Font License), https://github.com/lxgw/LxgwWenkaiGB"""
import pathlib, re, sys
from fontTools import subset
from fontTools.ttLib import TTFont
src, out, *read = sys.argv[1:]
text = "".join(f.read_text("utf8") for r in read for f in ([pathlib.Path(r)] if pathlib.Path(r).is_file() else pathlib.Path(r).rglob("*")) if f.suffix in {".js", ".html"} and "hanzi-writer" not in f.name)
chars = set(re.findall(r"[\u3400-\u9fff\u3000-\u303f\uff00-\uffef]", text)) | set("！，。？：；、“”0123456789 AI")
font = TTFont(src); lack = [c for c in chars if ord(c) not in font.getBestCmap()]
o = subset.Options(); o.flavor = "woff2"; o.layout_features = ["*"]; s = subset.Subsetter(o); s.populate(unicodes=[ord(c) for c in chars]); s.subset(font); font.flavor = "woff2"; font.save(out)
print(len(chars), "characters,", pathlib.Path(out).stat().st_size // 1024, "KB", "missing: " + "".join(lack) if lack else "")
