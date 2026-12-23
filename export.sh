#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
cut=${1:-Legacy}
track=${2:-mixes/$cut.mp3}
mkdir -p output
node render.cjs "$cut" | "${FFMPEG:-ffmpeg}" -v error -y -framerate 60 -f image2pipe -vcodec mjpeg -i - -i "$track" -map 0:v -map 1:a:0 -af apad -shortest -vf 'scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p' -c:v libx264 -crf 16 -preset veryfast -c:a aac -b:a 192k -movflags +faststart "output/$cut.mp4"
