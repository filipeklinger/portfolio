#!/bin/sh
# Gera os PDFs do currículo em public/, a partir dos HTMLs desta pasta.
set -e
cd "$(dirname "$0")"
for lang in pt en; do
  "${CHROME:-google-chrome}" --headless --no-pdf-header-footer \
    --print-to-pdf="$PWD/../public/filipe-klinger-cv-$lang.pdf" "file://$PWD/cv-$lang.html"
done
