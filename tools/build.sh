#!/bin/bash
# everything after the content is written: tools/build.sh <unit folder name> [folder for screenshots]
# needs WENKAI (LXGWWenKaiGB-Medium.ttf), STROKES (hanzi-writer-data package folder), pip: edge-tts fonttools brotli pillow, npm: playwright
set -e; cd "$(dirname "$0")/.."; U=public/reviews/$1; FONT=${LABEL_FONT:-/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf}
mkdir -p $U/assets/fonts $U/assets/img
[ -f $U/assets/js/audio.js ] || echo 'window.PCA_AUDIO = {};' > $U/assets/js/audio.js; [ -f $U/assets/js/strokes.js ] || echo 'window.PCA_STROKES = {};' > $U/assets/js/strokes.js
python3 -I tools/build-art.py $U $FONT; node tools/pages.mjs $U; node tools/build-strokes.mjs $U $STROKES
python3 tools/build-audio.py $U; python3 -I tools/build-fonts.py $WENKAI $U/assets/fonts/pca-kai.woff2 $U public/reviews/_kit
node tools/check.mjs $U; node tools/smoke.cjs $U $2
