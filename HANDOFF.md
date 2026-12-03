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
