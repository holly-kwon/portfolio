#!/bin/bash
# img/work 안 이미지가 추가·삭제·교체되면 build_gallery.py를 자동으로 다시 실행합니다.
# 사용법: portfolio 폴더에서  ./watch_gallery.sh   (끄려면 Ctrl+C)
cd "$(dirname "$0")"
snap() { find img/work -type f \( -iname '*.jpg' -o -iname '*.jpeg' -o -iname '*.png' -o -iname '*.webp' -o -iname '*.gif' \) -exec stat -f '%N %z %m' {} + 2>/dev/null | sort | md5; }
last=$(snap)
echo "이미지 폴더 감시 중… ($(date +%H:%M:%S))"
while true; do
  sleep 2
  now=$(snap)
  if [ "$now" != "$last" ]; then
    sleep 1  # 복사가 끝날 때까지 잠깐 기다림
    echo "[$(date +%H:%M:%S)] 변경 감지 → 갤러리 갱신"
    python3 build_gallery.py
    last=$(snap)
  fi
done
