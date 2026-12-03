# HANDOFF: GIST RPG

광주과학기술원(Gwangju Institute of Science and Technology) 광주캠퍼스 3D 캠퍼스 RPG. 2026-12-03 전국 국립대, 과학기술원 확장(과학기술원)으로 만들었다. 지거국 9곳(kyungpook-rpg 등)과 같은 공용 엔진을 그대로 복사했다.

## 지금 상태
- 공개 주소: https://yj-yu.github.io/gist-rpg/ (main push → `.github/workflows/pages.yml` 배포. Settings → Pages → Source가 GitHub Actions)
- 2026-12-03 2차: **실제 지도**. `tools/site.json` 원점 126.8426E 35.2285N, 범위 126.8320~126.8535, 35.2195~35.2375, 캠퍼스 경계 OSM way 475431872(amenity=university). 건물 583, 캠퍼스 안 66, 번호 있는 건물 53.
  - OSM에는 GIST 건물이 `C9 Dasan Bldg.`처럼 번호가 앞에 붙은 영어 이름뿐이다. `build_campus.py`가 앞 번호를 `d`로 떼고, `site.json`의 `ko`(번호 → 한국어 이름, `{n}`은 영어 이름 끝 숫자나 글자)와 `ko_by_en`으로 한국어 이름을 붙인다. 영어 이름은 `en`에 남는다.
  - 시작: 첨단과기로 정문 안쪽 [-170, 372], 북쪽을 본다(`school.js`).
  - 명소(`content/roles.json`): 정문, 중앙연못, 중앙숲, 레이저 연구동 앞(고등광기술연구소 앞), 풋살경기장. 역할 5개: GIST대학 새내기, 광학 대학원생, AI대학원 연구원, 교직원, 저녁 산책객.
  - 학교 퀘스트: 빛의 길(광학, 레이저 연구동 셋), 전기전자컴퓨터공학동 A~C, 대학 A~C동, 도서관, 연구동, 학생회관 밥, 생활관.
- 2026-12-03 3차: **KAIST RPG의 GTA식 놀이를 그대로 복사**(시립대 RPG가 먼저 옮긴 판 59a6cd9를 바탕으로). 사람 캐릭터 모델, 걷기/점프/주먹(F), 차 타기와 차 뺏기(E), 운전, 차종 넷(경차, 세단, SUV, 셔틀)과 로드스터, 경찰차와 수배 별, 보행자 싸움, 셔틀 운전 알바. 공용 엔진의 가벼운 `gta.js`는 뺐다.
  - `player.js`, `combat.js`, `vehicles.js`, `wanted.js`, `shuttle-job.js`, `fleet-*.js`, `campus-olev-model.js`, `ui.js`, `ui.css`: KAIST(시립대 판)에서 복사. 바꾼 곳은 시작 위치와 저장 키(`SCHOOL.start/yaw/id`), 학교 표기(`SCHOOL.short`), 색(`--c1/--c2`)뿐이다. KAIST 쪽이 고쳐지면 같은 파일을 다시 복사하고 이 차이만 다시 넣는다.
  - `gist-gta.js`: KAIST 모듈이 기대하는 고리(`K.walkHeightAt`, `K.roadAt` 20m 격자, 물 빈 값, `K.createShuttleRoute` 정류장 8곳)를 campus.json으로 채움.
  - `gist-traffic.js`: `window.CampusTraffic`(차 고리 7개, 교차점, 택시, 세워 둔 차)와 `window.CampusPeople`(보행자 모이는 건물). 고리는 `python3 tools/traffic_loops.py`로 찾은 짧은 고리들을 겹치는 변으로 합쳐 키웠다. east는 캠퍼스를 크게 도는 4.1km 고리(셔틀 노선, 정문 근처에서 시작), west는 가운데 3.3km 고리를 반대로.
  - 영어판(`?lang=en`), 품질 단계(`?gfx=low|mid|high`)는 그대로.
- 검사: `node tests/run.js tests/boot.js /tmp/out`(데스크톱, 휴대폰 영어판), `tests/gta.js`(차종, 차 뺏기, 운전), `tests/roles.js`.

## 다음 할 일
1. 그래픽: 건물 대부분이 OSM 층수 없이 기본 4층. 공개 자료로 확인한 층수를 `site.json` overrides에 넣기. 중앙연못 수면, 정문 모양.
2. 이름 없는 캠퍼스 건물 몇 채(OSM에 이름 없음).
3. 시립대 RPG의 학식(food.js), 길손 대화(npc.js), 함께 걷기(net.js) 옮기기.
4. 지거국 공용 엔진과 갈라진 파일: `player.js`, `ui.js`, `ui.css`, `roles.js`(역할 줄 자리)와 새 KAIST 모듈들. 공용 엔진을 고칠 때 이 저장소는 KAIST 판 기준으로 맞춘다.

## 상징물과 로딩 화면
- `mascot.js`: `SCHOOL.mascot`(kind, name, about, 색, cast)을 읽어 상징물을 낮은 폴리곤 도형으로 만들어 캠퍼스에 풀어 놓는다(캐릭터마다 InstancedMesh 하나). 다가가면 인사하고 처음 만날 때 경험치, 모두 만나면 보너스.
- `loading.js`: 학교 색(`SCHOOL.colors`), 이름, 상징물 3D 미리 보기, `content/facts.json` 상식과 꿀팁. API `window.KaistLoading`.
- 학교별 값은 `school.js` 끝의 `school-mascot` 블록. kind 목록은 mascot.js 머리말. 공식 마스코트가 없는 학교는 이름에 "(게임 창작)"을 붙인다.

## 생활 기능

