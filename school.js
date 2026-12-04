/* school.js: 이 저장소의 학교 설정. 엔진 파일은 지거국, 국립대 *-rpg 저장소가 같고 학교마다 다른 것은 이 파일, content/*.json, tools/site.json, campus.json 뿐이다.
   campus.json 은 GIST 광주캠퍼스 OSM 지도(tools/site.json). start 는 첨단과기로 정문 안쪽에서 북쪽을 본다. */
window.SCHOOL = {
 "id": "gist",
 "short": [
  "GIST",
  "GIST"
 ],
 "full": [
  "광주과학기술원",
  "Gwangju Institute of Science and Technology"
 ],
 "campus": [
  "광주캠퍼스",
  "Gwangju campus"
 ],
 "start": [
  -170,
  372
 ],
 "yaw": 3.1416,
 "titles": [
  [
   1,
   "새내기",
   "Freshman"
  ],
  [
   3,
   "캠퍼스 산책러",
   "Campus Stroller"
  ],
  [
   5,
   "지도 장인",
   "Campus Cartographer"
  ],
  [
   8,
   "연못 벤치 단골",
   "Pond Bench Regular"
  ],
  [
   12,
   "도서관 단골",
   "Library Regular"
  ],
  [
   16,
   "연구실 야행성",
   "Lab Night Owl"
  ],
  [
   20,
   "졸업 프로젝트 생존자",
   "Capstone Survivor"
  ],
  [
   25,
   "캠퍼스 안내자",
   "Campus Guide"
  ],
  [
   30,
   "GIST 전설",
   "GIST Legend"
  ]
 ],
 "quests": [
  {
   "id": "laser",
   "t": [
    "빛의 길: 고등광기술연구소, 극초단광양자빔시설, 신재생에너지연구동",
    "Path of light: photonics institute, quantum beam facility, renewable energy lab"
   ],
   "rx": "고등광기술연구소|극초단광양자빔시설|신재생에너지연구동",
   "goal": 3,
   "xp": 120
  },
  {
   "id": "eecs",
   "t": [
    "전기전자컴퓨터공학동 A, B, C 모두 들르기",
    "Visit all three EECS buildings"
   ],
   "rx": "전기전자컴퓨터공학동",
   "goal": 3,
   "xp": 90
  },
  {
   "id": "college",
   "t": [
    "GIST대학 A, B, C동 둘러보기",
    "Tour GIST College Bldgs A, B and C"
   ],
   "rx": "^대학 [ABC]동$",
   "goal": 3,
   "xp": 90
  },
  {
   "id": "lib",
   "t": [
    "도서관 찾아가기",
    "Visit the library"
   ],
   "kind": "library",
   "goal": 1,
   "xp": 50
  },
  {
   "id": "lab",
   "t": [
    "연구동 세 곳 둘러보기",
    "Visit three research buildings"
   ],
   "kind": "lab",
   "goal": 3,
   "xp": 100
  },
  {
   "id": "food",
   "t": [
    "학생회관 두 곳과 커뮤니티 라운지에서 밥 먹을 곳 찾기",
    "Find food at the two student unions and the lounge"
   ],
   "rx": "학생회관|라운지",
   "goal": 2,
   "xp": 60
  },
  {
   "id": "club",
   "t": [
    "학생회관이나 체육관 들르기",
    "Drop by the student center or gym"
   ],
   "kind": "club",
   "goal": 1,
   "xp": 50
  },
  {
   "id": "dorm",
   "t": [
    "생활관 세 곳 둘러보기",
    "Tour three dorms"
   ],
   "kind": "dorm",
   "goal": 3,
   "xp": 80
  }
 ],
 "testBuilding": "중앙도서관"
};
document.documentElement.style.setProperty("--c1", "#7a1f2b");
document.documentElement.style.setProperty("--c2", "#c4a24c");
/* school-mascot: 학교 색과 상징물(mascot.js, loading.js가 읽는다). 출처는 mascot.source */
Object.assign(window.SCHOOL, {
 "colors": {
  "main": "#a6192e",
  "accent": "#ff8a80"
 },
 "mascot": {
  "kind": "blob",
  "hat": "spark",
  "body": "#d32f2f",
  "accent": "#ffd54a",
  "name": [
   "지스티 (게임 창작)",
   "Gisty (fan-made)"
  ],
  "about": [
   "지스트는 공식 캐릭터를 확인하지 못해 게임에서 만든 친구예요. 학교 상징은 열정과 도전을 뜻하는 빨간 G 로고예요.",
   "No official GIST character could be confirmed, so this buddy is made up for the game. GIST's emblem is a red G for passion and ambition."
  ],
  "source": "https://ewww.gist.ac.kr/en/html/sub01/01030301.html",
  "emoji": "🔬"
 }
});

