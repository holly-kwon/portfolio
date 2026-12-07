#!/bin/zsh
# 웹(index.html, data.js) 내용을 그대로 불러와 portfolio.pdf를 만듭니다.
# 사용법: ./make_pdf.sh        샘플(print.html의 SAMPLE 목록)
#         ./make_pdf.sh all    전체 프로젝트
cd "${0:A:h}"
PORT=4173
if ! curl -s -o /dev/null "http://127.0.0.1:$PORT/print.html"; then
  python3 -m http.server $PORT --bind 127.0.0.1 >/dev/null 2>&1 &
  SERVER=$!; sleep 1
fi
Q=""; [ "$1" = "all" ] && Q="?all"
OUT="portfolio.pdf"; [ "$1" = "all" ] || OUT="portfolio-sample.pdf"
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu \
  --no-pdf-header-footer --virtual-time-budget=180000 --run-all-compositor-stages-before-draw \
  --print-to-pdf="$OUT" "http://127.0.0.1:$PORT/print.html$Q" 2>/dev/null
[ -n "$SERVER" ] && kill $SERVER
echo "만들어진 파일: $OUT"
