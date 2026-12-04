import type { Ui } from "./ui";

/**
 * Korean particles change with the sound before them: 을/를, 이/가, 은/는, 와/과. A word that ends
 * in a consonant takes the first form. Digits are read in Sino-Korean (3 삼, 7 칠, 10 십), and the
 * letters A, J, Q, K as 에이, 제이, 큐, 케이, which all end in a vowel (as on justplaycards.net).
 */
const KO_DIGIT_FINAL: Record<string, number> = { "0": 21, "1": 8, "2": 0, "3": 16, "4": 0, "5": 0, "6": 1, "7": 8, "8": 8, "9": 0 };
const koFinal = (word: string): number => {
  const last = word.trim().slice(-1);
  const code = last.charCodeAt(0) - 0xac00;
  return code >= 0 && code < 11172 ? code % 28 : (KO_DIGIT_FINAL[last] ?? 0);
};
const koJosa = (word: string, afterConsonant: string, afterVowel: string) => `${word}${koFinal(word) ? afterConsonant : afterVowel}`;
export const koObj = (word: string) => koJosa(word, "을", "를");
export const koSubj = (word: string) => koJosa(word, "이", "가");
export const koTopic = (word: string) => koJosa(word, "은", "는");
export const koAnd = (word: string) => koJosa(word, "과", "와");

/**
 * Korean interface text. Polite 해요체 throughout; the player is 나. Card terms as Korean players
 * know them from Windows and card apps: 덱 (stock), 넘긴 카드 (waste), 파운데이션, 열, 임시 칸
 * (FreeCell's free cells), 트릭, 선, 으뜸패, 비드, 닐, 초과 트릭, 문샷. Cards are suit then rank:
 * 스페이드 Q.
 */
