#!/bin/sh
# ഒരു റിലീസ് ഉണ്ടാക്കാൻ: ./build.sh
# ഇത് ഫയലുകളുടെ ഉള്ളടക്കത്തിൽ നിന്ന് ഒരു മുദ്ര കണക്കാക്കി sw.js-ൽ എഴുതും.
# ഒരു ഫയൽ മാറിയാൽ മുദ്ര മാറും, പഴയ കാഷെ മാറും. ആരും ഇത് ഓർക്കേണ്ടതില്ല.
set -e
cd "$(dirname "$0")"

HASH=$(
  find . -type f \
    ! -name 'sw.js' ! -name 'build.sh' ! -name '.DS_Store' \
    ! -path './.git/*' -print \
  | LC_ALL=C sort \
  | while IFS= read -r f; do cat "$f"; done \
  | { sha256sum 2>/dev/null || shasum -a 256; } \
  | cut -c1-12
)

if [ -z "$HASH" ]; then
  echo "build.sh: could not compute a hash" >&2
  exit 1
fi

TMP="sw.js.tmp.$$"
sed "s/^const BUILD = '.*';/const BUILD = '$HASH';/" sw.js > "$TMP"
mv "$TMP" sw.js
echo "sw.js BUILD -> $HASH"
