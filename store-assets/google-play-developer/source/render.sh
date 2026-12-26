#!/bin/sh
# Renders icon.png (512x512) and header.png (4096x2304), both without alpha.
set -e
cd "$(dirname "$0")"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
PROFILE="$(mktemp -d)"
shot() { "$CHROME" --headless=new --user-data-dir="$PROFILE" --allow-file-access-from-files --hide-scrollbars --virtual-time-budget=6000 \
  --force-device-scale-factor="$2" --window-size="$3" --screenshot="$PROFILE/$1.png" "file://$PWD/$1.html" 2>/dev/null; }
shot icon 1 512,512
shot header 2 2048,1152
cd ../../..
P="$PROFILE" node -e '
const sharp = require("sharp"), out = "store-assets/google-play-developer/";
(async () => { for (const n of ["icon", "header"])
  console.log(n, await sharp(`${process.env.P}/${n}.png`).removeAlpha().png({ compressionLevel: 9 }).toFile(`${out}${n}.png`)); })()'
rm -rf "$PROFILE"
