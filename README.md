# Music Healing DNA 2.0 — Design review

개발 브랜치의 출발점은 GitHub Pages 운영 커밋 `603ef5e`입니다. 이 브랜치는 화면과 콘텐츠 검토용입니다.

| 수정할 항목 | 파일 |
| --- | --- |
| Home, Survey, Explore, Data Story | `index.html`, `survey/index.html`, `explore/index.html`, `story/index.html` |
| 관리자 인증 게이트웨이 | `admin/index.html`, `assets/styles/pages/admin-gateway.css` |
| 색상, 글꼴, 간격, 크기, 테두리, 포커스, 전환 | `assets/styles/tokens.css` |
| 공통 메뉴, 집계 차트 표시 | `assets/styles/components/`, `assets/scripts/components/` |
| 페이지 흐름과 개별 스타일 | `assets/scripts/pages/`, `assets/styles/pages/` |
| 5개 언어의 문구와 8개 스토리 장 | `assets/scripts/i18n/` |
| 궤도 차트와 설문 결과 레이더, 차트 팔레트 | `assets/scripts/charts/`, `assets/scripts/design/chart-colors.js` |
| 공개 API 설정과 응답 검증 | `assets/scripts/api/` |

폴더를 HTTP로 열면 빌드 없이 작동합니다. HTML의 상대 경로는 GitHub의 저장소 하위 경로에서도 유효합니다. 반응형 너비, 여백, 열 크기는 디자인 토큰에 있고, CSS 미디어 쿼리의 경계는 해당 레이아웃을 바꾸는 스타일시트에 있습니다. Survey의 언어 배열은 기존 질문 자료의 순서인 vi, ko, en, zh, mn을 유지합니다. 최초 방문 언어는 ko입니다.

### Google Apps Script 연결

공개 통계는 기존 승인 집계 API에서 읽습니다. 검토용 Survey는 기존 공개 API에 입력의 유효성만 확인하고, 마지막 단계에서 저장하지 않았음을 표시합니다. 미리보기 설정과 API 전송 모듈이 모두 쓰기를 제한합니다.

Private Admin 링크는 기존 Google 인증을 엽니다. 공유 토큰의 `data-theme="observatory"`는 비공개 화면의 기존 배경, 패널, 글자, 테두리 값을 표현합니다. 운영 관리자에 토큰을 적용할 때는 토큰 CSS를 비공개 템플릿에 포함하고 HTML 루트에 이 테마를 지정합니다. 테마 범위의 별칭이 기존 관리자 CSS 변수에 연결됩니다. 이 브랜치의 관리자 화면은 인증 게이트웨이입니다.
