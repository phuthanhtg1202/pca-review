#!/bin/bash
# a copy of public/ in few files, for a private preview: recordings, strokes and pictures of a unit are packed into scripts
# tools/preview.sh <out folder>
set -e; cd "$(dirname "$0")/.."; O=$1; rm -rf "$O"; cp -r public "$O"
python3 - "$O" <<'P'
import sys,os,pathlib,json,base64,re,shutil
sys.path.insert(0,"tools"); import audiopack
small=os.environ.get('SMALL_AUDIO') and pathlib.Path(os.environ['SMALL_AUDIO'])  # folder of the same recordings at a lower bit rate
O=pathlib.Path(sys.argv[1]); R=O/"reviews"; b64=lambda p,t:f"data:{t};base64,"+base64.b64encode(p.read_bytes()).decode()
cast={p.stem:b64(p,"image/webp") for p in (R/"_cast/assets/img").glob("*.webp")}
for u in R.iterdir():
    j=u/"assets/js"
    if not j.is_dir(): continue
    pics={p.stem:b64(p,"image/webp") for p in (u/"assets/img").glob("*.webp")}
    (j/"pics.js").write_text("window.PCA_PIX="+json.dumps(pics)+";\n")
    for p in (u/"assets/img").glob("*.webp"):
        if p.stem!="hero": p.unlink()
    a=u/"art-prompts.html"; a.write_text(a.read_text().replace('<script src="assets/js/art-prompts.js">','<script src="assets/js/pics.js"></script>\n  <script src="assets/js/art-prompts.js">'))
    if not (j/"unit.js").exists(): continue
    s=(j/"unit.js").read_text(); s=s.replace("`assets/img/${n}.webp`","PCA_PIX[n]").replace("`../_cast/assets/img/face-${n}.webp`","PCA_FACES[n]"); s=re.sub(r'"\.\./_cast/assets/img/face-([\w-]+)\.webp"',r'PCA_FACES["\1"]',s)
    tpl=r'`\.\./_cast/assets/img/face-\$\{([^}]+)\}\.webp`'; every=s+(j/"page.js").read_text()+(j/"present.js").read_text()+((j/"play.js").read_text() if (j/"play.js").exists() else ""); loose=bool(re.search(tpl,every)); s=re.sub(tpl,r'PCA_FACES[\1]',s)
    s=re.sub(r'src="assets/img/([\w-]+)\.webp"',r'src="${PCA_PIX["\1"]}"',s); s=re.sub(r'(?<!/)assets/img/([\w-]+)\$\{([^}]+)\}\.webp',r'${PCA_PIX[`\1${\2}`]}',s)  # picture slots inside templates
    faces={n[5:]:cast[n] for n in cast if re.search(r'face\("%s"\)|PCA_FACES\["%s"\]'%(n[5:],n[5:]),s) or (loose and f'"{n[5:]}"' in every)}
    for x,e in (("audio.js","window.PCA_AUDIO = {};\n"),("strokes.js","window.PCA_STROKES = {};\n")):
        if not (j/x).exists(): (j/x).write_text(e)
    t=(j/"audio.js").read_text(); m=json.loads(t[t.index("{"):t.rindex("}")+1]); clips=audiopack.read(u)
    for x in clips:
        low=small/pathlib.Path(x).name if small else None
        if low and low.exists(): clips[x]=low.read_bytes()
    au="window.PCA_AUDIO="+json.dumps(m,ensure_ascii=False)+";\nwindow.PCA_PACK="+json.dumps({k:base64.b64encode(v).decode() for k,v in clips.items()})+";\n"
    (j/"unit.js").write_text("window.PCA_FACES="+json.dumps(faces)+";\n"+s+au+(j/"strokes.js").read_text()); (j/"audio.js").unlink(); (j/"strokes.js").unlink(); shutil.rmtree(u/"assets/audio",ignore_errors=True)
    for x in ("page.js","present.js"):
        q=j/x; q.write_text(re.sub(r'`\.\./_cast/assets/img/face-\$\{([^}]+)\}\.webp`',r'PCA_FACES[\1]',re.sub(r'(?<!/)assets/img/([\w-]*)\$\{([^}]+)\}\.webp',r'${PCA_PIX[`\1${\2}`]}',re.sub(r'"assets/img/([\w-]+)\.webp"',r'PCA_PIX["\1"]',q.read_text()))))
    for x in ("index.html","present.html"):
        q=u/x; q.write_text(q.read_text().replace('  <script src="assets/js/audio.js"></script>\n  <script src="assets/js/strokes.js"></script>\n','').replace('<script src="assets/js/unit.js">','<script src="assets/js/pics.js"></script>\n  <script src="assets/js/unit.js">'))