/* school-landmarks: 대표 랜드마크(campus-landmarks.js가 읽는다). 자리는 OSM 노드와 길, 모양은 공개 자료 설명을 보고 단순화한 것 */
window.SCHOOL.landmarks = [
 {"id": "gate", "kind": "gate", "style": "parts", "at": [-206, 423], "name": ["GIST 정문", "GIST Main Gate"], "plate": ["광주과학기술원", "GIST"], "about": ["첨단과기로에서 들어오는 입구 섬에 낮은 돌 간판이 있어요. 둥글게 다듬은 소나무, 작은 정자, 주황 차단기 부스가 둘레에 있어요.", "On the island at the entrance from Cheomdangwagi-ro sits a low stone sign, with round-trimmed pines, a small pavilion and an orange barrier booth around it."], "w": 6, "rot": -24, "parts": [{"t": "box", "s": [5, 1.6, 1.2], "p": [0, 0.8, 0], "c": "#ddd7ca", "r": [0, 0, 0]}, {"t": "plate", "s": [4.0, 0.672], "p": [0, 0.8800000000000001, 0.62], "bg": "#ddd7ca", "fg": "#1e3d6b", "ry": 0}, {"t": "ball", "s": [1.1, 1], "p": [-4, 1.5, -2], "c": "#2f5a39", "k": [1.2, 0.9, 1.2]}, {"t": "cyl", "s": [0.15, 0.2, 1, 6], "p": [-4, 0.5, -2], "c": "#6b4a33"}, {"t": "ball", "s": [1.1, 1], "p": [4, 1.5, -2], "c": "#2f5a39", "k": [1.2, 0.9, 1.2]}, {"t": "cyl", "s": [0.15, 0.2, 1, 6], "p": [4, 0.5, -2], "c": "#6b4a33"}, {"t": "cyl", "s": [0.1, 0.1, 2.6, 6], "p": [-1.4, 1.3, -6.4], "c": "#7a5a3e", "rep": [2, 2.8, 0, 0]}, {"t": "cyl", "s": [0.1, 0.1, 2.6, 6], "p": [-1.4, 1.3, -8.6], "c": "#7a5a3e", "rep": [2, 2.8, 0, 0]}, {"t": "roof", "p": [0, 3.1, -7.5], "k": [4.4, 1.2, 3.4], "c": "#5c5f63"}, {"t": "box", "s": [1.6, 2.4, 1.6], "p": [7, 1.2, 4], "c": "#e07a2b"}, {"t": "box", "s": [2, 0.25, 2], "p": [7, 2.5, 4], "c": "#d0d0cc"}]},
 {"id": "worldcup", "kind": "obelisk", "at": [177.2, 498.2], "name": ["월드컵 기념탑", "World Cup Monument"], "about": ["2002 월드컵을 기념해 세운 탑이에요.", "A tower built to commemorate the 2002 World Cup."], "h": 10},
 {"id": "fountain", "kind": "fountain", "at": [-116.4, 619], "name": ["분수", "Fountain"], "about": ["산책길 분수. 여름 저녁이면 물소리가 시원해요.", "A fountain on the walking path, refreshing on summer evenings."], "r": 4},
 {"id": "mascot", "kind": "animal", "at": [-150, 560]}
];

/* 교내 셔틀(공용 school-routes.js): loop는 campus-traffic.js 의 고리 이름, stops는 [id, 한국어, English, 건물 이름, 건물이 없을 때 [x, z], 길에서 물러설 거리] */
window.SCHOOL.shuttle = Object.assign({ name: ["교내 순환 셔틀", "Campus loop shuttle"], loop: "east", stops: [
    ["gate", "정문", "Main Gate", null, [-170, 360], 3.5],
    ["admin", "대학본부", "Administration Bldg.", "대학본부", null, 3.5],
    ["union1", "제1학생회관", "Student Union 1", "제1학생회관", null, 3.5],
    ["eecs", "전기전자컴퓨터공학동", "EECS Bldg.", "전기전자컴퓨터공학동 B", null, 3.5],
    ["lib", "중앙도서관", "Central Library", "중앙도서관", null, 3.5],
    ["college", "대학 A동", "GIST College Bldg. A", "대학 A동", null, 3.5],
    ["dorm", "학사관", "College Dormitory", "학사관 A동", null, 3.5],
    ["apri", "고등광기술연구소", "Photonics Institute", "고등광기술연구소", null, 3.5]
  ] }, window.SCHOOL.shuttle || {});
// 지역 메뉴(학식 버프 메뉴에 더해짐): [한국어, English, 아이콘, 속도 배수, 초]
window.SCHOOL.menu = [["상추튀김", "Lettuce-wrapped fritters", "🥬", 1.16, 120], ["오리탕", "Duck soup", "🍲", 1.13, 180]];
// school-facades: 건물 외벽 종류(campus-facades.js가 읽는다). 근거: 공개 글에 재료 설명이 드물어 1990년대 지은 연구동은 붉은 벽돌 위주로 두고, 새로 지은 AI대학원과 중앙도서관은 유리로 맞춤 로드뷰(2026-12-04): 대학A동 앞길은 회색 금속 루버와 유리에 깊은 처마, 건너편은 주황빛 벽돌 연구동.
window.SCHOOL.facades = { mix: {glass:.35, brick:.3, stone:.2, ribbon:.15}, names: [["^대학 [ABC]동$", "glass", "", {"eave": 2}], ["AI대학원|중앙도서관", "glass"], ["기혼자 아파트|교수아파트", "apt"], ["기숙사|학사관", "dorm"]], tint: {brick:"#ffffff"}, brick: "#c4865a" };
