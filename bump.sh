#!/bin/sh
# Přidá k odkazům na CSS/JS v index.html a právních stránkách číslo verze (čas), aby prohlížeče po nahrání načetly nové soubory.
v=$(date +%Y%m%d%H%M%S)
sed -i '' -E "s/(href=\"(styles|premium|pravni)\.css)(\?v=[0-9]+)?\"/\1?v=$v\"/g; s/(src=\"(config|crm|script|animations|cookies|legal-modal|meta-pixel)\.js)(\?v=[0-9]+)?\"/\1?v=$v\"/g" index.html zasady-ochrany-osobnich-udaju.html zasady-cookies.html podminky-pouzivani.html
echo "verze $v"
