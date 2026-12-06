# Context Notes — PWA 전환

## 2026-12-06 · 방식 결정
- 사용자가 네이티브 패키징(Tauri/Capacitor) 대신 **PWA**를 선택. 이유: 코드 변경 최소, 서버 파일 교체만으로 모든 기기 자동 업데이트.
- 전제: 배포에는 **HTTPS 호스트**가 필요(서비스워커는 HTTPS 또는 localhost에서만 동작). 호스트는 아직 미정 — 협회 내부 서버 권장(슬라이드 이미지 저작권, 공개 호스팅 위험).
- 모든 경로를 상대 경로(`./`)로 둔다 → 도메인 루트든 하위 경로(`/pathhub/`)든 그대로 동작.

## 캐시 전략
- **설치 시 전체 사전 캐시**(슬라이드 52장 포함 약 25MB). 아틀라스를 한 번도 안 열어 본 상태에서도 오프라인으로 보이도록.
- **캐시 우선 + 버전 교체**: 캐시 이름에 배포 파일 전체의 SHA-256 해시를 넣는다. 파일이 하나라도 바뀌면 `sw-precache.js`가 바뀌고 → 브라우저가 새 SW를 설치 → 새 캐시를 받은 뒤 구캐시 삭제.
  - 대가: 업데이트는 "앱을 연 다음 번 실행"에 반영된다(첫 실행에서 백그라운드로 받고, 다시 열 때 적용).
- 파일 목록을 손으로 관리하지 않도록 `scripts/build_pwa.py`가 자동 생성. **콘텐츠를 바꾼 뒤 배포 전 반드시 실행**.
- `navigator.storage.persist()` 요청: 모바일에서 저장공간 부족 시 브라우저가 캐시·localStorage(자문 증례)를 지우지 않도록.

## 데이터 관련 주의
- localStorage는 출처(origin)별로 분리된다. file:// 로 쓰던 자문 증례는 PWA로 자동 이전되지 않음 → 기존 화면에서 "엑셀 내보내기" 후 PWA에서 "엑셀 업로드".
- PC와 폰 사이 자동 동기화 없음(서버 없는 구조 유지).
- file:// 실행에서는 서비스워커 등록을 건너뛴다(오류 방지).

## 검증 결과 (2026-12-06)
- localhost:8765에서 SW 활성화, 캐시 69개 파일(20.2MB) 확인. manifest MIME application/manifest+json.
- 서버 중지 후 새로고침: #/atlas 렌더링, 슬라이드 52장 전부 캐시 응답, Pretendard·SheetJS 로드 정상.
- navigator.storage.persisted()는 설치 전 false — Chrome은 앱 설치·사용 빈도에 따라 허용하므로 정상.
- 로컬 테스트용 .claude/launch.json(pwa-local) 추가.

## 2026-12-06 · GitHub Pages 배포
- 사용자 결정: GitHub Pages, 공개 저장소 tripj1951/pathology-reference-hub. 외부 출처 슬라이드 22장(Pathology Atlas Canada 10, Papanicolaou Society 2, Wikimedia/Libre Pathology 10) 포함 공개를 사용자가 확인·승인.
- 무료 Pages는 공개 저장소 필요 → 공개로 생성.
- 전역 core.autocrlf 때문에 배포 파일 줄바꿈이 바뀌는 것을 막으려 .gitattributes '* -text' 추가.
- links.js의 기본 인트라넷 주소는 비워 둔 상태로 공개(내부 주소 노출 방지).
