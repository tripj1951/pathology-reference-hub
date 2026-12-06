# Pathology Reference Hub — 프로젝트 유지보수 & 업데이트 가이드

- **기관**: 한국건강관리협회 병리과 (KH Medi Check · Department of Pathology)
- **프로젝트 폴더**: `D:\30 Work\Pathology_Reference_Hub\PathRefHub_Antigravity`
- **최종 업데이트**: 2026-12-06
- **기술 스택**: 순수 정적 웹(HTML5 / CSS3 / Vanilla JS, 빌드 없음) + 로컬 내장 SheetJS(`vendor/xlsx.full.min.js`) + 로컬 내장 Pretendard Variable(`fonts/PretendardVariable.woff2`) + 브라우저 `localStorage` (**100% 폐쇄망·오프라인 구동 지원**) + **PWA**(`manifest.webmanifest` + `sw.js` 서비스워커, HTTPS 배포 시 Windows·갤럭시에 앱으로 설치)

---

## 1. 확정된 디자인·구성 원칙 (향후 업데이트 시 반드시 유지)

1. **브랜드 & 로고**
   - 홈페이지 제목: `Pathology Reference Hub`
   - 한국건강관리협회 영문 로고(`img/kh-medicheck-logo.png`, 다크 푸터용 `img/kh-medicheck-logo-white.png`) 사용
   - 색상 체계: 딥 네이비 `#141A5E` / `#0B1040` 주색, 크림슨 `#D9004A` 포인트(최소 사용), 고대비 본문 `#111318` / `#2B303D`
2. **가독성 & 레이아웃**
   - 기본 본문 `17px / 1.68`, 고대비 텍스트 및 경계선 유지
   - **홈페이지 히어로 배경 이미지 사용 금지** (단색 라이트 캔버스 `#F6F8FC` + 우측 요약 현황 패널)
   - 홈 섹션 순서:
     1. 상단 유틸리티 바 + 글래스 고정 헤더 + 공지 띠
     2. 히어로 + 통합 검색 바
     3. 진단 기준 빠른 색인 (4열, 한글·영문 실시간 필터)
     4. 조직병리 생검 국제 진단 기준 (위·대장·유방·갑상선, 2열)
     5. 세포병리 국제 진단 기준 (자궁경부·갑상선 세포·요 세포, **독립 3열**)
     6. **자문 증례 관리** (세포병리와 분리된 독립 섹션)
     7. Digital Slide Atlas 미리보기 캐러셀 (자동재생/일시정지 포함)
     8. 대표 병리 사이트 · 한국건강관리협회 내규 바로가기
3. **Digital Slide Atlas 규칙**
   - **모든 슬라이드 진단명·캡션·핵심 소견은 영문으로 통일 (한글 사용 금지)**
   - **모든 슬라이드 이미지는 `1200×900` (정확한 `4:3` 비율) JPEG로 규격 통일** (`slides/<id>.jpg`)
   - 클릭 시 100–400% 확대/축소·드래그 이동 뷰어 및 공식 웹 아틀라스 원문 링크 제공
4. **자문 증례 관리 규칙**
   - 엑셀(`.xlsx` / `.xls`) 및 `.csv` 업로드 지원 (오프라인 환경에서는 CSV 자체 파서 작동)
   - 4개 표준 항목: `병리번호`, `장기`, `감별진단`, `최종 진단`
   - 동일 병리번호 업로드 시 최신 내용으로 자동 업데이트, `localStorage` 자동 저장

---

## 2. 폴더 구조

```text
PathRefHub_Antigravity/
├── index.html                  # 메인 진입점 (브라우저로 바로 열기 가능)
├── PROJECT_HANDOFF.md          # 본 유지보수·업데이트 가이드
├── manifest.webmanifest        # PWA 앱 정보 (이름·아이콘·테마색)
├── sw.js                       # PWA 서비스워커 (전체 사전 캐시 → 완전 오프라인)
├── sw-precache.js              # 자동 생성: 캐시 파일 목록 + 버전 (scripts/build_pwa.py)
├── css/
│   ├── fonts.css               # 로컬 내장 Pretendard Variable 폰트 선언 (오프라인 100%)
│   └── styles.css              # 전체 디자인 시스템 및 반응형(1024/768/360)
├── fonts/
│   └── PretendardVariable.woff2 # Pretendard Variable v1.3.9 전체 한글·영문 내장 폰트
├── vendor/
│   └── xlsx.full.min.js        # SheetJS v0.20.3 로컬 내장 (.xlsx/.xls 폐쇄망 업로드·내보내기)
├── img/
│   ├── kh-medicheck-logo.png
│   ├── kh-medicheck-logo-white.png
│   ├── favicon.svg
│   └── icons/                  # PWA 앱 아이콘 (192, 512, maskable 512)
├── js/
│   ├── data.js                 # 7개 장기 국제 진단 기준·감별·유의점·52개 슬라이드 목록
│   ├── links.js                # 19개 대표 병리 참고 사이트 + 협회 내규·법령 링크
│   ├── icons.js                # 자체 제작 SVG 장기 아이콘 및 TPS 2.0 N/C 차트
│   ├── cases.js                # 자문 증례 엑셀/CSV 업로드·양식 다운로드·내보내기
│   └── app.js                  # SPA 라우터, 검색, 슬라이드 뷰어, 각 화면 렌더링
├── slides/                     # 52개 표준화(1200×900) 현미경 슬라이드 JPEG
│   ├── st-01.jpg ~ st-06.jpg   # Stomach (6)
│   ├── co-01.jpg ~ co-09.jpg   # Colon & Rectum (9)
│   ├── br-01.jpg ~ br-13.jpg   # Breast (13)
│   ├── th-01.jpg ~ th-05.jpg   # Thyroid Biopsy (5)
│   ├── cx-01.jpg ~ cx-10.jpg   # Cervical Cytology (10)
│   ├── tc-01.jpg ~ tc-05.jpg   # Thyroid FNA Cytology (5)
│   └── ur-01.jpg ~ ur-04.jpg   # Urine Cytology (4)
└── scripts/
    ├── normalize_slide.py      # 신규/대체 슬라이드 이미지를 1200×900 4:3으로 자동 규격화
    ├── build_pwa.py            # sw-precache.js 재생성 (콘텐츠 변경 후 배포 전 필수)
    └── build_release_zip.py    # 배포용 ZIP 생성 (build_pwa.py 자동 실행 포함)
```

