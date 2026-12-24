#!/bin/bash
# copy one Google font (latin, latin-ext, vietnamese) from its @fontsource package into the shared kit
# tools/get-font.sh playpen-sans "Playpen Sans" 700     then @import it in a unit's assets/fonts/fonts.css
set -e; cd "$(dirname "$0")/.."; F=public/reviews/_kit/fonts; T=$(mktemp -d); (cd $T && npm pack --silent @fontsource/$1 >/dev/null && tar xf *.tgz)
R_vietnamese="U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB"
R_latin="U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-2025,U+2027-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD"
R_ext="U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+2113,U+2C60-2C7F,U+A720-A7FF"
echo "/* $2 ($(head -c 60 $T/package/LICENSE | tr '\n' ' ')…) */" > $F/$1.css
for s in latin-ext latin vietnamese; do f=$1-$s-$3-normal.woff2; [ -f $T/package/files/$f ] || { echo "no $f"; continue; }; cp $T/package/files/$f $F/; case $s in latin) r=$R_latin;; latin-ext) r=$R_ext;; *) r=$R_vietnamese;; esac
  echo "@font-face { font-family: \"$2\"; font-weight: $3; font-display: swap; src: url(\"$f\") format(\"woff2\"); unicode-range: $r; }" >> $F/$1.css; done
rm -rf $T; ls $F | grep "^$1"
