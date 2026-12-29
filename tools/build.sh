#!/bin/bash
# everything after the content is written: tools/build.sh <unit folder name> [folder for screenshots]
# needs WENKAI (LXGWWenKaiGB-Medium.ttf), STROKES (hanzi-writer-data package folder), pip: edge-tts fonttools brotli pillow, npm: playwright
cd "$(dirname "$0")/.."; U=public/reviews/$1; FONT=${LABEL_FONT:-/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf}
[ -f "$WENKAI" ] && [ -d "$STROKES" ] || { echo "set WENKAI (font file) and STROKES (folder) first"; exit 1; }
mkdir -p $U/assets/fonts $U/assets/img
[ -f $U/assets/js/audio.js ] || echo 'window.PCA_AUDIO = {};' > $U/assets/js/audio.js; [ -f $U/assets/js/strokes.js ] || echo 'window.PCA_STROKES = {};' > $U/assets/js/strokes.js
J=(); python3 -I tools/build-art.py $U $FONT & J+=($!); node tools/pages.mjs $U & J+=($!); node tools/build-strokes.mjs $U "$STROKES" & J+=($!); python3 tools/build-audio.py $U & J+=($!)
python3 -I tools/build-fonts.py "$WENKAI" $U/assets/fonts/pca-kai.woff2 $U/assets/js/unit.js $U/assets/js/page.js $U/assets/js/present.js $(ls $U/assets/js/play.js 2>/dev/null) public/reviews/_kit & J+=($!)
for j in "${J[@]}"; do wait $j || { echo "a build step failed"; exit 1; }; done
node tools/check.mjs $U & a=$!; node tools/smoke.cjs $U $2 & b=$!; wait $a; r=$?; wait $b && exit $r
