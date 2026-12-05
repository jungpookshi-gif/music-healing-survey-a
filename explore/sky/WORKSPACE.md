# Sky of Listening 검토 작업공간

공개 원본은 `develop/sky-of-listening-v2`입니다. 운영 `main`과 GitHub Pages 배포 설정은 별도로 유지합니다. 기존 소유자 전용 검토 Site를 재사용합니다.

| 변경 대상 | 파일 |
|---|---|
| WebGL 셰이더, 점·성운 | `galaxy-renderer.js`, `design.js` |
| 원근, 카메라 관성·팬, 포인터·키보드 | `camera.js`, `interaction-controls.js` |
| 장르 좌표·설명, 언어 | `genre-systems.js`, `localization.js` |
| 재생·정지·자동 다음 곡, 라이브러리 | `music-player.js`, `tracks.js` |
| 데이터 시점, 막대, 범례, 분모 | `research-view.js` |
| 집계 요청 및 캐시 상태 | `research-data.js`, `assets/scripts/api/public-summary.js` |
| 색, 타이포그래피, 패널, 반응형 | `sky.css`, `assets/styles/tokens.css` |
| 장치 진단과 실측 | `diagnostics/`, `performance-probe.js` |

## Work에서 반복 업데이트

1. 위 개발 브랜치의 변경을 가져와 UI와 API 읽기를 검증한 뒤 커밋합니다.
2. GitHub에서 해당 커밋의 전체 recursive Git tree를 조회합니다. `tools/prepare-sky-preview.py`에 커밋, Git tree, 기존 Site 체크아웃 및 승인된 비공개 음원 검증 CSV를 넘겨 검토본을 준비합니다. 각 공개 파일의 Git blob 해시 및 비공개 음원 26개의 SHA-256이 다르면 중단됩니다.
3. 기존 Site의 소유자 전용 권한을 확인하고 같은 Site에 최신 검토 버전을 배포합니다. 사이트 배포 성공과 `explore/sky/build-info.json`의 GitHub SHA를 확인합니다. 공개 Git과 비공개 Site는 비공개 음원 때문에 서로 다른 커밋 ID를 가집니다.
4. 기존 주소에서 검토한 후 다음 수정 내용을 Work에서 요청합니다. GitHub 푸시 자체는 검토 Site를 공개하거나 자동 재배포하지 않습니다. 관리자 권한과 단기 자격 증명은 Work 배포 때만 사용합니다.

`diagnostics/`는 실측 브라우저 렌더러, 프레임 간격, CPU 그리기 시간, 앱 버퍼 추정치 및 브라우저가 제공하는 JS 힙을 표시합니다. 그래픽 가속을 지원하는 장치에서 WebGL 손실·복원 버튼으로 Canvas 전환과 재초기화를 확인하세요. 수치는 브라우저 내부에만 표시합니다.