export const ko: Ui = {
  lang: { menu: "언어", current: (label) => `언어: ${label}`, soon: "준비 중" },
  nav: {
    home: "Zolitaire.io 홈", games: "게임",
    solitaire: "솔리테어", spider: "스파이더", spiderRest: "", freecell: "프리셀", pyramid: "피라미드",
    spades: "스페이드", hearts: "하트", all: "전체", allRest: " 게임",
  },
  footer: {
    site: "사이트", allGames: "전체 게임", howToPlay: "게임 방법", about: "소개", privacy: "개인정보", terms: "이용약관",
    copy: "무료 솔리테어와 카드게임. 다운로드도 가입도 필요 없어요.",
  },
  promo: {
    label: "다른 게임", play: "플레이",
    tags: { tiles: "타일을 합쳐 2048을 만드세요", snake: "추억의 뱀 게임", playwords: "오늘의 단어, 행맨 등", cards: "만화풍 카드게임" },
  },
  page: {
    moreGames: "더 많은 무료 게임",
    faq: "자주 묻는 질문",
    guideAsk: "전체 규칙, 준비, 점수, 공략이 궁금한가요?",
    guideCta: (name) => `전체 가이드 읽기: ${name} 하는 법`,
    home: "홈", guides: "가이드", breadcrumb: "현재 위치",
    howToPlay: (name) => `${name} 하는 법`,
    playFree: (name) => `${name} 무료로 하기`,
    questions: (name) => `${name} 질문`,
    ready: "바로 해 볼까요?",
    readyText: "여기서 읽은 내용은 무료 온라인 게임에서 그대로 해 볼 수 있어요. 다운로드도 가입도 없이, 어떤 화면에서든요.",
    updated: "업데이트",
    notFound: "페이지를 찾을 수 없어요",
    notFoundText: "그런 페이지는 없어요.",
    notFoundLink: "솔리테어 하러 가기",
    notFoundEnd: "",
  },
  groups: { "Solitaire games": "솔리테어", "Card games": "카드게임", "Other games": "다른 게임" },
  games: {
    "/": { name: "솔리테어 1장 넘기기", blurb: "덱에서 한 장씩 넘기는 클래식 클론다이크." },
    "/solitaire-turn-3": { name: "솔리테어 3장 넘기기", blurb: "덱에서 세 장씩 넘기는 클론다이크." },
    "/spider-solitaire": { name: "스파이더 카드놀이", blurb: "K부터 A까지 같은 무늬로 완성하세요." },
    "/spider-solitaire-2-suits": { name: "스파이더 2무늬", blurb: "스페이드와 하트로 하는 스파이더." },
    "/spider-solitaire-4-suits": { name: "스파이더 4무늬", blurb: "네 무늬를 모두 쓰는 가장 어려운 스파이더." },
    "/freecell": { name: "프리셀", blurb: "임시 칸 네 개. 거의 모든 판을 이길 수 있어요." },
    "/freecell-3-cells": { name: "프리셀 3칸", blurb: "임시 칸이 하나 적은 프리셀." },
    "/freecell-2-cells": { name: "프리셀 2칸", blurb: "임시 칸 두 개. 계획력을 제대로 시험해요." },
    "/freecell-1-cell": { name: "프리셀 1칸", blurb: "임시 칸 하나. 고수를 위한 프리셀." },
    "/pyramid-solitaire": { name: "피라미드", blurb: "합이 13인 카드 두 장을 짝지어요." },
    "/tripeaks-solitaire": { name: "트라이픽스", blurb: "하나 크거나 작은 카드로 세 봉우리를 치워요." },
    "/golf-solitaire": { name: "골프 솔리테어", blurb: "하나 크거나 작은 카드로 일곱 줄을 치워요." },
    "/putt-putt-solitaire": { name: "퍼트퍼트 솔리테어", blurb: "K와 A가 이어지는 쉬운 골프." },
    "/spades": { name: "스페이드", blurb: "파트너와 트릭 수를 비드해요. 스페이드는 언제나 으뜸패." },
    "/hearts": { name: "하트", blurb: "하트와 스페이드 Q를 피하거나, 전부 가져오는 문샷." },
    "/mahjong": { name: "마작 솔리테어", blurb: "열린 패를 두 개씩 짝지어 판을 비우세요." },
    "/snake": { name: "스네이크", blurb: "먹고, 자라고, 꼬리에 부딪히지 마세요." },
    "/daily-word": { name: "오늘의 단어", blurb: "매일 새로운 단어 퍼즐 하나." },
    "/2048": { name: "2048", blurb: "타일을 밀고 합쳐서 2048을 만드세요." },
  },
  guideGame: {
    "/": "솔리테어", "/spider-solitaire": "스파이더 카드놀이", "/freecell": "프리셀", "/pyramid-solitaire": "피라미드", "/tripeaks-solitaire": "트라이픽스", "/golf-solitaire": "골프 솔리테어",
    "/spades": "스페이드", "/hearts": "하트", "/mahjong": "마작 솔리테어",
  },
  guides: {
    "/guides/how-to-play-solitaire": { title: "솔리테어(클론다이크) 하는 법", blurb: "준비, 모든 규칙, 1장 넘기기와 3장 넘기기, 더 많이 이기는 전략." },
    "/guides/how-to-play-spider-solitaire": { title: "스파이더 카드놀이 하는 법", blurb: "카드 두 벌, 열 개의 열, 1·2·4무늬의 차이." },
    "/guides/how-to-play-freecell": { title: "프리셀 하는 법", blurb: "임시 칸, 여러 장 옮기기, 첫 수부터 승리를 계획하는 법." },
    "/guides/how-to-play-pyramid-solitaire": { title: "피라미드 하는 법", blurb: "합이 13인 짝, 덱과 넘긴 카드, 꼭대기까지 치우는 법." },
    "/guides/how-to-play-tripeaks-solitaire": { title: "트라이픽스 하는 법", blurb: "하나 크거나 작은 카드 내기, 세 봉우리, K와 A 연결, 길게 이어 내는 법." },
    "/guides/how-to-play-golf-solitaire": { title: "골프 솔리테어 하는 법", blurb: "하나 크거나 작은 카드, 앞면 일곱 줄, 퍼트퍼트, 골프처럼 세는 점수." },
    "/guides/how-to-play-spades": { title: "스페이드 하는 법", blurb: "파트너와 비드하기, 0 비드(닐), 점수와 초과 트릭." },
    "/guides/how-to-play-hearts": { title: "하트 하는 법", blurb: "카드 넘기기, 스페이드 Q, 하트 깨기, 문샷." },
    "/guides/how-to-play-mahjong": { title: "마작 솔리테어 하는 법", blurb: "열린 패, 패의 종류, 바람패와 삼원패, 판을 비우는 법." },
  },
  figures: {
    "solitaire-layout": {
      alt: "덱, 넘긴 카드, 파운데이션 네 개, 열 일곱 개에 이름을 붙인 솔리테어(클론다이크) 판",
      caption: "솔리테어 판: 왼쪽 위에 덱과 넘긴 카드, 오른쪽 위에 파운데이션 네 개, 그 아래에 열 일곱 개가 있어요.",
    },
    "solitaire-turn-3-waste": {
      alt: "넘긴 카드 더미에 세 장이 부채꼴로 펼쳐진 3장 넘기기 솔리테어. 맨 위 카드만 낼 수 있어요",
      caption: "3장 넘기기에서는 덱에서 세 장씩 넘겨요. 낼 수 있는 건 오른쪽 맨 위 카드뿐이에요.",
    },
    "spider-layout": {
      alt: "5번 나눠 줄 덱, 완성한 무늬를 놓는 여덟 자리, 열 개의 열에 이름을 붙인 스파이더 카드놀이 판",
      caption: "스파이더 카드놀이 판: 덱에는 열 장씩 다섯 번 나눠 줄 카드가 있고, 완성한 무늬는 오른쪽 위로 가요. 게임은 열 개의 열에서 해요.",
    },
    "freecell-layout": {
      alt: "임시 칸 네 개, 파운데이션 네 개, 열 여덟 개에 이름을 붙인 프리셀 판",
      caption: "프리셀 판: 왼쪽 위에 임시 칸 네 개, 오른쪽 위에 파운데이션 네 개, 52장이 모두 앞면으로 여덟 열에 놓여요.",
    },
    "pyramid-layout": {
      alt: "28장 피라미드, 덱, 넘긴 카드, 치운 카드 더미에 이름을 붙인 피라미드 판",
      caption: "피라미드 판: 28장짜리 피라미드, 왼쪽 위의 덱과 넘긴 카드, 그리고 치운 짝을 모아 두는 더미가 있어요.",
    },
    "golf-layout": {
      alt: "앞면 카드 다섯 장씩 일곱 줄과, 덱과 넘긴 카드에 이름을 붙인 골프 솔리테어 판",
      caption: "골프 솔리테어 판: 모두 앞면인 다섯 장씩 일곱 줄이 있고, 그 아래에 덱과 넘긴 카드가 있어요.",
    },
    "tripeaks-layout": {
      alt: "뒷면 카드로 된 세 봉우리, 앞면 10장으로 된 맨 아랫줄, 덱과 넘긴 카드에 이름을 붙인 트라이픽스 판",
      caption: "트라이픽스 판: 뒷면 카드 18장으로 된 세 봉우리 아래에 앞면 카드 10장이 한 줄로 있고, 그 아래에 덱과 넘긴 카드가 있어요.",
    },
  },
  table: {
    game: (title) => `${title} 게임`,
    loading: "카드를 섞는 중…", loadingTiles: "패를 섞는 중…",
    newGame: "새 게임", restart: "다시 시작", undo: "되돌리기", hint: "힌트", cardBack: "카드 뒷면", characters: "캐릭터",
    logo: "로고", logoShow: "카드 뒷면에 로고 표시", logoHide: "카드 뒷면의 로고 숨기기",
    soundOn: "소리 켜기", soundOff: "소리 끄기",
    moves: "이동", time: "시간", howToPlay: "게임 방법",
    noMovesLeft: "더 이상 둘 수가 없어요", noMovesTip: "더 이상 둘 수가 없어요. 되돌리거나 새 게임을 시작하세요.",
    close: "닫기", won: "이겼어요!", wonLine: (moves, time) => `${moves}번 이동, ${time}`, dealAgain: "다시 나눠 주기",
    stock: "덱", undos: "되돌린 횟수", freeCells: "임시 칸", deals: "나눠 주기", tiles: "패", pairs: "짝",
    autoFinish: "자동 완성", shuffle: "섞기",
    draw: "넘기기", turn1: "1장", turn3: "3장",
    cells: "임시 칸", cellTab: (n) => `${n}칸`,
    suits: "무늬", suitTab: (n) => `${n}무늬`,
    dealsLeft: (n) => `${n}번 더 나눠 줄 수 있어요`, noDeals: "더 나눠 줄 카드가 없어요",
    needCard: "나눠 주기 전에 모든 열에 카드가 있어야 해요.",
    passes: "덱을 넘길 수 있는 횟수", passTab: (n) => `${n}회`, unlimited: "무제한",
    gameTo: "목표 점수", pointsTab: (n) => `${n}점`,
    mjShuffle: "남은 짝이 없어요. 패를 섞거나 되돌리세요.",
    mjStuck: "남은 짝이 없고, 이 패들은 섞어도 풀 수 있는 배치가 되지 않아요. 되돌리거나 새 게임을 시작하세요.",
    blocked: (tile) => `${tile}, 막힘`,
  },
  pickers: {
    cardBack: "카드 뒷면", characters: "캐릭터", left: "왼쪽", across: "맞은편", right: "오른쪽", partner: "파트너",
    swaps: " (자리 바꾸기)", done: "완료",
    backs: {
      "red-lattice": "빨간 마름모", "blue-lattice": "파란 마름모", "navy-gold": "남색 마름모", "black-red-check": "빨간 체크",
      "purple-waves": "보라 물결", "teal-sunburst": "청록 햇살", "plain-red": "무지 빨강", "green-felt": "초록 마름모",
    },
    about: {
      robert: "은퇴한 교사", sophie: "건축가", daniel: "요리사", margaret: "브리지 클럽 챔피언",
      james: "어부", priya: "의사", hiroshi: "시계 장인", elena: "화가",
    },
    names: {
      robert: "로버트", sophie: "소피", daniel: "대니얼", margaret: "마거릿",
      james: "제임스", priya: "프리야", hiroshi: "히로시", elena: "엘레나",
    },
  },
  tiles: {
    honours: { E: "동풍", S: "남풍", W: "서풍", N: "북풍", R: "중", G: "발", B: "백" },
    suits: { m: "만", p: "통", s: "삭" },
    name: (n, suit) => `${n}${suit}`,
  },
  cards: {
    ranks: ["", "A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"],
    suits: { S: "스페이드", H: "하트", D: "다이아몬드", C: "클로버" },
    name: (rank, suit) => `${suit} ${rank}`,
  },
  tricks: {
    you: "나", us: "우리 팀", them: "상대 팀",
    dealing: "카드를 나눠 주는 중…",
    youTake: (pts) => `내가 트릭을 가져왔어요${pts}.`,
    takes: (name, pts) => `${koSubj(name)} 트릭을 가져갔어요${pts}.`,
    withPoints: (n) => ` (${n}점)`,
    endOfHand: (n) => `${n}번째 판 끝`,
    follow: "내 차례예요. 낼 수 있으면 선과 같은 무늬를 내세요.",
    lead: "내가 선이에요.",
    leadNoSpades: "내가 선이에요. 스페이드가 한 번 나오기 전에는 스페이드로 선을 잡을 수 없어요.",
    leadNoHearts: "내가 선이에요. 하트가 한 번 나오기 전에는 하트로 선을 잡을 수 없어요.",
    toPlay: (name) => `${name} 차례…`,
    bidding: (name) => `${koSubj(name)} 비드하는 중…`,
    bidAsk: "내 비드: 트릭을 몇 개 가져올까요?",
    bidTitle: "내 비드",
    partnerAfter: (p) => `파트너 ${koTopic(p)} 내 다음에 비드해요.`,
    partnerBid: (p, b) => `파트너 ${koTopic(p)} ${koObj(b)} 비드했어요.`,
    handLooks: (n) => `내 손패로는 ${n}개 정도 가져올 수 있을 것 같아요.`,
    bidLabel: (b) => `${b} 비드`,
    nilTitle: "트릭을 하나도 가져오지 않기: 성공하면 +100, 하나라도 가져오면 −100",
    spadesHead: ["", "비드", "획득", "점수"],
    nilMade: (name) => `${koTopic(name)} 0을 비드하고 트릭을 하나도 가져가지 않았어요: +100.`,
    nilFailed: (name) => `${koTopic(name)} 0을 비드했지만 트릭을 가져갔어요: −100.`,
    bagPenalty: (team) => `${team}: 초과 트릭 10개, −100.`,
    nextHand: "다음 판",
    usWin: (partner) => `나와 ${partner}의 승리예요!`,
    themWin: (a, b) => `${koAnd(a)} ${b}의 승리예요.`,
    seatBidding: "비드하는 중…",
    seatBid: (b, won) => `비드 ${b} · 획득 ${won}`,
    dealer: "딜러",
    bagsNote: (a, b, target) => `초과 트릭 ${a}–${b} · 목표 ${target}점`,
    gameToNote: (target) => `목표 ${target}점`,
    hand: (n) => `${n}번째 판`,
    scores: "점수", scoresTitle: "판별 점수", handCol: "판", noHands: "아직 끝난 판이 없어요.", total: "합계",
    cardCount: (n) => `${n}장`,
    play: (card) => `${koObj(card)} 내기`,
    pickToPass: (card) => `넘길 카드로 ${koObj(card)} 고르기`,
    ways: { left: "왼쪽", right: "오른쪽", across: "맞은편", hold: "" },
    passAsk: (way, name) => `${way}의 ${name}에게 넘길 카드 3장을 고르세요.`,
    passedYou: (name) => `금색 테두리 카드는 ${koSubj(name)} 넘겨준 카드예요.`,
    have2c: "클로버 2를 가지고 있으니 내가 그 카드로 선을 잡아요.",
    noPassing: "이번 판은 카드를 넘기지 않아요. 클로버 2가 선이에요.",
    picked: (n, of) => `${of}장 중 ${n}장 선택`,
    passTo: (name) => `${name}에게 넘기기`,
    heartsHead: ["", "이번 판", "합계"],
    youMoon: "문샷 성공! 다른 모두에게 26점!",
    moon: (name) => `${koSubj(name)} 문샷에 성공했어요! 다른 모두에게 26점!`,
    matchEnds: (t) => `누군가 ${t}점에 도달하면 끝나요. 점수가 가장 낮은 사람이 이겨요.`,
    youWinMatch: "내가 이겼어요!",
    winsMatch: (name) => `${name}의 승리예요.`,
    pts: (n) => `${n}점`,
  },
  golf: { title: "골프", label: "골프 규칙", classic: "골프", puttPutt: "퍼트퍼트", left: "남은 카드" },
  wrap: { label: "K와 A", on: "K–A 연결: 켬", off: "K–A 연결: 끔" },
  contact: {
    name: "이름", optional: "(선택)", message: "메시지", send: "메시지 보내기", sending: "보내는 중…",
    sent: "메시지를 보냈어요.", thanks: "연락해 주셔서 고마워요.", error: "죄송해요. 메시지를 보내지 못했어요. 다시 시도해 주세요.",
  },
};
