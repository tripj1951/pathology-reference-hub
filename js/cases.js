// Consultation Cases Manager (자문 증례: 병리번호, 장기, 감별진단, 최종 진단)
// Supports Excel (.xlsx/.xls via SheetJS) and CSV (zero-dependency built-in parser for offline fallback).

window.PRH_CASES = (function () {
  const STORAGE_KEY = "prh_kh_consultation_cases_v1";

  const SAMPLE_CASES = [
    {
      pathologyNo: "S26-01428",
      organ: "위",
      differential: "재생성 이형(미란 주변) vs 저등급 이형성(Vienna C3)",
      finalDiagnosis: "Chronic active gastritis with regenerative atypia (Vienna C1)",
      updatedAt: "2026-12-01"
    },
    {
      pathologyNo: "S26-01895",
      organ: "대장",
      differential: "과형성 용종 vs 무경성 톱니 병변(SSL)",
      finalDiagnosis: "Sessile serrated lesion without dysplasia (WHO 5th)",
      updatedAt: "2026-12-02"
    },
    {
      pathologyNo: "B26-00612",
      organ: "유방",
      differential: "일반형 관증식증(UDH) vs 비정형 관증식증(ADH)",
      finalDiagnosis: "Atypical ductal hyperplasia (B3), CK5/6(−), ER diffuse(+)",
      updatedAt: "2026-12-03"
    },
    {
      pathologyNo: "C26-04110",
      organ: "갑상선 세포",
      differential: "Bethesda III (AUS-nuclear) vs Bethesda V (Suspicious for PTC)",
      finalDiagnosis: "Atypia of undetermined significance, nuclear atypia (Bethesda III)",
      updatedAt: "2026-12-04"
    },
    {
      pathologyNo: "U26-00924",
      organ: "요 세포",
      differential: "폴리오마바이러스 decoy cell vs 고등급 요로상피암(HGUC)",
      finalDiagnosis: "Negative for HGUC — polyomavirus cytopathic effect (TPS 2.0, SV40+)",
      updatedAt: "2026-12-05"
    }
  ];

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function save(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch (_) {
      // Ignore quota errors gracefully
    }
  }

  function todayISO() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  // Normalize incoming column header names (Korean & English variants)
  function normalizeHeader(h) {
    const clean = String(h || "").replace(/\s+/g, "").toLowerCase();
    if (["병리번호", "접수번호", "검체번호", "증례번호", "pathologyno", "pathologynumber", "caseno", "accession", "no", "id"].includes(clean)) {
      return "pathologyNo";
    }
    if (["장기", "장기명", "검체", "부위", "organ", "site", "specimen"].includes(clean)) {
      return "organ";
    }
    if (["감별진단", "감별", "감별진단항목", "감별대상", "differential", "ddx", "differentialdiagnosis"].includes(clean)) {
      return "differential";
    }
    if (["최종진단", "최종", "확정진단", "진단명", "자문결과", "finaldiagnosis", "final", "diagnosis"].includes(clean)) {
      return "finalDiagnosis";
    }
    if (["등록일", "일자", "날짜", "date", "updatedat"].includes(clean)) {
      return "updatedAt";
    }
    return null;
  }

  function rowsToCases(matrix) {
    if (!matrix || !matrix.length) return [];
    const headerRow = matrix[0];
    const colMap = {};
    let matchedHeaders = 0;

    headerRow.forEach((cell, idx) => {
      const key = normalizeHeader(cell);
      if (key && !(key in colMap)) {
        colMap[key] = idx;
        matchedHeaders++;
      }
    });

    // If no standard headers found, assume fixed 4-column order: 병리번호, 장기, 감별진단, 최종 진단
    const startIdx = matchedHeaders >= 2 ? 1 : 0;
    const idxNo = "pathologyNo" in colMap ? colMap.pathologyNo : 0;
    const idxOrgan = "organ" in colMap ? colMap.organ : 1;
    const idxDiff = "differential" in colMap ? colMap.differential : 2;
    const idxFinal = "finalDiagnosis" in colMap ? colMap.finalDiagnosis : 3;
    const idxDate = "updatedAt" in colMap ? colMap.updatedAt : -1;

    const result = [];
    for (let i = startIdx; i < matrix.length; i++) {
      const row = matrix[i] || [];
      const pathologyNo = String(row[idxNo] ?? "").trim();
      const organ = String(row[idxOrgan] ?? "").trim();
      const differential = String(row[idxDiff] ?? "").trim();
      const finalDiagnosis = String(row[idxFinal] ?? "").trim();
      if (!pathologyNo && !organ && !differential && !finalDiagnosis) continue;
      result.push({
        pathologyNo: pathologyNo || `미기재-${i}`,
        organ: organ || "기타",
        differential: differential || "—",
        finalDiagnosis: finalDiagnosis || "—",
        updatedAt: (idxDate >= 0 && row[idxDate]) ? String(row[idxDate]).trim() : todayISO()
      });
    }
    return result;
  }

  // Built-in RFC-4180 CSV parser (works offline without SheetJS)
  function parseCSV(text) {
    const cleanText = text.replace(/^\uFEFF/, "");
    const rows = [];
    let row = [];
    let field = "";
    let inQuotes = false;

    for (let i = 0; i < cleanText.length; i++) {
      const ch = cleanText[i];
      const next = cleanText[i + 1];
      if (inQuotes) {
        if (ch === '"' && next === '"') {
          field += '"';
          i++;
        } else if (ch === '"') {
          inQuotes = false;
        } else {
          field += ch;
        }
      } else {
        if (ch === '"') {
          inQuotes = true;
        } else if (ch === ",") {
          row.push(field);
          field = "";
        } else if (ch === "\r" && next === "\n") {
          row.push(field);
          rows.push(row);
          row = [];
          field = "";
          i++;
        } else if (ch === "\n" || ch === "\r") {
          row.push(field);
          rows.push(row);
          row = [];
          field = "";
        } else {
          field += ch;
        }
      }
    }
    if (field.length > 0 || row.length > 0) {
      row.push(field);
      rows.push(row);
    }
    return rows;
  }

  async function importFile(file) {
    const ext = (file.name.split(".").pop() || "").toLowerCase();
    let matrix = [];

    if (ext === "csv" || ext === "txt") {
      const text = await file.text();
      matrix = parseCSV(text);
    } else if (ext === "xlsx" || ext === "xls") {
      if (typeof window.XLSX === "undefined") {
        throw new Error("엑셀 라이브러리(SheetJS)가 로드되지 않았습니다. 오프라인 환경에서는 CSV 형식으로 저장해 업로드해 주세요.");
      }
      const buffer = await file.arrayBuffer();
      const wb = window.XLSX.read(buffer, { type: "array" });
      const firstSheet = wb.Sheets[wb.SheetNames[0]];
      matrix = window.XLSX.utils.sheet_to_json(firstSheet, { header: 1, defval: "" });
    } else {
      throw new Error("지원하지 않는 파일 형식입니다. .xlsx, .xls 또는 .csv 파일을 업로드해 주세요.");
    }

    const incoming = rowsToCases(matrix);
    if (!incoming.length) {
      throw new Error("파일에서 유효한 자문 증례 행을 찾지 못했습니다. (열 순서: 병리번호, 장기, 감별진단, 최종 진단)");
    }

    const current = load();
    const indexByNo = new Map();
    current.forEach((item, idx) => indexByNo.set(item.pathologyNo.toLowerCase(), idx));

    let added = 0;
    let updated = 0;
    incoming.forEach(item => {
      const key = item.pathologyNo.toLowerCase();
      if (indexByNo.has(key)) {
        current[indexByNo.get(key)] = item;
        updated++;
      } else {
        current.unshift(item);
        indexByNo.set(key, 0);
        // rebuild index map cleanly
        indexByNo.clear();
        current.forEach((c, idx) => indexByNo.set(c.pathologyNo.toLowerCase(), idx));
        added++;
      }
    });

    save(current);
    return { added, updated, total: current.length };
  }

  function addSingle(item) {
    const current = load();
    const entry = {
      pathologyNo: item.pathologyNo.trim(),
      organ: item.organ.trim(),
      differential: item.differential.trim(),
      finalDiagnosis: item.finalDiagnosis.trim(),
      updatedAt: todayISO()
    };
    const existingIdx = current.findIndex(c => c.pathologyNo.toLowerCase() === entry.pathologyNo.toLowerCase());
    let mode = "added";
    if (existingIdx >= 0) {
      current[existingIdx] = entry;
      mode = "updated";
    } else {
      current.unshift(entry);
    }
    save(current);
    return { mode, total: current.length };
  }

  function removeByNo(pathologyNo) {
    const next = load().filter(c => c.pathologyNo !== pathologyNo);
    save(next);
    return next;
  }

  function loadSamples() {
    const current = load();
    const existingNos = new Set(current.map(c => c.pathologyNo.toLowerCase()));
    const merged = [...current];
    SAMPLE_CASES.forEach(s => {
      if (!existingNos.has(s.pathologyNo.toLowerCase())) {
        merged.push(s);
      }
    });
    save(merged);
    return merged;
  }

  function clearAll() {
    save([]);
  }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function escapeCSV(val) {
    const s = String(val ?? "");
    if (/[",\r\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
    return s;
  }

  function exportExcel(rows, filenameBase) {
    const headers = ["병리번호", "장기", "감별진단", "최종 진단", "등록일"];
    const aoa = [headers, ...rows.map(r => [r.pathologyNo, r.organ, r.differential, r.finalDiagnosis, r.updatedAt || todayISO()])];

    if (typeof window.XLSX !== "undefined") {
      const ws = window.XLSX.utils.aoa_to_sheet(aoa);
      ws["!cols"] = [{ wch: 15 }, { wch: 14 }, { wch: 36 }, { wch: 42 }, { wch: 13 }];
      const wb = window.XLSX.utils.book_new();
      window.XLSX.utils.book_append_sheet(wb, ws, "자문증례");
      window.XLSX.writeFile(wb, `${filenameBase}.xlsx`);
      return "xlsx";
    }

    // Offline CSV fallback with UTF-8 BOM for clean Korean display in Excel
    const csv = "\uFEFF" + aoa.map(row => row.map(escapeCSV).join(",")).join("\r\n");
    downloadBlob(new Blob([csv], { type: "text/csv;charset=utf-8;" }), `${filenameBase}.csv`);
    return "csv";
  }

  function downloadTemplate() {
    const templateRows = [
      {
        pathologyNo: "S26-00001",
        organ: "위",
        differential: "재생성 이형 vs 저등급 이형성",
        finalDiagnosis: "Tubular adenoma, low-grade dysplasia (Vienna C3)",
        updatedAt: todayISO()
      },
      {
        pathologyNo: "C26-00002",
        organ: "자궁경부",
        differential: "위축성 변화 vs HSIL",
        finalDiagnosis: "HSIL (Bethesda 2014)",
        updatedAt: todayISO()
      }
    ];
    return exportExcel(templateRows, "KH_자문증례_업로드양식");
  }

  return {
    load,
    importFile,
    addSingle,
    removeByNo,
    loadSamples,
    clearAll,
    exportExcel,
    downloadTemplate
  };
})();
