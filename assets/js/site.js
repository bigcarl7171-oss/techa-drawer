/* ===========================================================
   테차 유틸리티 — 공통 스크립트
   - 앱 레지스트리(홈/관련링크 공용)
   - 헤더/푸터/브레드크럼/광고슬롯 주입
   =========================================================== */
(function () {
  "use strict";

  // 사이트 기본 정보 (배포 시 도메인만 교체)
  var SITE = {
    name: "테차 꽃공방",
    tagline: "변치 않는 선물, 당신의 꽃 가게",
    base: "https://www.techa.kr",
    shopUrl: "https://mkt.shopping.naver.com/link/68d237dc713c156d9f530c28", // TECHA 선물샵 스토어 홈 (탄생화·탄생석 등에 선물 CTA 자동 노출)
    // ↑ 스마트스토어 주소가 아니라 판매자센터 발급 "마케팅링크"다 — 네이버쇼핑 매출연동수수료를
    //   피하려고 2026-09-18에 교체했다. smartstore.naver.com 주소를 다시 넣지 말 것.
    //   전체 링크 목록: data/store-links.json
    gaId: "G-SEQ155EHQ7", // GA4 측정 ID. 값을 채우면 전 페이지에서 자동으로 애널리틱스가 활성화됨
    coupangPartnersId: "AF354247" // 쿠팡 파트너스 ID. 아직 미사용 — 실제 상품 링크 삽입 시 이 값과 함께 필수 고지 문구를 넣을 것
  };

  // ---------- 앱 레지스트리 ----------
  // status: "live" | "soon"  /  cat: 카테고리 키
  var APPS = [
    { slug: "milestone-age", name: "환갑·칠순·팔순 계산기", emoji: "🎉", cat: "date",
      desc: "출생 연도로 잔치 해·몇 년생인지 확인", status: "live", path: "/ko/milestone-age/" },
    { slug: "age-calculator", name: "만 나이 계산기", emoji: "🎂", cat: "date",
      desc: "생년월일로 만 나이·연 나이 계산", status: "live", path: "/ko/age-calculator/" },
    { slug: "dday", name: "D-Day 계산기", emoji: "📅", cat: "date",
      desc: "목표일까지 남은 날·100일·1000일", status: "live", path: "/ko/dday/" },
    { slug: "char-counter", name: "글자수 세기", emoji: "🔤", cat: "text",
      desc: "공백 포함/제외·바이트·단어수", status: "live", path: "/ko/char-counter/" },
    { slug: "lotto", name: "로또 번호 추첨기", emoji: "🎱", cat: "fun",
      desc: "1~45 랜덤 6개+보너스, 제외수 옵션", status: "live", path: "/ko/lotto/" },
    { slug: "ladder", name: "사다리 타기", emoji: "🪜", cat: "fun",
      desc: "내기·순서 정하기 랜덤 사다리", status: "live", path: "/ko/ladder/" },
    { slug: "menu-roulette", name: "오늘 뭐 먹지? 메뉴 룰렛", emoji: "🍽️", cat: "fun",
      desc: "메뉴 고민 끝, 랜덤 추천", status: "live", path: "/ko/menu-roulette/" },
    { slug: "dad-joke", name: "아재개그 뽑기", emoji: "🥸", cat: "fun",
      desc: "질문 보고 정답 맞히는 아재개그 + 아재력 테스트", status: "live", path: "/ko/dad-joke/" },
    { slug: "unit-converter", name: "단위 변환기", emoji: "📏", cat: "calc",
      desc: "길이·무게·넓이·온도 등 변환", status: "live", path: "/ko/unit-converter/" },
    { slug: "percent", name: "퍼센트 계산기", emoji: "％", cat: "calc",
      desc: "비율·증감률·할인 3종 계산", status: "live", path: "/ko/percent/" },
    { slug: "date-diff", name: "두 날짜 사이 일수", emoji: "🗓️", cat: "date",
      desc: "날짜 차이·주·개월·년 환산", status: "live", path: "/ko/date-diff/" },
    { slug: "workdays", name: "근무일수 계산기", emoji: "💼", cat: "date",
      desc: "주말·공휴일 제외 근무일 계산", status: "live", path: "/ko/workdays/" },
    { slug: "lunar-converter", name: "음력 양력 변환기", emoji: "🌙", cat: "date",
      desc: "한국 음력 기준 날짜 변환·윤달·간지", status: "live", path: "/ko/lunar-converter/" },
    { slug: "bmi", name: "BMI 계산기", emoji: "⚖️", cat: "health",
      desc: "체질량지수·비만도 확인", status: "live", path: "/ko/bmi/" },
    { slug: "loan", name: "대출 이자 계산기", emoji: "🏦", cat: "money",
      desc: "원리금균등·원금균등 상환", status: "live", path: "/ko/loan/" },
    { slug: "vat", name: "부가가치세 계산기", emoji: "🧾", cat: "money",
      desc: "공급가↔합계 부가세 계산", status: "live", path: "/ko/vat/" },
    { slug: "margin", name: "마진율 계산기", emoji: "📈", cat: "money",
      desc: "판매가·원가로 마진 계산", status: "live", path: "/ko/margin/" },
    { slug: "compound", name: "복리 계산기", emoji: "💹", cat: "money",
      desc: "복리·적립 미래가치·72법칙", status: "live", path: "/ko/compound/" },
    { slug: "name-match", name: "이름 궁합 테스트", emoji: "💞", cat: "fortune",
      desc: "두 사람 이름으로 보는 궁합", status: "live", path: "/ko/name-match/" },
    { slug: "horoscope", name: "오늘의 별자리 운세", emoji: "🔮", cat: "fortune",
      desc: "생일로 보는 오늘의 운세", status: "live", path: "/ko/horoscope/" },
    { slug: "zodiac-love", name: "별자리 궁합", emoji: "💘", cat: "fortune",
      desc: "두 별자리의 궁합 분석", status: "live", path: "/ko/zodiac-love/" },
    { slug: "birth-flower", name: "월별 탄생화·꽃말", emoji: "🌸", cat: "fortune",
      desc: "태어난 달의 꽃과 꽃말", status: "live", path: "/ko/birth-flower/" },
    { slug: "birth-stone", name: "월별 탄생석", emoji: "💎", cat: "fortune",
      desc: "태어난 달의 보석과 의미", status: "live", path: "/ko/birth-stone/" },
    { slug: "gift-finder", name: "상황별 선물 큐레이션", emoji: "🎁", cat: "life",
      desc: "받는 분·선물하는 날·원하는 느낌으로 테차 꽃 선물 추천", status: "live", path: "/ko/gift-finder/" }
  ];

  var CATS = {
    date:    { title: "날짜와 일정을 확인할 때", emoji: "📆" },
    calc:    { title: "헷갈리는 값을 바로 계산할 때", emoji: "🧮" },
    money:   { title: "돈과 비용을 계산할 때", emoji: "💰" },
    health:  { title: "간단한 건강 수치가 궁금할 때", emoji: "💪" },
    fortune: { title: "가볍게 의미와 재미를 찾을 때", emoji: "🔮" },
    text:    { title: "글을 확인하고 정리할 때", emoji: "✍️" },
    fun:     { title: "선택과 순서를 정하기 어려울 때", emoji: "🎲" },
    life:    { title: "선물을 준비할 때", emoji: "🏠" }
  };

  // ---------- 매거진 글 레지스트리 (홈 검색용) ----------
  // 이 배열은 scripts/build-posts.js 가 blog/index.html 의 카드에서 생성한다 — 직접 고치지 말 것.
  // 예전엔 "새 글 추가 시 이 배열과 카드를 함께 추가할 것"이라는 주석만 있었는데, 발행
  // 스크립트가 카드만 갱신해서 2026-08-12 이후 25편이 홈 검색에서 통째로 빠져 있었다.
  var POSTS = [
    { title: "프리저브드 꽃다발 만드는 과정, 포장보다 오래 걸리는 소분 작업", emoji: "💐",
      desc: "포장 전 소분으로 프리저브드 꽃다발 모양이 정해지는 과정과 사진에서 볼 세 곳", path: "/blog/florist-peak-season-bouquet-prep/", date: "2026-12-23" },
    { title: "졸업식 꽃다발 총정리, 부모님룩부터 주문까지 엄마들 궁금증 5가지", emoji: "🎓",
      desc: "부모님룩부터 선생님 선물, 크기, 드는 법, 주문까지 한 번에", path: "/blog/graduation-bouquet-complete-guide/", date: "2026-12-22" },
    { title: "졸업식 학부모룩, 엄마 아빠 옷차림 고르는 방법", emoji: "🧥",
      desc: "졸업식 날 기온과 동선으로 고르는 엄마 아빠 옷차림 네 가지", path: "/blog/graduation-parent-outfit/", date: "2026-12-20" },
    { title: "졸업식 사진 잘 찍는 법, 꽃다발 드는 높이와 색 조합", emoji: "🎓",
      desc: "졸업식 꽃다발 드는 높이·색 대비와 스마트폰 2배 줌 촬영법, 선생님 선물 기준", path: "/blog/graduation-photo-bouquet-pose-tips/", date: "2026-12-18" },
    { title: "2027 공휴일 며칠 쉴까, 연휴 10번과 대체공휴일", emoji: "📅",
      desc: "2027 쉬는 날 119일, 연휴 10번과 연차 붙이는 곳까지", path: "/blog/2027-public-holidays-gift-days/", date: "2026-12-17" },
    { title: "겨울철 식물 관리, 화분 물주기 간격과 식물별로 견디는 온도", emoji: "🪴",
      desc: "겨울 화분 물주기 간격과 식물별로 견디는 온도, 둘 자리까지", path: "/blog/winter-houseplant-care/", date: "2026-12-16" },
    { title: "2027년 환갑·칠순·팔순 띠와 음력 생신, 1월생과 섣달생이 헷갈리는 이유", emoji: "🎂",
      desc: "2027 잔치별 출생 연도와 띠, 1월생 띠 경계, 음력 생신 양력 셈표", path: "/blog/2027-hwangap-chilsun-zodiac-lunar-birthday/", date: "2026-12-15" },
    { title: "2026 동지 날짜와 중동지 팥죽, 매화 81송이로 봄을 세는 법", emoji: "❄️",
      desc: "올해 동지가 중동지인 까닭과 매화 81송이로 봄까지 세는 옛 그림", path: "/blog/winter-solstice-flower-story/", date: "2026-12-14" },
    { title: "졸업 축하 메세지, 초등학교·중학교 자녀 카드에 쓰는 세 칸 공식", emoji: "✉️",
      desc: "졸업 카드 '축하해' 다음 한 줄, 초등·중학교 자녀에게 쓰는 세 칸 예문", path: "/blog/graduation-card-messages-from-parents/", date: "2026-12-13" },
    { title: "아쿠아 스플래시를 닮은 하늘색 꽃 다섯, 파란 꽃은 왜 10%도 안 될까", emoji: "💙",
      desc: "팬톤 2027 아쿠아 스플래시와 닮은 하늘색 꽃 다섯, 파란 꽃이 드문 이유", path: "/blog/aqua-splash-blue-flowers/", date: "2026-12-13" },
    { title: "회사 연말 선물 추천, 1만원대부터 단체 선물 고르는 법", emoji: "🎁",
      desc: "같은 예산으로 내 몫처럼 받게 하는 회사 연말 단체 선물, 1만 원대부터", path: "/blog/year-end-group-gift-employees/", date: "2026-12-11" },
    { title: "크리스마스 커플 선물 추천, 2만원대부터 10만원 이하까지", emoji: "🎁",
      desc: "금액대 하나만 둘이 정하고 몰래 바꾸는 크리스마스 커플 선물, 2만 원대부터 10만 원 아래까지", path: "/blog/christmas-couple-gift-exchange-budget/", date: "2026-12-10" },
    { title: "졸업식 꽃다발 예약 시기, 택배로 일주일 먼저 받아도 괜찮을까", emoji: "📦",
      desc: "졸업식 꽃다발 받는 날·택배 포장·미리 받은 뒤 보관·실물 크기를 한 번에", path: "/blog/graduation-bouquet-online-order-worries/", date: "2026-12-09" },
    { title: "크리스마스 꽃 이름, 알고 맞이하면 더 재밌어지는 다섯 가지 이야기", emoji: "🎄",
      desc: "크리스마스로즈부터 겨우살이까지, 크리스마스 꽃 이야기 다섯 가지", path: "/blog/christmas-bouquet-flower-names/", date: "2026-12-08" },
    { title: "프리저브드 꽃다발 보관법과 유지 기간, 가습기 옆 습기 대처부터 실내 배치 기준까지", emoji: "💐",
      desc: "가습기 옆 습기 대처부터 포장지·먼지·유지 기간까지 한눈에 정리했습니다.", path: "/blog/preserved-flower-bouquet-storage-guide/", date: "2026-12-07" },
    { title: "연말 감사 인사말 쓰는 법, 세 가지 요소와 관계별·카드 문구 정리", emoji: "✉️",
      desc: "해 준 일·도움이 된 점·내년의 바람 세 칸 틀과 관계별·카드 문구 정리", path: "/blog/year-end-thank-you-messages/", date: "2026-12-06" },
    { title: "졸업식 꽃다발 라인업 비교, 아이 나이와 손에 쥐는 실측 크기로 고르는 세 가지", emoji: "🎓",
      desc: "인형꽃다발·비누꽃다발·프리저브드 세 갈래의 소재·실측 크기·나이별 선택 기준", path: "/blog/graduation-bouquet-lineup-three-kinds/", date: "2026-12-05" },
    { title: "어린이집·유치원 선생님 선물 김영란법, 금액보다 먼저 확인할 기관별 기준", emoji: "🎁",
      desc: "유치원·어린이집·영어유치원별 청탁금지법 기준과 손편지·졸업 꽃 선물", path: "/blog/daycare-teacher-christmas-gift-law/", date: "2026-12-04" },
    { title: "게발선인장 꽃봉오리가 떨어지는 이유와 크리스마스까지 지키는 법", emoji: "🌵",
      desc: "게발선인장 봉오리가 떨어지는 까닭과 꽃이 질 때까지 지키는 네 가지", path: "/blog/christmas-cactus-bud-drop-care/", date: "2026-12-03" },
    { title: "꽃다발 가격 책정, 보라 꽃다발 한 다발을 풀어 보면", emoji: "💐",
      desc: "보라 꽃다발 한 다발에 든 꽃과 엮는 순서, 고를 때 볼 네 가지", path: "/blog/bouquet-price-inside-one-bouquet/", date: "2026-11-30" },
    { title: "크리스마스 리스 의미, 수레바퀴 촛불에서 시작된 이야기와 공방 미니트리", emoji: "🎄",
      desc: "리스가 둥근 이유와 수레바퀴 촛불 이야기, 공방 리스·미니트리", path: "/blog/christmas-wreath-meaning-mini-tree/", date: "2026-11-28" },
    { title: "돈꽃다발 vs 용돈케이크, 연말 부모님 용돈에 숨겨 둘 한마디", emoji: "💌",
      desc: "돈꽃다발과 용돈케이크 차이, 메시지 카드 두는 곳과 옮겨 적을 문구", path: "/blog/parents-year-end-money-gift-event/", date: "2026-11-27" },
    { title: "반려동물 키우는 집 디퓨저와 향초, 방식별 차이와 기침 신호까지 점검 가이드", emoji: "🐈",
      desc: "고양이 디퓨저·강아지 향초, 방식별 차이와 기침 신호, 집 안 향 점검표", path: "/blog/pet-diffuser-candle-scent/", date: "2026-11-26" },
    { title: "센터피스 뜻부터 만드는 순서까지, 꽃공방 작업대에서 본 세 단계와 고르는 법", emoji: "🧺",
      desc: "센터피스 뜻과 식탁 높이 기준, 공방의 세 단계와 놓을 자리별 고르는 법", path: "/blog/centerpiece-meaning-making-order/", date: "2026-11-25" },
    { title: "강아지 키우는 집 꽃다발 정리 순서, 리본·철사·영양제 봉지와 삼킴 대처 가이드", emoji: "🐶",
      desc: "꽃다발 받은 날 꽃보다 먼저 치워야 할 리본·철사·영양제 봉지와 삼킴 대처 원칙", path: "/blog/dog-home-bouquet-ribbon-wire/", date: "2026-11-24" },
    { title: "부모님 생신 축하 문구 모음, 관계별 인사말과 축하드립니다 표준 예절 정리", emoji: "💌",
      desc: "친정부모님과 시부모님, 조부모님께 전하는 생신 축하 문구와 표준 예절", path: "/blog/parents-birthday-congratulation-messages/", date: "2026-11-22" },
    { title: "꽃다발 주문제작과 꽃바구니, 실패 없이 고르는 3가지 기준과 체크리스트", emoji: "🧺",
      desc: "꽃바구니와 꽃다발 맞춤 제작 기준과 체크리스트", path: "/blog/custom-flower-gift-basket-bouquet-guide/", date: "2026-11-21" },
    { title: "시든 장미 생화 되살리는 물올림법, 뜨거운 물 30초 열탕 처리와 물속 자르기", emoji: "🌹",
      desc: "시든 장미 생화 되살리는 3단계 응급처치와 30초 열탕 처리", path: "/blog/revive-wilted-roses-boiling-water-treatment/", date: "2026-11-20" },
    { title: "생화 꽃다발 보관, 하루 전날 사서 싱싱하게 두는 법 (냉장고 안 돼요)", emoji: "💐",
      desc: "하루 전 미리 산 생화 꽃다발을 냉장고에 넣으면 안 되는 이유와 포장째 싱싱하게 두는 3원칙을 정리했습니다.", path: "/blog/fresh-flower-bouquet-overnight-storage/", date: "2026-11-19" },
    { title: "겨울에 피는 꽃 종류 5가지와 꽃말 모음, 눈 속에서 피는 비밀", emoji: "❄️",
      desc: "겨울에 피는 대표 꽃 5종과 꽃말, 벌·나비 없는 생태적 생존 비밀과 3대 실내 관리법", path: "/blog/winter-blooming-flowers-meaning/", date: "2026-11-18" },
    { title: "졸업식 꽃다발 꽃말 정리, 하얀 목화솜의 정체까지", emoji: "🎓",
      desc: "졸업식 꽃다발 꽃 다섯 가지 꽃말과 목화솜의 정체, 카드 문구까지", path: "/blog/graduation-bouquet-flower-meaning/", date: "2026-11-17" },
    { title: "크리스마스 꽃 포인세티아, 빨간 잎의 정체와 오래 보는 법", emoji: "🎄",
      desc: "포인세티아 빨간 잎의 정체와 다시 물들이는 순서, 독성 소문의 실제", path: "/blog/poinsettia-christmas-flower/", date: "2026-11-16" },
    { title: "강아지가 조심해야 할 꽃과 안전한 꽃, 반려견 있는 집 꽃다발 선택 가이드", emoji: "🐶",
      desc: "강아지가 조심해야 할 꽃과 안전한 꽃, 반려견 있는 집 꽃다발 선택 가이드", path: "/blog/dog-toxic-safe-flowers/", date: "2026-11-15" },
    { title: "겨울철 난방 시작할 때 꽃 오래 보는 법: 화병 자리와 작은 배려 세 가지", emoji: "❄️",
      desc: "보일러와 히터를 켤 때 꽃이 편안해하는 서늘한 자리 세 가지", path: "/blog/winter-flower-heater-care/", date: "2026-11-14" },
    { title: "연주회 꽃다발 반입과 건네는 때, 카드에 적을 한 줄까지", emoji: "🎻",
      desc: "연주회 꽃다발 반입 확인부터 건네는 때, 카드 문구 일곱 가지", path: "/blog/recital-bouquet-timing-card/", date: "2026-11-13" },
    { title: "꽃이 빨리 시드는 이유, 꽃병 옆 과일과 에틸렌 가스 이야기", emoji: "🍎",
      desc: "꽃병 옆 과일이 꽃을 시들게 하는 이유와 둘 곳 고르는 법", path: "/blog/flower-fruit-ethylene/", date: "2026-11-12" },
    { title: "꽃다발 오래 보관하는 법, 꽃병 락스와 설탕 속설의 과학적 진실과 3대 기본 관리", emoji: "🌿",
      desc: "꽃병에 락스와 설탕을 넣으면 왜 더 일찍 시들까요? 농진청 공인 보존액 황금비율과 약품보다 확실한 3대 물리적 기본 관리를 정리합니다.", path: "/blog/flower-water-bleach-sugar/", date: "2026-11-11" },
    { title: "프리저브드꽃다발 비누꽃다발 유리돔 꽃무드등, 테차꽃 공방 작업대에서 완성되는 매일", emoji: "🌿",
      desc: "꽃잎의 결을 살피는 작업대와 파손 없이 닿는 전용 완충 포장까지", path: "/blog/flower-atelier-daily/", date: "2026-11-10" },
    { title: "발표회 학예회 날 우리 아이를 주인공으로, 프리미엄 트로피포트 인형꽃다발", emoji: "🧸",
      desc: "화병 없이 서는 트로피포트 구조와 트위드 원단, MVP 칭찬 픽까지", path: "/blog/recital-doll-bouquet-guide/", date: "2026-11-09" },
    { title: "수험생에게 부담 없는 응원 문구와 파란 장미 꽃말의 기적", emoji: "💙",
      desc: "수험생에게 부담 없는 응원 문구 4가지와 불가능을 기적으로 바꾼 파란 장미 이야기", path: "/blog/blue-rose-cheering-message/", date: "2026-11-08" },
    { title: "장미꽃에 안개꽃을 곁들이는 이유와 두 꽃말이 완성하는 문장", emoji: "🌹",
      desc: "붉은 장미와 안개꽃이 만났을 때 완성되는 절절한 꽃말 암호와 색상별 추천 조합", path: "/blog/rose-gypsophila-meaning/", date: "2026-11-07" },
    { title: "예뻐서 무심코 건넸다가 오해받는 꽃 3가지, 꽃말의 반전과 다정한 카드 한 줄", emoji: "🔍",
      desc: "아네모네·메리골드·노란 카네이션의 숨은 반전 꽃말과 마음을 전하는 카드 팁", path: "/blog/betrayal-flower-meanings/", date: "2026-11-06" },
    { title: "갑자기 뚝 떨어진 기온, 보일러 켜기 전 챙겨야 할 초겨울 점검 5가지", emoji: "🧣",
      desc: "갑자기 추워진 입동 날씨, 보일러 켜기 전 꼭 챙겨야 할 초겨울 준비 5가지", path: "/blog/ipdong-meaning-greetings/", date: "2026-11-05" },
    { title: "빼빼로 꽃다발 만들기, 빨간 상자에 어울리는 꽃 색과 엮는 순서", emoji: "🍫",
      desc: "빼빼로와 미니 꽃다발을 한 다발로 엮는 순서와 상자에 맞는 꽃 색", path: "/blog/pepero-flower-combo/", date: "2026-11-04" },
    { title: "며느리밑씻개부터 금어초 해골까지, 이름이 억울하거나 기묘한 우리 주변 식물 3가지", emoji: "🌿",
      desc: "개불알풀부터 금어초 해골까지, 이름이 억울하거나 기묘한 우리 주변 식물 3가지", path: "/blog/unfair-flower-names/", date: "2026-11-03" },
    { title: "고양이 키우는 집에 보내는 꽃, 백합이 위험한 이유와 대신 고를 꽃", emoji: "🐈",
      desc: "고양이와 사는 집에 백합을 빼야 하는 이유와 대신 고를 꽃", path: "/blog/cat-lily-flower-gift/", date: "2026-11-02" },
    { title: "꽃말의 기원과 역사, 빅토리아 시대 연인들이 남긴 비밀 암호", emoji: "💌",
      desc: "빅토리아 시대 연인들이 말 대신 터지머지 꽃다발로 주고받던 비밀 암호와 상황별 카드 한 줄 문구", path: "/blog/floriography-origin/", date: "2026-10-31" },
    { title: "재롱잔치·학예회 꽃다발 고르는 법, 사진과 추억을 모두 살리는 4가지 기준", emoji: "💐",
      desc: "아이 얼굴을 가리지 않는 20~25cm 황금비율 크기와 간식 분리 팁", path: "/blog/recital-bouquet-guide/", date: "2026-10-30" },
    { title: "11월 기념일 달력과 유래, 초겨울 안부 카드에 적기 좋은 문장들", emoji: "📅",
      desc: "입동·수능·농업인의 날 등 11월 기념일 유래와 안부 문장", path: "/blog/november-anniversaries/", date: "2026-10-29" },
    { title: "검은 장미 꽃말이 없는 이유, 흑백 장미 선물에 적을 카드 한 줄", emoji: "🖤",
      desc: "흑장미 꽃말이 없는 이유와 연인·아내 카드에 적을 한 줄", path: "/blog/black-rose-meaning/", date: "2026-10-28" },
    { title: "장미 가시 독 있을까? 가시가 아닌 이유와 찔렸을 때 할 일", emoji: "🌹",
      desc: "장미 가시가 가시가 아닌 이유, 독 걱정과 찔렸을 때 할 일", path: "/blog/rose-thorn-prickle/", date: "2026-10-26" },
    { title: "퇴사 인사말 모음, 상사·동료·단톡방별 예시와 답장", emoji: "✉️",
      desc: "퇴사 인사말에 꼭 넣을 세 가지와 받는 사람별 예시, 답장 한 줄", path: "/blog/farewell-greeting-message/", date: "2026-10-25" },
    { title: "해바라기 그림 의미, 고흐가 친구를 맞으며 담은 뜻", emoji: "🌻",
      desc: "고흐가 해바라기를 그린 진짜 이유와 선물 카드에 적을 한 줄", path: "/blog/sunflower-painting-meaning/", date: "2026-10-24" },
    { title: "가을 꽃다발 색상 조합 다섯 가지, 꽃 종류와 꽃말로 고르는 법", emoji: "🍂",
      desc: "가을 꽃다발 색 조합 다섯 가지와 주문 문장, 꽃 아홉 가지 공식 꽃말", path: "/blog/autumn-bouquet-colors/", date: "2026-10-23" },
    { title: "환갑·칠순·팔순 나이 계산, 칠순이 만 70세가 아닌 이유와 2026년 몇 년생", emoji: "🎂",
      desc: "환갑은 만 나이, 칠순은 세는 나이. 2026년 잔치별 몇 년생과 바로 쓰는 계산법", path: "/blog/hwangap-chilsun-age/", date: "2026-10-21" },
    { title: "생일 꽃 선물 추천, 꽃다발과 꽃 무드등을 건네는 장면별로 고르는 법", emoji: "🎂",
      desc: "장면별로 고르는 생일 꽃 선물과 무드등 전원·카드 문구", path: "/blog/birthday-flower-gift-choice/", date: "2026-10-20" },
    { title: "꽃다발 말리기, 색이 덜 바래게 말리는 법과 드라이플라워·프리저브드 차이", emoji: "🥀",
      desc: "받은 꽃다발 색이 덜 바래게 말리는 법과 프리저브드와의 차이", path: "/blog/bouquet-drying-upside-down/", date: "2026-10-19" },
    { title: "비누꽃다발과 프리저브드 꽃다발, 사진만 보고 고르기 전에 확인할 것", emoji: "🌸",
      desc: "한 다발에 섞인 비누꽃과 프리저브드를 가려내고 고르는 기준", path: "/blog/soap-preserved-mixed-bouquet/", date: "2026-10-19" },
    { title: "엄마 칠순 선물 준비, 형제가 맞출 것과 그날 직접 건넬 꽃다발", emoji: "💐",
      desc: "형제가 맞출 큰 선물과 칠순 잔치에서 꽃다발 건네는 때, 카드 문구", path: "/blog/mom-70th-birthday-gift/", date: "2026-10-18" },
    { title: "빼빼로데이 포장, 꽃 한 송이를 리본으로 같이 묶는 네 단계", emoji: "🎀",
      desc: "빼빼로 상자에 꽃 한 송이를 묶는 순서와 전날 밤 꽃 보관법", path: "/blog/pepero-day-wrapping/", date: "2026-10-16" },
    { title: "꽃다발 문구 쓰는 법, 카드 한 장에 25자와 피해야 할 말", emoji: "💌",
      desc: "카드 한 장에 몇 자가 좋은지, 관계별 예시와 피해야 할 말까지", path: "/blog/bouquet-card-message-phrases/", date: "2026-10-15" },
    { title: "수국 꽃잎은 사실 꽃받침, 꽃말이 진심과 변덕인 이유까지", emoji: "🌸",
      desc: "꽃잎처럼 보이는 네 장의 정체와 진짜 꽃의 위치, 꽃말이 두 갈래인 까닭", path: "/blog/hydrangea-petals-sepal/", date: "2026-10-14" },
    { title: "테차에 생화가 없는 이유, 시들지 않는 꽃이 어울리는 날", emoji: "🌿",
      desc: "생화 대신 세 가지 소재를 쓰는 이유와 날별로 어울리는 꽃", path: "/blog/techa-why-no-fresh-flowers/", date: "2026-10-13" },
    { title: "꽃 한 송이 포장 방법, 포장지 세 겹과 묶는 순서", emoji: "🎀",
      desc: "장미 한 송이를 부직포·OPP·겉포장지로 감싸는 순서와 마무리 요령", path: "/blog/one-stem-flower-wrapping/", date: "2026-10-13" },
    { title: "꽃다발 택배 포장, 상품마다 에어캡을 다르게 쓰는 이유", emoji: "📦",
      desc: "꽃다발·꽃무드등·유리돔무드등을 상자에 어떻게 싸서 보내는지 사진으로 정리", path: "/blog/flower-gift-parcel-packing/", date: "2026-10-12" },
    { title: "돈꽃다발 만들기와 지폐 꽂는 법, 용돈케이크는 어떻게 다를까", emoji: "💐",
      desc: "돈꽃다발 지폐 꽂는 요령부터 용돈케이크 지폐 띠 구조까지", path: "/blog/money-bouquet-cake-how-to/", date: "2026-10-12" },
    { title: "노란장미 선물, 꽃말이 질투라 망설여질 때 알아 둘 것", emoji: "💛",
      desc: "노란 장미 꽃말 질투가 생긴 연도와 지금 건네기 좋은 날", path: "/blog/yellow-rose-gift-worry/", date: "2026-10-11" },
    { title: "병문안 꽃, 고르기 전에 병동에 먼저 확인할 것", emoji: "💐",
      desc: "병문안 꽃, 병동이 받아 주는지 확인하는 순서와 퇴원 뒤 전하는 법", path: "/blog/hospital-visit-flower-check/", date: "2026-10-10" },
    { title: "빼빼로데이 선물, 빼빼로 옆에 꽃 한 송이를 더하는 법", emoji: "🍫",
      desc: "빼빼로 옆에 더할 작은 꽃 선물과 11월 11일에 얽힌 두 가지 유래", path: "/blog/pepero-day-flower-gift/", date: "2026-10-10" },
    { title: "친구 결혼 축하 선물, 식장보다 신혼집으로 보내는 이유", emoji: "💍",
      desc: "친구 결혼 선물을 보내기 좋은 때와 곳, 나무 기러기·왕실 부케 이야기와 카드 문구", path: "/blog/friend-wedding-gift/", date: "2026-10-09" },
    { title: "국화 꽃말, 정말 죽음일까? 장례꽃이 된 사연과 선물 고르는 법", emoji: "🏵️",
      desc: "국화가 장례꽃이 된 사연과 색깔별 꽃말, 선물용 국화 고르는 요령", path: "/blog/chrysanthemum-meaning/", date: "2026-10-08" },
    { title: "수능 선물 언제 줄까, 엿·찹쌀떡의 뜻과 시험 끝난 날의 꽃", emoji: "🍬",
      desc: "수능 선물 건넬 때와 엿·찹쌀떡의 뜻, 시험 끝난 날 어울리는 꽃까지 정리", path: "/blog/suneung-cheer-gift/", date: "2026-10-08" },
    { title: "퇴사 선물 꽃다발, 마지막 출근일 확인부터 물망초 카드 문구까지", emoji: "🌼",
      desc: "퇴사 꽃다발을 건넬 날짜와 크기, 물망초 꽃말을 담은 카드 문구까지 정리", path: "/blog/farewell-coworker-bouquet/", date: "2026-10-07" },
    { title: "장미 꽃말 색깔별 정리, 장미 개수 꽃말까지 한 번에", emoji: "🌹",
      desc: "장미 색마다 다른 꽃말과 그 사연, 송이 수에 담긴 의미까지", path: "/blog/rose-color-meaning/", date: "2026-10-06" },
    { title: "취업 축하 꽃, 꽃말과 색·카드 문구로 준비하는 법", emoji: "💐",
      desc: "취업 축하 꽃의 꽃말 유래와 색 고르기, 관계별 카드 문구까지", path: "/blog/job-offer-celebration/", date: "2026-10-05" },
    { title: "시어머니 칠순 선물, 며느리 몫을 정할 때 보는 기준", emoji: "🎂",
      desc: "칠순 나이 기준과 고희의 뜻, 며느리가 따로 드리는 선물 고르는 법", path: "/blog/mother-in-law-70th-gift/", date: "2026-10-04" },
    { title: "프로포즈 꽃다발, 고르는 순서와 그날 이후 꽃을 남기는 법", emoji: "💍",
      desc: "프로포즈 꽃 색·송이 수 고르는 순서와 받은 꽃을 말려 남기는 법", path: "/blog/proposal-bouquet/", date: "2026-10-03" },
    { title: "할머니 생신 선물, 손주가 처음 준비할 때 알아 둘 것", emoji: "🎂",
      desc: "손주가 고르는 기준과 고희·희수·미수 생신 이름, 용돈 드리는 법", path: "/blog/grandma-birthday-gift/", date: "2026-10-02" },
    { title: "생화 조화 차이, 프리저브드·비누꽃·실크플라워는 어떻게 다를까", emoji: "💐",
      desc: "생화와 프리저브드, 비누꽃, 실크플라워가 어떻게 다른지와 고르기 전에 볼 것", path: "/blog/flower-material-difference/", date: "2026-10-01" },
    { title: "축가 답례 선물, 언제 얼마를 건네고 무엇을 곁들일까", emoji: "🎤",
      desc: "축가 답례금을 건네는 때와 금액 기준, 곁들일 선물과 카드 문구", path: "/blog/wedding-song-thank-you-gift/", date: "2026-10-01" },
    { title: "10월 탄생화 꽃말 모음, 국화·코스모스·금잔화 이야기", emoji: "🌼",
      desc: "국화·코스모스·금잔화, 10월 탄생화가 곳마다 다른 이유와 꽃말", path: "/blog/october-birth-flower/", date: "2026-09-30" },
    { title: "결혼기념일 꽃 선물, 지혼식부터 금혼식까지 연차별 이름과 꽃말", emoji: "💍",
      desc: "결혼기념일 연차별 이름과 장미 색깔별 꽃말, 꽃 고르는 법까지", path: "/blog/wedding-anniversary-gift/", date: "2026-09-29" },
    { title: "꽃가루 알레르기 꽃 선물, 피할 꽃과 안심하고 고를 꽃", emoji: "🌻",
      desc: "꽃가루 알레르기 있는 분께 줄 꽃, 피할 꽃과 안심하고 고를 꽃 정리", path: "/blog/pollen-allergy-flower-gift/", date: "2026-09-28" },
    { title: "개업선물 액자, 그림 대신 진짜 꽃을 담은 해바라기 액자", emoji: "🌻",
      desc: "그림 대신 실제 꽃을 담은 해바라기 액자, 가게별 사이즈·배경 고르기", path: "/blog/opening-gift-sunflower-frame/", date: "2026-09-27" },
    { title: "회사 행사 꽃다발, 시상식 색깔과 퇴임 문구 고르는 법", emoji: "💐",
      desc: "시상식·퇴임식 꽃다발 색깔과 카드 문구, 건네는 순서까지 정리", path: "/blog/company-event-bouquet/", date: "2026-09-26" },
    { title: "비누꽃다발이란? 비누꽃으로 만드는 선물과 쓰임새 정리", emoji: "🧼",
      desc: "비누꽃다발의 정체와 세안 가능 여부, 비누꽃 상품 5가지와 실제 쓰임", path: "/blog/soap-flower-bouquet-guide/", date: "2026-09-24" },
    { title: "선물하면 안 되는 꽃, 근거 있는 금기와 나라별 관습", emoji: "💐",
      desc: "근거가 확인된 금기 두 가지와 나라마다 뜻이 바뀌는 꽃 관습을 나눠 정리했어요", path: "/blog/flower-gift-avoid-flowers/", date: "2026-09-22" },
    { title: "프리저브드 플라워란? 뜻과 장단점, 꽃다발 고르기 전에", emoji: "🌸",
      desc: "프리저브드 플라워의 뜻과 쓰임, 향·가격까지 알고 고르는 법", path: "/blog/preserved-flower-pros-cons/", date: "2026-09-21" },
    { title: "아내 생일 선물이 해마다 어려워지는 이유는 값이 아니었습니다", emoji: "🎀",
      desc: "아내 생일 선물이 해마다 어려워지는 이유와, 비교되지 않는 선물 고르는 법", path: "/blog/wife-birthday-gift/", date: "2026-09-20" },
    { title: "택배로 온 꽃다발이 멀쩡한 이유는 포장이 전부가 아닙니다", emoji: "📦",
      desc: "택배로 온 꽃이 멀쩡한 이유와 눌림을 막는 포장 방식", path: "/blog/flower-parcel-delivery/", date: "2026-09-19" },
    { title: "졸업식 꽃다발 비누꽃, 한 달 뒤 후기에 적혀 있는 것", emoji: "🎓",
      desc: "한 달 사용 후기로 확인한, 행사 뒤까지 생각해 꽃다발 고르는 기준", path: "/blog/graduation-bouquet-one-month-later/", date: "2026-09-18" },
    { title: "비누꽃다발·프리저브드 꽃다발 후기에서 가장 많이 나온 말", emoji: "💬",
      desc: "후기에서 많이 나온 표현과 아쉬움으로 남은 말을 비율로 정리했습니다", path: "/blog/flower-gift-review-analysis/", date: "2026-09-16" },
    { title: "노란장미 꽃말 뜻, 우정·질투·이별 중 무엇이 맞을까", emoji: "🌼",
      desc: "노란 장미 꽃말 다섯 갈래와 우정·질투·이별이 갈린 사연, 받는 분별 고르는 법", path: "/blog/yellow-rose-meaning/", date: "2026-09-15" },
    { title: "추석 용돈 선물, 시들지 않는 꽃이라 미리 받아 두셔도 됩니다", emoji: "🌕",
      desc: "추석 용돈 선물, 미리 받아 두는 이유와 연휴 전 준비 순서", path: "/blog/chuseok-money-gift-prepare-early/", date: "2026-09-14" },
    { title: "승진 축하 이벤트, 요즘 사무실에서 하는 여섯 가지", emoji: "🎉",
      desc: "사무실에서 실제로 쓰는 승진 축하 방식 여섯 가지와, 방식에 맞춰 선물 고르는 순서", path: "/blog/promotion-gift-event-ideas/", date: "2026-09-12" },
    { title: "블랙앤화이트 장미 무드등, 색을 빼고 만들면서 더 따진 것들", emoji: "🌹",
      desc: "흑백 장미 무드등을 만든 이유와 소재, 전원·사이즈 고르는 기준", path: "/blog/black-white-rose-mood-lamp/", date: "2026-09-11" },
    { title: "비누꽃 한두 송이, 작다는 게 이 선물의 이유입니다", emoji: "🌹",
      desc: "한두 송이가 약소해 보일까 걱정될 때, 받는 쪽 부담까지 넣어 선물 크기를 정하는 법", path: "/blog/soap-flower-one-stem/", date: "2026-09-10" },
    { title: "승진 축하 선물, 그날 하루가 아니라 새 자리에 남는 것으로", emoji: "🎉",
      desc: "승진 축하 선물, 화환·꽃다발 대신 바뀐 사무실과 책상에 오래 남는 것을 고르는 기준", path: "/blog/promotion-congratulation-gift/", date: "2026-09-08" },
    { title: "환갑·칠순 부모님 생신, 현금 선물을 봉투보다 오래 남게 드리는 법", emoji: "🎂",
      desc: "봉투 대신 용돈케이크로 현금을 전하는 법과, 행사 뒤에도 무드등으로 남는 이유", path: "/blog/parents-birthday-money-cake/", date: "2026-09-07" },
    { title: "프리저브드 꽃다발이 생화보다 아담해 보이는 이유", emoji: "💐",
      desc: "프리저브드가 아담해 보이는 이유와 용도별 사이즈 고르는 기준", path: "/blog/preserved-flower-volume-guide/", date: "2026-09-03" },
    { title: "발표회·집들이·개업, 가을 선물은 경우마다 고르는 법이 달라요", emoji: "🍂",
      desc: "발표회·집들이·개업·그냥 안부, 경우마다 먼저 볼 것이 달라요", path: "/blog/autumn-flower-gift-offseason/", date: "2026-09-03" },
    { title: "하드웨어 엔지니어와 조소 전공자가 꽃집을 열었습니다", emoji: "🌿",
      desc: "전자공학과 조소, 두 사람이 나눠 맡은 자리가 상품에 남긴 것", path: "/blog/engineer-and-sculptor-flower-shop/", date: "2026-09-02" },
    { title: "아이 발표회 꽃다발, 얼굴 안 가리는 크기 확인해보세요", emoji: "🌸",
      desc: "발표회 사진에서 아이 얼굴 안 가리게, 꽃다발 폭·무게·색 고르는 기준", path: "/blog/kids-recital-bouquet-size-guide/", date: "2026-09-01" },
    { title: "텅 비어 있던 현관, 놓는 것 하나 거는 것 하나면 달라져요", emoji: "🚪",
      desc: "신발장 위와 빈 벽, 두 자리에 뭘 두면 좋은지", path: "/blog/entryway-mood-lamp-placement/", date: "2026-08-29" },
    { title: "퇴원 선물 추천, 꽃부터 부모님·친구 선물까지 고르는 기준", emoji: "🎉",
      desc: "꽃·먹거리·회복용품부터 부모님·친구별 퇴원 선물과 카드 문구까지", path: "/blog/hospital-discharge-gift/", date: "2026-08-27" },
    { title: "원룸 무드 조명, 이 자리에 놓으면 방 분위기가 달라져요", emoji: "💡",
      desc: "원룸 무드등, 협탁·책상·창가 중 어디에 어떤 색으로 두면 좋을지 정리했어요", path: "/blog/one-room-mood-lighting-placement/", date: "2026-08-26" },
    { title: "더운 날 꽃 선물, 망설여진다면 확인해보세요", emoji: "🌻",
      desc: "더위에도 꽃 선물이 안심되는 이유, 확인 기준 세 가지", path: "/blog/summer-flower-gift-check/", date: "2026-08-25" },
    { title: "병문안 꽃 고를 때 동백꽃을 피하는 이유", emoji: "🌺",
      desc: "병문안 꽃 고를 때 피해야 할 꽃과 확인하면 좋을 기준을 정리했어요", path: "/blog/camellia-hospital-visit-taboo/", date: "2026-08-24" },
    { title: "편의점 꽃다발, 급할 때 사도 될까요", emoji: "🌷",
      desc: "왜 빨리 시드는지, 그래도 사야 한다면 뭘 확인해야 하는지", path: "/blog/convenience-store-flower-emergency/", date: "2026-08-23" },
    { title: "회사 행사 꽃, 견적 받기 전에 확인해야 할 5가지", emoji: "🧾",
      desc: "최소 수량부터 세금계산서 발행·배송 범위까지 — 견적 요청 전 체크리스트", path: "/blog/corporate-flower-quote-checklist/", date: "2026-08-21" },
    { title: "기업 행사 꽃다발, 당일 아침에 준비하면 늦는 이유", emoji: "🏢",
      desc: "시상식·워크숍·창립기념일 단체 꽃다발은 당일이 아니라 미리 준비하는 것입니다", path: "/blog/corporate-event-bouquet-timing/", date: "2026-08-20" },
    { title: "졸업식 꽃다발, 유치원~대학교 아들·딸·조카별 고르는 법", emoji: "🎓",
      desc: "아이가 직접 드는 자리인지, 사진에 담기는 자리인지 — 대상과 학교급으로 나눠 정리했습니다", path: "/blog/graduation-gift-by-recipient/", date: "2026-08-19" },
    { title: "사진보다 실물이 낫다는 말을 자주 듣습니다", emoji: "📷",
      desc: "화면으로 보실 때 걱정하시는 방향과, 직접 보신 분들의 반응은 정반대였습니다", path: "/blog/flower-gift-better-than-photo/", date: "2026-08-18" },
    { title: "추석 용돈, 봉투 말고 뭘로 드릴까요", emoji: "🧧",
      desc: "상 위에 놓을지, 불을 켜고 축하할지, 손에 들려드릴지 — 명절 용돈 고르는 세 가지 방식", path: "/blog/chuseok-money-gift/", date: "2026-08-17" },
    { title: "돈꽃다발 후기를 처음부터 끝까지 읽었습니다", emoji: "💰",
      desc: "상자를 열던 날, 건네던 순간, 그리고 한참 뒤에도 남아 있는 꽃", path: "/blog/money-bouquet-customer-stories/", date: "2026-08-14" },
    { title: "학예회·발표회 꽃다발, 생화 대신 비누꽃을 고르는 이유", emoji: "💐",
      desc: "미리 사둘 수 있고, 옮기기 편하고, 사진에 아이 얼굴이 나오는 행사 꽃다발", path: "/blog/event-bouquet-soap-flower/", date: "2026-08-12" },
    { title: "집들이 선물, 화분 대신 해바라기 액자를 고르는 이유", emoji: "🌻",
      desc: "물·자리·인테리어, 집들이·개업 선물 고를 때 확인해볼 세 가지", path: "/blog/sunflower-frame-housewarming-gift/", date: "2026-08-11" },
    { title: "유리돔 무드등 고를 때, 사진으로는 알 수 없는 4가지", emoji: "🕯️",
      desc: "소등 상태·뒷면·전원·시간이 지난 뒤, 사진 밖에서 확인할 것들", path: "/blog/glass-dome-mood-lamp-review/", date: "2026-08-10" },
    { title: "슬픈 꽃말을 가진 꽃들, 알고 나면 더 애틋해지는 이야기", emoji: "🥀",
      desc: "아네모네, 히아신스, 금잔화, 라일락에 담긴 슬픈 꽃말과 그 사연", path: "/blog/sad-flower-meanings/", date: "2026-08-08" },
    { title: "배송이 무사히 도착했다는 그 한 줄이, 왜 저희에겐 가장 큰 안심일까요", emoji: "📦",
      desc: "\"무사히 도착했고 예쁘다\"는 후기 한 줄에 공방이 유독 기뻐하는 이유", path: "/blog/safe-delivery-review/", date: "2026-08-02" },
    { title: "프리저브드 꽃, 조화 아니야? 사실은 진짜 생화입니다", emoji: "🌹",
      desc: "조화와 뭐가 다른지, 어떻게 시들지 않는지 정리했습니다", path: "/blog/preserved-flower-real-flower/", date: "2026-07-29" },
    { title: "한여름 생화, 유독 빨리 시드는 이유와 오래 보는 법", emoji: "🌸",
      desc: "줄기 손질, 물 교체 주기 등 여름철 생화 관리 팁 5가지", path: "/blog/summer-fresh-flower-care/", date: "2026-07-28" }
  ];

  // ---------- 헤더 주입 ----------
  // 모든 페이지(도구·매거진·안내)가 이 함수 하나를 공유한다.
  // 검색을 여기 넣으면 "도구 페이지에서 다른 도구로 가려면 홈으로 돌아가야
  // 한다"는 문제가 파일 21개를 각각 고치지 않고도 한 번에 풀린다.
  function renderHeader() {
    var el = document.getElementById("site-header");
    if (!el) return;
    el.className = "site-header";
    // 정적 HTML이 이전 버전이어도 방문자에게는 항상 최신 공통 메뉴를 보여준다.
    // build-chrome.js가 정적 마크업을 동기화하고, 이 코드는 배포 중 누락된 페이지를 보완한다.
    // build-chrome.js 의 headerMarkup 과 같은 마크업 (2026-09-22 메인 개편)
    el.innerHTML =
      '<div class="wrap">' +
      '  <a class="brand-lock" href="/" aria-label="TECHA 꽃 공방 홈"><img src="/assets/icons/techa-wordmark.png" alt="TECHA" width="287" height="90"><span class="brand-descriptor">꽃 공방</span></a>' +
      '  <nav class="header-nav" aria-label="주요 메뉴"><a href="/ko/gift-finder/">선물 추천</a><a href="/message/">꽃 선물 메시지</a><a href="/blog/">매거진</a><a href="/space/">공간 스타일링</a><a href="/contact/">기업·단체 주문</a><a href="/about/">공방 소개·방문</a></nav>' +
      '  <div class="header-search">' +
      '    <button type="button" class="header-search-toggle" id="header-search-toggle" aria-label="도구·매거진 검색" aria-expanded="false"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg></button>' +
      '    <div class="header-search-panel" id="header-search-panel">' +
      '      <input type="text" id="header-search-input" placeholder="도구·매거진 검색..." autocomplete="off">' +
      '      <div class="header-search-results" id="header-search-results"></div>' +
      '    </div>' +
      '  </div>' +
      '  <a class="header-shop-link" href="' + SITE.shopUrl + '" target="_blank" rel="noopener">스마트스토어 <span aria-hidden="true">↗</span></a>' +
      '  <details class="header-menu"><summary><span class="header-menu-icon" aria-hidden="true"><i></i><i></i><i></i></span><span class="header-menu-label">메뉴</span></summary><nav aria-label="전체 메뉴"><a href="/ko/gift-finder/">선물 추천</a><a href="/message/">꽃 선물 메시지</a><a href="/frame/">꽃 사진 꾸미기</a><a href="/blog/">매거진</a><a href="/space/">공간 스타일링</a><a href="/contact/">기업·단체 주문</a><a href="/about/">공방 소개·방문</a><a href="/care/">꽃 관리법</a><a href="/ko/">일상 도구</a></nav></details>' +
      '</div>';
    initHeaderSearch();
  }

  // ---------- 헤더 검색 (모든 페이지 공용) ----------
  function initHeaderSearch() {
    var toggle = document.getElementById("header-search-toggle");
    var panel = document.getElementById("header-search-panel");
    var input = document.getElementById("header-search-input");
    var results = document.getElementById("header-search-results");
    if (!toggle || !panel || !input || !results) return;

    var liveApps = APPS.filter(function (a) { return a.status === "live"; });
    var index = liveApps.map(function (a) {
      return { emoji: a.emoji, title: a.name, desc: a.desc, path: a.path, tag: CATS[a.cat] ? CATS[a.cat].title : "" };
    }).concat(POSTS.map(function (p) {
      return { emoji: p.emoji, title: p.title, desc: p.desc, path: p.path, tag: "매거진" };
    }));

    fetch("/assets/data/search-index.json").then(function (r) {
      return r.ok ? r.json() : [];
    }).then(function (data) {
      if (data.length) index = data;
    }).catch(function () { /* 생성 인덱스가 없어도 기존 APPS·POSTS 검색은 계속 동작 */ });

    function open() {
      panel.classList.add("is-open");
      toggle.setAttribute("aria-expanded", "true");
      input.focus();
    }
    function close() {
      panel.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }
    function render(q) {
      if (!q) { results.innerHTML = ""; return; }
      var matches = index.filter(function (item) {
        return (item.title + " " + item.desc).toLowerCase().replace(/\s+/g, "").indexOf(q) > -1;
      });
      if (!matches.length) {
        results.innerHTML = '<div class="header-search-empty">해당하는 결과가 없어요</div>';
        return;
      }
      results.innerHTML = matches.slice(0, 8).map(function (item) {
        return '<a class="header-search-result" href="' + item.path + '">' +
          '<span class="header-search-result-emoji">' + item.emoji + '</span>' +
          '<div class="header-search-result-info">' +
            '<div class="header-search-result-name">' + item.title + '</div>' +
            '<div class="header-search-result-desc">' + item.desc + '</div>' +
          '</div>' +
        '</a>';
      }).join("");
    }

    toggle.addEventListener("click", function () {
      panel.classList.contains("is-open") ? close() : open();
    });
    input.addEventListener("input", function (e) {
      render(e.target.value.trim().toLowerCase().replace(/\s+/g, ""));
    });
    document.addEventListener("click", function (e) {
      if (!e.target.closest(".header-search")) close();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") close();
    });
  }

  // ---------- 브레드크럼 + 페이지 헤드 ----------
  // opts: { title, desc, category }
  function renderPageHead(opts) {
    var el = document.getElementById("page-head");
    if (!el) return;
    if (el.children.length) return; // build-chrome.js 가 찍어 둔 정적 제목·브레드크럼
    var cat = CATS[opts.category];
    var crumb = '<a href="/">홈</a> › ' +
      (cat ? '<a href="/#cat-' + opts.category + '">' + cat.title + '</a> › ' : '') +
      '<span>' + opts.title + '</span>';
    el.innerHTML =
      '<div class="wrap">' +
      '  <div class="breadcrumb">' + crumb + '</div>' +
      '  <div class="page-head"><h1>' + opts.title + '</h1>' +
      (opts.desc ? '<p class="lead">' + opts.desc + '</p>' : '') + '</div>' +
      '</div>';
  }

  // ---------- 광고 슬롯 ----------
  // AdSense 승인 후 아래 자리에 광고 코드 삽입
  function renderAdSlots() {
    var slots = document.querySelectorAll(".ad-slot");
    slots.forEach(function (s) {
      if (!s.innerHTML.trim()) s.style.display = "none"; // 애드센스 보류 중 — 빈 자리 문구 대신 완전히 숨김
      /* AdSense 예시:
         <ins class="adsbygoogle" style="display:block"
              data-ad-client="ca-pub-XXXX" data-ad-slot="YYYY"
              data-ad-format="auto" data-full-width-responsive="true"></ins> */
    });
  }

  // ---------- 관련 앱(내부 링크) ----------
  // slugs: 표시할 앱 slug 배열 (없으면 같은 카테고리 자동)
  // 이 블록은 scripts/build-related.js 가 HTML에 미리 구워 넣는다 — 크롤러가 도구
  // 사이를 오갈 수 있어야 하기 때문이다(JS로만 그리던 동안 도구 15개가 피링크 1개짜리로
  // 남았고 색인에도 거의 안 잡혔다). 여기서는 비어 있을 때만 폴백으로 그린다.
  function renderRelated(currentSlug, category, slugs) {
    var el = document.getElementById("related");
    if (!el) return;
    if (el.querySelector(".related-list")) return;
    var list = slugs
      ? slugs.map(function (sg) { return byslug(sg); }).filter(Boolean)
      : APPS.filter(function (a) { return a.cat === category && a.slug !== currentSlug; });
    if (!list.length) { el.innerHTML = ""; return; }
    el.className = "related";
    el.innerHTML = '<h2>관련 도구</h2><div class="related-list">' +
      list.map(function (a) {
        return '<a href="' + a.path + '">' + a.emoji + " " + a.name + "</a>";
      }).join("") + "</div>";
  }

  // ---------- 푸터 주입 ----------
  function renderFooter() {
    var el = document.getElementById("site-footer");
    if (!el) return;
    el.className = "site-footer";
    // build-chrome.js 가 찍은 최신 정적 푸터가 있으면 다시 그리지 않고 연도만 채운다.
    // (2026-09-27 전에는 무조건 옛 푸터로 덮어써서, 정적 푸터의 비어 있는 연도 칸이
    //  그대로 보이거나 정적으로 고친 내용이 사라질 수 있었다.)
    if (!el.querySelector(".sf-brand")) el.innerHTML = footerHtml();
    var y = document.getElementById("footer-year");
    if (y) y.textContent = new Date().getFullYear();
  }

  // scripts/build-chrome.js 의 footerMarkup 과 같은 마크업 — 정적 푸터가 없는 페이지를 보완한다.
  function footerHtml() {
    var ext = ' target="_blank" rel="noopener"';
    var talk = "https://talk.naver.com/W4GQDO";
    return '<div class="wrap">' +
      '<div class="sf-brand"><div><p class="sf-logo"><img src="/assets/icons/techa-wordmark.png" alt="TECHA" width="287" height="90"><span class="brand-descriptor">꽃 공방</span></p>' +
      '<p class="sf-tagline">시들지 않는 꽃으로 오래 남는 마음을 전합니다.</p><p class="sf-brand-family">테차(TECHA)는 고양시 덕양구에서 시들지 않는 꽃 선물을 만드는 꽃공방 브랜드입니다. 차 이야기는 <a href="https://techa.co.kr/" target="_blank" rel="noopener">TECHA Tea ↗</a>에서 나눕니다.</p></div>' +
      '<nav class="sf-sns" aria-label="테차 채널">' +
      '<a href="https://www.instagram.com/techa_flower/"' + ext + '>인스타그램</a>' +
      '<a href="' + talk + '"' + ext + '>네이버 톡톡 상담</a>' +
      '<a href="https://www.youtube.com/@techa_flower"' + ext + '>유튜브</a>' +
      '<a href="https://www.facebook.com/techagongbang/"' + ext + '>페이스북</a>' +
      '<a href="' + SITE.shopUrl + '"' + ext + '>스마트스토어 <span aria-hidden="true">↗</span></a></nav></div>' +
      '<div class="sf-cols">' +
      '<div><p class="sf-h">고객 상담</p><p><a class="sf-big" href="tel:031-817-3147">031-817-3147</a><br>상담 시간 09:00 – 18:00<br><a href="' + talk + '"' + ext + '>네이버 톡톡으로 문의하기 →</a></p></div>' +
      '<div><p class="sf-h">공방 방문 · 방문 수령</p><p>경기도 고양시 덕양구 은빛로 53<br>코스미온빌 301호<br>맞춤 제작 상담과 플라워 클래스도 공방에서 함께합니다.</p></div>' +
      '<div><p class="sf-h">기업·단체 주문</p><p>10개부터 수백 개까지 목적과 예산에 맞춰 제작합니다.<br>행사일 일주일 전까지 문의해 주세요.</p><a class="sf-cta" href="/contact/#contact-form">단체 주문 상담하기 →</a></div>' +
      '</div>' +
      '<nav class="sf-nav" aria-label="사이트 메뉴"><a href="/">홈</a><a href="/ko/gift-finder/">선물 추천</a><a href="/message/">꽃 선물 메시지</a><a href="/frame/">꽃 사진 꾸미기</a><a href="/space/">공간 스타일링·구독</a><a href="/contact/">기업·단체 주문</a><a href="/about/">공방 소개·방문</a><a href="/blog/">테차 매거진</a><a href="/care/">꽃 관리법</a><a href="/ko/">일상 도구</a></nav>' +
      '<div class="sf-biz">' +
      '<p><span>상호 테차(TECHA)</span><span>대표 임광진</span><span>사업자등록번호 196-01-02121</span></p>' +
      '<p><span>통신판매업 제2025-고양덕양구-1847호</span><span>개인정보보호책임자 김은진</span></p>' +
      '<p><span>경기도 고양시 덕양구 은빛로 53 코스미온빌 301호</span><span><a href="mailto:bigcarl@naver.com">bigcarl@naver.com</a></span></p>' +
      '<p class="sf-legal"><a href="/privacy/">개인정보처리방침</a><a href="/terms/">이용약관</a></p></div>' +
      // 계산 결과 안내는 도구 페이지(/ko/)에만 — scripts/build-chrome.js 와 같은 조건 (2026-09-22)
      '<div class="disclaimer">' +
      (location.pathname.indexOf('/ko/') === 0 ? '본 사이트의 계산 결과는 참고용이며, 정확한 판단이 필요한 경우 전문가·공식기관에 확인하세요. ' : '') +
      '© <span id="footer-year"></span> 테차 꽃공방</div>' +
      '</div>';
  }

  function byslug(sg) {
    for (var i = 0; i < APPS.length; i++) if (APPS[i].slug === sg) return APPS[i];
    return null;
  }

  // ---------- 홈 그리드 ----------
  function renderHome() {
    var el = document.getElementById("home-grid");
    if (!el) return;
    var html = "";
    Object.keys(CATS).forEach(function (key) {
      var apps = APPS.filter(function (a) { return a.cat === key; });
      if (!apps.length) return;
      html += '<h2 class="cat-title" id="' + key + '">' + CATS[key].emoji + " " + CATS[key].title + "</h2>";
      html += '<div class="grid">';
      apps.forEach(function (a) {
        var soon = a.status !== "live";
        html += '<a class="app-card' + (soon ? " soon" : "") + '" href="' + (soon ? "#" : a.path) + '">' +
          '<div class="emoji">' + a.emoji + "</div>" +
          '<div class="name">' + a.name + "</div>" +
          '<div class="desc">' + a.desc + "</div></a>";
      });
      html += "</div>";
    });
    el.innerHTML = html;
  }

  // ---------- Google Analytics (GA4) — SITE.gaId 설정 시에만 활성화 ----------
  function initAnalytics() {
    if (!SITE.gaId || window.__gaLoaded) return;
    window.__gaLoaded = true;
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + SITE.gaId;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    gtag("js", new Date());
    gtag("config", SITE.gaId);
    window.gtag = gtag;
  }

  // ---------- 이벤트 기록 ----------
  // GA4가 꺼져 있거나 광고차단으로 안 뜬 경우에도 조용히 넘어간다.
  // 쓰는 이벤트:
  //   situation_click   상황 카드 클릭        { situation }
  //   care_view         관리법 조회           { product }
  //   news_signup_click 알림받기 유도 클릭    { situation }
  //   shop_click        스마트스토어 이동     { placement, link_area, link_text } — 사이트 전체 클릭 감지(아래)
  //   talk_click        네이버 톡톡 문의 이동 { placement, link_area }
  //   message_copy      메시지 문구 복사      { occasion, tone, edited } — message/index.html
  //   message_shop_view 메시지 옆 상품 노출   { occasion } — message/index.html
  //   gift_finder_filter        선물 큐레이션 필터 변경   { recipient, occasion, price }
  //   gift_finder_product_click 선물 큐레이션 구매 링크 클릭 { line }
  function track(name, params) {
    try {
      if (typeof window.gtag === "function") window.gtag("event", name, params || {});
    } catch (e) { /* 측정 실패가 기능을 막지 않도록 무시 */ }
  }

  // 2026-10-24: 스토어·톡톡으로 나가는 클릭을 사이트 전체에서 한 번에 잰다.
  // 전에는 renderShopCTA 상자 한 곳만 shop_click 을 보냈고, 홈 상품 카드·매거진 상품 카드·헤더 버튼은 기록이 없어
  // GA 주요 이벤트가 전부 0이었다. 링크마다 손대지 않고 문서 클릭 하나로 잡는다.
  //   shop_click  { placement: 페이지 경로, link_area: 가장 가까운 영역 이름, link_text }
  //   talk_click  { placement, link_area }  — 네이버 톡톡 문의
  // renderShopCTA 처럼 따로 기록하는 링크는 data-tracked 를 달아 두 번 세지 않는다.
  var STORE_HOST = /(^|\.)(mkt\.shopping\.naver\.com|smartstore\.naver\.com|naver\.me)$/;
  function linkArea(a) {
    var box = a.closest("[data-track-area],section[id],section[class],header,footer,aside,nav");
    if (!box) return "";
    return box.getAttribute("data-track-area") || box.id || (box.className && String(box.className).split(" ")[0]) || box.tagName.toLowerCase();
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a || a.hasAttribute("data-tracked")) return;
    var url;
    try { url = new URL(a.href, location.href); } catch (err) { return; }
    var params = { placement: document.body && document.body.dataset.placement || location.pathname, link_area: linkArea(a) };
    if (STORE_HOST.test(url.hostname)) {
      params.link_text = (a.textContent || "").replace(/\s+/g, " ").trim().slice(0, 60);
      track("shop_click", params);
    } else if (url.hostname === "talk.naver.com") {
      track("talk_click", params);
    }
  }, true);

  // ---------- 공통 초기화 ----------
  function initPage(opts) {
    opts = opts || {};
    initAnalytics();
    renderHeader();
    if (opts.title) renderPageHead(opts);
    renderAdSlots();
    renderShopCTA();
    if (opts.share) renderShare(opts.share);
    if (opts.slug) renderRelated(opts.slug, opts.category, opts.related);
    renderFooter();
  }

  // ---------- 결과 공유 버튼 ----------
  // opts.share = 결과 요소 선택자(예: "#result"). 해당 요소 바로 뒤에 공유 버튼 삽입.
  function renderShare(sel) {
    if (typeof sel !== "string") sel = "#result";
    var el = document.querySelector(sel);
    if (!el) return;
    var btn = document.createElement("button");
    btn.className = "btn btn-ghost btn-sm";
    btn.type = "button";
    btn.textContent = "🔗 결과 공유하기";
    btn.style.marginTop = "12px";
    btn.addEventListener("click", function () {
      var resultText = (el.textContent || "").replace(/\s+/g, " ").trim();
      var title = (document.title.split(":")[0] || "테차 꽃공방").trim();
      var url = location.href;
      var text = (resultText ? resultText + "\n" : "") + title + " | 테차 꽃공방";
      if (navigator.share) {
        navigator.share({ title: title, text: text, url: url }).catch(function () {});
      } else if (navigator.clipboard) {
        navigator.clipboard.writeText(text + "\n" + url);
        var t = btn.textContent; btn.textContent = "링크가 복사됐어요!";
        setTimeout(function () { btn.textContent = t; }, 1600);
      }
    });
    el.parentNode.insertBefore(btn, el.nextSibling);
  }

  // ---------- TECHA 선물샵 CTA (탄생화·탄생석 등) ----------
  // 페이지에 <div id="techa-cta" data-text="..."></div> 가 있으면 채움
  // data-href/data-label 을 지정하면 스토어 대신 그 링크로 보낸다(예: B2B 글 -> /contact/).
  // 지정 안 하면 기존 그대로 스마트스토어 링크 + "테차 꽃 선물 보러가기 →".
  function renderShopCTA() {
    var el = document.getElementById("techa-cta");
    if (!el) return;
    var text = el.getAttribute("data-text") || "이 감성을 담은 프리저브드 플라워 선물, 테차에서 만나보세요";
    var overrideHref = el.getAttribute("data-href");
    var href = overrideHref || SITE.shopUrl;
    var label = el.getAttribute("data-label") || "테차 꽃 선물 보러가기 →";
    var base = 'margin:22px 0;padding:18px 20px;border-radius:var(--radius-md);background:var(--amber-soft);border:1px solid var(--amber-border);';
    if (href) {
      var targetAttr = overrideHref ? "" : ' target="_blank" rel="noopener"';
      el.innerHTML = '<div style="' + base + '">' +
        '<div style="font-weight:700;color:var(--amber-strong-ink);margin-bottom:10px">🌸 ' + text + '</div>' +
        '<a class="btn btn-primary btn-sm" href="' + href + '"' + targetAttr + '>' + label + '</a></div>';
      // 어느 페이지의 CTA가 실제로 스토어/문의로 보내는지 측정
      // 오버라이드 링크는 스토어 이동이 아니므로 shop_click 이 아니라 contact_click 으로 구분한다
      // shop_click은 스토어 이동 전용 이벤트이므로 문의 이동과 섞지 않는다.
      var link = el.querySelector("a");
      if (link) link.setAttribute("data-tracked", "");
      if (link) link.addEventListener("click", function () {
        track(overrideHref ? "contact_click" : "shop_click", { placement: document.body.dataset.placement || location.pathname });
      });
    } else {
      el.innerHTML = '<div style="' + base + 'opacity:.85">' +
        '<div style="font-weight:700;color:var(--amber-strong-ink)">🌸 ' + text + '</div>' +
        '<div style="font-size:13px;color:var(--amber-muted-ink);margin-top:4px">테차 선물샵 연결 준비중</div></div>';
    }
  }

  window.TECHA = {
    SITE: SITE, APPS: APPS, CATS: CATS, POSTS: POSTS,
    initPage: initPage, renderHome: renderHome, renderShopCTA: renderShopCTA,
    track: track
  };
})();
