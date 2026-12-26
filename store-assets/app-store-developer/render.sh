#!/bin/sh
# App Store "Product Page and Developer Page" artwork, 4320x1080, built from the Google Play header.
# Apple only opens the upload field (Promotional Artwork) after it asks for artwork.
# Text sits in Apple's central art safe area (about 1600x535 px).
set -e
cd "$(dirname "$0")/../google-play-developer/source"
python3 - <<'P'
s = open("header.html").read()
def r(a, b):
    global s
    assert s.count(a) == 1, (a, s.count(a))
    s = s.replace(a, b)
r("width:2048px;height:1152px", "width:2160px;height:540px")
r('width="2048" height="1152" viewBox="0 0 2048 1152"', 'width="2160" height="540" viewBox="0 316 2048 512"')
r("left:150px;top:392px", "left:0;width:2160px;text-align:center;top:132px")
r("400 108px/1.0", "400 100px/1.0")
r("margin:8px 0 0 4px", "margin:8px 0 0")
r("left:1330px;top:380px;width:340px", "left:150px;top:40px;width:330px")
r("at(1226,G,.67,", "at(1560,G,.67,")
r("at(1508,G,.98,c)", "at(1180,G,.98,c)")
r("[1102,132,.78]", "[1436,132,.78]")
r("palm(1346,112,.7)", "palm(1682,112,.7)")
r("R(1612,Q-46,150,46,near)", "`<g transform=\"translate(-310 0)\">`+R(1612,Q-46,150,46,near)")
r("+R(1664,Q-114,46,8,near);", "+R(1664,Q-114,46,8,near)+`</g>`;")
r("gull(1010,560,.62,-6)+gull(1130,520,.5,6)+gull(1300,560,.5,8)", "gull(610,400,.62,-6)+gull(1400,560,.5,6)+gull(1690,420,.6,8)")
r("  g+=R(846,Q-186,50,186,far)", "  if(0)g+=R(846,Q-186,50,186,far)")  # clear of the text
r("[[1494,715],[1640,664]]", "[[1640,664]]")
open("_appstore.html", "w").write(s)
P
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
T="$(mktemp -d)"
"$CHROME" --headless=new --user-data-dir="$T" --allow-file-access-from-files --hide-scrollbars --virtual-time-budget=6000 \
  --force-device-scale-factor=2 --window-size=2160,540 --screenshot="$T/a.png" "file://$PWD/_appstore.html" 2>/dev/null
rm _appstore.html
cd ../../..
T="$T" node -e 'require("sharp")(process.env.T+"/a.png").removeAlpha().png({compressionLevel:9}).toFile("store-assets/app-store-developer/developer-page-4320x1080.png").then(i=>console.log(i.width,i.height,i.size,i.hasAlpha))'
rm -rf "$T"
