#!/usr/bin/env sh
set -eu
command -v ffmpeg >/dev/null 2>&1 || { echo "FFmpeg is required. Install it, then run npm run optimize-videos."; exit 1; }
node scripts/optimize-videos.mjs
