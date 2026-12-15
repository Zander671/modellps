#!/bin/sh

set -e

rm -rf dist/
mkdir -p dist/Utilities

cp Utilities/*.js Utilities/*.css dist/Utilities/

echo 'Coppied:'
printf '  %s => dist/%s\n' Utilities/*.js Utilities/*.css
echo

for js_file in Model_*/*.js; do
    base="$(basename "${js_file}" .js)"
    cp "${js_file}" "dist/${base}.js"
    sed "s/{{__MODEL_JS_FILE__}}/${base}.js/" "Utilities/template.html" \
        >"dist/${base}.html"
    printf 'Emitted: %s\n' "dist/${base}.html"
    printf 'Coppied: %s => %s\n' "${js_file}" "dist/${base}.js"
done