---

## 3. 향후 업데이트 방법

### A. 슬라이드 이미지 대체 또는 추가
1. 원본 현미경 이미지를 아래 명령으로 `slides/<id>.jpg` (`1200×900`)로 변환:
   ```powershell
   python scripts\normalize_slide.py "원본이미지경로.jpg" "slides\st-07.jpg"
   ```
2. `js/data.js`의 해당 장기 `slides: [ ... ]` 배열에 영문 제목·캡션·소견과 `src: "slides/st-07.jpg"`를 추가(또는 기존 항목 수정).
3. **Antigravity로 업데이트할 때**: 새 대화에서 `PathRefHub_Antigravity\PROJECT_HANDOFF.md`를 `@`로 첨부하고 변경할 내용만 말씀하시면 위 원칙 그대로 자동 반영됩니다.

### B. 협회 내규 인트라넷 주소 고정
- 브라우저 내 **협회 내규** 메뉴에서 직접 입력해 저장하거나, 모든 동료에게 기본 적용하려면 `js/links.js` 4번째 줄의 `window.PRH_DEFAULT_INTRANET_URL = "https://..."`에 협회 인트라넷 주소를 적어 저장합니다.

### C. 배포 전 정리 팁
- 동료 배포·웹서버 업로드 시 `사진_추가_대체/` 원본 작업 폴더는 제외하고 `index.html`, `css/`, `fonts/`, `vendor/`, `img/`, `js/`, `slides/`만 배포하면 인터넷이 완전히 차단된 PC에서도 폰트와 `.xlsx` 엑셀 업로드·내보내기가 100% 동작합니다.

### D. PWA(설치형 앱) 배포·업데이트
1. **배포 전**: `python scripts\build_pwa.py` 실행 → `sw-precache.js`의 파일 목록과 버전(콘텐츠 해시)이 갱신됩니다. (`build_release_zip.py`는 이 단계를 자동 포함)
2. **HTTPS 서버에 업로드**: `index.html`, `manifest.webmanifest`, `sw.js`, `sw-precache.js`, `css/`, `fonts/`, `vendor/`, `img/`, `js/`, `slides/`. 모든 경로가 상대 경로라 도메인 루트·하위 경로 모두 동작합니다. (서비스워커는 HTTPS 또는 localhost에서만 작동)
3. **설치**
   - Windows: Edge/Chrome으로 주소 접속 → 주소창 오른쪽 "앱 설치" 아이콘 (또는 메뉴 → 앱 → 이 사이트를 앱으로 설치)
   - 갤럭시: Chrome 메뉴 → "홈 화면에 추가/앱 설치", 삼성 인터넷 메뉴 → "현재 페이지 추가 → 홈 화면"
   - 첫 접속 때 전체 파일(약 20MB)을 받아 두므로 이후 인터넷 없이 모든 기능 동작.
4. **업데이트 반영**: 서버 파일을 교체하면, 사용자가 앱을 연 뒤 백그라운드에서 새 버전을 받고 **다음 실행 시** 적용됩니다.
5. **주의**: 자문 증례(localStorage)는 실행 주소(출처)별로 따로 저장됩니다. file:// 더블클릭 버전에서 쓰던 목록은 "엑셀 내보내기 → PWA에서 엑셀 업로드"로 옮기세요. PC·폰 간 자동 동기화는 없습니다.
6. **로컬 테스트**: `python -m http.server 8765 --bind 127.0.0.1` 후 `http://127.0.0.1:8765` 접속.

### E. 현재 배포처 — GitHub Pages
- 앱 주소: **https://tripj1951.github.io/pathology-reference-hub/**
- 저장소: https://github.com/tripj1951/pathology-reference-hub (공개, `main` 브랜치 루트에서 배포)
- `.gitignore`로 `사진_추가_대체/`, `.claude/`, `*.zip`은 올라가지 않습니다. `.gitattributes`(`* -text`)로 줄바꿈 변환을 꺼 배포 파일이 로컬과 바이트 단위로 같습니다. `.nojekyll`로 Jekyll 처리를 끕니다.
- **업데이트 절차** (프로젝트 폴더에서):
  ```powershell
  python scripts\build_pwa.py
  git add -A
  git commit -m "변경 내용 요약"
  git push
  ```
  1–2분 후 사이트에 반영되고, 각 기기는 앱을 한 번 연 다음 실행부터 새 버전을 사용합니다.
- **보안 주의**: 공개 저장소이므로 `js/links.js`의 `PRH_DEFAULT_INTRANET_URL`에 협회 내부 주소를 넣고 푸시하지 마세요(각자 앱의 "협회 내규" 메뉴에서 입력). 자문 증례 데이터는 기기 안(localStorage)에만 있으며 서버로 전송되지 않습니다.