| 파일 | 학교마다? | 내용 |
| --- | --- | --- |
| `campus-audio.js`, `campus-food.js`, `campus-critters.js`, `campus-daily.js`, `campus-photo.js`, `campus-lamps.js` | 같음 | 생활 기능. 파일 없는 Web Audio 소리(🔊), 식당 카드의 학식 버프(K.speedMul, 체력 회복, 하루 세 끼), 고양이와 비둘기(InstancedMesh, E로 쓰다듬기), 오늘의 도전 3개(🎯, K.clock.day마다), 사진(P, 사진첩 Shift+P, 📷), 큰길 가로등(InstancedMesh 2개, 밤에 발광). ui.js가 카드를 열 때 `K.emit("card", {B, res, row})`를 내서 카드에 단추를 단다. 저장 키는 `SCHOOL.id + ".food"` 처럼 학교별. 테스트 `tests/featurestest.js`, 다른 저장소에는 `gen/add_features.py` |
| `campus-talk.js`, `campus-encounters.js` | 같음 | 걷는 사람(K.combat.pedestrians)에게 E로 말 걸기, 가끔 심부름 부탁(K.errand: 목적지 빛기둥, 남은 거리와 시간). 돌발 사건(K.encounters.spawn: 잃어버린 지갑, 버스킹, 소나기)이 몇 분마다, 자동 테스트에서는 꺼짐. 걷는 사람이 붙을 건물은 school-routes.js가 `window.CampusPeople`로 정한다(학교 파일에 있으면 그것). 테스트 `tests/talktest.js` |
| `campus-travel.js` | 같음 | 캠퍼스 여권과 여행. 허브(yj-yu/univ-rpg)의 passport.js(localStorage `univ.passport.v1`, 같은 출처라 모든 게임이 공유)를 불러 쓰고, 못 불러오면 같은 형식의 대체판. 시작 때 stamp(SCHOOL.id), 학교 XP를 Passport.xp로. 🧭 창은 허브 games.json의 캠퍼스를 가나다 순으로 보여 주고 Passport.travel로 이동(멀티 방에 있으면 ?room=&autojoin=1). ?from=으로 오면 환영과 첫 방문 30 XP. 멀티 이름과 여권 이름을 서로 채운다. SCHOOL.id는 games.json id와 같아야 한다. 테스트 `tests/traveltest.js` |
| `campus-chat.js`, `server/chat.js` | 같음 | 쉬운 온라인과 전체 채팅. 시작 2.5초 뒤 이 학교 광장 방(plaza)에 여권 이름으로 자동 접속(localStorage `univ.online`=off면 안 함, 자동 테스트에서도 안 함). 같은 서버 `/ws?chat=1`(Cloudflare ChatHub DO 하나, 로컬은 index.js)로 모든 캠퍼스 한 채널, 최근 80개 기록, 200자, 1.5초에 한 번. 탭: 전체, 우리 학교, 우리 방. T 키, 💬. 테스트 `node tests/chattest.js`, `node --test server/chat.test.js` |

- `campus-clock.js`: 게임 시계(K.clock: hour, day, night, setTime)와 아침 저녁 하늘빛. 키 `SCHOOL.id + ".worldclock.v1"`. HUD에 시각과 빠르기 단추. 오늘의 도전, 가로등이 이 시계를 읽는다.

## 휴대폰 성능과 살아 있는 사람(2026-12-03)
- `campus-perf.js`: 휴대폰이나 `?gfx=low`면 도는 차를 220m 안에서만 그린다(`K.trafficRange`, vehicles.js `displayTraffic`가 읽음). 차와 사람 수는 줄이지 않는다. 멀티플레이(campus-session.js)가 번호로 맞추므로 모든 기기에서 같아야 한다. 걷는 사람은 InstancedMesh라 그리기 호출이 거의 늘지 않는다. 노는 동안 3초마다 rAF로 fps를 재서 목표(휴대폰 30, 그 밖 45)보다 낮으면 해상도, 그림자, 차 범위 순으로 한 단계씩 내리고 넉넉하면 되돌린다. `?perf=off` 끄기, `?perf=full` 휴대폰도 처음 범위 그대로, 자동 테스트에서는 런타임 조절을 쉰다(`?perf=auto`로 강제). `K.perf.calls()`로 그리기 호출 수.
- `campus-mind.js`: 관악 RPG `npc-mind.js`를 학교 공용으로 줄여 옮긴 것. 걷는 사람(번호와 SCHOOL.id로 이름, 말투, 취미, 고민 고정)이 호감 4단계, 기분, 기억, 대화 기록을 갖는다. 날마다 학교 건물 이름으로 소문 3개(+레벨 5 이상이면 플레이어 소문). 카드 단추: 요즘 어때요, 들은 소문, 직접 말하기, ⚙️ AI 대화 설정. campus-talk.js의 `K.emit("talk", {offer, person})`에 붙는다(부탁 카드는 그대로).
- Claude 대화는 선택: 플레이어가 자기 API 키를 넣는다(localStorage `campus.claudeKey`, 같은 github.io라 다른 학교 판과 공유, 관악판 `gwanak.claudeKey`도 읽음). SDK `vendor/anthropic-sdk.js`(관악판과 같은 번들)는 키가 있을 때 처음 말할 때만 받는다. 기본 모델 claude-opus-5-5, effort low, JSON 스키마 출력, Opus는 `fallbacks:"default"`. 키가 없거나 실패하면 미리 쓴 대답. 저장소 어디에도 키를 넣지 않는다.
- 테스트 `tests/mindtest.js`.

## 캠퍼스 랜드마크
- `campus-landmarks.js` + `SCHOOL.landmarks`: 정문, 시계탑, 석탑, 조형물 등 대표 랜드마크를 실제 OSM 자리에. 자세한 것은 `docs/LANDMARKS.md`.
