// 웹(index.html)과 PDF(print.html)가 함께 쓰는 데이터입니다. 여기만 고치면 두 곳에 같이 반영됩니다.
// 작업 데이터. 이미지는 img/work/<dir> 폴더에 넣고 build_gallery.py를 실행하세요.
// role: lead(총괄) / direct(디렉팅) / make(직접 제작) — 실제 역할에 맞게 수정 필요
const WORK = [
// 화면 3열 기준 한 줄씩 배치 (첫 줄은 LX 큰 카드 + 에어키)
  {dir:"09-lx-hausys", cat:"sns",   feat:true, client:"LX하우시스글로벌", title:"인스타 · 7개 브랜드 디자인 표준", role:"make", desc:"제품 브랜드 7개의 폰트 선정·컬러 사용 규칙과 콘텐츠 유형 템플릿을 디자인하고, 인스타그램 원본을 페이스북과 핀터레스트로 옮기는 베리에이션 규칙을 만들었습니다."},
  {dir:"29-airquay-bi", cat:"brand", client:"에어키(AIRQUAY)", title:"BI 로고 리뉴얼", role:"make", desc:"'A'와 'IRQUAY'가 따로 읽히던 기존 로고를, 네트워크가 연결되며 퍼지는 형태의 심볼과 간결한 워드마크로 바꿨습니다. 컬러, 베리에이션, 서식류까지 가이드로 정리했습니다."},
  {dir:"30-hanwha-insta", cat:"sns", client:"한화손보", title:"인스타 · 오늘의 나를 짓다", role:"make", desc:"2024년 한화손보 브랜드 채널 '오늘의 나를 짓다' SNS 콘텐츠 작업입니다. 일러스트, 에디토리얼 티켓, 종이 콜라주, 인포그래픽 등 주제에 맞는 비주얼 포맷으로 시리즈 콘텐츠를 직접 제작했습니다."},
  {dir:"11-koy-feed", cat:"sns",   client:"코이(Koy)", title:"인스타 · 룩북형 브랜드 피드", role:"make", desc:"피드를 쭉 내려 보면 한 권의 룩북처럼 보이도록 톤을 맞췄습니다."},
  {dir:"10-koy-promo", cat:"sns",   client:"코이(Koy)", title:"자사몰 · 스킨케어 시즌 콘텐츠", role:"make", desc:"프리미엄 스킨케어 브랜드라 계절감을 색과 레이아웃으로 차분하게 보여줬습니다."},
  {dir:"08-kla-core", cat:"web",   client:"클라코리아", title:"캡슐세제 상세 · 마스크 배너", role:"make", desc:"세제는 사용법과 향을 단계별로 정리하고, 마스크는 용도별 라인업과 판매 성과를 시리즈로 보여줬습니다."},
  {dir:"17-mogu", cat:"sns",   client:"모구모구", title:"인스타 · 캐릭터 브랜드 피드", role:"make", desc:"캐릭터를 앞세워서 브랜드를 친구처럼 편하게 느끼도록 만들었습니다."},
  {dir:"14-frosch", cat:"sns",   client:"프로쉬", title:"인스타 · 독일 1위 세제 콘텐츠", role:"make", desc:"판매 기록과 할인 소식을 독일 1위 세제다운 신뢰감 있는 톤으로 보여줬습니다."},
  {dir:"13-skmagic", cat:"sns",   client:"SK매직", title:"인스타 · 컨셉형 가전 콘텐츠", role:"make", desc:"정수기, 식기세척기, 인덕션 소식을 매번 다른 컨셉으로 풀었습니다. 책 표지, 시상식, 오행시처럼 익숙한 형식을 빌려 할인과 출시 소식이 한눈에 들어오게 했습니다."},
  {dir:"03-woori-won", cat:"web",   client:"우리은행", title:"출시 3주년 이벤트", role:"make", desc:"딱딱한 금융 서비스지만, 이벤트 페이지만큼은 가볍고 참여하고 싶게 보이도록 신경 썼습니다."},
  {dir:"04-woori-newyear", cat:"web", client:"우리은행", title:"소WON빌기 신년 이벤트", role:"make", desc:"계묘년 토끼와 한옥 지붕으로 신년 분위기를 만들고, 소원 남기기와 신년운세 참여를 한 페이지에 이어 붙였습니다. 아기상어 적금, 크리스마스, LCK 제휴 같은 다른 이벤트 배너도 함께 담았습니다."},
  {dir:"21-lguplus-pettoy", cat:"sns",   client:"LG유플러스", title:"DA · 펫토이/메디팡팡 소개", role:"make", desc:"펫토이·메디팡팡 서비스의 DA와 KV 작업입니다. 처음 보는 서비스라도 무엇을 해 주는지 바로 알 수 있게 그림 위주로 풀었습니다."},
  {dir:"16-sandbag", cat:"sns",   client:"샌드백", title:"인스타 · 고양이 모래 유머 광고", role:"make", desc:"고양이 모래라는 평범한 제품을 게임 레벨, 맛집 간판 같은 유머 컨셉으로 풀어, 스크롤하다 멈춰 보게 만들었습니다."},
  {dir:"15-curble", cat:"sns",   client:"커블", title:"DA · 패러디 할인 광고", role:"make", desc:"신문 1면, 수능, 공룡 게임 같은 패러디로 할인 소식을 재미있게 풀었습니다."},
  {dir:"18-heungkuk-info", cat:"sns",   client:"흥국생명", title:"인스타 · 일러스트 생활 정보", role:"make", desc:"보험 이야기만 하기보다 휴게소, 청약, 청년정책처럼 생활에 바로 쓰는 정보를 일러스트로 풀어, 브랜드 계정을 찾아오게 만들었습니다."},
  {dir:"06-lguplus-s23", cat:"web",   client:"LG유플러스", title:"Galaxy S23/키즈폰", role:"make", desc:"혜택이 많아서 한 화면에 정리해 보여주고, 바로 예약으로 넘어가도록 만들었습니다. 신학기 키즈폰 프로모션도 같은 흐름으로 구성했습니다."},
  {dir:"01-lguplus-iphone15", cat:"web",   client:"LG유플러스", title:"iPhone 15 Pro 사전예약", role:"make", desc:"요금 혜택이 복잡해서 정보 순서부터 다시 잡았습니다. 보는 사람이 헤매지 않고 예약 버튼까지 가도록 흐름을 짰습니다."},
  {dir:"02-lguplus-direct", cat:"web", client:"LG유플러스", title:"타깃별 요금제", role:"make", desc:"요금제마다 타깃이 달라서, 2030을 겨냥한 쪽은 스티커처럼 발랄하게, 혜택 중심 쪽은 선물 상자 그래픽으로 풀었습니다."},
  {dir:"12-andar", cat:"sns",   client:"안다르", title:"인스타 · 라이프스타일 피드", role:"make", desc:"제품을 늘어놓기보다 안다르가 말하는 여유 있고 건강한 일상을 보여주는 데 집중했습니다."},
  {dir:"19-hansot", cat:"sns",   client:"한솥도시락", title:"DA · 메뉴/할인/콜라보", role:"make", desc:"신메뉴 출시, 블랙한솥데이 할인, 삼양 불닭 콜라보까지 메시지에 따라 톤을 달리했습니다. 같은 할인 이벤트도 화려한 골드 버전과 정갈한 한상 버전으로 나눠 풀었습니다."},
  {dir:"20-bbq", cat:"sns",   client:"BBQ", title:"메뉴 소개 · 이벤트", role:"make", desc:"먹고 싶게 만드는 것과 혜택을 알리는 것, 둘 다 한 화면에 담았습니다."},
  {dir:"27-album-cover", cat:"brand", client:"봉만대 외", title:"앨범 커버 디자인", role:"make", desc:"아티스트마다 다른 음악 색깔을 커버 한 장에 담았습니다."},
  {dir:"24-dream-station", cat:"brand", client:"Dream Station", title:"음반 패키지 디자인", role:"make", desc:"재킷부터 북릿까지 한 가지 톤으로 맞춰, 앨범 전체가 하나로 보이게 했습니다."},
  {dir:"23-mogu-ip", cat:"brand", client:"모구모구", title:"캐릭터 IP 굿즈 · 콘텐츠", role:"make", desc:"캐릭터 9종 병뚜껑을 만들고, 팬이 생기도록 다이어리와 스티커 같은 일상 굿즈를 제작했습니다."},
// ── 보관: 화면에서 뺀 작업. 복원하려면 줄 앞의 "// "를 지우고 원하는 위치로 옮기세요 ──
// {dir:"07-sejong-wallabu", cat:"web",   client:"세종텔레콤 왈라뷰", title:"왈라뷰 스탬프 미션 이벤트", role:"make", desc:"미션을 하고 스탬프를 모으는 이벤트와 함께, 향수·쿠션·선케어 같은 커머스 할인 배너까지 제작했습니다."},
// {dir:"05-kwangdong-corn", cat:"web",   client:"광동제약", title:"옥수수수염차 SNS 참여형 캠페인", role:"make", desc:"제품 소개보다는, 이벤트에 참여하면서 브랜드를 자연스럽게 경험하도록 구성했습니다."},
// {dir:"26-public-info", cat:"brand", client:"공공·기업 캠페인", title:"인포그래픽 & 비주얼", role:"make", desc:"공공기관과 기업의 캠페인을 주제에 맞춰 영화 포스터, 상점 간판, 안내문 등 매번 다른 형식으로 풀었습니다."},
// {dir:"28-heungssa-tv", cat:"brand", client:"흥국생명", title:"흥싸TV 유튜브 채널", role:"make", desc:"딱딱한 보험 브랜드를 편하게 보는 브이로그 채널로 바꾸고, 썸네일과 채널 디자인을 맡았습니다."},
// {dir:"25-mcst-info", cat:"brand", client:"문화체육관광부", title:"여행 테마 인포그래픽", role:"make", desc:"양이 많은 여행 정보를 지도, 동선, 시간 순서로 나눠 보기 쉽게 정리했습니다."},
// {dir:"22-game-banner", cat:"sns",   client:"게임 광고", title:"PC 온라인 배너", role:"make", desc:"게임마다 세계관과 분위기가 달라서, 배너도 각각의 느낌을 살려 만들었습니다."},
];
// 갤러리: img/work/<폴더>/ 안 이미지를 파일명 순서대로. 목록은 build_gallery.py가 만든 gallery.js에서 읽습니다.
const gallery = w => (window.GALLERY?.[w.dir] || []).map(f=>`img/work/${w.dir}/${f}`);
const SNS = [["01-hyundaicard","현대카드","42.6만",6,"4/5"],["01-dive","현대카드 DIVE","9.5만",6,"4/5"],["02-ibk","IBK기업은행","26.1만",6,"4/5"],["03-hanwha","한화손보","3.4만",6,"4/5"],["04-nespresso","네스프레소","12.3만",6,"4/5"],["05-pascucci","파스쿠찌","15.6만",6,"4/5"],["06-goobne","굽네","36.8만",6,"4/5"],["07-xylitol","롯데 자일리톨","6만",6,"4/5"],["08-monggo","몽고간장","2.6만",6,"4/5"]];
// AI 활용사례 (공채교육자료 0107에서 고름). [파일번호, 브랜드, 설명, 사용 툴, 가로형]
const AI_IMG = [
  ["01","IBK기업은행","받은 모델 컷의 의상과 소품을 바꾸고 크리스마스 배경을 합성","Gemini · Photoshop AI"],
  ["02","파스쿠찌","상자 각도에 맞춰 케이크와 접시를 생성하고 배경 톤에 맞게 합성","Gemini · ChatGPT · Photoshop AI"],
  ["03","람보르기니","제공받은 차량 이미지의 화질을 높이고, 미래도시 배경을 생성해 질주하는 키비주얼로 합성","ChatGPT · Adobe Firefly · Photoshop AI"],
  ["04","LG CNS","시안 무드에 맞는 3D 아이콘 오브젝트 생성","Adobe Firefly · Photoshop AI"],
  ["05","롯데 자일리톨","운영 제안용 책 구도, 페이지 일러스트, 캐릭터 손을 생성해 합성","Gemini"],
  ["06","파스쿠찌","연말 소품과 붉은 배경, 잔을 든 손을 생성해 시즌 음료와 합성","Gemini · Midjourney · Photoshop AI"],
  ["07","몽고간장","크리스마스 무대와 트리, 장식을 생성하고 제품과 캐릭터를 합성","Gemini · Midjourney · Photoshop AI"],
  ["08","로지텍","입체 숫자 '43%'와 보라색 배경을 생성하고 제품 이미지를 합성","Gemini · Midjourney · Photoshop AI"],
  ["09","네스프레소","창가 크리스마스 풍경을 일러스트로 생성하고 커피 머신과 캡슐을 합성","Gemini · Midjourney · Photoshop AI"],
  ["10","몽고간장","밤의 타임스퀘어를 생성하고 간장 타워와 간판, 전광판을 합성","ChatGPT · Adobe Firefly · Photoshop AI",1],
];
const AI_VID = [
  ["01","현대카드","메탈 소스를 이미지로 다시 만들고 카드가 드러나는 영상으로 제작","Luma AI · KREA AI · Photoshop AI"],
  ["03","포르쉐 SSCL","포스터 한 장을 3D 모션 영상으로 변환","Immersity AI · Photoshop AI"],
  ["05","IBK기업은행","캐릭터 댄스 스틸을 스톱모션처럼 이어 댄스커버 영상 제작","Gemini · Grok"],
  ["08","IBK기업은행","과녁과 물총을 생성해 게임처럼 움직이는 물총쏘기 대회 영상 제작","Midjourney · After Effects"],
  ["04","LX지인","아이·반려 가구 시공 전후 사진으로 비포/애프터 영상 제작","Pika · After Effects"],
  ["02","LG전자","1979년부터 2025년까지 에어컨 변천사를 한 공간에서 이어지는 영상으로 제작","Gemini · Midjourney"],
  ["07","공차","제안용 이미지의 배경을 캠핑장으로 바꾸고 병을 지운 뒤 영상으로 제작","Photoshop AI · After Effects"],
  ["06","미국육류수출협회","이미지 생성부터 영상까지 AI 툴 12개로 만든 캠페인 영상","Flow · Higgsfield · Kling · Midjourney 외",1],
];
const CATS = [["all","전체"],["web","웹 · 프로모션"],["sns","SNS · 커머스"],["brand","브랜딩 · IP · 인포"]];
const ROLE = {lead:"총괄",direct:"디렉팅",make:"100% 직접 제작"};

