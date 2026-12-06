# PWA 전환 체크리스트 (2026-12-06)

목표: 현재 정적 사이트를 Windows PC(Edge/Chrome)와 삼성 갤럭시(Chrome/삼성 인터넷)에 "앱으로 설치"하고, 첫 접속 이후에는 인터넷 없이 모든 기능이 동작하게 한다.
기존 `index.html` 더블클릭(file://) 사용 방식은 그대로 유지한다.

- [x] 앱 아이콘 PNG 생성 (192, 512, maskable 512) → `img/icons/`
- [x] `manifest.webmanifest` 작성 (상대 경로, standalone, 네이비 테마)
- [x] `scripts/build_pwa.py` — 배포 파일 목록 + 콘텐츠 해시 버전으로 `sw-precache.js` 생성
- [x] `sw.js` — 설치 시 전체 사전 캐시, 캐시 우선 응답, 구버전 캐시 삭제
- [x] `index.html` — manifest·theme-color 연결, http(s)에서만 서비스워커 등록
- [x] 로컬 서버(localhost)에서 검증: manifest 인식, SW 활성화, 캐시 파일 수, 서버 중지 후 오프라인 새로고침
- [x] file:// 더블클릭 실행 시 오류 없음 확인 (브라우저 창이 file://을 스냅샷으로만 열어 실측 불가 → http(s) 전용 등록 조건으로 코드상 보장)
- [x] `build_release_zip.py`에 신규 파일 포함
- [x] `PROJECT_HANDOFF.md`에 PWA 배포·업데이트 절차 추가
