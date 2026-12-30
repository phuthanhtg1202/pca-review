#!/bin/bash
# one Basic deck, after its text is written: tools/build-basic.sh <slug> [folder for screenshots]
# needs WENKAI (LXGWWenKaiGB-Medium.ttf), STROKES (hanzi-writer-data package folder), playwright, and the pip packages named in build-basic.py
set -e; cd "$(dirname "$0")/.."; J=public/reviews/basic/assets/js; for d in audio strokes; do [ -f $J/$d/$1.js ] || echo "window.PCA_${d^^} = {};" > $J/$d/$1.js; done
node tools/basic.mjs build $1 "$STROKES"; python3 tools/build-basic.py $1 "$WENKAI"; node tools/basic.mjs check $1; node tools/smoke-basic.cjs $1 $2
