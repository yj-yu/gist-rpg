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
 {"id": "gate", "kind": "gate", "style": "arch", "at": [-563.5, 888.5], "name": ["GIST 정문", "GIST Main Gate"], "plate": ["광주과학기술원", "GIST"], "about": ["GIST 정문. 학교 이름판 아래로 오늘도 많은 사람이 드나들어요.", "GIST Main Gate. Plenty of people pass under the school sign every day."]},
 {"id": "worldcup", "kind": "obelisk", "at": [177.2, 498.2], "name": ["월드컵 기념탑", "World Cup Monument"], "about": ["2002 월드컵을 기념해 세운 탑이에요.", "A tower built to commemorate the 2002 World Cup."], "h": 10},
 {"id": "fountain", "kind": "fountain", "at": [-116.4, 619], "name": ["분수", "Fountain"], "about": ["산책길 분수. 여름 저녁이면 물소리가 시원해요.", "A fountain on the walking path, refreshing on summer evenings."], "r": 4},
 {"id": "mascot", "kind": "animal", "at": [-150, 560]}
];