const LI = inner => `<svg viewBox="0 0 24 24">${inner}</svg>`;
const MED_ICON = {
  "인스타":LI(`<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle class="dot" cx="17" cy="7" r="1"/>`),
  "스마트스토어":LI(`<rect x="3" y="3" width="18" height="18" rx="5"/><path d="M6.8 7.8h1.5l1.3 6.2h6.1l1.2-4.4H9"/><circle class="dot" cx="10.2" cy="16.6" r="1"/><circle class="dot" cx="15.2" cy="16.6" r="1"/>`),
  "자사몰":LI(`<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/>`),
  "DA":LI(`<rect x="3" y="3" width="18" height="18" rx="5"/><text class="ad" x="12" y="15.4" text-anchor="middle">AD</text>`),
  "오프라인":LI(`<path d="M4 10v10h16V10M3 10l2-6h14l2 6zM10 20v-5h4v5"/>`),
  "음반":LI(`<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/>`),
  "에어키":LI(`<rect x="3" y="3" width="18" height="18" rx="5"/><path class="dot" d="M8.3 6.5a1.8 1.8 0 0 1 1.4.7c.6.7 1.3 1 2.3 1s1.7-.3 2.3-1a1.8 1.8 0 1 1 1.4 2.9c-.4 0-.8-.1-1.1-.4-.6-.4-1.6-.6-2.6-.6-1.6 0-2.9 1.3-2.9 2.9 0 1 .2 2 .6 2.6.3.3.4.7.4 1.1a1.8 1.8 0 1 1-2.9-1.4c.7-.6 1-1.3 1-2.3s-.3-1.7-1-2.3a1.8 1.8 0 0 1 1.1-3.2z"/><circle class="dot" cx="12" cy="12" r="1.8"/><circle class="dot" cx="15.7" cy="15.7" r="1.8"/>`),
  "캐릭터":LI(`<circle cx="12" cy="12" r="9"/><circle class="dot" cx="9" cy="10" r="1"/><circle class="dot" cx="15" cy="10" r="1"/><path d="M8.5 14.2c.9 1.4 2.1 2.1 3.5 2.1s2.6-.7 3.5-2.1"/>`)
};
MED_ICON["웹"] = MED_ICON["자사몰"];
/* 제목에 매체 표기가 없는 카드의 아이콘 지정 */
const MED_BY_DIR = {"29-airquay-bi":"에어키","20-bbq":"인스타","27-album-cover":"음반","24-dream-station":"음반","23-mogu-ip":"캐릭터"};
function medTitle(w){
  const m = w.title.match(/^(\S+) · (.+)$/);
  const hasPrefix = !!(m && MED_ICON[m[1]]);
  const key = MED_BY_DIR[w.dir] || (hasPrefix ? m[1] : (w.cat==="web" ? "웹" : null));
  if(!key) return w.title;
  const rest = (hasPrefix ? m[2] : w.title).replace(/\//g," · "); /* 카드 제목만 슬래시를 가운뎃점으로 (팝업은 그대로) */
  return `<span class="mi" aria-hidden="true">${MED_ICON[key]}</span><span class="sr">${key} </span>${rest}`;
}

// 팝업 내용 (웹 팝업과 PDF가 함께 씀)
// 제안 작업(오래된 순). [폴더, 브랜드, 제안 내용, [파일, 가로/세로 비율](.mp4는 영상)]
const PROP = [
  ["lamborghini","람보르기니 서울","디지털 PR 운영 제안 · 2025.10",[["01.mp4",1200/674],["02.jpg",960/1200],["03.mp4",1200/674],["04.jpg",960/1200],["05.jpg",960/1200],["06.jpg",1200/499]]],
  ["hyundaicard","현대카드","연간 SNS 운영 제안 · 2024.12",[["01.mp4",675/1200],["02.jpg",960/1200],["03.jpg",960/1200],["04.mp4",675/1200],["05.jpg",960/1200],["06.jpg",960/1200]]],
  ["ibk","IBK기업은행","연간 소셜미디어 운영 제안 · 2024.12",[["04.jpg",960/1200],["05.jpg",960/1200],["06.jpg",675/1200],["02.jpg",675/1200],["03.jpg",960/1200],["01.jpg",960/1200]]],
  ["pascucci","파스쿠찌","연간 SNS 운영 제안 · 2025.06",[["01.mp4",960/1200],["07.mp4",720/900],["02.jpg",1200/674],["03.mp4",674/1200],["04.jpg",960/1200],["06.jpg",960/1200]]],
  ["palmpals","팜팔스","팝업 캠페인 제안 · 2025.10",[["01.mp4",900/506],["02.jpg",960/1200],["03.jpg",1200/675],["04.jpg",960/1200],["05.jpg",675/1200],["06.jpg",1]]],
  ["paradise","파라다이스시티","디지털 마케팅 제안 · 2025.10",[["01.mp4",674/1200],["02.jpg",960/1200],["03.mp4",674/1200],["04.jpg",960/1200],["05.jpg",960/1200],["06.jpg",960/1200]]],
  ["okbank","OK저축은행","연간 SNS 운영 제안 · 2024.11",[["02.jpg",960/1200],["06.mp4",960/1200],["07.mp4",960/1200],["03.jpg",960/1200],["08.jpg",960/1200]]],
  ["amazfit","어메이즈핏","브랜딩·IMC 통합 운영 제안 · 2026.01",[["01.mp4",1200/674],["05.jpg",1200/674],["06.jpg",960/1200],["02.jpg",1200/895],["03.mp4",674/1200],["04.jpg",960/1200]]],
  ["starfield","신세계 스타필드","디지털 캠페인 제안 · 2025.06",[["01.mp4",506/900],["02.jpg",960/1200],["03.jpg",960/1200],["04.jpg",960/1200],["05.jpg",1200/675]]],
  ["xylitol","롯데 자일리톨","연간 SNS 운영 제안 · 2025.12",[["01.mp4",900/1200],["02.jpg",960/1200],["03.jpg",960/1200],["04.jpg",960/1200],["05.jpg",960/1200]]],
  ["sscl","포르쉐 SSCL","연간 SNS 운영 제안 · 2025.10",[["01.mp4",902/1200],["02.jpg",1200/674],["03.jpg",960/1200],["04.jpg",960/1200],["05.jpg",960/1200]]],
  ["standbyme","LG전자 스탠바이미2","이슈화 캠페인 제안 · 2025.06",[["01.jpg",960/1200],["02.jpg",960/1200],["03.jpg",960/1200],["04.jpg",960/1200]]],
  ["usmef","미국육류수출협회","디지털 PR 운영 제안 · 2025.04",[["01.mp4",960/1200],["02.jpg",960/1200],["03.mp4",674/1200],["04.jpg",960/1200],["05.jpg",960/1200]]],
  ["yuhan","유한킴벌리 좋은느낌","연간 SNS 운영 제안 · 2025.11",[["01.mp4",720/900],["07.mp4",720/900],["02.jpg",960/1200],["03.mp4",720/900],["04.jpg",960/1200],["06.jpg",770/1200]]],
  ["mongo","몽고간장","연간 SNS 운영 제안 · 2025.11",[["06.jpg",1200/675],["02.jpg",960/1200],["03.jpg",960/1200],["04.jpg",1200/674],["05.jpg",960/1200]]],
];
const AI_VAR = [
  ["01","포토샵 원본과 오브젝트","처음부터 피그마에서 만들 때는 로고와 버튼을 컴포넌트로, 문구 배치를 오토레이아웃으로 잡아 두면 오브젝트를 따로 넣지 않아도 바로 베리에이션할 수 있습니다.","Photoshop","wide"],
  ["02","사이즈 베리에이션","에이전트에 요청한 문장과 원본, 마스터안, 베리에이션 3종입니다. 피그마 에이전트로 매체 목업까지 만들 수도 있습니다.","Figma 에이전트 · 경우에 따라 Claude Code","wide free"]
];
const CASES = {
  ops: `<span class="role lead">총괄 · 설계</span>
    <h2 id="dlg-title">'바빠 보인다'를 숫자로 바꾼 팀 운영 시스템</h2>
    <p>4개 디지털 본부와 IMC, 영상팀에서 20개 브랜드 요청이 모두 저희 팀으로 들어왔습니다. 파트끼리 서로 무슨 일을 하는지 몰라 일정이 겹치거나 빠지는 일이 계속 생겼고, 누가 일이 많은지는 '바빠 보인다'는 느낌으로만 알 수 있었습니다. 그래서 요청을 받는 순간부터 인력을 판단하는 데까지 한 번에 이어지는 시트를 만들었습니다.</p>
    <div class="steps">
      <figure><img src="img/ops-sheet1.jpg?v=3" alt="본부별 납기 관리 시트"><figcaption><span class="prob">파트끼리 진행 상황을 몰랐습니다</span><strong>1. 일정 관리 시트</strong><span class="sol">본부별 탭에 전달일과 시간, 브랜드, 채널, 담당자, 콘텐츠 종류(단장, 슬라이드, 모션), 진행 상태, 발행일, 수정 기록, 파일 링크까지 적습니다. 모두 같은 시트를 보니 일정이 겹치거나 빠지는 걸 미리 알 수 있었습니다.</span></figcaption></figure>
      <figure><img src="img/ops-sheet2.jpg?v=3" alt="브랜드와 담당자 매트릭스 건수 집계"><figcaption><span class="prob">누가 바쁜지 느낌으로만 알았습니다</span><strong>2. 건수 자동 집계</strong><span class="sol">합계 탭에서 브랜드별, 담당자별 건수가 자동으로 집계됩니다. 2025년 11월에는 20개 브랜드에서 이미지와 영상을 합쳐 265건을 제작한 게 바로 보였습니다.</span></figcaption></figure>
      <figure><img src="img/ops-sheet3.jpg?v=4" alt="S/M/L/XL 등급별 업무량 산출표"><figcaption><span class="prob">외주나 인력 판단을 경험에만 의존했습니다</span><strong>3. 업무량 정량화</strong><span class="sol">같은 1건이라도 난이도가 달라서 건수만으로는 부족했습니다. 그래서 점수제를 만들고, 한 사람의 한 달 적정량 40점과 비교해 가동률을 계산했습니다.</span></figcaption></figure>
    </div>
    <h3 class="sub">점수 기준</h3>
    <table class="spec">
      <thead><tr><th>등급</th><th>소요 시간</th><th>점수</th><th>예시</th></tr></thead>
      <tbody>
        <tr><td>S</td><td>2시간 이내</td><td>0.5</td><td>리사이징, 템플릿 피드, 단품 누끼</td></tr>
        <tr><td>M</td><td>1일</td><td>1</td><td>신규 프로모션 배너, 인스타 피드 신규 디자인, 카드뉴스</td></tr>
        <tr><td>L</td><td>2~3일</td><td>3</td><td>상세·랜딩페이지, 브로슈어, AI 생성 포함 키비주얼</td></tr>
        <tr><td>XL</td><td>1주 이상</td><td>별도 산정</td><td>대형 프로젝트</td></tr>
      </tbody>
    </table>
    <ul class="bullets">
      <li><strong>이럴 때는 점수를 더 줍니다</strong><span>당일 요청에 당일 마감인 급한 일은 1.5배, 기획 없이 "알아서 예쁘게" 해 달라는 요청은 1.2~1.5배로 계산합니다. 수정이 2번을 넘어가면 한 번마다 0.5점을 더합니다. 대신 세트 작업의 후속 디자인이나 베리에이션은 S로 계산해서 점수가 부풀려지지 않게 했습니다.</span></li>
      <li><strong>감이 아니라 숫자로 인력을 판단하게 됐습니다</strong><span>2025년 12월에 계산해 보니 이미지파트 평균 가동률은 1.53(적정량 1.0 기준)이었고, 팀장 포함 7명 중 6명이 적정량을 넘겼습니다(가장 높은 사람은 1.96). 영상파트는 0.85였습니다. 이 숫자를 근거로 업무를 다시 나누고, 이미지파트에는 바로 외주를 붙여 달라고 요청했습니다. 영상파트는 대형 브랜드가 들어오면 1.20까지 찰 것으로 보여, 새로 수주하면 외주를 쓰기로 계획했습니다.</span></li>
      <li><strong>물량이 많아도 품질이 흔들리지 않게 검수 단계를 나눴습니다</strong><span>새 브랜드나 템플릿이 안정화될 때까지는 팀장이 직접 기준을 잡고 주니어 작업물을 피드백했습니다. 톤앤매너가 자리 잡은 뒤에는 파트장이 직접 컨펌하고 출고하도록 권한을 넘겨, 팀장 혼자 병목이 되지 않으면서도 20개 브랜드의 품질을 유지하고 파트 리드가 스스로 판단할 수 있게 키웠습니다.</span></li>
    </ul>
    <div class="result">
      <div><b>265건</b><span>월 최대 제작 건수 (2025년 11월)</span></div>
      <div><b>20개</b><span>동시 운영 브랜드</span></div>
      <div><b>1.53</b><span>이미지파트 평균 가동률</span></div>
      <div><b>0.85</b><span>영상파트 평균 가동률</span></div>
    </div>`,
  ai: `<span class="role lead">총괄 · 설계</span>
    <h2 id="dlg-title">디자이너가 '뽑기' 말고 디자인에 집중하도록 AI 작업 방식을 바꿨습니다</h2>
    <p>누끼 따기나 배경 늘리기 같은 간단한 편집에는 AI가 확실히 도움이 됐습니다. 문제는 그다음이었습니다. 이미지나 영상을 통째로 AI로 만들어 달라는 요청이 급격히 늘었고, 원하는 분위기와 구도가 나올 때까지 계속 다시 돌리다 보니 평소보다 작업 시간이 2~3배 걸렸습니다.</p>
    <div class="result">
      <div><b>18종</b><span>이미지 9 · 영상 9 툴 매뉴얼</span></div>
      <div><b>20종</b><span>스타일 키워드 설계</span></div>
      <div><b>266p</b><span>AI 디자인 가이드 2.0</span></div>
    </div>
    <div class="dlg-img"><img src="img/ai/slide-160.jpg" alt="AI로 만든 이미지와 촬영 차량을 포토샵에서 합성해 최종 결과물을 만드는 과정"></div>
    <ul class="bullets">
      <li><strong>AI 생성은 결국 '확률 게임'이었습니다</strong><span>프롬프트를 넣고 다시 돌리는 일을 반복하는 단계입니다. 디자이너가 여기에 시간을 다 쓰면 정작 중요한 합성, 리터칭, 톤 보정이 소홀해진다고 봤습니다.</span></li>
      <li><strong>프롬프트 작성 방식을 표준으로 정했습니다</strong><span>사람마다, 할 때마다 결과가 다른 건 프롬프트를 쓰는 방식이 제각각이기 때문이었습니다. 그래서 프롬프트 구성과 툴별 설정값을 표준으로 정했습니다. 같은 프롬프트라면 누가 써도 브랜드 톤과 품질이 유지되게 하는 게 목표였습니다.</span></li>
      <li><strong>누가 써도 기준을 따라갈 수 있게 정리한 AI 디자인 가이드 2.0 (2025.12)</strong><span>2025년 3월에 만든 1.0을 266페이지로 확장해, Firefly·Midjourney·ChatGPT·Gemini(Nano Banana)·Topaz부터 Runway Gen-4.5·Veo까지 툴 18종을 정리했습니다. 툴마다 시작하는 법, 주요 기능, 실제 예시, 팁, 다른 툴과 함께 쓰는 법, 한계와 저작권 주의점까지 담아 처음 쓰는 팀원도 바로 실무에 적용할 수 있게 했습니다.</span></li>
    </ul>
    <div class="dlg-img"><img src="img/ai/slide-156.jpg" alt="ImageFX에서 시드 번호를 고정해 같은 분위기의 이미지를 반복 생성하는 방법"></div>
    <ul class="bullets">
      <li><strong>다음 단계: AI 프로세스 고도화 1.0 (2026.03, 설계 단계)</strong><span>브랜드가 바뀔 때마다 프롬프트를 처음부터 다시 쓰는 문제를 풀기 위해, 브랜드가 아니라 '스타일' 기준으로 잘 된 결과를 모으는 구조를 설계했습니다. 분위기, 기법, 질감별로 비주얼 키워드 20종을 정하고, 잘 나왔던 프롬프트와 Sref 코드, 설정값을 툴별로 묶기 시작했습니다.</span></li>
      <li><strong>목표: 새 프로젝트를 빈 화면에서 시작하지 않기</strong><span>새 프로젝트가 들어오면 가장 비슷한 스타일 묶음을 골라 거기서 바로 시작하는 구조입니다.</span></li>
    </ul>`,
  aiimg: `<span class="role direct">디렉팅 · AI 활용사례</span>
    <h2 id="dlg-title">이미지 생성·보정</h2>
    <p>받은 소스를 그대로 쓰기 어려울 때, 어떤 부분을 AI로 만들고 어떻게 합성할지 방향을 잡아 팀 디자이너들의 작업을 디렉팅했습니다. 툴 선택부터 합성, 톤 보정까지 브랜드 무드에 맞는지 최종 결과물을 확인했습니다.</p>
    <div class="aigrid">${AI_IMG.map(([n,brand,what,tools,wide])=>`<figure${wide?' class="wide"':""}><img src="img/ai-cases/img/${n}.jpg?v=2" alt="${brand} ${what}" loading="lazy"><figcaption><b>${brand}</b>${what}<small>${tools}</small></figcaption></figure>`).join("")}</div>`,
  aivid: `<span class="role direct">디렉팅 · AI 활용사례</span>
    <h2 id="dlg-title">영상 제작</h2>
    <p>스틸 이미지 한 장이나 받은 사진 몇 장으로 SNS용 영상을 만드는 작업을 디렉팅했습니다. 어떤 툴로 움직임을 만들지, 컷 편집과 텍스트 모션을 어떻게 붙일지 연출 방향을 잡고 팀 영상 디자이너들과 완성했습니다.</p>
    <div class="aigrid">${AI_VID.map(([n,brand,what,tools,wide])=>`<figure${wide?' class="wide"':""}><video src="img/ai-cases/video/${n}.mp4" poster="img/ai-cases/video/${n}.jpg" muted loop playsinline autoplay preload="metadata" aria-label="${brand} ${what}"></video><figcaption><b>${brand}</b>${what}<small>${tools}</small></figcaption></figure>`).join("")}</div>`,
  aivar: `<span class="role make">직접 제작 · AI 활용사례</span>
    <h2 id="dlg-title">베리에이션·목업</h2>
    <p>LX하우시스글로벌 디스플레이 배너 작업입니다. 포토샵으로 만든 320×480 원본과 사진, 로고, 버튼 오브젝트를 피그마 에이전트에 넣어 같은 구도의 마스터안을 만들고, 160×600, 300×250, 728×90 세 사이즈로 베리에이션했습니다. 마스터안과 베리에이션 3종을 만드는 데 1분 22초가 걸렸습니다. 경우에 따라 베리에이션은 클로드 코드로 만들기도 합니다.</p>
    <div class="aigrid">${AI_VAR.map(([n,title,what,tools,cls])=>`<figure class="${cls}"><img src="img/ai-cases/var/${n}.jpg" alt="${title}" loading="lazy"><figcaption><b>${title}</b>${what}<small>${tools}</small></figcaption></figure>`).join("")}</div>`,
  sns: `<span class="role lead">총괄 · 제작 운영</span>
    <h2 id="dlg-title">다양한 브랜드의 SNS 비주얼</h2>
    <p>금융부터 커피, 식품까지 브랜드마다 분위기가 전혀 달랐습니다. 브랜드마다 맞는 비주얼 기준을 따로 세우고, 전체 제작을 디렉팅했습니다. 2026년 4월까지 실제로 올라간 브랜드별 피드를 모았습니다.</p>
    ${SNS.map(([dir,name,fol,n,ar])=>`<div class="feed-head"><h3>${name}</h3><span>팔로워 ${fol}</span></div>
    <div class="feed" style="--ar:${ar}">${Array.from({length:n},(_,i)=>`<img src="img/sns/${dir}/0${i+1}.jpg" alt="${name} 인스타그램 피드 ${i+1}" loading="lazy" onerror="this.remove()">`).join("")}</div>`).join("")}`,
  prop: `<span class="role lead">총괄 · 제안 비주얼</span>
    <h2 id="dlg-title">브랜드별 제안 비주얼</h2>
    <p>제안마다 브랜드 톤과 제안 컨셉에 맞춰 비주얼 방향을 잡고, 키비주얼부터 숏폼 영상까지 제작을 이끌었습니다. 옆으로 넘기면 더 볼 수 있습니다.</p>
    ${PROP.map(([dir,name,what,files])=>`<div class="feed-head"><h3>${name}</h3><span>${what}</span></div>
    <div class="pwrap"><button type="button" class="pnav prev" aria-label="${name} 이전 컷" disabled><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><button type="button" class="pnav next" aria-label="${name} 다음 컷"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button><div class="pfeed">${files.map(([f,r])=>f.endsWith(".mp4")?`<video style="aspect-ratio:${r}" src="img/proposal/${dir}/${f}?v=2" poster="img/proposal/${dir}/${f.replace(".mp4",".jpg")}?v=2" muted loop playsinline autoplay preload="metadata" aria-label="${name} 제안 영상"></video>`:`<img style="aspect-ratio:${r}" src="img/proposal/${dir}/${f}?v=2" alt="${name} 제안 이미지" loading="lazy" draggable="false">`).join("")}</div></div>`).join("")}`,
  hanwha: `<span class="role lead">총괄 · 비주얼 전략</span>
    <h2 id="dlg-title">한화손보 2026 SNS 비주얼 전략</h2>
    <p>모든 제안은 시안을 그리기 전에 브랜드가 어떤 톤으로 말해야 하는지 비주얼 전략부터 세웁니다. 그중 한화손보 2026 SNS 채널 제안의 진행 과정을 정리했습니다. <br class="pc-br">4개 플랫폼·11개 채널로 흩어져 있던 구조를 정리하고, 공식 인스타그램과 유튜브를 '여성 웰니스 파트너'로 재정의하는 과제였습니다.</p>
    <div class="result">
      <div><b>10개</b><span>금융·라이프스타일 레퍼런스 분석</span></div>
      <div><b>2개 채널</b><span>인스타그램 · 유튜브 통합 디렉팅</span></div>
      <div><b>채택</b><span>제안 비주얼 방향 확정 · 시안 전개</span></div>
    </div>
    <div class="ref-circles" aria-label="10개 레퍼런스 피드 비교">${Array.from({length:10},(_,i)=>`<img${i===6?' class="pick"':''} src="img/hanwha-strategy/ref-${String(i+1).padStart(2,'0')}.jpg" alt="레퍼런스 ${i+1}${i===6?' (채택 방향)':''}" loading="lazy">`).join("")}</div>
    <ul class="bullets">
      <li><strong>10개 레퍼런스 비교에서 출발했습니다</strong><span>보수적인 보험 피드에서 벗어나기 위해 금융·테크형, 에디토리얼 매거진형, 웰니스 라이프스타일형 등 <br class="pc-br">10개 채널의 비주얼 전략을 비교해 한화손보에 적용할 기준을 추렸습니다.</span></li>
      <li><strong>베이지·오렌지 기반의 심플 감성 톤을 선택했습니다</strong><span>한화 고유의 오렌지를 억지스럽게 쓰지 않고 베이지·오렌지·옐로우 계열로 자연스럽게 녹였습니다. <br class="pc-br">표지는 여성향 감성 사진과 여백으로 시선을 잡고, 내지와 영상에서 정보를 전달하도록 역할을 나눴습니다.</span></li>
      <li><strong>피드 전체가 하나의 매거진처럼 보이도록 시안·영상을 통합했습니다</strong><span>정보성·이벤트 콘텐츠도 과한 장식을 덜어내 피드 전체가 하나의 웰니스 매거진처럼 보이게 잡았습니다. <br class="pc-br">도출한 비주얼 전략 방향이 채택되어 인스타그램 피드부터 유튜브 캠페인·숏폼 영상까지 일관되게 전개했습니다.</span></li>
    </ul>
    <div class="feed-head"><h3>인스타그램 · 숏폼 제안 시안</h3><span>베이지·오렌지 키컬러와 감성 톤으로 맞춘 시리즈 포맷</span></div>
    <div class="aigrid">
      <figure><img src="img/hanwha-strategy/ig-04.jpg" alt="힐링우먼나잇 제안 시안" loading="lazy"><figcaption><b>힐링우먼나잇</b>딥 톤 배경에 오렌지 포인트 타이포로 야간 토크 무드 연출</figcaption></figure>
      <figure><img src="img/hanwha-strategy/ig-03.jpg" alt="MY너리티 리포트 제안 시안" loading="lazy"><figcaption><b>MY너리티 리포트</b>감성 스냅과 스크랩북 에디토리얼로 공감형 콘텐츠 구성</figcaption></figure>
      <figure><img src="img/hanwha-strategy/ig-02.jpg" alt="MINED SET 제안 시안" loading="lazy"><figcaption><b>MINED SET</b>베이지·오렌지 톤의 따뜻한 감성 일러스트로 리커버리 웰니스 전개</figcaption></figure>
      <figure><img src="img/hanwha-strategy/ig-05.jpg" alt="ME적 기준 제안 시안" loading="lazy"><figcaption><b>ME적 기준</b>따뜻한 베이지 감성 사진에 오렌지 핸드타이포로 웰니스 루틴 전달</figcaption></figure>
      <figure><img src="img/hanwha-strategy/ig-01.jpg" alt="일상의 발견 제안 시안" loading="lazy"><figcaption><b>일상의 발견</b>오렌지 키컬러와 종이·오브제 콜라주로 일상 속 순간을 포착</figcaption></figure>
      <figure><video class="vfit" src="img/hanwha-strategy/vid-03.mp4" poster="img/hanwha-strategy/vid-03.jpg" muted loop playsinline autoplay preload="metadata" aria-label="괜찮지 않아도 괜찮은 삶 AI 버추얼 인플루언서 숏폼 영상"></video><figcaption><b>괜찮지 않아도 괜찮은 삶</b>AI 버추얼 인플루언서의 일상 브이로그 숏폼 제안 영상</figcaption></figure>
    </div>
    <div class="feed-head"><h3>유튜브 캠페인 · 오리지널 시리즈 제안</h3><span>캠페인 영상과 오리지널 시리즈 썸네일</span></div>
    <div class="hwvids">
      <figure><img src="img/hanwha-strategy/vid-01.jpg" alt="다시, 봄날 고객 참여 캠페인 모집 썸네일" loading="lazy"><figcaption><b>다시, 봄날 · 참여 모집</b>중년 여성의 인생 2막을 응원하는 리부트 캠페인 모집 키비주얼</figcaption></figure>
      <figure><video src="img/hanwha-strategy/vid-01.mp4" poster="img/hanwha-strategy/vid-01-frame.jpg" muted loop playsinline autoplay preload="metadata" aria-label="다시, 봄날 캠페인 제안 영상"></video><figcaption><b>다시, 봄날 (ME Re: Blossom)</b>중년 여성의 재도전을 응원하는 고객 참여형 리부트 캠페인 영상</figcaption></figure>
      <figure><img src="img/hanwha-strategy/yt-01.jpg" alt="My Vision Board 유튜브 썸네일 시안" loading="lazy"><figcaption><b>My Vision Board</b>출연자의 비전보드로 삶의 방향과 선택을 풀어내는 인터뷰 시리즈</figcaption></figure>
      <figure><video src="img/hanwha-strategy/vid-02.mp4" poster="img/hanwha-strategy/vid-02.jpg" muted loop playsinline autoplay preload="metadata" aria-label="Behind the Tale 제안 영상"></video><figcaption><b>Behind the Tale</b>동화·과거 여성의 이야기를 현대 라이프 리스크로 재해석한 AI 스토리텔링 영상</figcaption></figure>
    </div>`
};
