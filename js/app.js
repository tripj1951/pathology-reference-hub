// Pathology Reference Hub — SPA Router, High-Legibility Views, Uniform 4:3 Digital Slide Viewer & Global Search

(function () {
  const INTRANET_STORAGE_KEY = "prh_kh_intranet_rules_url";
  const CUSTOM_SLIDES_KEY = "prh_kh_custom_slide_images";

  const appEl = document.getElementById("app");
  const searchDialog = document.getElementById("searchDialog");
  const globalSearchInput = document.getElementById("globalSearchInput");
  const globalSearchResults = document.getElementById("globalSearchResults");
  const slideViewerDialog = document.getElementById("slideViewerDialog");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const drawerNav = document.getElementById("drawerNav");
  const menuToggleBtn = document.getElementById("menuToggleBtn");
  const toTopBtn = document.getElementById("toTopBtn");
  const toastEl = document.getElementById("toast");

  let toastTimer = null;
  let carouselTimer = null;
  let carouselIndex = 0;
  let carouselPlaying = true;
  let currentViewerSlide = null;
  let viewerZoom = 1;
  let viewerPan = { x: 0, y: 0 };
  let isDragging = false;
  let dragStart = { x: 0, y: 0 };

  const caseState = {
    search: "",
    organ: "all",
    sortKey: "updatedAt",
    sortDir: "desc"
  };

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3200);
  }

  function getIntranetUrl() {
    try {
      return localStorage.getItem(INTRANET_STORAGE_KEY) || window.PRH_DEFAULT_INTRANET_URL || "";
    } catch (_) {
      return window.PRH_DEFAULT_INTRANET_URL || "";
    }
  }

  function setIntranetUrl(url) {
    try {
      localStorage.setItem(INTRANET_STORAGE_KEY, url.trim());
    } catch (_) {}
  }

  function getCustomSlideMap() {
    try {
      return JSON.parse(localStorage.getItem(CUSTOM_SLIDES_KEY) || "{}");
    } catch (_) {
      return {};
    }
  }

  function saveCustomSlideImage(slideId, dataUrl) {
    try {
      const map = getCustomSlideMap();
      map[slideId] = dataUrl;
      localStorage.setItem(CUSTOM_SLIDES_KEY, JSON.stringify(map));
      return true;
    } catch (_) {
      return false;
    }
  }

  function getAllSlides() {
    const customMap = getCustomSlideMap();
    const list = [];
    window.PRH_ORGANS.forEach(organ => {
      organ.slides.forEach(slide => {
        list.push({
          ...slide,
          organId: organ.id,
          organKo: organ.ko,
          organEn: organ.en,
          group: organ.group,
          resolvedSrc: customMap[slide.id] || slide.src || ""
        });
      });
    });
    return list;
  }

  function getAllChapterItems() {
    const items = [];
    window.PRH_ORGANS.forEach(organ => {
      organ.categories.forEach((cat, idx) => {
        items.push({
          organId: organ.id,
          organKo: organ.ko,
          group: organ.group,
          code: cat.code,
          ko: cat.ko,
          en: cat.en,
          idx
        });
      });
    });
    return items;
  }

  function setActiveNav(key) {
    document.querySelectorAll(".main-nav a").forEach(a => {
      a.classList.toggle("is-active", a.dataset.nav === key);
    });
  }

  /* ── Build Mobile Drawer Links ─────────────────────────────────────────── */
  function initMobileDrawer() {
    const organsHisto = window.PRH_ORGANS.filter(o => o.group === "histo");
    const organsCyto = window.PRH_ORGANS.filter(o => o.group === "cyto");

    drawerNav.innerHTML = `
      <a href="#/">홈 (Pathology Reference Hub)</a>
      <a href="#/go/chapters">진단 기준 색인 (빠른 찾기)</a>
      <div class="drawer-sep"></div>
      ${organsHisto.map(o => `<a href="#/organ/${o.id}">조직 · ${esc(o.ko)}</a>`).join("")}
      <div class="drawer-sep"></div>
      ${organsCyto.map(o => `<a href="#/organ/${o.id}">세포 · ${esc(o.ko)}</a>`).join("")}
      <div class="drawer-sep"></div>
      <a href="#/atlas">Digital Slide Atlas</a>
      <a href="#/links">대표 병리 참고 사이트 (19)</a>
      <a href="#/rules">협회 내규·관련 정보</a>
      <a href="#/cases">자문 증례 (엑셀 업로드)</a>
    `;
  }

  function closeDrawer() {
    mobileDrawer.hidden = true;
    menuToggleBtn.setAttribute("aria-expanded", "false");
  }

  /* ── Render Home Page ──────────────────────────────────────────────────── */
  function renderHome(scrollTarget) {
    clearInterval(carouselTimer);
    setActiveNav(scrollTarget || "");

    const chapters = getAllChapterItems();
    const allSlides = getAllSlides();
    const customMap = getCustomSlideMap();
    const featuredSlides = window.PRH_ORGANS.map(o => {
      const s = o.slides[Math.min(3, o.slides.length - 1)] || o.slides[0];
      return { ...s, organId: o.id, organKo: o.ko, organEn: o.en, resolvedSrc: customMap[s.id] || s.src || "" };
    });
    const histoOrgans = window.PRH_ORGANS.filter(o => o.group === "histo");
    const cytoOrgans = window.PRH_ORGANS.filter(o => o.group === "cyto");
    const storedCases = window.PRH_CASES.load();
    const totalLinks = window.PRH_LINKS.reduce((acc, g) => acc + g.items.length, 0);

    appEl.innerHTML = `
      <!-- 1. Clean Solid Editorial Hero (No Background Image, High Legibility) -->
      <section class="hero">
        <div class="wrap hero-layout">
          <div class="hero-content">
            <span class="hero-eyebrow">KH Medi Check · Department of Pathology</span>
            <h1>Pathology Reference Hub</h1>
            <p class="hero-sub">한국건강관리협회 병리과를 위한 국제 공인 조직·세포병리 진단 기준, 감별진단 포인트, 디지털 슬라이드 아틀라스 및 자문 증례 관리 포털</p>

            <form class="hero-search" id="heroSearchForm" role="search">
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/></svg>
              <input type="search" id="heroSearchInput" placeholder="진단명(SSL, HSIL, Bethesda IV, HGUC), IHC 표지자, 사이트 검색..." aria-label="진단 기준 즉시 검색" autocomplete="off">
              <button class="pill-btn pill-primary sm" type="submit">검색</button>
            </form>

            <div class="hero-actions">
              <a class="pill-btn pill-primary" href="#/go/chapters">진단 기준 색인</a>
              <a class="pill-btn pill-outline" href="#/atlas">Digital Slide Atlas</a>
              <a class="pill-btn pill-ghost" href="#/cases">자문 증례 관리</a>
            </div>
          </div>

          <div class="hero-stats-panel" aria-label="허브 수록 현황">
            <div class="hero-stat"><strong>7개 장기</strong><span>조직 4 · 세포 3 국제 기준</span></div>
            <div class="hero-stat"><strong>${chapters.length}개 범주</strong><span>WHO · Bethesda · Paris 2.0</span></div>
            <div class="hero-stat"><strong>${allSlides.length} 슬라이드</strong><span>공식 아틀라스 현미경 이미지</span></div>
            <div class="hero-stat"><strong>${totalLinks}개 사이트</strong><span>공인 병리 데이터베이스</span></div>
          </div>
        </div>
      </section>

      <!-- 2. Portal-Style Large Chapters / Diagnostic Index -->
      <section class="hub-section" id="chapters">
        <div class="wrap">
          <div class="portal-box">
            <div class="portal-box-bar">
              <h2>진단 기준 빠른 색인 (Diagnostic Chapters Index)</h2>
              <span class="portal-box-meta" id="chapterCountMeta">총 ${chapters.length}개 항목</span>
            </div>
            <div class="chapter-filter-bar">
              <input class="chapter-filter-input" id="chapterFilterInput" type="search" placeholder="한글·영문 빠른 찾기 (예: 선종, SSL, B3, AUS, HSIL, HGUC, HER2...)" aria-label="진단 색인 빠른 찾기">
              <div class="filter-pills" role="group" aria-label="분류 필터">
                <button class="filter-pill is-active" type="button" data-ch-group="all">전체</button>
                <button class="filter-pill" type="button" data-ch-group="histo">조직병리 (4)</button>
                <button class="filter-pill" type="button" data-ch-group="cyto">세포병리 (3)</button>
              </div>
            </div>
            <ul class="chapter-grid" id="chapterGrid"></ul>
          </div>
        </div>
      </section>

      <!-- 3. Histopathology Biopsy Section (4 Organs, 2x2 Grid) -->
      <section class="hub-section tinted" id="histo">
        <div class="wrap">
          <div class="section-head">
            <div>
              <span class="section-kicker">Histopathology Biopsy</span>
              <h2>조직병리 생검 국제 진단 기준</h2>
              <p>위 · 대장 · 유방 · 갑상선 생검의 WHO 5판, Revised Vienna, B분류 및 CNB 보고체계</p>
            </div>
            <a class="pill-btn pill-outline sm" href="#/links">조직병리 참고 사이트 ↗</a>
          </div>
          <div class="organ-tiles">
            ${histoOrgans.map(renderOrganTile).join("")}
          </div>
        </div>
      </section>

      <!-- 4. Cytopathology Section (ONLY 3 Cytopathology Organs, Clean 3-Column Row) -->
      <section class="hub-section" id="cyto">
        <div class="wrap">
          <div class="section-head">
            <div>
              <span class="section-kicker">Cytopathology</span>
              <h2>세포병리 국제 진단 기준</h2>
              <p>자궁경부 Bethesda 2014, 갑상선 Bethesda 2023 및 요 세포 Paris System 2.0 국제 공인 진단 기준</p>
            </div>
            <a class="pill-btn pill-outline sm" href="#/atlas">Digital Slide Atlas 보기</a>
          </div>
          <div class="organ-tiles cols-3">
            ${cytoOrgans.map(renderOrganTile).join("")}
          </div>
        </div>
      </section>

      <!-- 5. Dedicated Standalone Consultation Case Registry Section (Separated Column/Section) -->
      <section class="hub-section tinted" id="cases-section">
        <div class="wrap">
          <div class="cases-hub-card">
            <div>
              <span class="organ-badge" style="background:rgba(255,255,255,0.16);color:#FFFFFF">Consultation Case Registry</span>
              <h2>자문 증례 관리</h2>
              <p>병리과 자문 증례를 엑셀(.xlsx / .xls) 또는 CSV 파일로 일괄 업로드하고, 4개 핵심 항목별로 검색·필터링·정렬 및 엑셀 내보내기 할 수 있는 독립 관리 모듈입니다.</p>
              <div class="cases-field-pills">
                <span class="cases-field-pill">1. 병리번호</span>
                <span class="cases-field-pill">2. 장기</span>
                <span class="cases-field-pill">3. 감별진단</span>
                <span class="cases-field-pill">4. 최종 진단</span>
              </div>
              <div class="organ-tile-actions">
                <a class="pill-btn pill-accent" href="#/cases">자문 증례 관리 열기</a>
                <button class="pill-btn pill-ghost-dark" type="button" id="quickDownloadTplBtn">업로드 엑셀 양식 다운로드</button>
              </div>
            </div>

            <div class="cases-hub-preview">
              <div class="cases-hub-preview-head">
                <strong>최근 등록된 자문 증례</strong>
                <span class="cases-hub-count">총 ${storedCases.length}건</span>
              </div>
              ${storedCases.length ? `
                <ul class="cases-hub-list">
                  ${storedCases.slice(0, 3).map(c => `
                    <li>
                      <strong>${esc(c.pathologyNo)}</strong> [${esc(c.organ)}]<br>
                      ${esc(c.finalDiagnosis)}
                    </li>
                  `).join("")}
                </ul>
              ` : `
                <p style="margin:0;font-size:14.5px;color:rgba(255,255,255,0.84)">아직 등록된 자문 증례가 없습니다. <strong>자문 증례 관리 열기</strong>에서 엑셀(.xlsx/.csv) 파일을 끌어다 놓거나 예시 증례를 불러올 수 있습니다.</p>
              `}
            </div>
          </div>
        </div>
      </section>

      <!-- 6. Digital Slide Atlas Gallery (English-Only Diagnosis Titles, Uniform 4:3 Micrographs) -->
      <section class="hub-section" id="homeAtlas">
        <div class="wrap">
          <div class="section-head">
            <div>
              <span class="section-kicker">Digital Slide Atlas</span>
              <h2>대표 병리 소견 슬라이드 미리보기 (Microscopic Images)</h2>
              <p>공식 국제 병리 아틀라스의 대표적인 현미경 이미지를 동일한 비율로 제공합니다. 이미지를 클릭하면 확대·이동 뷰어가 열립니다.</p>
            </div>
            <a class="pill-btn pill-primary sm" href="#/atlas">전체 ${allSlides.length}개 슬라이드 보기</a>
          </div>
          <div class="carousel-wrap" id="slideCarousel"></div>
        </div>
      </section>

      <!-- 7. Quick Access: Reference Sites & KH Medi Check Rules -->
      <section class="hub-section tinted">
        <div class="wrap">
          <div class="section-head">
            <div>
              <span class="section-kicker">Instant Access</span>
              <h2>대표 병리 사이트 · 한국건강관리협회 내규</h2>
              <p>진단 중 즉시 참고할 수 있는 국제 병리 데이터베이스와 협회 내규·법령 링크</p>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <a class="pill-btn pill-outline sm" href="#/links">참고 사이트 전체 (${totalLinks})</a>
              <a class="pill-btn pill-primary sm" href="#/rules">협회 내규·관련 정보</a>
            </div>
          </div>
          <div class="links-grid">
            ${window.PRH_LINKS[0].items.slice(0, 4).map(item => `
              <a class="link-card" href="${esc(item.url)}" target="_blank" rel="noopener">
                <div>
                  <h4>${esc(item.name)}</h4>
                  <p>${esc(item.desc)}</p>
                </div>
                <span class="link-card-arrow" aria-hidden="true">↗</span>
              </a>
            `).join("")}
            <a class="link-card" href="#/rules">
              <div>
                <h4>한국건강관리협회 병리과 내규·관련 법령</h4>
                <p>협회 인트라넷 규정 바로가기 설정, 의료법·개인정보보호법·암관리법·대한병리학회·대한세포병리학회</p>
              </div>
              <span class="link-card-arrow" aria-hidden="true">→</span>
            </a>
            <a class="link-card" href="#/links">
              <div>
                <h4>자궁경부 · 갑상선 · 요 세포 공식 웹 아틀라스</h4>
                <p>Bethesda Web Atlas, Paris System Web Atlas, IARC, Eurocytology, NUS PathWeb 등 ${totalLinks}개 전체 보기</p>
              </div>
              <span class="link-card-arrow" aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>
    `;

    // Wire Hero Search
    const heroForm = document.getElementById("heroSearchForm");
    const heroInput = document.getElementById("heroSearchInput");
    heroForm.addEventListener("submit", e => {
      e.preventDefault();
      openGlobalSearch(heroInput.value.trim());
    });

    // Wire Quick Template Download
    document.getElementById("quickDownloadTplBtn")?.addEventListener("click", () => {
      const fmt = window.PRH_CASES.downloadTemplate();
      showToast(`자문 증례 업로드 양식(.${fmt})을 다운로드했습니다.`);
    });

    // Wire Chapter Index Filter
    const chapterInput = document.getElementById("chapterFilterInput");
    const chapterGrid = document.getElementById("chapterGrid");
    const chapterCountMeta = document.getElementById("chapterCountMeta");
    let activeChGroup = "all";

    function renderChapterItems() {
      const q = chapterInput.value.trim().toLowerCase();
      const filtered = chapters.filter(item => {
        if (activeChGroup !== "all" && item.group !== activeChGroup) return false;
        if (!q) return true;
        return `${item.organKo} ${item.code} ${item.ko} ${item.en}`.toLowerCase().includes(q);
      });
      chapterCountMeta.textContent = `${filtered.length}개 표시 / 총 ${chapters.length}개`;
      if (!filtered.length) {
        chapterGrid.innerHTML = `<li style="grid-column:1/-1;padding:18px 0;color:var(--ink-muted)">일치하는 진단 기준이 없습니다. 다른 키워드(예: SSL, HSIL, AUS, HGUC)를 입력해 보세요.</li>`;
        return;
      }
      chapterGrid.innerHTML = filtered.map(item => `
        <li>
          <a class="chapter-link" href="#/organ/${item.organId}?cat=${item.idx}">
            <span class="chapter-code ${item.group}">${esc(item.code)}</span>
            <span>
              ${esc(item.organKo)} · ${esc(item.ko)}
              <span class="chapter-sub">${esc(item.en)}</span>
            </span>
          </a>
        </li>
      `).join("");
    }

    chapterInput.addEventListener("input", renderChapterItems);
    document.querySelectorAll("[data-ch-group]").forEach(btn => {
      btn.addEventListener("click", () => {
        activeChGroup = btn.dataset.chGroup;
        document.querySelectorAll("[data-ch-group]").forEach(b => b.classList.toggle("is-active", b === btn));
        renderChapterItems();
      });
    });
    renderChapterItems();

    // Wire Horizontal Slide Carousel
    mountSlideCarousel(featuredSlides);

    if (scrollTarget) {
      requestAnimationFrame(() => {
        document.getElementById(scrollTarget)?.scrollIntoView({ behavior: "smooth" });
      });
    }
  }

  function renderOrganTile(organ) {
    const isCyto = organ.group === "cyto";
    return `
      <article class="organ-tile">
        <div>
          <div class="organ-tile-top">
            <div>
              <span class="organ-badge ${isCyto ? "cyto" : ""}">${esc(organ.groupLabel)} · ${esc(organ.specimen)}</span>
              <h3>${esc(organ.ko)}</h3>
              <span class="organ-en">${esc(organ.en)}</span>
            </div>
            <div class="organ-icon-box ${isCyto ? "cyto" : ""}">
              ${window.PRH_ICONS[organ.icon] || ""}
            </div>
          </div>
          <p class="organ-summary" style="margin-top:14px">${esc(organ.summary)}</p>
        </div>
        <div>
          <div class="organ-meta-line" style="margin-bottom:14px">
            <span class="organ-meta-chip">${esc(organ.standardShort)}</span>
            <span class="organ-meta-chip">진단 ${organ.categories.length} · 감별 ${organ.differentials.length} · 슬라이드 ${organ.slides.length}</span>
          </div>
          <div class="organ-tile-actions">
            <a class="pill-btn pill-primary sm" href="#/organ/${organ.id}">진단 기준</a>
            <a class="pill-btn pill-outline sm" href="#/organ/${organ.id}?tab=diff">감별·유의점</a>
            <a class="pill-btn pill-ghost sm" href="#/organ/${organ.id}?tab=slides">Slides</a>
          </div>
        </div>
      </article>
    `;
  }

  function mountSlideCarousel(slides) {
    const container = document.getElementById("slideCarousel");
    if (!container || !slides.length) return;
    carouselIndex = carouselIndex % slides.length;

    function draw() {
      const s = slides[carouselIndex];
      const visualHtml = s.resolvedSrc
        ? `<img src="${esc(s.resolvedSrc)}" alt="${esc(s.title)}">`
        : window.renderSlideSchematic(s, s.organId);

      container.innerHTML = `
        <div class="carousel-stage">
          <div class="carousel-visual" id="carouselVisualTrigger" title="Click to open interactive zoom viewer">
            ${visualHtml}
            <span class="slide-zoom-hint">Click to Zoom · 4:3</span>
          </div>
          <div class="carousel-info">
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
              <span class="code-pill">${esc(s.code)}</span>
              <span class="organ-tag">${esc(s.organEn)} · ${esc(s.stain)} (${esc(s.magnification)})</span>
            </div>
            <h3>${esc(s.title)}</h3>
            <p style="margin:0;color:var(--ink-secondary);font-size:15.5px">${esc(s.caption)}</p>
            <ul class="carousel-findings">
              ${(s.findings || []).map(f => `<li>${esc(f)}</li>`).join("")}
            </ul>
            ${s.sourceCredit ? `<p class="carousel-credit">Image Source: ${esc(s.sourceCredit)}</p>` : ""}
            <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:4px">
              <button class="pill-btn pill-primary sm" type="button" id="carouselOpenViewer">확대 뷰어 열기</button>
              <a class="pill-btn pill-outline sm" href="${esc(s.atlasUrl)}" target="_blank" rel="noopener">Official Atlas ↗</a>
              <a class="pill-btn pill-ghost sm" href="#/organ/${s.organId}">진단 기준 보기</a>
            </div>
          </div>
        </div>
        <div class="carousel-thumbs">
          ${slides.map((item, i) => `
            <button class="carousel-thumb ${i === carouselIndex ? "is-active" : ""}" type="button" data-slide-idx="${i}">
              <span>${esc(item.organEn)} · ${esc(item.code)}</span>
              <strong>${esc(item.title)}</strong>
            </button>
          `).join("")}
        </div>
        <div class="carousel-bar">
          <div class="carousel-dots" aria-label="슬라이드 선택">
            ${slides.map((_, i) => `<button class="carousel-dot ${i === carouselIndex ? "is-active" : ""}" type="button" data-slide-idx="${i}" aria-label="${i + 1}번 슬라이드"></button>`).join("")}
          </div>
          <div class="carousel-nav-btns">
            <button class="pill-btn pill-ghost sm" type="button" id="carouselPrevBtn" aria-label="이전 슬라이드">‹ 이전</button>
            <button class="pill-btn pill-ghost sm" type="button" id="carouselNextBtn" aria-label="다음 슬라이드">다음 ›</button>
            <button class="pill-btn pill-outline sm" type="button" id="carouselTogglePlay">${carouselPlaying ? "❚❚ 일시정지" : "▶ 자동재생"}</button>
          </div>
        </div>
      `;

      document.getElementById("carouselVisualTrigger")?.addEventListener("click", () => openSlideViewer(s));
      document.getElementById("carouselOpenViewer")?.addEventListener("click", () => openSlideViewer(s));
      document.getElementById("carouselPrevBtn")?.addEventListener("click", () => {
        carouselIndex = (carouselIndex - 1 + slides.length) % slides.length;
        draw();
      });
      document.getElementById("carouselNextBtn")?.addEventListener("click", () => {
        carouselIndex = (carouselIndex + 1) % slides.length;
        draw();
      });
      document.getElementById("carouselTogglePlay")?.addEventListener("click", () => {
        carouselPlaying = !carouselPlaying;
        restartTimer();
        draw();
      });
      container.querySelectorAll("[data-slide-idx]").forEach(btn => {
        btn.addEventListener("click", () => {
          carouselIndex = Number(btn.dataset.slideIdx);
          draw();
        });
      });
    }

    function restartTimer() {
      clearInterval(carouselTimer);
      if (carouselPlaying) {
        carouselTimer = setInterval(() => {
          if (!document.getElementById("slideCarousel")) {
            clearInterval(carouselTimer);
            return;
          }
          carouselIndex = (carouselIndex + 1) % slides.length;
          draw();
        }, 6500);
      }
    }

    draw();
    restartTimer();
  }

  /* ── Render Organ Detail Page ──────────────────────────────────────────── */
  function renderOrganDetail(organId, params) {
    clearInterval(carouselTimer);
    const organ = window.PRH_ORGANS.find(o => o.id === organId);
    if (!organ) {
      renderHome();
      return;
    }

    setActiveNav(organ.group);
    const activeTab = params.get("tab") || "criteria";
    const highlightCat = params.has("cat") ? Number(params.get("cat")) : -1;
    const customMap = getCustomSlideMap();

    appEl.innerHTML = `
      <section class="detail-hero">
        <div class="wrap">
          <nav class="breadcrumb" aria-label="현재 위치">
            <a href="#/">홈</a>
            <span>›</span>
            <a href="#/go/${organ.group}">${esc(organ.groupLabel)}</a>
            <span>›</span>
            <strong>${esc(organ.ko)}</strong>
          </nav>

          <div class="detail-header-row">
            <div>
              <span class="organ-badge ${organ.group === "cyto" ? "cyto" : ""}">${esc(organ.groupLabel)} · ${esc(organ.specimen)}</span>
              <h1>${esc(organ.ko)} <span style="font-weight:600;color:var(--ink-muted);font-size:0.62em">${esc(organ.en)}</span></h1>
              <p class="detail-system">${esc(organ.system)}</p>
              <p class="detail-summary">${esc(organ.summary)}</p>
            </div>
            <div class="organ-icon-box ${organ.group === "cyto" ? "cyto" : ""}" style="width:76px;height:76px">
              ${window.PRH_ICONS[organ.icon] || ""}
            </div>
          </div>

          <div class="organ-switcher" aria-label="다른 장기로 이동">
            ${window.PRH_ORGANS.map(o => `
              <a class="organ-switch-chip ${o.id === organ.id ? "is-active" : ""}" href="#/organ/${o.id}">${esc(o.ko)}</a>
            `).join("")}
          </div>
        </div>
      </section>

      <div class="detail-tabs">
        <div class="wrap detail-tabs-inner" role="tablist">
          <button class="tab-btn ${activeTab === "criteria" ? "is-active" : ""}" type="button" data-tab="criteria">국제 진단 기준 (${organ.categories.length})</button>
          <button class="tab-btn ${activeTab === "diff" ? "is-active" : ""}" type="button" data-tab="diff">감별진단 포인트 (${organ.differentials.length})</button>
          <button class="tab-btn ${activeTab === "pitfalls" ? "is-active" : ""}" type="button" data-tab="pitfalls">오진 방지 유의점 (${organ.pitfalls.length})</button>
          <button class="tab-btn ${activeTab === "slides" ? "is-active" : ""}" type="button" data-tab="slides">Digital Slides (${organ.slides.length})</button>
          <button class="tab-btn ${activeTab === "links" ? "is-active" : ""}" type="button" data-tab="links">참고 사이트 · 문헌</button>
        </div>
      </div>

      <section class="detail-body">
        <div class="wrap" id="organTabContent"></div>
      </section>
    `;

    const tabContent = document.getElementById("organTabContent");

    function drawTab(tabName) {
      document.querySelectorAll(".tab-btn").forEach(b => b.classList.toggle("is-active", b.dataset.tab === tabName));

      if (tabName === "criteria") {
        tabContent.innerHTML = `
          <div class="criteria-list">
            ${organ.categories.map((cat, idx) => `
              <article class="criteria-card" id="cat-${idx}" style="${idx === highlightCat ? "border-color:var(--crimson);box-shadow:0 0 0 3px rgba(217,0,74,0.14)" : ""}">
                <div class="criteria-card-head">
                  <div class="criteria-title-wrap">
                    <span class="code-pill">${esc(cat.code)}</span>
                    <h3>${esc(cat.ko)}</h3>
                    <span class="criteria-en">${esc(cat.en)}</span>
                  </div>
                  ${cat.risk ? `<span class="risk-pill">${esc(cat.risk)}</span>` : ""}
                </div>
                <ul class="criteria-points">
                  ${cat.criteria.map(pt => `<li>${esc(pt)}</li>`).join("")}
                </ul>
                ${cat.management ? `<div class="management-line"><strong>권고 처치 · 보고 포인트:</strong> ${esc(cat.management)}</div>` : ""}
              </article>
            `).join("")}
          </div>

          ${organ.showNCChart ? `
            <div style="margin-top:28px">
              <h3 style="margin:0 0 8px;font-size:20px;color:var(--navy)">N/C 비율 시각 기준 (The Paris System 2.0)</h3>
              <p style="margin:0;font-size:15.5px;color:var(--ink-secondary)">AUC 진단 컷오프는 N/C ≥0.5, SHGUC/HGUC는 N/C >0.7을 기준으로 평가합니다.</p>
              ${window.renderNCRatioChart()}
            </div>
          ` : ""}

          ${(organ.tables || []).map(tbl => `
            <div class="ref-table-wrap">
              <div class="ref-table-title">${esc(tbl.title)}</div>
              <div class="table-scroll">
                <table class="ref-table">
                  <thead>
                    <tr>${tbl.headers.map(h => `<th>${esc(h)}</th>`).join("")}</tr>
                  </thead>
                  <tbody>
                    ${tbl.rows.map(r => `<tr>${r.map(cell => `<td>${esc(cell)}</td>`).join("")}</tr>`).join("")}
                  </tbody>
                </table>
              </div>
            </div>
          `).join("")}
        `;

        if (highlightCat >= 0) {
          requestAnimationFrame(() => {
            document.getElementById(`cat-${highlightCat}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
          });
        }
      } else if (tabName === "diff") {
        tabContent.innerHTML = `
          <div class="diff-grid">
            ${organ.differentials.map(d => `
              <article class="diff-card">
                <div class="diff-vs">
                  <span>${esc(d.a)}</span>
                  <span class="vs-tag">VS</span>
                  <span>${esc(d.b)}</span>
                </div>
                <ul>
                  ${d.points.map(p => `<li>${esc(p)}</li>`).join("")}
                </ul>
                <div class="diff-aids"><strong>보조 염색 · 분자검사:</strong> ${esc(d.ancillary)}</div>
              </article>
            `).join("")}
          </div>
          <div style="margin-top:32px">
            <h3 style="margin:0 0 14px;font-size:21px;color:var(--navy)">오진 방지를 위한 핵심 유의점</h3>
            <div class="pitfall-list">
              ${organ.pitfalls.map(renderPitfallItem).join("")}
            </div>
          </div>
        `;
      } else if (tabName === "pitfalls") {
        tabContent.innerHTML = `
          <div class="pitfall-list">
            ${organ.pitfalls.map(renderPitfallItem).join("")}
          </div>
        `;
      } else if (tabName === "slides") {
        const organSlides = organ.slides.map(s => ({
          ...s,
          organId: organ.id,
          organKo: organ.ko,
          organEn: organ.en,
          resolvedSrc: customMap[s.id] || s.src || ""
        }));
        tabContent.innerHTML = `
          <div class="portal-box" style="margin-bottom:22px">
            <div class="portal-box-bar">
              <h3>Digital Slide Atlas — ${esc(organ.en)}</h3>
              <span class="portal-box-meta">${organSlides.length} Microscopic Images (Uniform 4:3)</span>
            </div>
            <div style="padding:16px 24px;font-size:15px;color:var(--ink-secondary)">
              각 슬라이드 카드를 클릭하면 <strong>확대/축소(100–400%)·드래그 이동이 가능한 인터랙티브 뷰어</strong>가 열립니다. 뷰어 내에서 자체 스캔 이미지 교체 및 공식 아틀라스 원문 확인이 가능합니다.
            </div>
          </div>
          <div class="slides-grid">
            ${organSlides.map(renderSlideCard).join("")}
          </div>
        `;
        wireSlideCards(tabContent, organSlides);
      } else if (tabName === "links") {
        tabContent.innerHTML = `
          <h3 style="margin:0 0 14px;font-size:20px;color:var(--navy)">${esc(organ.ko)} 관련 대표 참고 사이트</h3>
          <div class="links-grid" style="margin-bottom:32px">
            ${organ.links.map(l => `
              <a class="link-card" href="${esc(l.url)}" target="_blank" rel="noopener">
                <div>
                  <h4>${esc(l.label)}</h4>
                  <p>${esc(l.url)}</p>
                </div>
                <span class="link-card-arrow" aria-hidden="true">↗</span>
              </a>
            `).join("")}
          </div>
          <div class="portal-box">
            <div class="portal-box-bar">
              <h3>핵심 참고 문헌 (Primary International Guidelines)</h3>
            </div>
            <div style="padding:20px 24px">
              <ol class="ref-list">
                ${organ.refs.map(r => `<li>${esc(r)}</li>`).join("")}
              </ol>
            </div>
          </div>
        `;
      }
    }

    document.querySelectorAll(".tab-btn").forEach(btn => {
      btn.addEventListener("click", () => drawTab(btn.dataset.tab));
    });

    drawTab(activeTab);
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function renderPitfallItem(pf) {
    const labelMap = { high: "핵심 주의", medium: "오진 경계", info: "정도관리" };
    return `
      <div class="pitfall-item ${esc(pf.level || "info")}">
        <span class="pitfall-badge">${labelMap[pf.level] || "참고"}</span>
        <p>${esc(pf.text)}</p>
      </div>
    `;
  }

  function renderSlideCard(s) {
    const mediaHtml = s.resolvedSrc
      ? `<img src="${esc(s.resolvedSrc)}" alt="${esc(s.title)}" loading="lazy">`
      : window.renderSlideSchematic(s, s.organId);

    return `
      <article class="slide-card">
        <div class="slide-media" data-open-slide="${esc(s.id)}">
          ${mediaHtml}
          <span class="slide-zoom-hint">Zoom Viewer</span>
        </div>
        <div class="slide-body">
          <div class="slide-meta-row">
            <span class="code-pill" style="padding:2px 9px;font-size:12px">${esc(s.code)}</span>
            <span>${esc(s.organEn)} · ${esc(s.stain)}</span>
          </div>
          <h4>${esc(s.title)}</h4>
          <p>${esc(s.caption)}</p>
          ${s.sourceCredit ? `<span class="slide-source">${esc(s.sourceCredit)}</span>` : ""}
          <div class="slide-card-actions">
            <button class="pill-btn pill-primary sm" type="button" data-open-slide="${esc(s.id)}">확대 뷰어</button>
            <a class="pill-btn pill-outline sm" href="${esc(s.atlasUrl)}" target="_blank" rel="noopener">Official Atlas ↗</a>
          </div>
        </div>
      </article>
    `;
  }

  function wireSlideCards(root, slideList) {
    const byId = new Map(slideList.map(s => [s.id, s]));
    root.querySelectorAll("[data-open-slide]").forEach(el => {
      el.addEventListener("click", () => {
        const s = byId.get(el.dataset.openSlide);
        if (s) openSlideViewer(s);
      });
    });
  }

  /* ── Render Digital Slide Atlas Page (English Diagnosis Names, Uniform 4:3) */
  function renderAtlas() {
    clearInterval(carouselTimer);
    setActiveNav("atlas");
    const allSlides = getAllSlides();

    appEl.innerHTML = `
      <section class="detail-hero">
        <div class="wrap">
          <nav class="breadcrumb"><a href="#/">홈</a><span>›</span><strong>Digital Slide Atlas</strong></nav>
          <h1>Digital Slide Atlas</h1>
          <p class="detail-summary">Representative Microscopic (Histologic &amp; Cytologic) Images across all 7 diagnostic domains (${allSlides.length} slides, uniform 4:3 display). All diagnostic titles are standardized in English.</p>
        </div>
      </section>

      <section class="hub-section">
        <div class="wrap">
          <div class="case-filter-row" style="margin-bottom:22px">
            <input type="search" id="atlasSearch" placeholder="Search English diagnosis, stain, or feature (e.g., SSL, DCIS, Koilocytosis, HGUC, Decoy)...">
            <select id="atlasOrganFilter" aria-label="Filter by Organ">
              <option value="all">All Organs (${allSlides.length})</option>
              ${window.PRH_ORGANS.map(o => `<option value="${o.id}">${esc(o.en)} (${o.slides.length})</option>`).join("")}
            </select>
          </div>
          <div class="slides-grid" id="atlasGrid"></div>
        </div>
      </section>
    `;

    const searchInput = document.getElementById("atlasSearch");
    const organSelect = document.getElementById("atlasOrganFilter");
    const grid = document.getElementById("atlasGrid");

    function draw() {
      const q = searchInput.value.trim().toLowerCase();
      const org = organSelect.value;
      const filtered = allSlides.filter(s => {
        if (org !== "all" && s.organId !== org) return false;
        if (!q) return true;
        return `${s.organEn} ${s.organKo} ${s.code} ${s.title} ${s.stain} ${s.caption} ${(s.findings || []).join(" ")}`.toLowerCase().includes(q);
      });
      if (!filtered.length) {
        grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1">No matching slides found.</div>`;
        return;
      }
      grid.innerHTML = filtered.map(renderSlideCard).join("");
      wireSlideCards(grid, filtered);
    }

    searchInput.addEventListener("input", draw);
    organSelect.addEventListener("change", draw);
    draw();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  /* ── Render Reference Links Directory Page ─────────────────────────────── */
  function renderLinks() {
    clearInterval(carouselTimer);
    setActiveNav("links");
    const total = window.PRH_LINKS.reduce((a, g) => a + g.items.length, 0);

    appEl.innerHTML = `
      <section class="detail-hero">
        <div class="wrap">
          <nav class="breadcrumb"><a href="#/">홈</a><span>›</span><strong>대표 병리 참고 사이트</strong></nav>
          <h1>대표 병리 참고 사이트 (${total})</h1>
          <p class="detail-summary">WHO 블루북, PathologyOutlines, Bethesda/Paris 공식 웹 아틀라스, Eurocytology, 대한세포병리학회 등 검증된 조직·세포병리 참고 사이트를 즉시 찾을 수 있습니다.</p>
        </div>
      </section>

      <section class="hub-section">
        <div class="wrap">
          <div class="case-filter-row" style="margin-bottom:24px">
            <input type="search" id="linksSearchInput" placeholder="사이트 이름, 설명, 장기 키워드 검색 (예: WHO, Bethesda, Paris, NUS, 학회)...">
            <select id="linksGroupSelect" aria-label="분류 필터">
              <option value="all">전체 분류 (${total})</option>
              ${window.PRH_LINKS.map(g => `<option value="${g.id}">${esc(g.group)} (${g.items.length})</option>`).join("")}
            </select>
          </div>
          <div id="linksContainer"></div>
        </div>
      </section>
    `;

    const input = document.getElementById("linksSearchInput");
    const select = document.getElementById("linksGroupSelect");
    const container = document.getElementById("linksContainer");

    function draw() {
      const q = input.value.trim().toLowerCase();
      const grp = select.value;
      const html = window.PRH_LINKS.filter(g => grp === "all" || g.id === grp).map(g => {
        const items = g.items.filter(it => !q || `${it.name} ${it.desc} ${(it.tags || []).join(" ")}`.toLowerCase().includes(q));
        if (!items.length) return "";
        return `
          <div style="margin-bottom:32px">
            <div class="section-head" style="margin-bottom:14px">
              <div>
                <span class="section-kicker">${esc(g.en)}</span>
                <h2 style="font-size:23px">${esc(g.group)}</h2>
              </div>
            </div>
            <div class="links-grid">
              ${items.map(it => `
                <a class="link-card" href="${esc(it.url)}" target="_blank" rel="noopener">
                  <div>
                    <h4>${esc(it.name)}</h4>
                    <p>${esc(it.desc)}</p>
                  </div>
                  <span class="link-card-arrow" aria-hidden="true">↗</span>
                </a>
              `).join("")}
            </div>
          </div>
        `;
      }).join("");

      container.innerHTML = html || `<div class="empty-state">검색 조건에 맞는 참고 사이트가 없습니다.</div>`;
    }

    input.addEventListener("input", draw);
    select.addEventListener("change", draw);
    draw();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  /* ── Render KH Medi Check Rules & Related Info Page ────────────────────── */
  function renderRules() {
    clearInterval(carouselTimer);
    setActiveNav("rules");
    const intranetUrl = getIntranetUrl();
    const externalRules = window.PRH_RULES.filter(r => !r.internal);

    appEl.innerHTML = `
      <section class="detail-hero">
        <div class="wrap">
          <nav class="breadcrumb"><a href="#/">홈</a><span>›</span><strong>한국건강관리협회 내규 · 관련 정보</strong></nav>
          <h1>한국건강관리협회 내규 및 관련 정보</h1>
          <p class="detail-summary">병리과 업무 내규(인트라넷) 바로가기와 의료법·개인정보보호법·암관리법, 국가암검진 및 국내 병리·세포병리학회 링크를 모아두었습니다.</p>
        </div>
      </section>

      <section class="hub-section">
        <div class="wrap">
          <div class="intranet-banner">
            <span class="organ-badge" style="background:rgba(255,255,255,0.16);color:#FFFFFF">KH Medi Check Intranet</span>
            <h3>한국건강관리협회 병리과 내규·규정 (인트라넷)</h3>
            <p>검체 접수·고정·제작 SOP, 병리 보고서 작성 기준, 정도관리 및 자문 의뢰 내규 인트라넷 주소를 등록하면 원클릭으로 열립니다.</p>
            <form class="intranet-config" id="intranetForm">
              <input type="url" id="intranetUrlInput" value="${esc(intranetUrl)}" placeholder="https://intranet.kahp.or.kr/... 협회 내규 주소 입력 후 저장" aria-label="협회 내규 인트라넷 URL">
              <button class="pill-btn pill-accent sm" type="submit">주소 저장</button>
              ${intranetUrl ? `<a class="pill-btn pill-ghost-dark sm" href="${esc(intranetUrl)}" target="_blank" rel="noopener">내규 바로 열기 ↗</a>` : ""}
            </form>
          </div>

          <div class="links-grid">
            ${externalRules.map(r => `
              <a class="link-card" href="${esc(r.url)}" target="_blank" rel="noopener">
                <div>
                  <span class="organ-badge" style="margin-bottom:6px">${esc(r.category)}</span>
                  <h4>${esc(r.name)}</h4>
                  <p>${esc(r.desc)}</p>
                </div>
                <span class="link-card-arrow" aria-hidden="true">↗</span>
              </a>
            `).join("")}
          </div>
        </div>
      </section>
    `;

    document.getElementById("intranetForm").addEventListener("submit", e => {
      e.preventDefault();
      const val = document.getElementById("intranetUrlInput").value.trim();
      setIntranetUrl(val);
      showToast(val ? "협회 내규 인트라넷 주소를 저장했습니다." : "등록된 인트라넷 주소를 초기화했습니다.");
      renderRules();
    });
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  /* ── Render Consultation Cases Page (자문 증례) ────────────────────────── */
  function renderCases() {
    clearInterval(carouselTimer);
    setActiveNav("cases");

    appEl.innerHTML = `
      <section class="detail-hero">
        <div class="wrap">
          <nav class="breadcrumb"><a href="#/">홈</a><span>›</span><strong>자문 증례 관리</strong></nav>
          <h1>자문 증례 (Consultation Cases)</h1>
          <p class="detail-summary">엑셀(.xlsx, .xls) 또는 CSV 파일로 <strong>병리번호 · 장기 · 감별진단 · 최종 진단</strong> 항목을 일괄 업로드하고 검색·필터링·엑셀 내보내기 할 수 있습니다. 데이터는 현재 브라우저(localStorage)에 안전하게 저장됩니다.</p>
        </div>
      </section>

      <section class="hub-section">
        <div class="wrap">
          <div class="dropzone" id="excelDropzone">
            <svg viewBox="0 0 48 48" width="44" height="44" fill="none" stroke="var(--navy)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="margin:0 auto" aria-hidden="true">
              <path d="M24 30V10M16 18l8-8 8 8"/>
              <path d="M10 30v6a4 4 0 0 0 4 4h20a4 4 0 0 0 4-4v-6"/>
            </svg>
            <h3>엑셀(.xlsx / .xls) 또는 CSV 파일 업로드</h3>
            <p>파일을 여기에 끌어다 놓거나 아래 버튼으로 선택하세요. 첫 줄 헤더(병리번호, 장기, 감별진단, 최종 진단)를 자동 인식하며, 같은 병리번호는 최신 내용으로 업데이트됩니다.</p>
            <div class="dropzone-actions">
              <label class="pill-btn pill-primary sm">
                엑셀/CSV 파일 선택
                <input type="file" id="excelFileInput" accept=".xlsx,.xls,.csv" hidden>
              </label>
              <button class="pill-btn pill-outline sm" type="button" id="downloadTemplateBtn">업로드 양식 다운로드 (.xlsx)</button>
              <button class="pill-btn pill-ghost sm" type="button" id="exportCasesBtn">현재 목록 엑셀 내보내기</button>
              <button class="pill-btn pill-ghost sm" type="button" id="loadSampleCasesBtn">예시 증례 불러오기</button>
            </div>
          </div>

          <div class="case-form-card">
            <h3 style="margin:0 0 14px;font-size:17px;color:var(--navy)">개별 자문 증례 직접 등록</h3>
            <form class="case-form-grid" id="addCaseForm">
              <div class="field-group">
                <label for="caseNoInput">병리번호 *</label>
                <input id="caseNoInput" required placeholder="예: S26-02104">
              </div>
              <div class="field-group">
                <label for="caseOrganInput">장기 *</label>
                <select id="caseOrganInput">
                  <option value="위">위</option>
                  <option value="대장">대장</option>
                  <option value="유방">유방</option>
                  <option value="갑상선(조직)">갑상선(조직)</option>
                  <option value="자궁경부">자궁경부</option>
                  <option value="갑상선 세포">갑상선 세포</option>
                  <option value="요 세포">요 세포</option>
                  <option value="기타">기타</option>
                </select>
              </div>
              <div class="field-group">
                <label for="caseDiffInput">감별진단 *</label>
                <input id="caseDiffInput" required placeholder="예: 재생성 이형 vs 저등급 이형성">
              </div>
              <div class="field-group">
                <label for="caseFinalInput">최종 진단 *</label>
                <input id="caseFinalInput" required placeholder="예: Low-grade dysplasia (Vienna C3)">
              </div>
              <button class="pill-btn pill-primary sm" type="submit" style="height:46px">증례 추가</button>
            </form>
          </div>

          <div class="case-filter-row">
            <input type="search" id="caseSearchInput" value="${esc(caseState.search)}" placeholder="병리번호, 장기, 감별진단, 최종 진단 검색...">
            <select id="caseOrganFilter" aria-label="장기 필터"></select>
            <button class="pill-btn pill-ghost sm" type="button" id="clearAllCasesBtn">전체 비우기</button>
          </div>

          <div class="cases-table-wrap">
            <div class="table-scroll">
              <table class="cases-table">
                <thead>
                  <tr>
                    <th><button type="button" data-sort="pathologyNo">병리번호 ↕</button></th>
                    <th><button type="button" data-sort="organ">장기 ↕</button></th>
                    <th><button type="button" data-sort="differential">감별진단 ↕</button></th>
                    <th><button type="button" data-sort="finalDiagnosis">최종 진단 ↕</button></th>
                    <th><button type="button" data-sort="updatedAt">등록일 ↕</button></th>
                    <th>관리</th>
                  </tr>
                </thead>
                <tbody id="casesTableBody"></tbody>
              </table>
            </div>
          </div>
          <p id="casesCountSummary" style="margin:12px 4px 0;font-size:14px;font-weight:600;color:var(--ink-muted)"></p>
        </div>
      </section>
    `;

    const dropzone = document.getElementById("excelDropzone");
    const fileInput = document.getElementById("excelFileInput");
    const searchInput = document.getElementById("caseSearchInput");
    const organFilter = document.getElementById("caseOrganFilter");
    const tbody = document.getElementById("casesTableBody");
    const summaryEl = document.getElementById("casesCountSummary");

    function refreshTable() {
      const all = window.PRH_CASES.load();
      const organs = Array.from(new Set(all.map(c => c.organ))).sort();
      const prevOrgan = caseState.organ;
      organFilter.innerHTML = `<option value="all">전체 장기 (${all.length}건)</option>` +
        organs.map(o => `<option value="${esc(o)}" ${o === prevOrgan ? "selected" : ""}>${esc(o)}</option>`).join("");

      const q = caseState.search.trim().toLowerCase();
      let filtered = all.filter(c => {
        if (caseState.organ !== "all" && c.organ !== caseState.organ) return false;
        if (!q) return true;
        return `${c.pathologyNo} ${c.organ} ${c.differential} ${c.finalDiagnosis}`.toLowerCase().includes(q);
      });

      filtered.sort((a, b) => {
        const av = String(a[caseState.sortKey] || "").toLowerCase();
        const bv = String(b[caseState.sortKey] || "").toLowerCase();
        const cmp = av.localeCompare(bv, "ko");
        return caseState.sortDir === "asc" ? cmp : -cmp;
      });

      summaryEl.textContent = `표시 ${filtered.length}건 / 전체 저장 ${all.length}건 (브라우저 localStorage 저장)`;

      if (!filtered.length) {
        tbody.innerHTML = `<tr><td colspan="6" class="empty-state">등록된 자문 증례가 없습니다. 위에서 엑셀(.xlsx/.csv) 파일을 업로드하거나 <strong>예시 증례 불러오기</strong>를 눌러 기능을 바로 테스트해 보세요.</td></tr>`;
        return;
      }

      tbody.innerHTML = filtered.map(c => `
        <tr>
          <td class="case-num">${esc(c.pathologyNo)}</td>
          <td><span class="organ-tag">${esc(c.organ)}</span></td>
          <td>${esc(c.differential)}</td>
          <td><strong>${esc(c.finalDiagnosis)}</strong></td>
          <td style="white-space:nowrap;color:var(--ink-muted)">${esc(c.updatedAt || "—")}</td>
          <td><button class="del-btn" type="button" data-del-case="${esc(c.pathologyNo)}">삭제</button></td>
        </tr>
      `).join("");

      tbody.querySelectorAll("[data-del-case]").forEach(btn => {
        btn.addEventListener("click", () => {
          window.PRH_CASES.removeByNo(btn.dataset.delCase);
          showToast(`증례(${btn.dataset.delCase})를 삭제했습니다.`);
          refreshTable();
        });
      });
    }

    async function handleFiles(files) {
      if (!files || !files.length) return;
      try {
        const res = await window.PRH_CASES.importFile(files[0]);
        showToast(`업로드 완료 — 신규 ${res.added}건, 업데이트 ${res.updated}건 (총 ${res.total}건)`);
        refreshTable();
      } catch (err) {
        showToast(err.message || "파일 처리 중 오류가 발생했습니다.");
      }
      fileInput.value = "";
    }

    fileInput.addEventListener("change", () => handleFiles(fileInput.files));
    dropzone.addEventListener("dragover", e => {
      e.preventDefault();
      dropzone.classList.add("is-dragover");
    });
    dropzone.addEventListener("dragleave", () => dropzone.classList.remove("is-dragover"));
    dropzone.addEventListener("drop", e => {
      e.preventDefault();
      dropzone.classList.remove("is-dragover");
      handleFiles(e.dataTransfer.files);
    });

    document.getElementById("downloadTemplateBtn").addEventListener("click", () => {
      const fmt = window.PRH_CASES.downloadTemplate();
      showToast(`자문 증례 양식 파일(.${fmt})을 다운로드했습니다.`);
    });

    document.getElementById("exportCasesBtn").addEventListener("click", () => {
      const list = window.PRH_CASES.load();
      if (!list.length) {
        showToast("내보낼 자문 증례가 없습니다.");
        return;
      }
      const fmt = window.PRH_CASES.exportExcel(list, "KH_자문증례_목록");
      showToast(`총 ${list.length}건을 .${fmt} 파일로 내보냈습니다.`);
    });

    document.getElementById("loadSampleCasesBtn").addEventListener("click", () => {
      const merged = window.PRH_CASES.loadSamples();
      showToast(`예시 자문 증례를 불러왔습니다 (총 ${merged.length}건).`);
      refreshTable();
    });

    document.getElementById("clearAllCasesBtn").addEventListener("click", () => {
      const list = window.PRH_CASES.load();
      if (!list.length) return;
      if (confirm(`저장된 자문 증례 ${list.length}건을 모두 삭제할까요?`)) {
        window.PRH_CASES.clearAll();
        showToast("모든 자문 증례를 삭제했습니다.");
        refreshTable();
      }
    });

    document.getElementById("addCaseForm").addEventListener("submit", e => {
      e.preventDefault();
      const res = window.PRH_CASES.addSingle({
        pathologyNo: document.getElementById("caseNoInput").value,
        organ: document.getElementById("caseOrganInput").value,
        differential: document.getElementById("caseDiffInput").value,
        finalDiagnosis: document.getElementById("caseFinalInput").value
      });
      e.target.reset();
      showToast(res.mode === "updated" ? "동일 병리번호 증례를 업데이트했습니다." : "새 자문 증례를 등록했습니다.");
      refreshTable();
    });

    searchInput.addEventListener("input", () => {
      caseState.search = searchInput.value;
      refreshTable();
    });
    organFilter.addEventListener("change", () => {
      caseState.organ = organFilter.value;
      refreshTable();
    });
    document.querySelectorAll("[data-sort]").forEach(btn => {
      btn.addEventListener("click", () => {
        const k = btn.dataset.sort;
        if (caseState.sortKey === k) {
          caseState.sortDir = caseState.sortDir === "asc" ? "desc" : "asc";
        } else {
          caseState.sortKey = k;
          caseState.sortDir = "asc";
        }
        refreshTable();
      });
    });

    refreshTable();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  /* ── Interactive Digital Slide Pan & Zoom Viewer ───────────────────────── */
  function applyViewerTransform() {
    const canvas = document.getElementById("viewerCanvas");
    const readout = document.getElementById("zoomReadout");
    canvas.style.transform = `translate(${viewerPan.x}px, ${viewerPan.y}px) scale(${viewerZoom})`;
    readout.textContent = `${Math.round(viewerZoom * 100)}%`;
  }

  function openSlideViewer(slide) {
    currentViewerSlide = slide;
    viewerZoom = 1;
    viewerPan = { x: 0, y: 0 };

    const customMap = getCustomSlideMap();
    const imgSrc = customMap[slide.id] || slide.resolvedSrc || slide.src || "";

    document.getElementById("viewerCode").textContent = slide.code;
    document.getElementById("viewerTitle").textContent = slide.title;
    const metaParts = [slide.organEn, `${slide.stain} (${slide.magnification})`];
    if (slide.sourceCredit) metaParts.push(slide.sourceCredit);
    document.getElementById("viewerMeta").textContent = metaParts.join(" · ");
    document.getElementById("viewerCaption").textContent = slide.caption;
    document.getElementById("viewerFindings").innerHTML = (slide.findings || []).map(f => `<li>${esc(f)}</li>`).join("");
    document.getElementById("viewerAtlasLink").href = slide.atlasUrl || "https://www.pathologyoutlines.com/";

    const canvas = document.getElementById("viewerCanvas");
    canvas.innerHTML = imgSrc
      ? `<img src="${esc(imgSrc)}" alt="${esc(slide.title)}" draggable="false">`
      : window.renderSlideSchematic(slide, slide.organId);

    applyViewerTransform();
    if (!slideViewerDialog.open) slideViewerDialog.showModal();
  }

  function initSlideViewerEvents() {
    const stage = document.getElementById("viewerStage");
    document.getElementById("zoomInBtn").addEventListener("click", () => {
      viewerZoom = Math.min(4, +(viewerZoom + 0.5).toFixed(2));
      applyViewerTransform();
    });
    document.getElementById("zoomOutBtn").addEventListener("click", () => {
      viewerZoom = Math.max(0.75, +(viewerZoom - 0.5).toFixed(2));
      applyViewerTransform();
    });
    document.getElementById("zoomResetBtn").addEventListener("click", () => {
      viewerZoom = 1;
      viewerPan = { x: 0, y: 0 };
      applyViewerTransform();
    });
    document.getElementById("closeViewerBtn").addEventListener("click", () => slideViewerDialog.close());

    stage.addEventListener("wheel", e => {
      e.preventDefault();
      const delta = e.deltaY < 0 ? 0.25 : -0.25;
      viewerZoom = Math.max(0.75, Math.min(4, +(viewerZoom + delta).toFixed(2)));
      applyViewerTransform();
    }, { passive: false });

    stage.addEventListener("pointerdown", e => {
      isDragging = true;
      dragStart = { x: e.clientX - viewerPan.x, y: e.clientY - viewerPan.y };
      stage.setPointerCapture(e.pointerId);
    });
    stage.addEventListener("pointermove", e => {
      if (!isDragging) return;
      viewerPan = { x: e.clientX - dragStart.x, y: e.clientY - dragStart.y };
      applyViewerTransform();
    });
    stage.addEventListener("pointerup", () => { isDragging = false; });

    document.getElementById("viewerLocalImageInput").addEventListener("change", e => {
      const file = e.target.files?.[0];
      if (!file || !currentViewerSlide) return;
      const reader = new FileReader();
      reader.onload = () => {
        const dataUrl = String(reader.result || "");
        const saved = saveCustomSlideImage(currentViewerSlide.id, dataUrl);
        document.getElementById("viewerCanvas").innerHTML = `<img src="${esc(dataUrl)}" alt="${esc(currentViewerSlide.title)}" draggable="false">`;
        viewerZoom = 1;
        viewerPan = { x: 0, y: 0 };
        applyViewerTransform();
        showToast(saved ? "디지털 스캔 이미지를 이 슬라이드에 연결했습니다." : "이미지를 현재 화면에 표시했습니다.");
        route();
      };
      reader.readAsDataURL(file);
      e.target.value = "";
    });
  }

  /* ── Global Search Modal ───────────────────────────────────────────────── */
  function openGlobalSearch(initialQuery = "") {
    if (!searchDialog.open) searchDialog.showModal();
    globalSearchInput.value = initialQuery;
    renderGlobalSearchResults(initialQuery);
    requestAnimationFrame(() => globalSearchInput.focus());
  }

  function renderGlobalSearchResults(rawQuery) {
    const q = rawQuery.trim().toLowerCase();
    if (!q) {
      globalSearchResults.innerHTML = `
        <div class="search-group-label">빠른 추천 검색어</div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;padding:4px 0 12px">
          ${["SSL", "HSIL", "AUS", "HGUC", "HER2", "Signet-Ring", "DCIS", "Decoy", "Bethesda", "Paris"].map(term => `
            <button class="filter-pill" type="button" data-quick-q="${term}">${term}</button>
          `).join("")}
        </div>
      `;
      globalSearchResults.querySelectorAll("[data-quick-q]").forEach(btn => {
        btn.addEventListener("click", () => {
          globalSearchInput.value = btn.dataset.quickQ;
          renderGlobalSearchResults(btn.dataset.quickQ);
        });
      });
      return;
    }

    const diagHits = [];
    const diffHits = [];
    const slideHits = [];
    window.PRH_ORGANS.forEach(o => {
      o.categories.forEach((cat, idx) => {
        const blob = `${o.ko} ${o.en} ${cat.code} ${cat.ko} ${cat.en} ${cat.criteria.join(" ")}`.toLowerCase();
        if (blob.includes(q)) {
          diagHits.push({ title: `${o.ko} · [${cat.code}] ${cat.ko}`, sub: cat.en, href: `#/organ/${o.id}?cat=${idx}` });
        }
      });
      o.differentials.forEach(d => {
        const blob = `${o.ko} ${d.a} ${d.b} ${d.points.join(" ")} ${d.ancillary}`.toLowerCase();
        if (blob.includes(q)) {
          diffHits.push({ title: `${o.ko} 감별 · ${d.a} vs ${d.b}`, sub: `보조 염색: ${d.ancillary}`, href: `#/organ/${o.id}?tab=diff` });
        }
      });
      o.slides.forEach(s => {
        if (`${o.en} ${s.code} ${s.title} ${s.caption}`.toLowerCase().includes(q)) {
          slideHits.push({ title: `[Slide] ${s.title}`, sub: `${o.en} · ${s.stain} (${s.magnification})`, href: `#/organ/${o.id}?tab=slides` });
        }
      });
    });

    const linkHits = [];
    window.PRH_LINKS.forEach(g => {
      g.items.forEach(it => {
        if (`${it.name} ${it.desc} ${(it.tags || []).join(" ")}`.toLowerCase().includes(q)) {
          linkHits.push({ title: it.name, sub: it.desc, href: it.url, external: true });
        }
      });
    });

    const caseHits = window.PRH_CASES.load()
      .filter(c => `${c.pathologyNo} ${c.organ} ${c.differential} ${c.finalDiagnosis}`.toLowerCase().includes(q))
      .map(c => ({ title: `자문 증례 ${c.pathologyNo} (${c.organ})`, sub: `${c.differential} → ${c.finalDiagnosis}`, href: "#/cases" }));

    const sections = [
      { label: `진단 기준 (${diagHits.length})`, items: diagHits.slice(0, 8) },
      { label: `Digital Slide Atlas (${slideHits.length})`, items: slideHits.slice(0, 6) },
      { label: `감별진단 · IHC (${diffHits.length})`, items: diffHits.slice(0, 6) },
      { label: `참고 사이트 (${linkHits.length})`, items: linkHits.slice(0, 6) },
      { label: `자문 증례 (${caseHits.length})`, items: caseHits.slice(0, 6) }
    ].filter(s => s.items.length > 0);

    if (!sections.length) {
      globalSearchResults.innerHTML = `<div class="empty-state">"${esc(rawQuery)}"에 대한 검색 결과가 없습니다.</div>`;
      return;
    }

    globalSearchResults.innerHTML = sections.map(sec => `
      <div class="search-group-label">${sec.label}</div>
      ${sec.items.map(it => `
        <a class="search-hit" href="${esc(it.href)}" ${it.external ? 'target="_blank" rel="noopener"' : 'data-close-search'}>
          <div>
            <strong>${esc(it.title)}</strong>
            <span>${esc(it.sub)}</span>
          </div>
          <span>${it.external ? "↗" : "→"}</span>
        </a>
      `).join("")}
    `).join("");

    globalSearchResults.querySelectorAll("[data-close-search]").forEach(a => {
      a.addEventListener("click", () => searchDialog.close());
    });
  }

  /* ── Hash Router ───────────────────────────────────────────────────────── */
  function route() {
    closeDrawer();
    const raw = (location.hash || "#/").replace(/^#/, "");
    const [pathPart, queryPart] = raw.split("?");
    const params = new URLSearchParams(queryPart || "");
    const segments = pathPart.split("/").filter(Boolean);

    if (!segments.length) {
      renderHome();
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }

    if (segments[0] === "go" && segments[1]) {
      renderHome(segments[1]);
      return;
    }
    if (segments[0] === "organ" && segments[1]) {
      renderOrganDetail(segments[1], params);
      return;
    }
    if (segments[0] === "atlas") {
      renderAtlas();
      return;
    }
    if (segments[0] === "links") {
      renderLinks();
      return;
    }
    if (segments[0] === "rules") {
      renderRules();
      return;
    }
    if (segments[0] === "cases") {
      renderCases();
      return;
    }
    renderHome();
  }

  /* ── Global Event Wiring ───────────────────────────────────────────────── */
  function init() {
    initMobileDrawer();
    initSlideViewerEvents();

    document.querySelectorAll("[data-open-search]").forEach(btn => {
      btn.addEventListener("click", () => openGlobalSearch());
    });
    document.getElementById("closeSearchBtn").addEventListener("click", () => searchDialog.close());
    globalSearchInput.addEventListener("input", () => renderGlobalSearchResults(globalSearchInput.value));

    searchDialog.addEventListener("click", e => {
      if (e.target === searchDialog) searchDialog.close();
    });
    slideViewerDialog.addEventListener("click", e => {
      if (e.target === slideViewerDialog) slideViewerDialog.close();
    });

    menuToggleBtn.addEventListener("click", () => {
      const opening = mobileDrawer.hidden;
      mobileDrawer.hidden = !opening;
      menuToggleBtn.setAttribute("aria-expanded", String(opening));
    });
    document.querySelectorAll("[data-close-drawer]").forEach(el => {
      el.addEventListener("click", closeDrawer);
    });

    document.addEventListener("keydown", e => {
      if (e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || "")) {
        e.preventDefault();
        openGlobalSearch();
      }
      if (e.key === "Escape") closeDrawer();
    });

    window.addEventListener("scroll", () => {
      toTopBtn.classList.toggle("is-visible", window.scrollY > 360);
    }, { passive: true });
    toTopBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

    window.addEventListener("hashchange", route);
    route();
  }

  init();
})();
