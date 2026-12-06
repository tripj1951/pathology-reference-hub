// Custom-drawn medical SVG organ emblems & diagnostic schematics (original vector art, zero stock/watermarks)
window.PRH_ICONS = {
  stomach: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M24 10v10c0 4-3 6-6 9-6 6-7 16-2 22 4 5 12 6 19 3 9-4 16-13 15-24-1-9-7-15-14-14-4 .5-6 3-6 7 0 5-2 8-5 9"/>
    <path d="M24 10c0-2 2-3 4-3"/>
    <path d="M16 49c-3 2-5 5-5 8" opacity=".65"/>
    <circle cx="38" cy="30" r="3" fill="currentColor" opacity=".18" stroke="none"/>
    <path d="M31 28c4 1 8 4 9 9" opacity=".35"/>
  </svg>`,

  colon: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M16 44V22c0-5 4-8 9-8h14c5 0 9 3 9 8v16c0 5-4 8-9 8h-5c-3 0-4 2-4 5v5"/>
    <path d="M16 26c-3 1-3 5 0 6M16 34c-3 1-3 5 0 6M48 24c3 1 3 5 0 6M48 32c3 1 3 5 0 6"/>
    <path d="M24 14c1-3 5-3 6 0M34 14c1-3 5-3 6 0"/>
    <circle cx="24" cy="31" r="2.5" fill="currentColor" opacity=".2" stroke="none"/>
  </svg>`,

  breast: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M16 12c16 2 32 10 34 22 2 10-8 18-24 18H16"/>
    <path d="M16 10v44" opacity=".4"/>
    <path d="M50 34h4"/>
    <path d="M46 34c-8 0-14-4-20-9M46 34c-8 0-14 0-21 1M46 34c-8 0-14 4-20 9"/>
    <circle cx="24" cy="24" r="3.2" fill="currentColor" opacity=".15"/>
    <circle cx="23" cy="35" r="3.2" fill="currentColor" opacity=".15"/>
    <circle cx="25" cy="44" r="3.2" fill="currentColor" opacity=".15"/>
  </svg>`,

  thyroid: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M28 11h8M27 17h10M27 47h10M28 53h8" opacity=".45"/>
    <path d="M32 28c-3-8-10-12-14-9-4 3-5 12-3 20 2 7 7 11 11 9 3-1 4-5 6-8 2 3 3 7 6 8 4 2 9-2 11-9 2-8 1-17-3-20-4-3-11 1-14 9Z"/>
    <circle cx="22" cy="33" r="3.2" stroke-dasharray="2 2"/>
  </svg>`,

  cervix: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M12 20c5-7 13-10 20-10s15 3 20 10c-5 5-9 11-11 19l-2 11H25l-2-11c-2-8-6-14-11-19Z"/>
    <path d="M23 24c4 3 14 3 18 0"/>
    <path d="M32 26v24" opacity=".45"/>
    <circle cx="32" cy="40" r="4" fill="currentColor" opacity=".16" stroke="none"/>
  </svg>`,

  thyroidFna: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M30 30c-3-7-9-10-12-8-4 3-4 11-2 18 2 6 6 9 10 8 2-1 3-4 4-7 1 3 2 6 4 7 4 1 8-2 10-8 1-4 1-8 0-12"/>
    <path d="M54 12 36 30"/>
    <path d="M48 10l6 6"/>
    <circle cx="33" cy="33" r="4.5" stroke-dasharray="2.5 2"/>
    <circle cx="33" cy="33" r="1.8" fill="currentColor"/>
  </svg>`,

  urine: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M18 14c-1 8-2 16 1 24 3 7 8 11 13 14 5-3 10-7 13-14 3-8 2-16 1-24"/>
    <path d="M17 24c8 4 22 4 30 0" opacity=".4"/>
    <circle cx="32" cy="35" r="8" fill="currentColor" opacity=".1"/>
    <circle cx="32" cy="35" r="4.8"/>
    <path d="M32 52v6"/>
  </svg>`
};

// Render clean, explicitly-labeled morphologic schematic SVG for slides without a local scanned image yet.
// Clearly indicates "형태 모식도 (스캔 등록 대기)" so it is never confused with an actual WSI micrograph.
window.renderSlideSchematic = function (slide, organId) {
  const palette = {
    stomach: { bg: "#FAF6FA", stroke: "#5A3E7A", accent: "#C73A72", fill: "#EED6E6" },
    colon: { bg: "#F6F7FC", stroke: "#3E4A89", accent: "#B83B6F", fill: "#E2E0F2" },
    breast: { bg: "#FCF6F8", stroke: "#6B3A6E", accent: "#D13B6A", fill: "#F3D7E2" },
    "thyroid-histo": { bg: "#FAF7F9", stroke: "#5B3F7B", accent: "#E05A88", fill: "#F6DCE7" },
    cervix: { bg: "#F3FAF8", stroke: "#1F5D6B", accent: "#B8426D", fill: "#D4ECE7" },
    "thyroid-cyto": { bg: "#F5F6FB", stroke: "#364682", accent: "#C54174", fill: "#DCE2F5" },
    urine: { bg: "#F4F9FC", stroke: "#265578", accent: "#B83B66", fill: "#D7E8F4" }
  };
  const c = palette[organId] || palette.stomach;
  const p = slide.pattern || "gland";

  let shapes = "";
  if (p === "gland" || p === "dysplasia") {
    shapes = `
      <ellipse cx="110" cy="86" rx="54" ry="34" fill="${c.fill}" stroke="${c.stroke}" stroke-width="2.2"/>
      <ellipse cx="110" cy="86" rx="28" ry="15" fill="${c.bg}" stroke="${c.stroke}" stroke-width="1.6" stroke-dasharray="4 3"/>
      <ellipse cx="235" cy="96" rx="60" ry="38" fill="${c.fill}" stroke="${c.stroke}" stroke-width="2.2"/>
      <ellipse cx="235" cy="96" rx="30" ry="16" fill="${c.bg}" stroke="${c.stroke}" stroke-width="1.6"/>
      <circle cx="78" cy="76" r="5" fill="${c.accent}"/><circle cx="96" cy="64" r="5" fill="${c.accent}"/>
      <circle cx="122" cy="64" r="5" fill="${c.accent}"/><circle cx="142" cy="78" r="5" fill="${c.accent}"/>
      <circle cx="204" cy="84" r="6" fill="${c.stroke}"/><circle cx="226" cy="72" r="6" fill="${c.stroke}"/>
      <circle cx="250" cy="74" r="6" fill="${c.stroke}"/><circle cx="268" cy="90" r="6" fill="${c.stroke}"/>
      <circle cx="222" cy="118" r="5.5" fill="${c.accent}"/><circle cx="248" cy="118" r="5.5" fill="${c.accent}"/>
    `;
  } else if (p === "serrated") {
    shapes = `
      <path d="M60 36 L78 52 L64 68 L84 84 L68 100 L92 118 L66 134 C82 148 148 148 164 134 L138 118 L158 100 L142 84 L162 68 L146 52 L166 36" fill="${c.fill}" stroke="${c.stroke}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M196 42 L214 58 L200 74 L218 90 L204 106 C204 132 232 140 278 140 L278 122 C248 122 236 116 236 104 L250 88 L234 72 L252 56 L236 42" fill="${c.fill}" stroke="${c.accent}" stroke-width="2.2" stroke-linejoin="round"/>
    `;
  } else if (p === "signet" || p === "lobular") {
    shapes = `
      <g opacity=".9">
        <circle cx="92" cy="76" r="18" fill="${c.bg}" stroke="${c.stroke}" stroke-width="2"/>
        <path d="M77 68 C82 62 92 61 98 66 C92 68 84 71 77 75 Z" fill="${c.accent}"/>
        <circle cx="152" cy="106" r="19" fill="${c.bg}" stroke="${c.stroke}" stroke-width="2"/>
        <path d="M158 90 C166 94 170 104 166 113 C162 106 159 98 158 90 Z" fill="${c.accent}"/>
        <circle cx="218" cy="74" r="17" fill="${c.bg}" stroke="${c.stroke}" stroke-width="2"/>
        <path d="M204 72 C207 63 216 58 224 61 C216 65 210 70 204 78 Z" fill="${c.accent}"/>
        <circle cx="264" cy="112" r="18" fill="${c.bg}" stroke="${c.stroke}" stroke-width="2"/>
        <path d="M250 120 C257 127 268 128 276 122 C268 120 258 119 250 120 Z" fill="${c.accent}"/>
      </g>
    `;
  } else if (p === "follicle" || p === "papilla") {
    shapes = `
      <circle cx="104" cy="92" r="44" fill="${c.fill}" stroke="${c.stroke}" stroke-width="2"/>
      <circle cx="104" cy="92" r="30" fill="#F8E1EE" stroke="none"/>
      <circle cx="206" cy="74" r="24" fill="${c.fill}" stroke="${c.stroke}" stroke-width="2"/>
      <circle cx="256" cy="94" r="22" fill="${c.fill}" stroke="${c.stroke}" stroke-width="2"/>
      <circle cx="212" cy="126" r="20" fill="${c.fill}" stroke="${c.stroke}" stroke-width="2"/>
      <line x1="94" y1="60" x2="112" y2="60" stroke="${c.accent}" stroke-width="2"/>
      <circle cx="206" cy="74" r="6" fill="${c.bg}" stroke="${c.accent}" stroke-width="1.8"/>
    `;
  } else if (p === "squamous") {
    shapes = `
      <polygon points="96,42 146,56 154,104 114,132 68,112 64,66" fill="${c.fill}" stroke="${c.stroke}" stroke-width="2"/>
      <circle cx="108" cy="86" r="14" fill="${c.bg}" stroke="${c.accent}" stroke-width="2.2" stroke-dasharray="3 2"/>
      <circle cx="108" cy="86" r="6.5" fill="${c.stroke}"/>
      <polygon points="212,48 264,58 274,108 232,138 186,118 182,72" fill="${c.fill}" stroke="${c.stroke}" stroke-width="2"/>
      <ellipse cx="228" cy="92" rx="16" ry="13" fill="${c.accent}" opacity=".85"/>
    `;
  } else if (p === "highnc") {
    shapes = `
      <circle cx="104" cy="92" r="30" fill="${c.fill}" stroke="${c.stroke}" stroke-width="2"/>
      <circle cx="106" cy="92" r="22" fill="${c.stroke}" opacity=".88"/>
      <circle cx="204" cy="78" r="24" fill="${c.fill}" stroke="${c.stroke}" stroke-width="2"/>
      <path d="M188 78 C188 64 218 62 221 77 C223 90 192 94 188 78 Z" fill="${c.accent}" opacity=".88"/>
      <circle cx="256" cy="110" r="26" fill="${c.fill}" stroke="${c.stroke}" stroke-width="2"/>
      <path d="M238 110 C239 94 270 92 273 108 C275 123 242 126 238 110 Z" fill="${c.stroke}" opacity=".9"/>
    `;
  } else {
    shapes = `
      <circle cx="115" cy="90" r="32" fill="${c.fill}" stroke="${c.stroke}" stroke-width="2"/>
      <circle cx="115" cy="90" r="14" fill="${c.accent}" opacity=".75"/>
      <circle cx="215" cy="90" r="36" fill="${c.fill}" stroke="${c.stroke}" stroke-width="2"/>
      <circle cx="215" cy="90" r="18" fill="${c.stroke}" opacity=".8"/>
    `;
  }

  return `<svg viewBox="0 0 340 184" class="slide-schematic" role="img" aria-label="${slide.title} 형태 모식도">
    <rect width="340" height="184" fill="${c.bg}"/>
    <g opacity=".28">
      <line x1="0" y1="46" x2="340" y2="46" stroke="${c.stroke}" stroke-width=".6" stroke-dasharray="3 5"/>
      <line x1="0" y1="92" x2="340" y2="92" stroke="${c.stroke}" stroke-width=".6" stroke-dasharray="3 5"/>
      <line x1="0" y1="138" x2="340" y2="138" stroke="${c.stroke}" stroke-width=".6" stroke-dasharray="3 5"/>
      <line x1="170" y1="0" x2="170" y2="184" stroke="${c.stroke}" stroke-width=".6" stroke-dasharray="3 5"/>
    </g>
    ${shapes}
    <rect x="12" y="12" width="122" height="22" rx="11" fill="#FFFFFF" fill-opacity=".9" stroke="${c.stroke}" stroke-opacity=".2"/>
    <text x="22" y="27" font-size="10.5" font-weight="600" fill="${c.stroke}" font-family="Pretendard, sans-serif">형태 모식도 · 스캔 대기</text>
  </svg>`;
};

// Visual N/C ratio chart based on TPS 2.0 (0.3 to 0.8)
window.renderNCRatioChart = function () {
  const ratios = [
    { val: "0.3", r: 10, label: "정상 범위", tone: "#5B6478" },
    { val: "0.4", r: 12.5, label: "정상 / 반응성", tone: "#5B6478" },
    { val: "0.5", r: 15.5, label: "AUC 기준선 (≥0.5)", tone: "#C47D00" },
    { val: "0.6", r: 18, label: "AUC 범위", tone: "#C47D00" },
    { val: "0.7", r: 20.5, label: "SHGUC/HGUC 기준 (>0.7)", tone: "#E5004F" },
    { val: "0.8", r: 23, label: "고등급 강시사", tone: "#171C61" }
  ];
  return `<div class="nc-chart" aria-label="Paris System 2.0 N/C 비율 시각 기준">
    ${ratios.map(item => `
      <div class="nc-item">
        <svg viewBox="0 0 64 64" width="60" height="60" aria-hidden="true">
          <circle cx="32" cy="32" r="28" fill="#EEF3F9" stroke="#C7D2E3" stroke-width="2"/>
          <circle cx="32" cy="32" r="${item.r}" fill="${item.tone}" opacity=".85"/>
        </svg>
        <strong>N/C ${item.val}</strong>
        <span>${item.label}</span>
      </div>
    `).join("")}
  </div>`;
};
