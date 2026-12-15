#!/bin/sh

set -e

rm -rf dist/
mkdir -p dist/Utilities

cp Utilities/*.js Utilities/*.css dist/Utilities/

echo 'Copied:'
printf '  %s => dist/%s\n' Utilities/*.js Utilities/*.css
echo

cat >dist/index.html <<EOF
<!doctype html>
<html>
  <head>
    <meta charset="UTF-8" />
    <title>Mechanics Problems</title>
  </head>
  <body>
    <ul>
EOF

for js_file in Model_*/*.js; do
    base="$(basename "${js_file}" .js)"
    cp "${js_file}" "dist/${base}.js"
    sed "s/{{__MODEL_JS_FILE__}}/${base}.js/" "Utilities/template.html" \
        >"dist/${base}.html"
    printf 'Emitted: %s\n' "dist/${base}.html"
    printf 'Copied: %s => %s\n' "${js_file}" "dist/${base}.js"
    printf '<li><a href="%s">%s</a></li>\n' "${base}.html" "${base}" \
           >>dist/index.html
done

cat >>dist/index.html <<EOF
    </ul>
  </body>
</html>
EOF
echo 'Generated: index.html'
