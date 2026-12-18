#!/bin/sh
# Builds docs/assets/devbooks.css from tools/devbooks.tw.css with the Tailwind standalone CLI.
# CI downloads the CLI; locally: TAILWIND=/path/to/tailwindcss tools/build_css.sh
set -e
cd "$(dirname "$0")/.."
"${TAILWIND:-tailwindcss}" -i tools/devbooks.tw.css -o docs/assets/devbooks.css --minify
