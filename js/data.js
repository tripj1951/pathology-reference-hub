// Pathology Reference Hub — International Diagnostic Criteria, Differentials, Pitfalls & Digital Slide Slots
// All cytologic metrics verified directly against the department's source PDFs (TBS 2014, TBSRTC 2023, TPS 2.0 2022/2026).

window.PRH_ORGANS = [
  /* ═══════════════════════════════════════════════════════════════
     1. 위 생검 (STOMACH BIOPSY)
  ═══════════════════════════════════════════════════════════════ */
  {
    id: "stomach",
    group: "histo",
    groupLabel: "조직병리 생검",
    ko: "위 생검",
    en: "Stomach Biopsy",
    specimen: "내시경 점막 생검",
    icon: "stomach",
    standardShort: "WHO 5th ed. · Revised Vienna",
    system: "WHO Classification of Tumours: Digestive System (5th ed., 2019) · Revised Vienna Classification · Updated Sydney System",
    summary: "위 내시경 생검은 Revised Vienna 5범주(C1–C5)로 신생물 여부와 침윤 가능성을 구조화하고, 위염은 Updated Sydney 항목을, 암종은 WHO 조직형·Lauren 분류·바이오마커를 함께 보고합니다.",
    categories: [
      {
        code: "C1",
        en: "Negative for neoplasia",
        ko: "신생물 음성",
        management: "정기 내시경 추적 또는 원인 치료",
        criteria: [
          "만성(활동성) 위염, 장상피화생, 점막 위축, 반응성(화학성) 위병증 포함",
          "표면 성숙(surface maturation) 보존 — 표면으로 갈수록 핵이 작아지고 기저부 극성 유지",
          "Updated Sydney System: H. pylori 밀도, 호중구 활동성, 단핵구 만성염증, 위축, 장상피화생을 4단계(none/mild/moderate/marked)로 기술"
        ]
      },
      {
        code: "C2",
        en: "Indefinite for neoplasia",
        ko: "신생물 불확정",
        management: "원인 염증·미란 치료 후 단기 재생검 권고",
        criteria: [
          "미란·궤양·심한 염증 배경에서 반응성 이형과 저등급 이형성을 명확히 구분하기 어려운 경우",
          "접선 절단(tangential sectioning)이나 소량 검체로 표면 성숙 평가가 불충분한 경우",
          "보고서에 불확정 판정 사유(염증·미란·방향 불량 등)를 명시하고 추적 생검 권고"
        ]
      },
      {
        code: "C3",
        en: "Low-grade adenoma / dysplasia",
        ko: "저등급 선종 · 이형성",
        management: "내시경 절제(EMR/ESD) 또는 추적 관찰",
        criteria: [
          "길쭉한 연필 모양(pencillate) 과염색 핵, 위중층화가 세포 높이 기저 1/2 이내 유지",
          "핵 극성 보존, 표면 성숙 소실, 주변 비종양 점막과 급격한 경계(abrupt transition)",
          "선관 구조 이상은 경미 — 밀집된 관상 구조이나 체상(cribriform) 융합이나 괴사는 없음"
        ]
      },
      {
        code: "C4",
        en: "High-grade neoplasia (4.1–4.4)",
        ko: "고등급 신생물 (고등급 이형성 · 점막내암)",
        management: "내시경 점막하 박리술(ESD) 또는 수술적 절제",
        criteria: [
          "세부 범주: 4.1 고등급 선종/이형성 · 4.2 비침윤성 암종(CIS) · 4.3 침윤암 의심 · 4.4 점막내암(intramucosal carcinoma)",
          "둥글고 커진 수포성 핵, 뚜렷한 핵소체, 핵 극성 소실, 세포 전층에 걸친 위중층화",
          "복잡한 구조 이상: 체상(cribriform) 배열, 선관 분지·출아, 등을 맞댄(back-to-back) 융합, 비정형 유사분열",
          "점막내암(4.4): 고유판 내 단일 세포 침윤, 작은 세포 군집 또는 융합·그물형(anastomosing) 선관 침윤 확인(점막근판은 미침범)"
        ]
      },
      {
        code: "C5",
        en: "Invasive carcinoma (submucosa or deeper)",
        ko: "점막하 이상 침윤성 암종",
        management: "병기 설정 및 수술/항암·표적치료 결정",
        criteria: [
          "WHO 5판 조직형: tubular, papillary, poorly cohesive(signet-ring cell type 포함), mucinous, mixed adenocarcinoma 등",
          "Lauren 분류 병기: intestinal / diffuse / mixed type",
          "분화도, 림프혈관 침범 여부, 반지세포 분율 및 진행암 바이오마커(HER2, PD-L1 CPS, MMR/MSI, Claudin 18.2) 확인"
        ]
      },
      {
        code: "기타",
        en: "MALT lymphoma · Neuroendocrine tumor (NET)",
        ko: "MALT 림프종 · 신경내분비종양",
        management: "면역염색·분자검사 및 혈액종양/내과 협진",
        criteria: [
          "MALT 림프종: 림프상피 병변(LEL), 고유판 미만성 소형 B세포 침윤 — Wotherspoon 점수(0–5) 활용",
          "WHO NET 등급: G1 (Ki-67 <3%, 유사분열 <2/2 mm²), G2 (3–20%, 2–20), G3 (>20%, >20)",
          "자가면역 위축성 위염의 ECL 세포 미세결절(<0.5 mm)은 Type 1 NET와 크기·침윤으로 구분"
        ]
      }
    ],
    tables: [
      {
        title: "진행성 위암 생검 바이오마커 판정 요약",
        headers: ["표지자", "판정 기준 (생검)", "고정·주의사항"],
        rows: [
          ["HER2 (IHC)", "≥5개 응집 종양세포 군집에서 강한 완전·측기저부 막염색 3+ (2+는 ISH 확인)", "10% 중성 포르말린 6–72시간 고정, 냉허혈 최소화"],
          ["MMR / MSI", "MLH1, PMS2, MSH2, MSH6 핵염색 소실 여부 판정", "내부 대조군(림프구·간질세포) 양성 확인 필수"],
          ["PD-L1 (CPS)", "(PD-L1 양성 종양세포 + 림프구·대식세포) ÷ 전체 생존 종양세포 × 100", "최소 100개 이상 생존 종양세포 평가 필요"],
          ["Claudin 18.2", "중등도–강도(2+/3+) 막염색 종양세포 비율(≥75% 컷오프 기준 적용)", "정상 위점막 상피를 내부 양성 대조군으로 확인"]
        ]
      }
    ],
    differentials: [
      {
        a: "재생성 이형 (Regenerative atypia)",
        b: "저등급 이형성 (LGD)",
        points: [
          "재생성: 미란·궤양 주변에서 표면으로 갈수록 핵이 작아지고 성숙, 정상 점막과 점진적 이행",
          "이형성: 표면 상피까지 과염색 길쭉한 핵이 유지되며 인접 점막과 급격한 경계(abrupt transition)"
        ],
        ancillary: "Ki-67 (재생은 경부 증식대 국한), p53 (이형성은 과발현 또는 완전 소실 패턴)"
      },
      {
        a: "고등급 이형성 (C4.1)",
        b: "점막내암 (C4.4)",
        points: [
          "고등급 이형성: 선관 기저막 내 국한, 고유판 간질 내 단일 세포 침윤 없음",
          "점막내암: 고유판 내 단일 세포·작은 군집 침윤, 선관 융합·그물형(labyrinthine) 배열"
        ],
        ancillary: "Pan-cytokeratin (AE1/AE3)으로 고유판 단일 침윤 세포 확인"
      },
      {
        a: "반지세포암 (Poorly cohesive carcinoma)",
        b: "반지세포 유사 변화 (황색종·점액포식 대식세포)",
        points: [
          "반지세포암: 핵이 편심성 초승달 모양으로 눌리고 과염색·불규칙, 고유판 파괴",
          "황색종(xanthoma)·대식세포: 작고 균일한 중심성 핵, 거품성 세포질, 이형성 없음"
        ],
        ancillary: "AE1/AE3 (+ 암), CD68 (+ 대식세포/황색종), PAS-D (세포질 내 점액)"
      },
      {
        a: "저분화 선암",
        b: "위 림프종 (DLBCL / MALT)",
        points: [
          "저분화 선암: 상피 응집성 흔적, 점액 공포, 다형성 핵",
          "림프종: 결합력 없는 단조로운 림프구형 세포, 림프상피 병변(LEL)"
        ],
        ancillary: "AE1/AE3, CD45, CD20, CD3, Ki-67"
      },
      {
        a: "MALT 림프종",
        b: "H. pylori 만성 활동성 위염",
        points: [
          "위염: 반응성 림프여포와 배중심 존재, 선관 구조 보존",
          "MALT 림프종: 고유판을 미만성으로 채우는 중심세포양(centrocyte-like) B세포, 선관 파괴 및 LEL"
        ],
        ancillary: "CD20, CD3, cytokeratin(LEL 확인), IgH 유전자 재배열 클론성 검사"
      }
    ],
    pitfalls: [
      { level: "high", text: "미란·궤양 가장자리의 반응성 재생 상피를 이형성이나 암으로 과진단하지 않도록 표면 성숙과 염증 배경을 먼저 평가합니다." },
      { level: "high", text: "조기 반지세포암은 고유판 상부에 소수의 단일 세포로 숨어 있어 저배율에서 놓치기 쉽습니다 — 의심 시 고배율 확인과 AE1/AE3·PAS-D 염색을 시행합니다." },
      { level: "medium", text: "내시경상 함몰·궤양형 악성 의심 병변인데 생검이 C1/C2로 나오면 표본추출 오류(sampling error) 가능성을 보고서에 명시하고 재생검을 권고합니다." },
      { level: "medium", text: "고등급 이형성(C4.1)과 점막내암(C4.4)의 감별은 ESD 적응증 및 추가 치료 계획에 직접 영향을 미치므로 침윤 의심 소견을 구체적으로 기술합니다." },
      { level: "info", text: "진행성 위암 생검에서는 HER2, MMR/MSI, PD-L1 CPS, Claudin 18.2 등 표적·면역치료 바이오마커 의뢰 여부를 임상과와 확인하고 검체 고정 시간을 준수합니다." }
    ],
    slides: [
      {
        id: "st-01", code: "C1", title: "Chronic Active Gastritis with H. pylori",
        stain: "H&E · Giemsa", magnification: "400×", pattern: "gland",
        caption: "Curved bacilli along surface mucin with chronic lymphoplasmacytic infiltrate and neutrophilic activity",
        findings: ["Preserved surface maturation", "Lamina propria plasma cells & lymphocytes", "Neutrophilic foveolar infiltration"],
        sourceCredit: "Pathology Atlas Canada",
        atlasUrl: "https://www.pathologyoutlines.com/topic/stomachhelicobacter.html", src: "slides/st-01.jpg", wsi: ""
      },
      {
        id: "st-02", code: "GIST", title: "Gastrointestinal Stromal Tumor (GIST)",
        stain: "H&E", magnification: "200×", pattern: "gland",
        caption: "Fascicular proliferation of bland spindle cells with eosinophilic fibrillary cytoplasm and perinuclear vacuoles",
        findings: ["Interlacing spindle cell fascicles", "CD117 (KIT) & DOG1 positive", "Risk stratification by size, site & mitotic count"],
        sourceCredit: "KH Medi Check Curated Reference Slide",
        atlasUrl: "https://www.pathologyoutlines.com/topic/stomachGIST.html", src: "slides/st-02.jpg", wsi: ""
      },
      {
        id: "st-03", code: "C3", title: "Gastric Tubular Adenoma, Low-Grade Dysplasia",
        stain: "H&E", magnification: "200×", pattern: "dysplasia",
        caption: "Elongated pencillate hyperchromatic nuclei with pseudostratification confined to basal half",
        findings: ["Basal 1/2 nuclear pseudostratification", "Loss of surface maturation", "Abrupt transition with adjacent mucosa"],
        sourceCredit: "KH Medi Check Curated Reference Slide",
        atlasUrl: "https://www.pathologyoutlines.com/topic/stomachdysplasia.html", src: "slides/st-03.jpg", wsi: ""
      },
      {
        id: "st-04", code: "C4", title: "Gastric High-Grade Dysplasia / Intramucosal Carcinoma",
        stain: "H&E", magnification: "200×", pattern: "dysplasia",
        caption: "Marked architectural complexity with rounded vesicular nuclei, loss of polarity, and crowded/cribriform glands",
        findings: ["Complete loss of nuclear polarity", "Prominent nucleoli & mitotic figures", "Fused/cribriform glands in lamina propria"],
        sourceCredit: "KH Medi Check Curated Reference Slide",
        atlasUrl: "https://www.pathologyoutlines.com/topic/stomachadenocarcinoma.html", src: "slides/st-04.jpg", wsi: ""
      },
      {
        id: "st-05", code: "C5", title: "Poorly Cohesive Carcinoma (Signet-Ring Cell Type)",
        stain: "H&E · PAS-D", magnification: "400×", pattern: "signet",
        caption: "Discohesive single malignant cells with intracytoplasmic mucin vacuoles compressing crescentic hyperchromatic nuclei",
        findings: ["Intracytoplasmic mucin vacuole", "Eccentric crescentic atypical nucleus", "Infiltrative lamina propria spread"],
        sourceCredit: "Wikimedia Commons / Libre Pathology",
        atlasUrl: "https://www.pathologyoutlines.com/topic/stomachsignetring.html", src: "slides/st-05.jpg", wsi: ""
      },
      {
        id: "st-06", code: "MALT", title: "Gastric Extranodal Marginal Zone Lymphoma (MALT)",
        stain: "H&E · CD20", magnification: "200×", pattern: "gland",
        caption: "Dense diffuse infiltrate of small centrocyte-like B cells destroying gastric glands with lymphoepithelial lesions",
        findings: ["Prominent lymphoepithelial lesions (LEL)", "Diffuse marginal zone B-cell infiltrate", "Gland destruction (CD20+, CD43±)"],
        sourceCredit: "Wikimedia Commons / Libre Pathology",
        atlasUrl: "https://www.pathologyoutlines.com/topic/stomachMALT.html", src: "slides/st-06.jpg", wsi: ""
      }
    ],
    links: [
      { label: "WHO Digestive System Tumours (IARC)", url: "https://tumourclassification.iarc.who.int/welcome/" },
      { label: "PathologyOutlines — Stomach", url: "https://www.pathologyoutlines.com/stomach.html" },
      { label: "Libre Pathology — Stomach", url: "https://librepathology.org/wiki/Special:Search?search=stomach" },
      { label: "WebPath — Gastrointestinal Pathology", url: "https://webpath.med.utah.edu/" }
    ],
    refs: [
      "WHO Classification of Tumours Editorial Board. Digestive System Tumours, 5th ed. IARC; 2019.",
      "Dixon MF. Gastrointestinal epithelial neoplasia: Vienna revisited. Gut. 2002;51:130–131.",
      "Dixon MF, et al. Classification and grading of gastritis: the updated Sydney System. Am J Surg Pathol. 1996;20:1161–1181."
    ]
  },

  /* ═══════════════════════════════════════════════════════════════
     2. 대장 생검 (COLON & RECTUM)
  ═══════════════════════════════════════════════════════════════ */
  {
    id: "colon",
    group: "histo",
    groupLabel: "조직병리 생검",
    ko: "대장 생검",
    en: "Colon & Rectum",
    specimen: "내시경 생검 · 용종 절제",
    icon: "colon",
    standardShort: "WHO 5th ed. · ITBCC 2016",
    system: "WHO Classification of Tumours: Digestive System (5th ed., 2019) · ITBCC 2016 (Tumor Budding)",
    summary: "대장 선종은 2단계(저등급/고등급)로 분류하고, 톱니 병변은 SSL 진단 기준(명백히 비틀린 음와 ≥1개)을 엄격히 적용합니다. 악성 용종(pT1)은 추가 수술 여부를 결정하는 고위험 인자를 빠짐없이 기술합니다.",
    categories: [
      {
        code: "HP",
        en: "Hyperplastic polyp · Non-neoplastic",
        ko: "과형성 용종 · 비신생물성 용종",
        management: "통상 추적 관찰",
        criteria: [
          "톱니 모양(serration)이 음와 상부 1/2–2/3에 국한되며 기저부는 좁고 직선형 유지",
          "아형: microvesicular type (MVHP), goblet cell-rich type (GCHP)",
          "염증성 용종, 점막 탈출 용종(고유판 평활근 증식), 연소성 용종 등은 비신생물 범주"
        ]
      },
      {
        code: "SSL",
        en: "Sessile serrated lesion",
        ko: "무경성 톱니 병변",
        management: "완전 내시경 절제 및 추적 (이형성 동반 시 단축 추적)",
        criteria: [
          "WHO 5판 기준: 구조가 명백히 비틀린 음와(unequivocally distorted crypt)가 1개 이상 존재",
          "특징적 기저부 변화: 음와 기저부 확장, 수평 증식(L자·역T자형), 기저부까지 내려온 톱니, 비대칭 증식",
          "이형성 동반 시 'SSL with dysplasia'로 보고 (WHO 5판은 SSL 이형성의 저/고등급 세분을 권장하지 않음)"
        ]
      },
      {
        code: "TSA",
        en: "Traditional serrated adenoma",
        ko: "전통 톱니 선종",
        management: "완전 절제 및 선종 추적 프로토콜",
        criteria: [
          "틈새 모양(slit-like) 톱니, 이소성 음와(ectopic crypt foci) 형성",
          "풍부한 호산성 세포질과 중앙에 배열된 연필 모양 핵, 융모상 성장 양상",
          "좌측 대장·직장에 흔하며 고등급 이형성 동반 시 반드시 명시"
        ]
      },
      {
        code: "LGD",
        en: "Conventional adenoma, low-grade dysplasia",
        ko: "전통 선종, 저등급 이형성",
        management: "내시경 절제 및 크기·개수별 추적",
        criteria: [
          "조직형: 관상(tubular, 융모 <25%) / 관융모(tubulovillous, 25–75%) / 융모(villous, >75%)",
          "길쭉한 위중층 핵, 핵 극성 유지, 단순 선관 구조"
        ]
      },
      {
        code: "HGD",
        en: "Conventional adenoma, high-grade dysplasia (pTis)",
        ko: "전통 선종, 고등급 이형성 · 점막내암",
        management: "완전 내시경 절제 (침윤암과 명확히 구분)",
        criteria: [
          "복잡한 구조 이상: 체상(cribriform), 등을 맞댄 배열, 내강 괴사(comedo-like necrosis)",
          "둥근 수포성 핵, 뚜렷한 핵소체, 핵 극성 완전 소실",
          "대장은 점막층에 림프관이 매우 드물어 고유판 침윤(점막내암)도 전이 위험이 극히 낮음 → pTis로 보고하고 점막하 침윤암과 혼동 방지"
        ]
      },
      {
        code: "pT1+",
        en: "Invasive adenocarcinoma (including malignant polyp)",
        ko: "점막하 침윤성 선암 (악성 용종)",
        management: "고위험 인자 평가 후 추가 장절제술 여부 결정",
        criteria: [
          "점막근판(muscularis mucosae)을 넘어 점막하층 침윤, 탈섬유화(desmoplastic) 간질, 각진 불규칙 선관",
          "악성 용종 필수 고위험 인자: 저분화(고등급), 림프혈관 침윤(LVI), tumor budding Bd2–Bd3, 절제연 <1 mm",
          "비유경(non-pedunculated) 병변의 점막하 침윤 깊이 ≥1,000 µm는 림프절 전이 위험 증가 지표"
        ]
      },
      {
        code: "IBD",
        en: "IBD-associated dysplasia",
        ko: "염증성 장질환 연관 이형성",
        management: "내시경 소견(visible/invisible)과 연계해 추적 또는 절제",
        criteria: [
          "4단계 판정: Negative / Indefinite / Low-grade / High-grade dysplasia",
          "심한 활동성 염증 내 반응성 변화는 Indefinite로 보고하고 염증 조절 후 재평가",
          "내시경적 가시성(visible vs invisible) 및 주변 점막 이형성 유무를 함께 기록"
        ]
      }
    ],
    tables: [
      {
        title: "대장암 Tumor Budding 등급 (ITBCC 2016) · 0.785 mm² 핫스팟",
        headers: ["등급", "종양 출아 개수 (단일 세포 또는 ≤4개 세포 군집)", "임상적 의의 (pT1 악성 용종)"],
        rows: [
          ["Bd1 (Low)", "0 – 4 buds", "저위험 — 다른 위험인자 없으면 내시경 절제 추적 고려"],
          ["Bd2 (Intermediate)", "5 – 9 buds", "고위험 인자 — 림프절 전이 위험 증가, 추가 수술 고려"],
          ["Bd3 (High)", "≥ 10 buds", "고위험 인자 — 림프절 전이 고위험, 추가 장절제 권고"]
        ]
      }
    ],
    differentials: [
      {
        a: "위침윤 (Epithelial misplacement / Pseudoinvasion)",
        b: "점막하 침윤암 (pT1)",
        points: [
          "위침윤: 점막하 선관 주위에 정상 고유판 동반, 헤모시데린 침착, 둥글고 매끈한 윤곽, 표면 선종과 동일한 저등급 세포, 세포 없는 점액 호수",
          "침윤암: 탈섬유화 간질(desmoplasia), 각진 불규칙 선관, 고유판 결여, 종양 출아(budding), 고등급 핵 이형"
        ],
        ancillary: "연속 깊이 절편(deep levels), 필요 시 타 전문의 자문"
      },
      {
        a: "무경성 톱니 병변 (SSL)",
        b: "과형성 용종 (HP)",
        points: [
          "SSL: 음와 기저부 확장·L자/역T자 수평 증식·기저부 톱니가 1개 음와라도 명백하면 진단",
          "HP: 톱니가 상부에 국한되고 기저부는 좁고 곧음"
        ],
        ancillary: "방향이 불량해 기저부가 안 보이면 추가 절편(levels) 확인"
      },
      {
        a: "전통 톱니 선종 (TSA)",
        b: "SSL · 융모선종",
        points: [
          "TSA: 이소성 음와(ectopic crypt foci), 틈새형(slit-like) 톱니, 진한 호산성 세포질",
          "SSL/TSA 혼합 병변 가능하므로 우세 성분을 함께 기술"
        ],
        ancillary: "형태학적 평가 중심 (필요 시 MLH1 소실 여부 확인)"
      },
      {
        a: "대장 원발 선암",
        b: "전이성 선암 (위·난소·유방·전립선 등)",
        points: [
          "원발 대장암: 인접 표면 이형성(전구 선종) 존재, 전형적 CK7−/CK20+/CDX2+/SATB2+",
          "전이암: 점막 표면 침범이 없거나 림프관 위주 침윤, 비전형 면역표현형"
        ],
        ancillary: "CK7, CK20, CDX2, SATB2, PAX8, GATA3, TTF-1, NKX3.1"
      }
    ],
    pitfalls: [
      { level: "high", text: "대장 점막내암(pTis)을 '침윤성 암종'으로 모호하게 보고하면 불필요한 장절제술로 이어질 수 있습니다 — 반드시 점막근판 침범 없음(pTis)을 명시합니다." },
      { level: "high", text: "S상결장의 큰 유경 용종에서 흔한 위침윤(pseudoinvasion)을 점막하 침윤암으로 오진하지 않도록 고유판 동반·헤모시데린·탈섬유화 유무를 꼼꼼히 확인합니다." },
      { level: "medium", text: "모든 대장 침윤성 선암은 Lynch 증후군 선별을 위해 MMR 단백 면역염색(MLH1, PMS2, MSH2, MSH6)을 권고하며, MLH1 소실 시 BRAF V600E 또는 메틸화 검사를 연계합니다." },
      { level: "medium", text: "유경·비유경 악성 용종은 소작 변연으로부터의 절제연 거리(<1 mm 양성 간주)와 조각난 검체의 깊이 평가 한계를 반드시 보고서에 적습니다." },
      { level: "info", text: "SSL with dysplasia는 MLH1 소실과 함께 침윤암으로 빠르게 진행할 수 있으므로 이형성 병소가 작더라도 놓치지 않고 기술합니다." }
    ],
    slides: [
      {
        id: "co-01", code: "HP", title: "Colorectal Hyperplastic Polyp",
        stain: "H&E", magnification: "100×", pattern: "serrated",
        caption: "Luminal serration restricted to the upper half of crypts with narrow, straight, non-dilated crypt bases",
        findings: ["Upper-crypt microvesicular serration", "Narrow non-dilated crypt bases", "Absence of cytologic dysplasia"],
        sourceCredit: "KH Medi Check Curated Reference Slide",
        atlasUrl: "https://www.pathologyoutlines.com/topic/colontumorhyperplastic.html", src: "slides/co-01.jpg", wsi: ""
      },
      {
        id: "co-02", code: "SSL", title: "Sessile Serrated Lesion (SSL)",
        stain: "H&E", magnification: "100×", pattern: "serrated",
        caption: "Unequivocally distorted crypt with basal dilatation, horizontal boot/L-shaped growth, and serration to base",
        findings: ["≥1 unequivocally distorted basal crypt", "Horizontal L- or inverted T-shaped base", "Serration extending to crypt base"],
        sourceCredit: "KH Medi Check Curated Reference Slide",
        atlasUrl: "https://www.pathologyoutlines.com/topic/colontumorsessileserrated.html", src: "slides/co-02.jpg", wsi: ""
      },
      {
        id: "co-07", code: "SSL-D", title: "Sessile Serrated Lesion with Low-Grade Dysplasia",
        stain: "H&E", magnification: "100×", pattern: "serrated",
        caption: "Classic basal-dilated serrated crypts transitioning abruptly into cytologically dysplastic adenomatous epithelium",
        findings: ["Background SSL basal crypt distortion", "Abrupt transition to cytologic dysplasia", "Consider MLH1 IHC to evaluate progression"],
        sourceCredit: "KH Medi Check Curated Reference Slide",
        atlasUrl: "https://www.pathologyoutlines.com/topic/colontumorsessileserrated.html", src: "slides/co-07.jpg", wsi: ""
      },
      {
        id: "co-03", code: "TSA", title: "Traditional Serrated Adenoma (TSA)",
        stain: "H&E", magnification: "100×", pattern: "serrated",
        caption: "Villiform architecture with ectopic crypt foci, slit-like serrations, and abundant eosinophilic cytoplasm",
        findings: ["Ectopic crypt foci (ECF)", "Slit-like luminal serrations", "Eosinophilic cytoplasm & pencillate nuclei"],
        sourceCredit: "KH Medi Check Curated Reference Slide",
        atlasUrl: "https://www.pathologyoutlines.com/topic/colontumortraditionalserrated.html", src: "slides/co-03.jpg", wsi: ""
      },
      {
        id: "co-04", code: "LGD", title: "Colorectal Tubular Adenoma, Low-Grade Dysplasia",
        stain: "H&E", magnification: "200×", pattern: "dysplasia",
        caption: "Crowded tubular glands lined by elongated pseudostratified hyperchromatic nuclei with maintained polarity",
        findings: ["Elongated pseudostratified nuclei", "Preserved basal polarity", "Mucin depletion without complex cribriforming"],
        sourceCredit: "KH Medi Check Curated Reference Slide",
        atlasUrl: "https://www.pathologyoutlines.com/topic/colontumoradenoma.html", src: "slides/co-04.jpg", wsi: ""
      },
      {
        id: "co-05", code: "DDx", title: "Pseudoinvasion (Epithelial Misplacement)",
        stain: "H&E", magnification: "100×", pattern: "gland",
        caption: "Submucosal displaced adenomatous glands accompanied by lamina propria, rounded contours, and hemosiderin",
        findings: ["Surrounding normal lamina propria", "Hemosiderin & acellular mucin pools", "Absence of desmoplastic stroma"],
        sourceCredit: "Wikimedia Commons / Libre Pathology",
        atlasUrl: "https://www.pathologyoutlines.com/topic/colontumoradenoma.html", src: "slides/co-05.jpg", wsi: ""
      },
      {
        id: "co-06", code: "pT1", title: "Invasive Colorectal Adenocarcinoma (Malignant Polyp, pT1)",
        stain: "H&E", magnification: "200×", pattern: "dysplasia",
        caption: "Angulated malignant glands invading through muscularis mucosae with dirty necrosis and desmoplastic stroma",
        findings: ["Desmoplastic stromal reaction", "Intraluminal dirty necrosis", "Assess depth, LVI, budding & margin"],
        sourceCredit: "Pathology Atlas Canada",
        atlasUrl: "https://www.pathologyoutlines.com/topic/colontumoradenocarcinoma.html", src: "slides/co-06.jpg", wsi: ""
      },
      {
        id: "co-08", code: "NET", title: "Colorectal Neuroendocrine Tumor (NET)",
        stain: "H&E", magnification: "100×", pattern: "gland",
        caption: "Well-circumscribed submucosal nests and trabeculae of uniform cells with round nuclei and salt-and-pepper chromatin",
        findings: ["Trabecular/nested submucosal growth", "Uniform salt-and-pepper chromatin", "Synaptophysin+, Chromogranin±, Ki-67 grading"],
        sourceCredit: "KH Medi Check Curated Reference Slide",
        atlasUrl: "https://www.pathologyoutlines.com/topic/colontumorcarcinoid.html", src: "slides/co-08.jpg", wsi: ""
      },
      {
        id: "co-09", code: "GIST", title: "Colorectal Gastrointestinal Stromal Tumor (GIST)",
        stain: "H&E", magnification: "100×", pattern: "gland",
        caption: "Submucosal/mural well-demarcated spindle cell neoplasm beneath intact colonic mucosa",
        findings: ["Uniform spindle cell fascicles in submucosa", "CD117 (KIT) & DOG1 positive", "Distinguish from leiomyoma (SMA+/desmin+)"],
        sourceCredit: "KH Medi Check Curated Reference Slide",
        atlasUrl: "https://www.pathologyoutlines.com/topic/colontumorGIST.html", src: "slides/co-09.jpg", wsi: ""
      }
    ],
    links: [
      { label: "WHO Digestive System Tumours (IARC)", url: "https://tumourclassification.iarc.who.int/welcome/" },
      { label: "PathologyOutlines — Colon", url: "https://www.pathologyoutlines.com/colon.html" },
      { label: "Libre Pathology — Colorectal Polyps", url: "https://librepathology.org/wiki/Special:Search?search=colorectal+polyp" },
      { label: "Pathology Atlas Canada — GI", url: "https://www.pathologyatlas.ca/galleries/" }
    ],
    refs: [
      "WHO Classification of Tumours Editorial Board. Digestive System Tumours, 5th ed. IARC; 2019.",
      "Lugli A, et al. Recommendations for reporting tumor budding in colorectal cancer (ITBCC 2016). Mod Pathol. 2017;30:1299–1311."
    ]
  },

  /* ═══════════════════════════════════════════════════════════════
     3. 유방 침생검 (BREAST CORE NEEDLE BIOPSY)
  ═══════════════════════════════════════════════════════════════ */
  {
    id: "breast",
    group: "histo",
    groupLabel: "조직병리 생검",
    ko: "유방 침생검",
    en: "Breast Biopsy",
    specimen: "중심바늘생검(CNB) · 진공보조생검(VAB)",
    icon: "breast",
    standardShort: "WHO 5th ed. · B1–B5 · ASCO/CAP",
    system: "WHO Classification of Tumours: Breast (5th ed., 2019) · B-Classification (RCPath/EU) · ASCO/CAP ER·PR·HER2",
    summary: "유방 침생검은 B1–B5 범주와 영상-병리 일치(radiologic-pathologic concordance) 확인이 핵심이며, 침윤암 확진 시 Nottingham 등급과 ASCO/CAP 기준의 ER·PR·HER2·Ki-67을 보고합니다.",
    categories: [
      {
        code: "B1",
        en: "Normal tissue / Unsatisfactory",
        ko: "정상 조직 또는 부적합",
        management: "영상-병리 불일치 검토 및 재생검 여부 결정",
        criteria: [
          "정상 유방 실질 또는 지방·섬유 간질만 채취된 경우",
          "미세석회 표적 생검에서 석회가 확인되지 않으면 추가 절편·검체 X선 대조 및 불일치 명시"
        ]
      },
      {
        code: "B2",
        en: "Benign lesion",
        ko: "양성 병변",
        management: "영상 일치 시 정기 추적 (BI-RADS 4/5면 불일치 경고)",
        criteria: [
          "섬유선종(fibroadenoma), 섬유낭성 변화, 경화성 선증(sclerosing adenosis), 지방괴사",
          "일반형 관증식증(UDH), 이형 없는 원주세포 변화, 유관확장증, 과오종 등"
        ]
      },
      {
        code: "B3",
        en: "Lesion of uncertain malignant potential",
        ko: "악성 잠재성 불확실 병변",
        management: "다학제 회의(MDT) 후 진공보조절제(VAE) 또는 수술적 절제 고려",
        criteria: [
          "비정형 관증식증(ADH), 편평상피 이형(FEA), 고전형 소엽 신생물(ALH, classic LCIS)",
          "유두상 병변(관내 유두종 등), 방사상 반흔 / 복합 경화성 병변(radial scar)",
          "엽상종양을 배제할 수 없는 세포성 섬유상피 병변(cellular fibroepithelial lesion), 점액류 유사 병변"
        ]
      },
      {
        code: "B4",
        en: "Suspicious of malignancy",
        ko: "악성 의심",
        management: "확진 목적의 재생검 또는 절제 생검",
        criteria: [
          "악성을 강하게 시사하는 비정형 세포가 존재하나 검체 소량·압궤(crush)·고정 불량으로 확진 불가"
        ]
      },
      {
        code: "B5",
        en: "Malignant (B5a / B5b / B5c)",
        ko: "악성 (상피내암 · 침윤암)",
        management: "바이오마커 검사 및 수술/선행항암 계획 수립",
        criteria: [
          "B5a 상피내암: DCIS(핵등급 저/중/고, 괴사 유형, 미세석회 유무 기술), 다형성/화려형 LCIS",
          "B5b 침윤암: WHO 조직형(NST, invasive lobular, tubular, mucinous 등) + Nottingham 등급",
          "B5c 악성이나 침윤 여부 판정 불가",
          "Nottingham 등급: 관 형성(1–3) + 핵 다형성(1–3) + 유사분열(1–3) → 합계 3–5 G1 / 6–7 G2 / 8–9 G3"
        ]
      },
      {
        code: "IHC",
        en: "Biomarkers (ASCO/CAP Guidelines)",
        ko: "유방암 바이오마커 (ER · PR · HER2)",
        management: "표적·호르몬치료 대상자 선별",
        criteria: [
          "ER / PR: 종양세포 핵 염색 ≥1% 양성; ER 1–10%는 'ER Low Positive'로 별도 명시",
          "HER2 3+: >10% 침윤 종양세포에서 완전·강한 원주형 막염색 → 양성",
          "HER2 2+: 동등(equivocal) → ISH(FISH/SISH) 반사 검사 필수",
          "HER2 0 vs 1+ 구분(≤10% 불완전 희미 vs >10% 불완전 희미)은 HER2-low 표적치료(T-DXd) 대상 선정에 중요"
        ]
      }
    ],
    tables: [
      {
        title: "ASCO/CAP 2023 HER2 IHC 판정 기준 및 전처리 조건",
        headers: ["점수", "염색 양상 (침윤암 세포 기준)", "해석 및 후속 조치"],
        rows: [
          ["0", "염색 없음 또는 ≤10% 세포에서 희미하고 불완전한 막염색", "HER2 음성 (0과 1+ 명확히 구분)"],
          ["1+", ">10% 세포에서 희미하고 불완전한 막염색", "HER2 음성 (임상적 HER2-low 대상)"],
          ["2+", ">10% 세포에서 약–중등도 완전 막염색 (또는 ≤10% 강한 완전 막염색)", "Equivocal — ISH 검사 시행"],
          ["3+", ">10% 세포에서 강하고 완전한 원주형 막염색", "HER2 양성 (냉허혈 ≤1시간, 고정 6–72시간 준수)"]
        ]
      }
    ],
    differentials: [
      {
        a: "일반형 관증식증 (UDH)",
        b: "ADH · 저등급 DCIS",
        points: [
          "UDH: 이질적 세포 집단, 흐르는 듯한(streaming) 배열, 가장자리의 불규칙한 틈(fenestration)",
          "ADH/DCIS: 단조로운 둥근 세포, 곧은 세포 다리(rigid bridges), 둥글고 반듯한 체상 공간",
          "ADH vs 저등급 DCIS: 범위 기준 — ≤2개 유관 또는 ≤2 mm이면 ADH, 초과하면 저등급 DCIS"
        ],
        ancillary: "CK5/6 (UDH 모자이크 양성, ADH/DCIS 음성), ER (UDH 이질적, ADH/DCIS 강하고 균일)"
      },
      {
        a: "경화성 선증 · 방사상 반흔",
        b: "관상암 (Tubular carcinoma)",
        points: [
          "양성 모방 병변: 저배율에서 소엽 중심 배열 유지, 유관 주위 근상피세포층 보존",
          "관상암: 각진 눈물방울 모양 선관, 정단 돌출(apical snout), 탈섬유화 간질, 근상피세포 완전 소실"
        ],
        ancillary: "근상피 표지자 최소 2종 병용 (p63, SMMHC, calponin, CK5/6)"
      },
      {
        a: "소엽성 병변 (LCIS / ILC)",
        b: "관성 병변 (DCIS / IDC)",
        points: [
          "소엽성: 결합력 소실, 세포질 내 점액 공포, 한 줄 배열(single file) 또는 표적 배열",
          "충실성 저등급 DCIS와 LCIS는 H&E만으로 구분이 어려울 수 있음"
        ],
        ancillary: "E-cadherin (소엽성 소실, 관성 막양성), p120 catenin (소엽성 세포질 염색)"
      },
      {
        a: "섬유선종 (Fibroadenoma)",
        b: "엽상종양 (Phyllodes tumor)",
        points: [
          "엽상종양: 간질 세포 밀도 증가, 잎 모양(leaf-like) 구조, 상피하 간질 응축, 간질 유사분열 및 과증식",
          "침생검에서 확정 곤란 시 '세포성 섬유상피 병변, 엽상종양 배제 불가(B3)'로 보고"
        ],
        ancillary: "형태학적 종합 평가 (필요 시 Ki-67·CD34 보조)"
      },
      {
        a: "관내 유두종 (Intraductal papilloma)",
        b: "유두상 DCIS · 피막 유두암",
        points: [
          "유두종: 섬유혈관 줄기(fibrovascular core)와 유관 주변 모두에 근상피세포층 존재",
          "유두상 암: 줄기 내 근상피세포 소실, 단조로운 세포 증식"
        ],
        ancillary: "p63, SMMHC, CK5/6, ER"
      }
    ],
    pitfalls: [
      { level: "high", text: "영상-병리 불일치(예: BI-RADS 4C/5 병변에서 B1/B2 결과)를 절대 간과하지 말고, 불일치 소견과 재생검·절제 권고를 보고서에 명시합니다." },
      { level: "high", text: "일부 고등급 DCIS에서는 근상피 표지자 발현이 약해질 수 있으므로 단일 표지자(예: p63 단독)만 보고 침윤을 단정하지 않고 최소 2종 이상의 근상피 표지자를 확인합니다." },
      { level: "medium", text: "미세석회 표적 생검에서 H&E상 석회가 안 보이면 옥살산칼슘(편광 현미경 확인) 여부를 살피고 추가 절편 및 검체 X선 대조를 요청합니다." },
      { level: "medium", text: "광범위한 고등급 DCIS 주변의 미세침윤(microinvasion, ≤1 mm)을 놓치지 않도록 주변 간질을 고배율로 면밀히 검토합니다." },
      { level: "info", text: "호르몬 수용체 및 HER2 검사 정확도를 위해 냉허혈 시간 ≤1시간, 10% 중성 포르말린 6–72시간 고정 원칙을 철저히 관리합니다." }
    ],
    slides: [
      {
        id: "br-01", code: "B2", title: "Breast Fibroadenoma",
        stain: "H&E", magnification: "100×", pattern: "gland",
        caption: "Circumscribed biphasic fibroepithelial lesion with compressed intracanalicular ducts and bland hypocellular stroma",
        findings: ["Intact dual epithelial-myoepithelial layer", "Hypocellular bland fibrous stroma", "No stromal overgrowth or atypia"],
        sourceCredit: "Pathology Atlas Canada",
        atlasUrl: "https://www.pathologyoutlines.com/topic/breastfibroadenoma.html", src: "slides/br-01.jpg", wsi: ""
      },
      {
        id: "br-07", code: "B2", title: "Fibrocystic Disease",
        stain: "H&E", magnification: "100×", pattern: "gland",
        caption: "Benign spectrum of cystically dilated ducts, apocrine metaplasia, adenosis, and stromal fibrosis",
        findings: ["Cystic duct dilatation & stromal fibrosis", "Apocrine metaplasia with eosinophilic cytoplasm", "Preserved benign bilayer architecture"],
        sourceCredit: "KH Medi Check Curated Reference Slide",
        atlasUrl: "https://www.pathologyoutlines.com/topic/breastfibrocystic.html", src: "slides/br-07.jpg", wsi: ""
      },
      {
        id: "br-08", code: "B2", title: "Sclerosing Adenosis",
        stain: "H&E", magnification: "100×", pattern: "gland",
        caption: "Lobulocentric proliferation of compressed tubules and myoepithelial cells within dense sclerotic stroma",
        findings: ["Lobulocentric architecture at low power", "Retained myoepithelial layer (p63+, SMMHC+)", "Key mimic of invasive tubular carcinoma"],
        sourceCredit: "KH Medi Check Curated Reference Slide",
        atlasUrl: "https://www.pathologyoutlines.com/topic/breastsclerosingadenosis.html", src: "slides/br-08.jpg", wsi: ""
      },
      {
        id: "br-02", code: "B2", title: "Usual Ductal Hyperplasia (UDH)",
        stain: "H&E · CK5/6", magnification: "200×", pattern: "gland",
        caption: "Heterogeneous streaming epithelial proliferation with irregular slit-like peripheral fenestrations",
        findings: ["Streaming heterogeneous cell population", "Irregular slit-like peripheral spaces", "Mosaic CK5/6 positivity"],
        sourceCredit: "Wikimedia Commons / Libre Pathology",
        atlasUrl: "https://www.pathologyoutlines.com/topic/breastudh.html", src: "slides/br-02.jpg", wsi: ""
      },
      {
        id: "br-10", code: "B3", title: "Intraductal Papilloma",
        stain: "H&E", magnification: "100×", pattern: "papilla",
        caption: "Arborizing fibrovascular cores lined by dual luminal epithelial and continuous myoepithelial cell layers",
        findings: ["True branching fibrovascular cores", "Continuous myoepithelial layer along cores", "Confirm with p63, SMMHC, CK5/6"],
        sourceCredit: "KH Medi Check Curated Reference Slide",
        atlasUrl: "https://www.pathologyoutlines.com/topic/breastintraductalpapilloma.html", src: "slides/br-10.jpg", wsi: ""
      },
      {
        id: "br-09", code: "B3", title: "Phyllodes Tumor",
        stain: "H&E", magnification: "100×", pattern: "gland",
        caption: "Biphasic fibroepithelial neoplasm featuring leaf-like stromal fronds, increased stromal cellularity, and subepithelial condensation",
        findings: ["Prominent leaf-like (phyllodes) fronds", "Increased stromal cellularity & condensation", "Grade as benign, borderline, or malignant"],
        sourceCredit: "KH Medi Check Curated Reference Slide",
        atlasUrl: "https://www.pathologyoutlines.com/topic/breastphyllodesgeneral.html", src: "slides/br-09.jpg", wsi: ""
      },
      {
        id: "br-11", code: "B3", title: "Atypical Lobular Hyperplasia (ALH)",
        stain: "H&E", magnification: "200×", pattern: "lobular",
        caption: "Discohesive uniform monomorphic cells filling and mildly expanding <50% of acini within a lobular unit",
        findings: ["Monomorphic discohesive round cells", "Involves <50% of acini in TDLU", "E-cadherin negative / cytoplasmic p120"],
        sourceCredit: "KH Medi Check Curated Reference Slide",
        atlasUrl: "https://www.pathologyoutlines.com/topic/breastlobularneoplasia.html", src: "slides/br-11.jpg", wsi: ""
      },
      {
        id: "br-03", code: "B3", title: "Atypical Ductal Hyperplasia (ADH)",
        stain: "H&E", magnification: "200×", pattern: "dysplasia",
        caption: "Monotonous uniform proliferation forming partial cribriform arches limited to ≤2 duct spaces or ≤2 mm",
        findings: ["Monotonous evenly spaced round nuclei", "Rigid cellular bridges & punched-out spaces", "Size threshold ≤2 mm / ≤2 ducts"],
        sourceCredit: "KH Medi Check Curated Reference Slide",
        atlasUrl: "https://www.pathologyoutlines.com/topic/breastadh.html", src: "slides/br-03.jpg", wsi: ""
      },
      {
        id: "br-04", code: "B5a", title: "Ductal Carcinoma in Situ (DCIS)",
        stain: "H&E", magnification: "200×", pattern: "dysplasia",
        caption: "Expanded ducts filled by monotonous to pleomorphic neoplastic cells with central comedonecrosis and intact myoepithelial rim",
        findings: ["Intraductal solid/cribriform proliferation", "Central comedonecrosis & microcalcification", "Intact outer myoepithelial layer"],
        sourceCredit: "KH Medi Check Curated Reference Slide",
        atlasUrl: "https://www.pathologyoutlines.com/topic/breastmalignantdcis.html", src: "slides/br-04.jpg", wsi: ""
      },
      {
        id: "br-12", code: "B3/B5a", title: "Lobular Carcinoma in Situ (LCIS)",
        stain: "H&E", magnification: "200×", pattern: "lobular",
        caption: "Discohesive monotonous lobular cells filling and markedly distending >50% of acini in a terminal duct lobular unit",
        findings: ["Distension of >50% of acini in TDLU", "Intracytoplasmic mucin vacuoles & loss of cohesion", "E-cadherin negative (distinguish pleomorphic LCIS)"],
        sourceCredit: "KH Medi Check Curated Reference Slide",
        atlasUrl: "https://www.pathologyoutlines.com/topic/breastmalignantlcis.html", src: "slides/br-12.jpg", wsi: ""
      },
      {
        id: "br-05", code: "B5b", title: "Invasive Ductal Carcinoma",
        stain: "H&E · ER/HER2", magnification: "200×", pattern: "dysplasia",
        caption: "Irregular angulated malignant tubules, nests, and cords infiltrating desmoplastic stroma without myoepithelial cells",
        findings: ["Complete loss of myoepithelial cells", "Desmoplastic infiltrative stroma", "Nottingham grade & ER/PR/HER2 required"],
        sourceCredit: "KH Medi Check Curated Reference Slide",
        atlasUrl: "https://www.pathologyoutlines.com/topic/breastmalignantductalNOS.html", src: "slides/br-05.jpg", wsi: ""
      },
      {
        id: "br-06", code: "B5b", title: "Invasive Lobular Carcinoma (ILC)",
        stain: "H&E · E-cadherin", magnification: "200×", pattern: "lobular",
        caption: "Discohesive uniform tumor cells infiltrating stroma in classic single-file linear cords (E-cadherin negative)",
        findings: ["Single-file linear infiltration", "Targetoid periductal growth", "E-cadherin loss / cytoplasmic p120"],
        sourceCredit: "Pathology Atlas Canada",
        atlasUrl: "https://www.pathologyoutlines.com/topic/breastmalignantlobularclassic.html", src: "slides/br-06.jpg", wsi: ""
      },
      {
        id: "br-13", code: "B5", title: "Papillary Carcinoma",
        stain: "H&E", magnification: "100×", pattern: "papilla",
        caption: "Circumscribed or infiltrative papillary neoplasm composed of fibrovascular cores devoid of myoepithelial cells",
        findings: ["Absent myoepithelial cells along papillae", "Monotonous cribriform/solid epithelial growth", "Evaluate fibrous capsule for invasion"],
        sourceCredit: "KH Medi Check Curated Reference Slide",
        atlasUrl: "https://www.pathologyoutlines.com/topic/breastmalignantencapsulatedpapillary.html", src: "slides/br-13.jpg", wsi: ""
      }
    ],
    links: [
      { label: "WHO Breast Tumours (IARC)", url: "https://tumourclassification.iarc.who.int/welcome/" },
      { label: "PathologyOutlines — Breast Malignant", url: "https://www.pathologyoutlines.com/breastmalignant.html" },
      { label: "Libre Pathology — Breast", url: "https://librepathology.org/wiki/Special:Search?search=breast+pathology" },
      { label: "Pathology Atlas Canada — Breast", url: "https://www.pathologyatlas.ca/galleries/" }
    ],
    refs: [
      "WHO Classification of Tumours Editorial Board. Breast Tumours, 5th ed. IARC; 2019.",
      "Allison KH, et al. Estrogen and progesterone receptor testing in breast cancer: ASCO/CAP guideline update. J Clin Oncol. 2020;38:1346–1366.",
      "Wolff AC, et al. HER2 testing in breast cancer: ASCO–CAP guideline update. J Clin Oncol. 2023;41:3867–3872.",
      "Ellis IO, et al. Guidelines for non-operative diagnostic procedures and reporting in breast cancer screening. RCPath; 2016."
    ]
  },

  /* ═══════════════════════════════════════════════════════════════
     4. 갑상선 침생검 (THYROID CORE NEEDLE BIOPSY)
  ═══════════════════════════════════════════════════════════════ */
  {
    id: "thyroid-histo",
    group: "histo",
    groupLabel: "조직병리 생검",
    ko: "갑상선 침생검",
    en: "Thyroid Biopsy (CNB)",
    specimen: "중심바늘생검(CNB)",
    icon: "thyroid",
    standardShort: "WHO 5th ed. (2022) · 국내 CNB 6범주",
    system: "WHO Classification of Tumours: Endocrine & Neuroendocrine (5th ed., 2022) · 대한갑상선학회·대한병리학회 CNB 6범주 보고체계",
    summary: "갑상선 침생검(CNB)은 6범주(I–VI) 표준 체계로 보고하며, 여포성 종양의 피막·혈관 침윤 여부나 NIFTP 확진은 절제 검체에서만 가능하다는 생검의 한계를 명확히 인지해야 합니다.",
    categories: [
      {
        code: "I",
        en: "Nondiagnostic / Unsatisfactory",
        ko: "진단 불가",
        management: "초음파 유도 재검사 고려",
        criteria: [
          "결절 조직이 채취되지 않았거나 여포세포가 거의 없는 경우",
          "정상 갑상선 실질, 골격근, 혈액 응고물·섬유 연부조직만 포함된 경우"
        ]
      },
      {
        code: "II",
        en: "Benign",
        ko: "양성",
        management: "임상·초음파 정기 추적",
        criteria: [
          "갑상선 여포 결절성 질환(thyroid follicular nodular disease, 구 adenomatoid/colloid nodule)",
          "만성 림프구성(하시모토) 갑상선염, 아급성(육아종성) 갑상선염 등"
        ]
      },
      {
        code: "III",
        en: "Indeterminate lesion (IIIa / IIIb)",
        ko: "불확정 병변",
        management: "반복 검사, 분자검사 또는 추적 관찰",
        criteria: [
          "IIIa (핵 이형 동반 불확정 여포 병변): 국소적·불완전한 PTC형 핵 변화가 있으나 확진에 부족",
          "IIIb (구조 이형 동반 불확정 여포 병변): 미세여포·호산성 증식이 보이나 피막이 확인되지 않아 IV범주 기준 미달"
        ]
      },
      {
        code: "IV",
        en: "Follicular neoplasm (IVa–IVd)",
        ko: "여포 종양",
        management: "진단적 엽절제 또는 분자검사 고려",
        criteria: [
          "섬유성 피막으로 경계 지어진 균일한 미세여포 또는 충실성/섬주형 여포 증식",
          "호산성(oncocytic, 구 Hürthle cell) 여포 종양 및 핵 이형 동반(NIFTP/FVPTC 가능) 하위 구분 명시",
          "피막·혈관 침윤 평가는 절제 검체에서만 가능"
        ]
      },
      {
        code: "V",
        en: "Suspicious for malignancy",
        ko: "악성 의심",
        management: "수술적 절제 또는 보조 염색·분자검사",
        criteria: [
          "PTC형 핵 소견이 국소적이거나 검체 소량으로 확진이 어려운 경우",
          "수질암(MTC), 림프종, 전이암 등이 강하게 의심되나 면역염색 전 또는 양이 부족한 경우"
        ]
      },
      {
        code: "VI",
        en: "Malignant",
        ko: "악성",
        management: "수술 및 표준 갑상선암 치료",
        criteria: [
          "유두암(PTC): 유두 구조, 사종체, 핵 점수 2–3점(크기·모양 / 핵막 불규칙·핵구·봉입체 / 맑은 염색질)",
          "수질암(MTC): 방추·형질세포양 세포, 소금후추 염색질, 아밀로이드 — calcitonin·CEA·chromogranin 양성",
          "고등급 여포세포 유래 암(DHGTC/PDTC), 미분화암(ATC), 림프종, 전이암"
        ]
      },
      {
        code: "WHO 2022",
        en: "WHO 5th ed. Key Updates",
        ko: "WHO 5판(2022) 핵심 개정 용어",
        management: "표준 최신 명명법 준수",
        criteria: [
          "NIFTP: 피막 명확·침윤 없음·여포 구조(진성 유두 <1%, 사종체 없음)·핵 점수 2–3 — 절제 검체 전체 피막 평가 필수(CNB 진단 불가)",
          "'Oncocytic carcinoma/adenoma' 사용 (구 Hürthle cell 폐지), 'Thyroid follicular nodular disease' 도입",
          "'High-grade follicular-derived thyroid carcinoma' 신설 (DHGTC + PDTC), 'Cribriform-morular thyroid carcinoma' 독립 종양 분리"
        ]
      }
    ],
    differentials: [
      {
        a: "하시모토 갑상선염의 반응성 핵 변화",
        b: "유두암 (PTC)",
        points: [
          "하시모토: 미만성 림프구·형질세포 배경 속 국소적이고 불완전한 핵 맑아짐·핵구",
          "PTC: 뚜렷한 종괴/결절 내에서 핵 확대·중첩·핵구·핵내 봉입체가 일관되게 출현"
        ],
        ancillary: "BRAF V600E (VE1), HBME-1, galectin-3, CK19 패널"
      },
      {
        a: "여포 결절성 질환 (Category II)",
        b: "여포 종양 (Category IV)",
        points: [
          "결절성 질환: 다양한 크기의 대·중여포와 풍부한 콜로이드, 명확한 섬유성 피막 결여",
          "여포 종양: 균일한 미세여포·섬주 증식이 섬유성 피막으로 주변 정상 실질과 구분됨"
        ],
        ancillary: "피막 경계부(lesion-capsule-normal interface) 채취 여부 확인"
      },
      {
        a: "유리질 섬주 종양 (HTT)",
        b: "PTC · 수질암 (MTC)",
        points: [
          "HTT: 섬주 배열, 풍부한 유리질 간질, 풍부한 핵구·핵내 봉입체가 PTC와 매우 유사"
        ],
        ancillary: "Ki-67 (MIB-1) 세포막 염색(실온 반응 시 특이적), calcitonin 음성, PAX8-GLIS3 재배열"
      },
      {
        a: "부갑상선 선종/조직",
        b: "갑상선 여포 병변",
        points: [
          "부갑상선: 투명·주세포의 밀집 소엽 구조, 풍부한 모세혈관망, 콜로이드 없음"
        ],
        ancillary: "PTH (+), GATA3 (+), TTF-1 (−), Thyroglobulin (−)"
      },
      {
        a: "전이성 투명세포 신세포암",
        b: "투명세포 변화 여포 종양",
        points: [
          "두 병변 모두 PAX8 양성이므로 PAX8 단독으로 감별 불가"
        ],
        ancillary: "Thyroglobulin (+ 갑상선), TTF-1 (+ 갑상선), CAIX / CD10 (+ 신세포암)"
      }
    ],
    pitfalls: [
      { level: "high", text: "포르말린 고정 지연이나 건조 아티팩트로 생긴 인공적인 '맑은 핵(nuclear clearing)'을 PTC 핵 소견으로 과해석하지 않도록 주의합니다." },
      { level: "high", text: "피막·혈관 침윤은 침생검으로 배제하거나 확진할 수 없으므로 여포성 종양을 여포암이나 NIFTP로 단정하지 않고 Category IV로 보고합니다." },
      { level: "medium", text: "이전 FNA 천자 부위의 반응성 변화(출혈, 육아조직, 섬유화, 반응성 핵 이형 — WHAFFT 변화)를 악성으로 오진하지 않도록 시술 이력을 확인합니다." },
      { level: "medium", text: "갑상선 외 조직(부갑상선, 림프절, 흉선 잔유물)이 채취될 수 있으므로 위치와 면역염색으로 원발 조직을 확인합니다." },
      { level: "info", text: "이전 FNA 세포검사 결과 및 초음파 K-TIRADS 점수와 반드시 대조하여 불일치 시 보고서에 주석을 남깁니다." }
    ],
    slides: [
      {
        id: "th-01", code: "II", title: "Thyroid Follicular Nodular Disease",
        stain: "H&E", magnification: "100×", pattern: "follicle",
        caption: "Variably sized macro- and normofollicles lined by flattened epithelium with abundant colloid and no true capsule",
        findings: ["Variably sized colloid-filled follicles", "Absence of complete fibrous capsule", "No PTC-type nuclear features"],
        sourceCredit: "Pathology Atlas Canada",
        atlasUrl: "https://www.pathologyoutlines.com/topic/thyroidnodular.html", src: "slides/th-01.jpg", wsi: ""
      },
      {
        id: "th-02", code: "II", title: "Chronic Lymphocytic (Hashimoto) Thyroiditis",
        stain: "H&E", magnification: "100×", pattern: "follicle",
        caption: "Dense lymphoplasmacytic infiltrate with lymphoid follicles and prominent oncocytic (Hürthle cell) metaplasia",
        findings: ["Lymphoid follicles & germinal centers", "Oncocytic (Hürthle) follicular metaplasia", "Beware focal reactive nuclear clearing"],
        sourceCredit: "Pathology Atlas Canada",
        atlasUrl: "https://www.pathologyoutlines.com/topic/thyroidhashimoto.html", src: "slides/th-02.jpg", wsi: ""
      },
      {
        id: "th-03", code: "IV", title: "Thyroid Follicular Neoplasm (Follicular Adenoma)",
        stain: "H&E", magnification: "100×", pattern: "follicle",
        caption: "Well-demarcated microfollicular proliferation separated from adjacent normal thyroid by a distinct fibrous capsule",
        findings: ["Distinct fibrous capsule interface", "Uniform microfollicular architecture", "Invasion requires full surgical resection"],
        sourceCredit: "Pathology Atlas Canada",
        atlasUrl: "https://www.pathologyoutlines.com/topic/thyroidfollicularadenoma.html", src: "slides/th-03.jpg", wsi: ""
      },
      {
        id: "th-04", code: "VI", title: "Papillary Thyroid Carcinoma (Classic Subtype)",
        stain: "H&E", magnification: "200×", pattern: "papilla",
        caption: "True branching papillae lined by enlarged overlapping optically clear nuclei with nuclear grooves and pseudoinclusions",
        findings: ["Nuclear score 3/3 (clear, grooved, oval)", "Intranuclear cytoplasmic pseudoinclusions", "True fibrovascular papillae"],
        sourceCredit: "KH Medi Check Curated Reference Slide",
        atlasUrl: "https://www.pathologyoutlines.com/topic/thyroidpapillary.html", src: "slides/th-04.jpg", wsi: ""
      },
      {
        id: "th-05", code: "VI", title: "Medullary Thyroid Carcinoma (MTC)",
        stain: "H&E · Calcitonin", magnification: "200×", pattern: "signet",
        caption: "Nests of plasmacytoid and spindled neuroendocrine cells with salt-and-pepper chromatin embedded in amyloid",
        findings: ["Stippled salt-and-pepper chromatin", "Extracellular amorphous amyloid stroma", "Calcitonin+, CEA+, TTF-1+, TG−"],
        sourceCredit: "Pathology Atlas Canada",
        atlasUrl: "https://www.pathologyoutlines.com/topic/thyroidmedullary.html", src: "slides/th-05.jpg", wsi: ""
      }
    ],
    links: [
      { label: "WHO Endocrine Tumours (IARC)", url: "https://tumourclassification.iarc.who.int/welcome/" },
      { label: "PathologyOutlines — Thyroid", url: "https://www.pathologyoutlines.com/thyroid.html" },
      { label: "Libre Pathology — Thyroid Gland", url: "https://librepathology.org/wiki/Special:Search?search=thyroid+gland" }
    ],
    refs: [
      "WHO Classification of Tumours Editorial Board. Endocrine and Neuroendocrine Tumours, 5th ed. IARC; 2022.",
      "Baloch ZW, et al. Overview of the 2022 WHO classification of thyroid neoplasms. Endocr Pathol. 2022;33:27–63.",
      "Jung CK, et al. Pathology reporting of thyroid core needle biopsy: a proposal of the Korean Endocrine Pathology Thyroid Core Needle Biopsy Study Group. J Pathol Transl Med. 2015;49:288–299."
    ]
  },

  /* ═══════════════════════════════════════════════════════════════
     5. 자궁경부 세포병리 (CERVICAL CYTOLOGY — BETHESDA 2014)
  ═══════════════════════════════════════════════════════════════ */
  {
    id: "cervix",
    group: "cyto",
    groupLabel: "세포병리",
    ko: "자궁경부 세포",
    en: "Cervical Cytology",
    specimen: "Pap 도말 · 액상세포검사(LBC)",
    icon: "cervix",
    standardShort: "The Bethesda System 2014 (3rd ed.)",
    system: "The Bethesda System for Reporting Cervical Cytology (3rd ed., 2014)",
    summary: "검체 적정성(세포 수·변형대 성분·가림 정도)을 먼저 평가한 뒤, 비신생물 소견과 편평상피·선상피 세포 이상을 Bethesda 2014 표준 용어로 보고합니다.",
    categories: [
      {
        code: "적정성",
        en: "Specimen Adequacy",
        ko: "검체 적정성 평가",
        management: "부적정 시 사유 명시 및 재검 권고 (비정상 세포 있으면 무조건 적정)",
        criteria: [
          "적정 편평세포 수: LBC 최소 ≥5,000개 (위축·자궁절제 후 질원개·치료 후 검체는 ≥2,000개 허용), 고식적 도말 약 8,000–12,000개",
          "LBC 추정 기준: ThinPrep 50 cells/10× (100시야) · SurePath 118 cells/10× (42시야)",
          "변형대(TZ) 성분: 보존 양호한 자궁경관세포 또는 편평화생세포 ≥10개 (유무만 보고, 없어도 부적정 사유 아님)",
          "혈액·염증·건조 등으로 편평세포의 75% 이상이 가려지면 부적정(unsatisfactory)"
        ]
      },
      {
        code: "NILM",
        en: "Negative for intraepithelial lesion or malignancy",
        ko: "상피내 병변 및 악성 음성",
        management: "정기 선별검사 (미생물·반응성 변화 선택적 보고)",
        criteria: [
          "미생물: Trichomonas vaginalis, Candida spp., 세균성 질염 시사 균총 변화(clue cell), Actinomyces spp.(IUD 25% 연관), HSV·CMV 세포 변화",
          "비신생물 세포 변화: 편평화생, 각화 변화, 난관 화생(tubal metaplasia), 위축, 임신 연관 변화(주상세포·탈락막·영양막세포)",
          "반응성 변화: 염증·복구(repair), 림프구성 자궁경부염(Chlamydia 연관), 방사선, IUD 연관 변화",
          "기타(Other): 45세 이상 여성에서 자궁내막세포 출현 시 명시 (TBS 2014 기준 40세→45세 상향)"
        ]
      },
      {
        code: "ASC-US",
        en: "Atypical squamous cells of undetermined significance",
        ko: "비정형 편평세포, 불확정",
        management: "고위험 HPV 반사검사 또는 추적 세포검사",
        criteria: [
          "정상 중간층 편평세포 핵 면적의 약 2.5–3배 핵 확대, 경미한 N/C 증가",
          "경미한 과염색 및 핵막·염색질 불규칙 — LSIL 확정 기준에는 미달",
          "정도관리 목표: 전체 ASC-US 비율 ~5% 이하, ASC/SIL 비율 3:1 미만 관리"
        ]
      },
      {
        code: "ASC-H",
        en: "Atypical squamous cells, cannot exclude HSIL",
        ko: "비정형 편평세포, HSIL 배제 불가",
        management: "질확대경 검사(colposcopy) 의뢰",
        criteria: [
          "작은 미성숙 화생형 세포에서 HSIL을 의심케 하는 높은 N/C 및 핵 이형 관찰",
          "세포 수가 매우 적거나 형태가 불충분하여 HSIL 확진이 어려운 경우 (단일 세포 또는 소수 밀집 군집)"
        ]
      },
      {
        code: "LSIL",
        en: "Low-grade squamous intraepithelial lesion",
        ko: "저등급 편평상피내 병변 (HPV / CIN 1)",
        management: "가이드라인에 따른 HPV 연계 추적 또는 질확대경",
        criteria: [
          "성숙한 표층·중간층 세포에서 중간층 핵의 ≥3배 핵 확대, 과염색, 이핵/다핵 빈번",
          "코일로사이트(koilocyte): 경계가 칼로 그은 듯 뚜렷한 핵 주위 빈 공간(perinuclear cavity) + 핵 이형 필수 동반"
        ]
      },
      {
        code: "HSIL",
        en: "High-grade squamous intraepithelial lesion",
        ko: "고등급 편평상피내 병변 (CIN 2 / CIN 3)",
        management: "질확대경 검사 및 조직 생검 / 절제 평가",
        criteria: [
          "미성숙(기저·방기저·화생형) 세포, 현저히 높은 N/C 비율, 깊은 핵막 홈·불규칙 윤곽, 과염색",
          "단일 세포, 합포성(syncytial) 군집, 과염색 밀집 군집(HCG) 형태로 출현",
          "침윤 의심 소견(괴사 배경, 뚜렷한 핵소체 등) 동반 시 'with features suspicious for invasion' 부기"
        ]
      },
      {
        code: "SCC",
        en: "Squamous cell carcinoma",
        ko: "편평세포암",
        management: "즉시 부인과 종양 협진 및 조직 확진",
        criteria: [
          "각화형(keratinizing): 올챙이·방추형 세포, 짙은 오렌지색 세포질(orangeophilia), 잉크처럼 진한 불규칙 핵",
          "비각화형(non-keratinizing): 합포성 군집, 거친 덩어리 염색질, 뚜렷한 큰 핵소체",
          "종양성 괴사 배경(tumor diathesis) — LBC에서는 세포 군집 가장자리에 달라붙은(clinging diathesis) 양상"
        ]
      },
      {
        code: "선세포",
        en: "AGC · Endocervical AIS · Adenocarcinoma",
        ko: "선세포 이상 (AGC · 상피내선암 · 선암)",
        management: "질확대경·자궁경관 소파술·자궁내막 평가",
        criteria: [
          "AGC: 자궁경관(endocervical) / 자궁내막(endometrial) / NOS 구분 및 'favor neoplastic' 세분",
          "AIS: 띠 모양 위중층 배열, 가장자리 깃털 모양 돌출(feathering), 로제트, 시가형 과염색 핵, 빈번한 유사분열·세포자멸사",
          "선암(Endocervical / Endometrial / Extrauterine): AIS 소견 + 뚜렷한 핵소체·종양성 괴사 배경"
        ]
      }
    ],
    differentials: [
      {
        a: "위축성 변화 (Atrophy)",
        b: "HSIL",
        points: [
          "위축: 균일한 방기저세포, 매끈한 핵막, 고운 염색질, 자가분해 배경 및 'blue blob'",
          "HSIL: 불규칙한 핵막 홈, 거친 과염색 염색질, 세포 간 크기·모양 불균일"
        ],
        ancillary: "고위험 HPV 검사, p16/Ki-67 이중염색, 국소 에스트로겐 도포 후 재검"
      },
      {
        a: "전형적 복구 (Repair)",
        b: "편평세포암 · 선암",
        points: [
          "복구: 평평한 단층 판(monolayer sheet), 물고기 떼처럼 한 방향 극성 배열, 큰 핵소체이나 매끈한 핵막, 단일 비정형 세포 드묾",
          "암종: 결합력 소실, 다수의 단일 종양세포, 불규칙 핵막, 종양성 괴사 배경"
        ],
        ancillary: "배경 단일 세포 유무 및 염색질 분포 확인"
      },
      {
        a: "난관 화생 (Tubal metaplasia)",
        b: "자궁경관 상피내선암 (AIS)",
        points: [
          "난관 화생: 말단판(terminal bar)과 섬모(cilia) 확인, 고른 염색질, 유사분열 드묾",
          "AIS: 섬모 없음, 깃털 모양 가장자리(feathering), 로제트, 빈번한 유사분열·세포자멸사"
        ],
        ancillary: "p16 (AIS 미만성 강양성), Ki-67 고증식 지수"
      },
      {
        a: "조직구 (Histiocytes)",
        b: "HSIL 단일 세포",
        points: [
          "조직구: 콩팥·강낭콩 모양 핵, 거품성·공포성 세포질, 고운 염색질",
          "HSIL: 진한 과염색, 두꺼운 불규칙 핵막, 치밀한 세포질"
        ],
        ancillary: "형태학적 고배율 대조"
      },
      {
        a: "자궁내막세포 탈락 (Exodus)",
        b: "HSIL 과염색 밀집 군집 (HCG)",
        points: [
          "자궁내막(exodus): 중심 간질세포를 상피가 감싸는 3차원 이중구(double-contoured) 공 모양",
          "HSIL HCG: 핵 극성 소실, 가장자리 세포의 높은 N/C 및 거친 염색질"
        ],
        ancillary: "월경 주기(LMP) 및 연령(>45세) 확인"
      }
    ],
    pitfalls: [
      { level: "high", text: "과염색 밀집 군집(Hyperchromatic Crowded Groups, HCG)을 무심코 양성 자궁내막·위축 군집으로 넘기지 말고 반드시 고배율로 가장자리 세포의 핵 소견을 확인합니다(HSIL·AIS·선암 은닉 흔함)." },
      { level: "high", text: "단일 세포로 흩어진 소수의 작은 HSIL 세포(lit-up / small-cell HSIL)는 위음성의 가장 흔한 원인이므로 전체 시야를 체계적으로 스크리닝합니다." },
      { level: "medium", text: "임신 연관 변화(탈락막세포, 영양막세포, Arias-Stella 반응) 및 방사선·IUD 반응성 변화를 신생물로 과진단하지 않도록 임상 이력을 확인합니다." },
      { level: "medium", text: "액상세포검사(LBC)에서는 배경 괴사(tumor diathesis)가 깨끗이 씻겨 나가고 세포 가장자리에 달라붙는 'clinging diathesis'로 보이므로 주의 깊게 살핍니다." },
      { level: "info", text: "검사실 정도관리 지표(ASC/SIL <3:1, ASC-US ≤5%, 부적정률 모니터링)와 HPV 검사·과거 병력을 함께 대조하여 진단 일관성을 유지합니다." }
    ],
    slides: [
      {
        id: "cx-01", code: "NILM", title: "NILM — Normal Squamous Epithelial Cells",
        stain: "Pap (LBC)", magnification: "200×", pattern: "squamous",
        caption: "Mature superficial and intermediate squamous cells with abundant polygonal cytoplasm and uniform reference nuclei",
        findings: ["Reference intermediate nucleus (~35 µm²)", "Smooth nuclear contours & fine chromatin", "No epithelial abnormality"],
        sourceCredit: "Wikimedia Commons / Libre Pathology",
        atlasUrl: "https://bethesda.soc.wisc.edu/index.htm", src: "slides/cx-01.jpg", wsi: ""
      },
      {
        id: "cx-02", code: "ASC-US", title: "ASC-US (Atypical Squamous Cells of Undetermined Significance)",
        stain: "Pap (LBC)", magnification: "400×", pattern: "squamous",
        caption: "Mature squamous cells with 2.5–3× nuclear enlargement and mild hyperchromasia falling short of definitive LSIL",
        findings: ["2.5–3× intermediate nuclear area", "Minimal hyperchromasia & contour irregularity", "Reflex hrHPV testing recommended"],
        sourceCredit: "KH Medi Check Curated Reference Slide",
        atlasUrl: "https://bethesda.soc.wisc.edu/index.htm", src: "slides/cx-02.jpg", wsi: ""
      },
      {
        id: "cx-07", code: "ASC-H", title: "ASC-H (Atypical Squamous Cells, Cannot Exclude HSIL)",
        stain: "Pap (LBC)", magnification: "400×", pattern: "highnc",
        caption: "Small immature metaplastic-type squamous cells with elevated N/C ratio and nuclear hyperchromasia concerning for HSIL",
        findings: ["Immature parabasal/metaplastic cells", "High N/C ratio & irregular nuclear membranes", "Colposcopy recommended"],
        sourceCredit: "KH Medi Check Curated Reference Slide",
        atlasUrl: "https://bethesda.soc.wisc.edu/index.htm", src: "slides/cx-07.jpg", wsi: ""
      },
      {
        id: "cx-03", code: "LSIL", title: "LSIL — Koilocytosis",
        stain: "Pap (LBC)", magnification: "400×", pattern: "squamous",
        caption: "Superficial/intermediate squamous cells showing sharply defined perinuclear cavitation, ≥3× nuclear enlargement, and binucleation",
        findings: ["Sharply demarcated perinuclear halo", "Nuclear enlargement ≥3× intermediate nucleus", "Hyperchromasia & binucleation"],
        sourceCredit: "Wikimedia Commons / Libre Pathology",
        atlasUrl: "https://bethesda.soc.wisc.edu/index.htm", src: "slides/cx-03.jpg", wsi: ""
      },
      {
        id: "cx-04", code: "HSIL", title: "HSIL (High-Grade Squamous Intraepithelial Lesion)",
        stain: "Pap (LBC)", magnification: "400×", pattern: "highnc",
        caption: "Immature parabasal-type squamous cells with markedly elevated N/C ratio, hyperchromasia, and irregular nuclear membranes",
        findings: ["Markedly increased N/C ratio", "Irregular nuclear grooves & indentations", "Coarse hyperchromatic chromatin"],
        sourceCredit: "KH Medi Check Curated Reference Slide",
        atlasUrl: "https://bethesda.soc.wisc.edu/index.htm", src: "slides/cx-04.jpg", wsi: ""
      },
      {
        id: "cx-05", code: "SCC", title: "Keratinizing Squamous Cell Carcinoma",
        stain: "Pap (LBC)", magnification: "400×", pattern: "highnc",
        caption: "Pleomorphic tadpole/spindle cells with dense orangeophilic cytoplasm, India-ink nuclei, and tumor diathesis",
        findings: ["Dense orangeophilic aberrant keratinization", "Bizarre tadpole/caudate cell shapes", "Necrotic tumor diathesis background"],
        sourceCredit: "Pathology Atlas Canada",
        atlasUrl: "https://screening.iarc.fr/atlascyto.php", src: "slides/cx-05.jpg", wsi: ""
      },
      {
        id: "cx-08", code: "AGC", title: "Atypical Endocervical Cells",
        stain: "Pap (LBC)", magnification: "400×", pattern: "gland",
        caption: "Crowded endocervical cell sheets showing nuclear enlargement (3–5×), mild overlap, and loss of honeycomb polarity",
        findings: ["Nuclear crowding & overlapping", "3–5× nuclear enlargement with nucleoli", "Exceeds reactive change but falls short of AIS"],
        sourceCredit: "KH Medi Check Curated Reference Slide",
        atlasUrl: "https://bethesda.soc.wisc.edu/index.htm", src: "slides/cx-08.jpg", wsi: ""
      },
      {
        id: "cx-06", code: "AIS", title: "Endocervical Adenocarcinoma in Situ (AIS)",
        stain: "Pap (LBC)", magnification: "400×", pattern: "gland",
        caption: "Crowded pseudostratified strips and rosettes of elongated hyperchromatic glandular nuclei with peripheral feathering",
        findings: ["Peripheral nuclear feathering", "Pseudostratified strips & rosette formation", "Mitotic figures & apoptotic debris"],
        sourceCredit: "Wikimedia Commons / Libre Pathology",
        atlasUrl: "https://bethesda.soc.wisc.edu/index.htm", src: "slides/cx-06.jpg", wsi: ""
      },
      {
        id: "cx-09", code: "ADC", title: "Endocervical Adenocarcinoma",
        stain: "Pap (LBC)", magnification: "400×", pattern: "gland",
        caption: "Three-dimensional crowded columnar clusters with macronucleoli, parachromatin clearing, nuclear pleomorphism, and diathesis",
        findings: ["Prominent macronucleoli & chromatin clearing", "Disorganized 3D glandular clusters", "Necrotic tumor diathesis"],
        sourceCredit: "KH Medi Check Curated Reference Slide",
        atlasUrl: "https://bethesda.soc.wisc.edu/index.htm", src: "slides/cx-09.jpg", wsi: ""
      },
      {
        id: "cx-10", code: "ADC", title: "Endometrial Adenocarcinoma",
        stain: "Pap (LBC)", magnification: "400×", pattern: "gland",
        caption: "Tight 3D balls of small-to-medium glandular cells with scant vacuolated cytoplasm, eccentric nuclei, and watery diathesis",
        findings: ["3D clusters with intracytoplasmic neutrophils", "Finely vacuolated cytoplasm & nucleoli", "Watery necrotic diathesis"],
        sourceCredit: "KH Medi Check Curated Reference Slide",
        atlasUrl: "https://bethesda.soc.wisc.edu/index.htm", src: "slides/cx-10.jpg", wsi: ""
      }
    ],
    links: [
      { label: "The Bethesda System Web Atlas", url: "https://bethesda.soc.wisc.edu/index.htm" },
      { label: "IARC Cervical Cytology Atlas", url: "https://screening.iarc.fr/atlascyto.php" },
      { label: "Papanicolaou Society Atlas", url: "https://www.papsociety.org/atlas/" },
      { label: "Eurocytology — Cervical", url: "https://www.eurocytology.eu/course/cervical-cytology-2/" },
      { label: "대한세포병리학회 (KSC)", url: "https://www.cytopathol.or.kr/main_critical.asp" }
    ],
    refs: [
      "Nayar R, Wilbur DC, eds. The Bethesda System for Reporting Cervical Cytology, 3rd ed. Springer; 2015.",
      "Pangarkar MA. The Bethesda System for reporting cervical cytology. CytoJournal. 2022;19:28."
    ]
  },

  /* ═══════════════════════════════════════════════════════════════
     6. 갑상선 세포병리 (THYROID FNA — BETHESDA 2023)
  ═══════════════════════════════════════════════════════════════ */
  {
    id: "thyroid-cyto",
    group: "cyto",
    groupLabel: "세포병리",
    ko: "갑상선 세포",
    en: "Thyroid FNA Cytology",
    specimen: "세침흡인 세포검사(FNA)",
    icon: "thyroidFna",
    standardShort: "TBSRTC 2023 (3rd ed.)",
    system: "The Bethesda System for Reporting Thyroid Cytopathology (3rd ed., 2023 · Ali & VanderLaan)",
    summary: "2023 Bethesda 3판은 6개 범주마다 단일 공식 명칭만 채택하고(unsatisfactory·FLUS·SFN 폐지), 성인·소아별 평균 악성 위험도(ROM) 및 NIFTP 제외 ROM, AUS 2분류를 표준화했습니다.",
    categories: [
      {
        code: "I",
        en: "Nondiagnostic",
        ko: "진단 불가",
        risk: "성인 ROM 13% (5–20%) · 소아 14%",
        management: "초음파 유도 재흡인(Repeat FNA)",
        criteria: [
          "적정 기준: 보존 양호한 여포세포 ≥10개 군집이 최소 6개 이상",
          "예외(적정으로 인정): 비정형 세포 동반 고형 결절, 풍부한 콜로이드(콜로이드 결절), 다수의 림프구(림프구성 갑상선염)",
          "낭종액만 채취된 경우(대식세포 유무 무관) 포함 — 'unsatisfactory' 동의어 폐지, 단일 명칭 'Nondiagnostic' 사용"
        ]
      },
      {
        code: "II",
        en: "Benign",
        ko: "양성",
        risk: "성인 ROM 4% (2–7%, 장기추적 1–2%) · 소아 6%",
        management: "임상 및 초음파 정기 추적",
        criteria: [
          "여포 결절성 질환(follicular nodular disease): 풍부한 콜로이드와 평평한 벌집 모양 대여포 판",
          "만성 림프구성(하시모토) 갑상선염, 아급성 육아종성 갑상선염 포함",
          "WHO 2022에 맞춰 'follicular nodular disease' 표준 명칭 권장"
        ]
      },
      {
        code: "III",
        en: "Atypia of undetermined significance (AUS)",
        ko: "비정형 (AUS)",
        risk: "성인 ROM 22% (13–30%) · 소아 28%",
        management: "재흡인, 분자검사, 진단적 엽절제 또는 추적",
        criteria: [
          "기존 FLUS 명칭 폐지 → 단일 명칭 'AUS' 사용",
          "2가지 하위 범주로 단순화: AUS-nuclear atypia (핵 이형, ROM 더 높음) vs AUS-other (구조·호산성·림프구 등)",
          "NIFTP 제외 시 성인 추정 ROM 16% (평균 6.4% 감소)"
        ]
      },
      {
        code: "IV",
        en: "Follicular neoplasm",
        ko: "여포 종양",
        risk: "성인 ROM 30% (23–34%) · 소아 50%",
        management: "분자검사 또는 진단적 엽절제술",
        criteria: [
          "기존 'Suspicious for a follicular neoplasm(SFN)' 폐지 → 단일 명칭 'Follicular neoplasm'",
          "중등도 이상 세포 밀도, 미세여포·밀집 섬주 구조 우세, 콜로이드 소량 또는 결여",
          "호산성 세포 우세 시 'Follicular neoplasm — oncocytic follicular neoplasm' 명시 (구 Hürthle cell, ROM 25–50%)",
          "경미한 핵 변화만 있고 진성 유두·핵내 봉입체가 없는 여포 패턴(잠재 NIFTP)은 IV로 분류해 과잉 전절제 방지"
        ]
      },
      {
        code: "V",
        en: "Suspicious for malignancy",
        ko: "악성 의심",
        risk: "성인 ROM 74% (67–83%) · 소아 81%",
        management: "분자검사, 엽절제 또는 근전절제술",
        criteria: [
          "PTC 의심(핵 소견이 국소적·소량), 수질암 의심, 림프종 의심, 전이암 의심 등 하위 명시",
          "FVPTC 또는 NIFTP 가능성이 있는 경우 'FVPTC 또는 지연성 NIFTP 의심' 주석을 추가해 엽절제 고려 유도"
        ]
      },
      {
        code: "VI",
        en: "Malignant",
        ko: "악성",
        risk: "성인 ROM 97% (97–100%) · 소아 98%",
        management: "엽절제 또는 근전절제술 (전이암 제외)",
        criteria: [
          "유두암(PTC): 유두·단층판 군집, 핵 확대·중첩, 핵구, 핵내 위봉입체, 분말형(powdery) 염색질, 사종체, 끈적한(bubblegum) 콜로이드",
          "WHO 2022 반영: 'PTC subtypes' (variants 대신), 'High-grade follicular-derived carcinoma' (구 PDTC), 'Cribriform-morular thyroid carcinoma' 분리",
          "수질암(MTC), 미분화암(ATC), 림프종, 전이성 악성종양 포함"
        ]
      }
    ],
    tables: [
      {
        title: "TBSRTC 2023 범주별 악성 위험도(ROM) 및 권고 처치 (원문 Table 2–4)",
        headers: ["범주", "성인 ROM 평균 (범위)", "NIFTP 제외 ROM", "소아 ROM 평균 (범위)", "표준 권고 처치 (성인)"],
        rows: [
          ["I. Nondiagnostic", "13% (5–20%)", "12%", "14% (0–33%)", "초음파 유도 재흡인 (Repeat FNA)"],
          ["II. Benign", "4% (2–7%, 장기 1–2%)", "2%", "6% (0–27%)", "임상 및 초음파 추적 관찰"],
          ["III. AUS (nuclear / other)", "22% (13–30%)", "16%", "28% (11–54%)", "재흡인, 분자검사, 진단적 엽절제 또는 추적"],
          ["IV. Follicular neoplasm", "30% (23–34%)", "23%", "50% (28–100%)", "분자검사, 진단적 엽절제"],
          ["V. Suspicious for malignancy", "74% (67–83%)", "65%", "81% (40–100%)", "분자검사, 엽절제 또는 근전절제"],
          ["VI. Malignant", "97% (97–100%)", "94%", "98% (86–100%)", "엽절제 또는 근전절제 (전이암은 별도)"]
        ]
      }
    ],
    differentials: [
      {
        a: "유두암 (PTC)",
        b: "하시모토 갑상선염의 반응성 여포세포",
        points: [
          "하시모토: 다수의 림프구·형질세포 배경, 호산성 화생, 국소적이고 불완전한 핵 변화",
          "PTC: 여러 세포 군집에서 일관된 핵 확대·핵구·핵내 봉입체, 분말형 염색질"
        ],
        ancillary: "BRAF V600E 분자검사 (높은 특이도)"
      },
      {
        a: "낭성 유두암 (Cystic PTC)",
        b: "양성 낭종 내막세포 (Cyst lining cells)",
        points: [
          "낭종 내막세포: 길쭉한 복구형 모양, 핵구는 보일 수 있으나 핵 확대·봉입체는 드물고 균일",
          "낭성 PTC: 거품 대식세포 배경 속 둥글고 커진 핵·핵내 봉입체·단단한 세포질 군집"
        ],
        ancillary: "초음파상 고형 벽결절 부위 표적 재흡인"
      },
      {
        a: "호산성 여포 종양 (Bethesda IV)",
        b: "하시모토 · 결절성 질환의 호산성 화생",
        points: [
          "호산성 종양: 거의 순수한 호산성 세포 집단, 콜로이드·림프구 거의 없음, 핵소체 뚜렷",
          "화생: 림프구, 콜로이드, 일반 여포세포가 다양하게 혼재"
        ],
        ancillary: "초음파 소견 대조 및 분자검사"
      },
      {
        a: "수질암 (MTC)",
        b: "여포 종양 · 호산성 종양",
        points: [
          "MTC: 결합력 없는 흩어진 형질세포양·방추형 세포, 이핵, 소금후추 염색질, 아밀로이드"
        ],
        ancillary: "세포블록 Calcitonin/CEA, 흡인 세척액 calcitonin, 혈청 calcitonin"
      },
      {
        a: "부갑상선 병변",
        b: "여포 종양 (Bethesda IV)",
        points: [
          "부갑상선: 작고 균일한 둥근 핵의 밀집 군집, 미세 혈관망, 콜로이드 완전 결여"
        ],
        ancillary: "흡인 세척액 PTH, GATA3 (+), TTF-1/Thyroglobulin (−)"
      }
    ],
    pitfalls: [
      { level: "high", text: "숫자만 단독으로 적지 않습니다(예: 'Bethesda IV' 단독 금지) — TI-RADS와 혼동을 피하기 위해 반드시 공식 범주명을 먼저 표기합니다(예: 'Follicular neoplasm [Bethesda IV]')." },
      { level: "high", text: "잠재적 NIFTP(미세여포 우세, 경미한 핵 변화, 진성 유두·봉입체 없음)를 Bethesda VI(악성)로 과진단하면 불필요한 갑상선 전절제술이 시행될 수 있으므로 IV 또는 V+주석으로 신중히 분류합니다." },
      { level: "medium", text: "AUS(Category III) 보고율을 기관 내 10% 이하로 관리하고, 반드시 AUS-nuclear atypia와 AUS-other를 구분해 임상에 정확한 위험도를 전달합니다." },
      { level: "medium", text: "공기 건조·혈액 희석 아티팩트로 핵이 커 보이고 창백해질 수 있으므로 보존 상태가 양호한 세포만을 기준으로 판정합니다." },
      { level: "info", text: "소아 환자는 모든 범주에서 성인보다 ROM이 뚜렷이 높으므로(특히 IV 50%, V 81%) 성인 기준을 그대로 적용하지 않습니다." }
    ],
    slides: [
      {
        id: "tc-01", code: "II", title: "Adenomatous Hyperplasia (Bethesda II)",
        stain: "Pap · Diff-Quik", magnification: "200×", pattern: "follicle",
        caption: "Cohesive flat monolayered honeycomb sheets of bland evenly spaced follicular cells in a background of abundant colloid",
        findings: ["Cohesive monolayered honeycomb sheets", "Small round uniform dark nuclei", "Abundant watery or dense colloid"],
        sourceCredit: "KH Medi Check Curated Reference Slide",
        atlasUrl: "https://medicine.nus.edu.sg/pathweb/cytopath/picture-atlas/fna-thyroid/", src: "slides/tc-01.jpg", wsi: ""
      },
      {
        id: "tc-02", code: "II", title: "Chronic Lymphocytic Thyroiditis (Bethesda II)",
        stain: "Pap", magnification: "200×", pattern: "follicle",
        caption: "Cellular smear showing abundant polymorphic lymphocytes admixed with oncocytic (Hürthle) follicular cell groups",
        findings: ["Polymorphic lymphoid background", "Oncocytic cells with granular cytoplasm", "Scant colloid"],
        sourceCredit: "Papanicolaou Society of Cytopathology Atlas",
        atlasUrl: "https://www.eurocytology.eu/course/thyroid/", src: "slides/tc-02.jpg", wsi: ""
      },
      {
        id: "tc-03", code: "IV", title: "Follicular Neoplasm (Bethesda IV)",
        stain: "Pap", magnification: "400×", pattern: "follicle",
        caption: "Moderately to markedly cellular aspirate dominated by crowded microfollicles and trabeculae with scant colloid",
        findings: ["Predominant repetitive microfollicles", "Nuclear crowding & overlapping", "Minimal or absent colloid"],
        sourceCredit: "KH Medi Check Curated Reference Slide",
        atlasUrl: "https://www.papsociety.org/image-atlas/", src: "slides/tc-03.jpg", wsi: ""
      },
      {
        id: "tc-04", code: "VI", title: "Papillary Thyroid Carcinoma (Bethesda VI)",
        stain: "Pap", magnification: "400×", pattern: "papilla",
        caption: "Syncytial sheets of enlarged oval overlapping nuclei showing powdery pale chromatin, grooves, and intranuclear pseudoinclusions",
        findings: ["Powdery pale chromatin & nuclear grooves", "Intranuclear cytoplasmic pseudoinclusions", "Nuclear crowding & molding"],
        sourceCredit: "KH Medi Check Curated Reference Slide",
        atlasUrl: "https://medicine.nus.edu.sg/pathweb/cytopath/picture-atlas/fna-thyroid/", src: "slides/tc-04.jpg", wsi: ""
      },
      {
        id: "tc-05", code: "VI", title: "Medullary Thyroid Carcinoma (Bethesda VI)",
        stain: "Pap · Calcitonin", magnification: "400×", pattern: "signet",
        caption: "Discohesive plasmacytoid and spindled tumor cells with eccentric nuclei, salt-and-pepper chromatin, and binucleation",
        findings: ["Discohesive plasmacytoid & spindled cells", "Salt-and-pepper neuroendocrine chromatin", "Confirm with calcitonin IHC / washout"],
        sourceCredit: "Papanicolaou Society of Cytopathology Atlas",
        atlasUrl: "https://www.eurocytology.eu/course/thyroid/", src: "slides/tc-05.jpg", wsi: ""
      }
    ],
    links: [
      { label: "Papanicolaou Society Image Atlas", url: "https://www.papsociety.org/image-atlas/" },
      { label: "NUS PathWeb — FNA Thyroid Atlas", url: "https://medicine.nus.edu.sg/pathweb/cytopath/picture-atlas/fna-thyroid/" },
      { label: "Eurocytology — Thyroid Course", url: "https://www.eurocytology.eu/course/thyroid/" }
    ],
    refs: [
      "Ali SZ, Baloch ZW, Cochand-Priollet B, et al. The 2023 Bethesda System for Reporting Thyroid Cytopathology. J Am Soc Cytopathol. 2023;12:319–325.",
      "Ali SZ, VanderLaan PA. The Bethesda System for Reporting Thyroid Cytopathology, 3rd ed. Springer; 2023."
    ]
  },

  /* ═══════════════════════════════════════════════════════════════
     7. 요 세포병리 (URINE CYTOLOGY — THE PARIS SYSTEM 2.0)
  ═══════════════════════════════════════════════════════════════ */
  {
    id: "urine",
    group: "cyto",
    groupLabel: "세포병리",
    ko: "요 세포",
    en: "Urine Cytology",
    specimen: "자연뇨 · 도뇨 · 방광/상부요로 세척액",
    icon: "urine",
    standardShort: "The Paris System 2.0 (2022)",
    system: "The Paris System for Reporting Urinary Cytology (2nd ed., 2022 · TPS 2.0)",
    summary: "요 세포검사의 최우선 목표는 고등급 요로상피암(HGUC) 검출입니다. N/C 비율(0.5 / 0.7)과 3대 보조 소견(과염색·거친 염색질·불규칙 핵막)으로 범주를 결정하며, TPS 2.0은 LGUN을 NHGUC 하위 부진단으로 통합했습니다.",
    showNCChart: true,
    categories: [
      {
        code: "적정성",
        en: "Unsatisfactory / Adequacy",
        ko: "검체 적정성",
        risk: "빈도 0–5% · ROHM 0–16%",
        management: "신선 검체 재채취 (비정형 세포 발견 시 양과 무관하게 적정)",
        criteria: [
          "자연뇨(voided urine) 정량 권장: ThinPrep ≥25 mL, SurePath ≥30 mL",
          "도뇨·기구 검체(instrumented): 잘 보존된 요로상피세포 ≥20개 / 10 HPF",
          "과도한 혈액·염증·윤활제·퇴행으로 요로상피세포 판독이 불가한 경우 부적정"
        ]
      },
      {
        code: "NHGUC",
        en: "Negative for high-grade urothelial carcinoma",
        ko: "고등급 요로상피암 음성",
        risk: "빈도 70–90% · ROHM 8–24%",
        management: "임상·방광경 소견에 따른 추적",
        criteria: [
          "양성 요로상피(우산·중간·기저)·편평·선세포 및 양성 조직 조각",
          "기구 조작 반응, 요로결석, 폴리오마바이러스(decoy cell), BCG·방사선·항암 치료 효과 포함",
          "TPS 2.0 핵심 변경: 저등급 요로상피 종양(LGUN, 섬유혈관 줄기 동반 유두 조각)은 독립 주진단에서 제외되어 NHGUC 내 부진단(second-line)으로 보고"
        ]
      },
      {
        code: "AUC",
        en: "Atypical urothelial cells",
        ko: "비정형 요로상피세포",
        risk: "빈도 5–15% · ROHM 24–53%",
        management: "임상·방광경 대조 및 추적 검사",
        criteria: [
          "필수 기준: 비표층·비퇴행성 요로상피세포의 N/C 비율 증가 (0.5–0.7)",
          "보조 기준(3가지 중 1가지 이상): ① 과염색(hyperchromasia), ② 불규칙 덩어리 염색질, ③ 불규칙 핵막 윤곽",
          "퇴행 세포(불완전 세포질·불연속 핵막)는 SHGUC/HGUC로 올리지 않고 AUC 이하로 제한",
          "권장 기대 보고율: 전체 요 세포검사의 5–15% 유지"
        ]
      },
      {
        code: "SHGUC",
        en: "Suspicious for high-grade urothelial carcinoma",
        ko: "고등급 요로상피암 의심",
        risk: "빈도 0.5–3% · ROHM 59–94%",
        management: "적극적 방광경 검사 및 조직 생검",
        criteria: [
          "필수: 매우 높은 N/C 비율(>0.7) + 중등도–고도 과염색",
          "보조 기준 중 ≥1가지: 불규칙 덩어리 염색질 및/또는 뚜렷한 불규칙 핵막",
          "해당 악성 소견 세포 수가 '소수(few, 대략 1–5개 또는 <5–10개)'인 경우"
        ]
      },
      {
        code: "HGUC",
        en: "High-grade urothelial carcinoma",
        ko: "고등급 요로상피암",
        risk: "빈도 0.1–3% · ROHM 76–100%",
        management: "확진 검사(방광경·TURBT·상부요로 평가) 및 종양 치료",
        criteria: [
          "4대 핵심 소견: ① 높은 N/C 비율(>0.7), ② 중등도–고도 과염색('India ink nuclei'), ③ 불규칙 핵막, ④ 거친 덩어리 염색질",
          "해당 세포가 '다수(many, >10개; 하부요로 최소 ≥5개, 상부요로 ≥10개 기준 참고)' 존재",
          "TPS 2.0 변이 인지: 저염색성(hypochromatic) 변이 및 상대적으로 낮은 N/C 변이(편평분화, 형질세포양, 미세유두형) 유의"
        ]
      },
      {
        code: "비요로상피",
        en: "Non-urothelial malignancies (Primary & Secondary)",
        ko: "비요로상피 악성종양 (원발 · 전이)",
        risk: "드묾",
        management: "원발 부위 규명 및 조직 확진",
        criteria: [
          "원발 편평세포암, 선암, 소세포 신경내분비암 및 인접·전이암(전립선, 신장, 자궁경부, 대장 등)",
          "TPS 2.0: 비정형 편평세포(ASC)는 AUC와 분리된 별도 항목으로 보고"
        ]
      }
    ],
    tables: [
      {
        title: "The Paris System 2.0 범주별 기대 빈도 및 고등급 악성 위험도(ROHM) (원문 Table 3)",
        headers: ["진단 범주", "핵심 기준 (TPS 2.0)", "기대 빈도", "ROHM (고등급 위험도)"],
        rows: [
          ["Unsatisfactory", "자연뇨 ThinPrep 25 mL / SurePath 30 mL 미만 · 기구검체 <20 cells/10HPF", "0% – 5%", "0% – 16%"],
          ["NHGUC (LGUN 포함)", "양성 세포, 기구·결석·폴리오마·치료 변화, LGUN(부진단)", "70% – 90%", "8% – 24%"],
          ["AUC", "N/C 증가(≥0.5) + 보조 소견 3가지 중 ≥1가지", "5% – 15%", "24% – 53%"],
          ["SHGUC", "소수 세포(<5–10개) + 높은 N/C(>0.7) + 과염색 + 불규칙 핵막/염색질", "0.5% – 3%", "59% – 94%"],
          ["HGUC", "다수 세포(>10개) + 높은 N/C(>0.7) + 과염색 + 거친 염색질 + 불규칙 핵막", "0.1% – 3%", "76% – 100%"]
        ]
      }
    ],
    differentials: [
      {
        a: "폴리오마바이러스 감염 (Decoy cell)",
        b: "고등급 요로상피암 (HGUC)",
        points: [
          "Decoy cell: 균질한 간유리(ground-glass) 핵내 봉입체, 매끈하고 둥근 핵막, 흩어진 단일 세포, 혜성 모양(comet) 세포질",
          "HGUC: 거친 덩어리 염색질, 각지고 불규칙한 핵막, 세포 크기·형태 다형성"
        ],
        ancillary: "SV40 면역세포화학 염색 (+ decoy cell)"
      },
      {
        a: "기구 조작 후 반응성 군집",
        b: "저등급 요로상피 종양 (LGUN)",
        points: [
          "기구 검체: 결합력 좋은 큰 세포 조각, 표면에 우산세포(umbrella cell) 보존, 섬유혈관 줄기 없음",
          "단순 세포 군집만으로 LGUN을 진단하지 않으며 진성 섬유혈관 줄기가 필수"
        ],
        ancillary: "검체 채취 방법(자연뇨 vs 방광 세척액) 필수 확인"
      },
      {
        a: "치료 효과 (BCG · 항암제 · 방사선) · 결석",
        b: "HGUC",
        points: [
          "치료 효과: 세포질과 핵이 함께 커져 N/C 비율이 비교적 유지됨, 세포질 공포화·다핵, 염색질은 고움"
        ],
        ancillary: "방광 내 BCG·mitomycin 주입, 방사선·결석 병력 확인"
      },
      {
        a: "퇴행성 요로상피세포",
        b: "HGUC",
        points: [
          "퇴행: 불완전한 세포질, 끊어진 핵막, 균질하게 농축된 핵 — SHGUC/HGUC 판정 금지(최대 AUC)",
          "첫 아침 소변은 퇴행이 심하므로 두 번째 자연뇨 채취 권고"
        ],
        ancillary: "신선 자연뇨 재검"
      },
      {
        a: "상부요로(신우·요관) 세척 검체",
        b: "과진단 주의",
        points: [
          "상부요로 세척액은 세포 밀도가 높고 반응성 이형이 흔해 과진단 위험 높음 (HGUC 판정 시 최소 ≥10개 보존 양호 세포 기준 엄수)"
        ],
        ancillary: "좌/우 상부요로 채취 부위 및 영상 소견 대조"
      }
    ],
    pitfalls: [
      { level: "high", text: "세포질이 찢어졌거나 염색질이 흐릿한 퇴행성 세포를 HGUC/SHGUC로 과진단하지 않습니다 — TPS 2.0은 보존 불량 세포의 상향 판정을 엄격히 제한합니다." },
      { level: "high", text: "저염색성(hypochromatic) HGUC 변이와 편평분화·형질세포양·미세유두형 변이는 전형적 'India ink' 과염색이나 초고 N/C를 보이지 않을 수 있으므로 핵막 불규칙성과 거친 염색질을 함께 봅니다." },
      { level: "medium", text: "AUC를 애매한 증례의 임시 보관함으로 남용하지 않고 기관 보고율 5–15% 범위를 유지하도록 주기적으로 정도관리합니다." },
      { level: "medium", text: "검체 종류(자연뇨/도뇨/방광 세척액/상부요로/회장도관)를 모른 채 판독하면 기구 반응이나 장상피 퇴행 세포를 오진할 수 있으므로 접수 정보를 반드시 확인합니다." },
      { level: "info", text: "요 세포검사는 저등급 유두상 종양에 대한 민감도가 낮으므로 NHGUC 결과가 저등급 종양의 완전 배제를 의미하지 않음을 임상에 인지시킵니다." }
    ],
    slides: [
      {
        id: "ur-01", code: "NHGUC", title: "NHGUC — Benign Urothelial & Umbrella Cells",
        stain: "Pap (LBC)", magnification: "400×", pattern: "squamous",
        caption: "Benign superficial and intermediate urothelial cells with low N/C ratio (<0.5), even chromatin, and smooth nuclear contours",
        findings: ["Low N/C ratio (<0.5)", "Finely granular uniform chromatin", "Smooth round-to-oval nuclear membranes"],
        sourceCredit: "Wikimedia Commons / Libre Pathology",
        atlasUrl: "https://paris.soc.wisc.edu/index.htm", src: "slides/ur-01.jpg", wsi: ""
      },
      {
        id: "ur-02", code: "NHGUC", title: "Polyomavirus Cytopathic Effect (Decoy Cell)",
        stain: "Pap", magnification: "400×", pattern: "highnc",
        caption: "Single urothelial cell with homogeneous glassy basophilic intranuclear inclusion and smooth peripheral chromatin rim",
        findings: ["Homogeneous ground-glass inclusion", "Smooth round nuclear contour", "SV40 positive (do not overcall as HGUC)"],
        sourceCredit: "Wikimedia Commons / Libre Pathology",
        atlasUrl: "https://paris.soc.wisc.edu/index.htm", src: "slides/ur-02.jpg", wsi: ""
      },
      {
        id: "ur-03", code: "AUC", title: "Atypical Urothelial Cells (AUC)",
        stain: "Pap (LBC)", magnification: "400×", pattern: "highnc",
        caption: "Non-superficial urothelial cells with elevated N/C ratio (0.5–0.7) plus one minor criterion (hyperchromasia or membrane irregularity)",
        findings: ["Elevated N/C ratio (0.5–0.7)", "≥1 minor TPS 2.0 criterion", "Target lab reporting rate 5–15%"],
        sourceCredit: "Wikimedia Commons / Libre Pathology",
        atlasUrl: "https://paris.soc.wisc.edu/index.htm", src: "slides/ur-03.jpg", wsi: ""
      },
      {
        id: "ur-04", code: "HGUC", title: "High-Grade Urothelial Carcinoma (HGUC)",
        stain: "Pap (LBC)", magnification: "400×", pattern: "highnc",
        caption: "Numerous malignant urothelial cells with N/C ratio >0.7, marked hyperchromasia, coarse clumpy chromatin, and irregular membranes",
        findings: ["High N/C ratio (>0.7) in many cells", "Moderate-to-severe hyperchromasia", "Coarse clumped chromatin & irregular rim"],
        sourceCredit: "Pathology Atlas Canada",
        atlasUrl: "https://paris.soc.wisc.edu/index.htm", src: "slides/ur-04.jpg", wsi: ""
      }
    ],
    links: [
      { label: "The Paris System Web Atlas", url: "https://paris.soc.wisc.edu/index.htm" },
      { label: "Eurocytology — Urinary Tract", url: "https://www.eurocytology.eu/course/urinary-tract/" },
      { label: "Pathology Atlas — Urinary Tract Cytology", url: "https://www.pathologyatlas.ca/galleries/cytology/urinary-tract-cytology/" }
    ],
    refs: [
      "Wojcik EM, Kurtycz DFI, Rosenthal DL, eds. The Paris System for Reporting Urinary Cytology, 2nd ed. Springer; 2022.",
      "Wojcik EM. The Paris system for reporting urinary cytology: what worked and what still needs to be improved. Histopathology. 2026;88:131–136."
    ]
  }
];