k=R/"_kit/pca-kit.js"; s=k.read_text(); old="`assets/img/${n}.webp`"; assert old in s; k.write_text(s.replace(old,"PCA_PIX[n]",1))
k=R/"_kit/yct-kit.js"; k.write_text(k.read_text().replace('"assets/img/hero.webp"','PCA_PIX["hero"]'))
used="".join(p.read_text() for p in O.rglob("fonts.css"))
for c in (R/"_kit/fonts").glob("*.css"):
    if c.name not in used:
        [x.unlink() for x in (R/"_kit/fonts").glob(c.stem+"-*.woff2")]; c.unlink()
for x in list(O.rglob("ART-PROMPTS.md"))+list(O.rglob(".blank.json"))+list(O.rglob("*.LICENSE.txt")): x.unlink()
# few files: small styles and scripts go into the page, kit fonts into their css
for c in (R/"_kit/fonts").glob("*.css"): c.write_text(re.sub(r'url\("?([\w-]+\.woff2)"?\)',lambda k:"url("+b64(c.parent/k[1],"font/woff2")+")",c.read_text()))
for x in (R/"_kit/fonts").glob("*.woff2"): x.unlink()
for u in R.iterdir():
    for h in u.glob("*.html"):
        t=h.read_text(); t=t.replace('"assets/img/hero.webp"','"'+b64(u/"assets/img/hero.webp","image/webp")+'"') if (u/"assets/img/hero.webp").exists() else t
        t=re.sub(r'<link rel="stylesheet" href="(assets/[^"]+\.css)">',lambda k:"<style>\n"+(u/k[1]).read_text().replace("../../../_kit/","../_kit/").replace('url("pca-kai','url("assets/fonts/pca-kai')+"</style>",t)
        t=re.sub(r'<script src="(assets/js/(?!unit|pics)[^"]+)"></script>',lambda k:"<script>\n"+(u/k[1]).read_text().replace("</script","<\\/script")+"</script>",t); h.write_text(t)
    for x in list(u.rglob("assets/css/*.css"))+list(u.rglob("assets/fonts/*.css"))+[y for y in u.rglob("assets/js/*.js") if y.name not in ("unit.js","pics.js")]: x.unlink()
H={f"reviews/{u.name}/":b64(u/"assets/img/hero.webp","image/webp") for u in R.iterdir() if (u/"assets/img/hero.webp").exists()}
q=O/"assets/lessons.js"; q.write_text("window.PCA_HERO="+json.dumps(H)+";\n"+q.read_text()); q=O/"index.html"; q.write_text(q.read_text().replace("${L.href}assets/img/hero.webp","${PCA_HERO[L.href]}"))
for h in R.glob("*/*.html"):
    k=h.parent/"assets/fonts/pca-kai.woff2"; h.write_text(h.read_text().replace('url("assets/fonts/pca-kai.woff2")',"url("+b64(k,"font/woff2")+")") if k.exists() else h.read_text())
for x in list(R.glob("*/assets/fonts/pca-kai.woff2"))+list(R.glob("*/assets/img/hero.webp")): x.unlink()
print(sum(1 for x in O.rglob("*") if x.is_file()),"files",sum(x.stat().st_size for x in O.rglob("*") if x.is_file())//1024,"KB")
P
