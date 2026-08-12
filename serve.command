#!/bin/bash
# THE GRIMOIRE — local launcher. Double-click to read.
cd "$(dirname "$0")"
PORT=8899
command -v python3 >/dev/null || { echo "python3 required"; exit 1; }
python3 -m http.server $PORT >/dev/null 2>&1 &
SRV=$!
sleep 1
open "http://localhost:$PORT" 2>/dev/null || xdg-open "http://localhost:$PORT" 2>/dev/null || \
  echo "Open http://localhost:$PORT"
echo "Serving on http://localhost:$PORT  —  Ctrl-C to stop."
trap "kill $SRV 2>/dev/null" EXIT
wait $SRV
