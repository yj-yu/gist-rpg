# 콘텐츠 출처

`content/facts.json`은 학교 위치, 연혁, 건물 번호 같은 널리 알려진 사실만 담는다. 역할별 장면은 지어낸 이야기다. 실존 인물 이름은 쓰지 않는다.

| 내용 | 출처 |
| --- | --- |
| 위치, 설립 1993, 첫 입학 1995, GIST대학 2010 | 한국민족문화대백과 「광주과학기술원」(encykorea.aks.ac.kr/Article/E0005226), 영어 위키백과 「Gwangju Institute of Science and Technology」, 학교 소개(gist.ac.kr) |
| 고등광기술연구소, 극초단광양자빔시설 | OSM 건물 이름과 학교 소개 |
| 건물, 길, 건물 번호와 영어 이름 | OpenStreetMap. 한국어 이름은 번호와 영어 이름을 옮긴 것(`tools/site.json` ko) |
| 1997-02 첫 석사 92명, 2000-08 첫 박사, 2004 영문명 K-JIST에서 GIST로 | 한국민족문화대백과 「광주과학기술원」 https://encykorea.aks.ac.kr/Article/E0005226 |
| 2010 GIST대학 첫 신입생 100명, 1학년 전공 미정 | 영어 위키백과 「Gwangju Institute of Science and Technology」 https://en.wikipedia.org/wiki/Gwangju_Institute_of_Science_and_Technology |
| 오룡관(행사, 시험), 오룡호(오리), 시민의 숲(조각), 자전거, 영산강 따라 담양 | 대학저널 「[명문대 캠퍼스투어] 지스트 대학」 https://dhnews.co.kr/news/view/179513257130529 |
| 칼텍 본뜬 학사과정, 15~25명 수업, G I S T 네 하우스 | 대학저널 「[명문대 캠퍼스투어] 지스트 대학」 https://dhnews.co.kr/news/view/179513257130529 |
| QS 교수 1인당 피인용 세계 2위(2015/16) | 한국어 위키백과 「광주과학기술원」 https://ko.wikipedia.org/wiki/광주과학기술원 , 영어 위키백과 |

## 이야기 길(tales.json)
- 이야기 길과 명물 찾기(campus-tales.js)는 위 facts.json 출처(1993년 설립, K-JIST에서 GIST로, 2010년 GIST대학 100명, 칼텍 본뜬 과정, 오룡관, G I S T 하우스, QS 피인용, 건물 번호 C N S E W)를 다시 엮었다. 문장은 새로 썼다.
- 행정동 앞 조약돌 분수, 오리가 사는 연못, 시민의 숲, 학생회관 골라 담는 식당과 수영장, 신입생 자전거, 시험 기간 오룡관 앞 자전거, 담양까지 약 20km: 대학저널 「[명문대 캠퍼스투어] 지스트 대학」 https://dhnews.co.kr/news/view/179513257130529
- 2024년 가을 학생 축제(Lumiere와 Culture Night가 처음 함께), 과학문화주간(10~11월): GIST 학생 소식 https://ewww.gist.ac.kr/kr/html/sub06/060105.html?GotoPage=4
- 지도의 '은하의 빛', '탐사의 시작', '거울못'은 캠퍼스 밖(국립광주과학관 쪽)이라 쓰지 않았다. 오리 연못 자리는 지도의 중앙연못으로 잡았다.
- 행사: 가을 학생 축제 Lumiere와 Culture Night(2024년 10월 첫 공동 개최), 과학문화주간(10~11월) https://ewww.gist.ac.kr/kr/html/sub06/060105.html?GotoPage=4
- 응원단: 공개 자료(학교 홈페이지, 언론)에서 이름을 확인하지 못해 응원단(cheer)은 넣지 않았다(2026-12-04). 행사는 lore.json seasons에 있고 출처는 위 표.

## 다듬기 출처 (2026-12-04)

| 내용 | 출처 |
| --- | --- |
| 1995-03-09 개원식, 2010-02-26 원장에서 총장으로, 2014 THE 공학 기술 국내 4위 세계 96위 | 한국어 위키백과 「광주과학기술원」 https://ko.wikipedia.org/wiki/광주과학기술원 (2026-12-04 확인) |
| 2027학년도 학부 정원 약 330명(100명 증원), AI 단과대학 신설 계획, 삼성전자 연계 반도체공학과 정원 외 학석사 연계 | 헤럴드경제 「GIST to launch AI college, expand enrollment by 100 for 2027」 https://mbiz.heraldcorp.com/article/10776329 |

lore.json에 더한 near, talk 대사는 지어낸 분위기 문장이다(송정 떡갈비, 무등산, 5월 추모 같은 지역 이야기만 실제).
