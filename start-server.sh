#!/usr/bin/env bash
# Start a local server so Sign In / Bookings work across pages
cd "$(dirname "$0")"
PORT=8080
echo ""
echo "  Lumina Salon – local server"
echo "  Open: http://localhost:$PORT"
echo "  Press Ctrl+C to stop"
echo ""
if command -v python3 >/dev/null 2>&1; then
  python3 -m http.server "$PORT"
elif command -v python >/dev/null 2>&1; then
  python -m http.server "$PORT"
elif command -v npx >/dev/null 2>&1; then
  npx --yes serve -l "$PORT"
else
  echo "Please install Python 3, then run: python3 -m http.server 8080"
  exit 1
fi
