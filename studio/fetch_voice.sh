#!/bin/bash
# usage: fetch_voice.sh epN "<elevenlabs download_url>"
set -e
N="$1"; URL="$2"; R=/home/claude/dekenet-sete
cd "$R" && git -c push.negotiate=true pull -q --rebase
mkdir -p jobs && echo "$URL" > "jobs/$N.url"
git add "jobs/$N.url" && git -c user.name="dekenet-sete" -c user.email="dekenet-sete@users.noreply.github.com" commit -qm "fetch $N voice" && git -c push.negotiate=true push -q
for i in $(seq 1 20); do sleep 15; git -c push.negotiate=true pull -q --rebase; [ -f "voice/$N.mp3" ] && break; done
[ -f "voice/$N.mp3" ] || { echo "TIMEOUT: GitHub did not fetch voice/$N.mp3"; exit 1; }
cp "voice/$N.mp3" "/home/claude/dekkane/voice/$N.mp3"
git rm -q "voice/$N.mp3" && git -c user.name="dekenet-sete" -c user.email="dekenet-sete@users.noreply.github.com" commit -qm "cleanup $N voice" && git -c push.negotiate=true push -q
ffprobe -v error -show_entries format=duration -of csv=p=0 "/home/claude/dekkane/voice/$N.mp3"
