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
