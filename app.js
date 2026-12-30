/* ==========================================================================
   沈暄词 · 2026 AIGC 作品集交互引擎（V2 四大分类渲染 + 3张生活照轮播）
   ========================================================================== */

(function () {
  const DATA = window.PORTFOLIO_DATA;
  let lbImages = [];
  let lbIndex = 0;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // ---------- Toast ----------
  let toastTimer = null;
  function showToast(msg) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
  }

  // ---------- Copy to Clipboard ----------
  function copyText(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        showToast(`已复制${label}：${text}`);
      }).catch(() => fallbackCopy(text, label));
    } else {
      fallbackCopy(text, label);
    }
  }

  function fallbackCopy(text, label) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(`已复制${label}：${text}`);
    } catch (e) {
      showToast(`${label}：${text}`);
    }
    document.body.removeChild(ta);
  }

  // ---------- Theme Toggle ----------
  function initTheme() {
    const saved = localStorage.getItem("xcs_theme");
    if (saved === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    }
    updateThemeBtn();
    const btn = $("#themeToggle");
    if (btn) {
      btn.addEventListener("click", () => {
        const isDark = document.documentElement.getAttribute("data-theme") === "dark";
        if (isDark) {
          document.documentElement.removeAttribute("data-theme");
          localStorage.setItem("xcs_theme", "light");
        } else {
          document.documentElement.setAttribute("data-theme", "dark");
          localStorage.setItem("xcs_theme", "dark");
        }
        updateThemeBtn();
      });
    }
  }

  function updateThemeBtn() {
    const btn = $("#themeToggle");
    if (!btn) return;
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    btn.innerHTML = isDark ? "☀ 浅纸模式" : "☾ 暗夜模式";
  }

  // ---------- Portrait Switcher (3 Lifestyle Photos + 1 Formal Portrait) ----------
  function initPortraitSwitcher() {
    const img = $("#heroPortraitImg");
    const modeBtns = $$(".portrait-toggle button");
    const navBar = $("#portraitNav");
    const dotsBox = $("#portraitDots");
    const counterEl = $("#portraitCounter");
    const captionEl = $("#portraitCaptionText");
    const prevBtn = $("#portraitPrev");
    const nextBtn = $("#portraitNext");
    if (!img || !modeBtns.length) return;

    const lifeList = DATA.lifestylePhotos || [];
    const formal = DATA.formalPhoto;
    let mode = "lifestyle";
    let lifeIdx = 0;

    function renderDots() {
      if (!dotsBox) return;
      dotsBox.innerHTML = lifeList
        .map(
          (_, i) =>
            `<button type="button" class="pnav-dot ${i === lifeIdx ? "active" : ""}" data-life-idx="${i}" aria-label="生活照第 ${i + 1} 张"></button>`
        )
        .join("");
      $$(".pnav-dot", dotsBox).forEach((dot) => {
        dot.addEventListener("click", (e) => {
          e.stopPropagation();
          lifeIdx = Number(dot.dataset.lifeIdx);
          mode = "lifestyle";
          applyPortrait(true);
        });
      });
    }

    function applyPortrait(animate) {
      modeBtns.forEach((b) => b.classList.toggle("active", b.dataset.portrait === mode));
      if (navBar) {
        navBar.classList.toggle("hidden", mode !== "lifestyle" || lifeList.length <= 1);
      }
      const target = mode === "formal" ? formal : lifeList[lifeIdx];
      if (!target) return;

      const swap = () => {
        img.src = target.src;
        img.alt = target.alt;
        img.style.opacity = "1";
      };

      if (animate) {
        img.style.opacity = "0.25";
        setTimeout(swap, 120);
      } else {
        swap();
      }

      if (captionEl) captionEl.textContent = target.caption;
      if (counterEl && mode === "lifestyle") {
        counterEl.textContent = `${lifeIdx + 1} / ${lifeList.length}`;
      }
      renderDots();
    }

    modeBtns.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const nextMode = btn.dataset.portrait;
        if (nextMode === mode) return;
        mode = nextMode;
        applyPortrait(true);
      });
    });

    if (prevBtn) {
      prevBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        lifeIdx = (lifeIdx - 1 + lifeList.length) % lifeList.length;
        mode = "lifestyle";
        applyPortrait(true);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        lifeIdx = (lifeIdx + 1) % lifeList.length;
        mode = "lifestyle";
        applyPortrait(true);
      });
    }

    // Click photo to inspect all personal photos in HD Lightbox
    img.style.cursor = "zoom-in";
    img.addEventListener("click", () => {
      const allPhotos = [...lifeList, formal];
      const startIdx = mode === "formal" ? lifeList.length : lifeIdx;
      openLightbox(allPhotos, startIdx);
    });

    applyPortrait(false);
  }

  // ---------- Render LineDelta Evidence Strip ----------
  function renderLineDeltaEvidence() {
    const grid = $("#linedeltaEvidenceGrid");
    if (!grid) return;
    grid.innerHTML = DATA.linedeltaEvidence
      .map(
        (item, idx) => `
      <figure class="evidence-thumb" data-ld-idx="${idx}" tabindex="0" role="button" aria-label="放大查看：${item.caption}">
        <img src="${item.src}" alt="${item.caption}" loading="lazy">
        <figcaption>${item.caption}</figcaption>
      </figure>`
      )
      .join("");

    $$(".evidence-thumb", grid).forEach((el) => {
      const open = () => openLightbox(DATA.linedeltaEvidence, Number(el.dataset.ldIdx));
      el.addEventListener("click", open);
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  // ---------- Render Categorized Portfolio Sections ----------
  function buildProjectCard(p) {
    const statusCls =
      p.statusType === "final"
        ? "status-final"
        : p.statusType === "wip"
        ? "status-wip"
        : "";
    return `
    <article class="project-card ${p.featured ? "featured-border" : ""}" data-id="${p.id}" tabindex="0" role="button" aria-label="查看《${p.title}》完整详情与成品截图">
      <div class="card-cover ${p.portraitFocus ? "portrait-focus" : ""}">
        <img src="${p.cover}" alt="${p.title}" loading="lazy">
        <div class="card-badges">
          <span class="badge-pill">${p.categoryLabel}</span>
          <span class="badge-pill ${statusCls}">${p.statusBadge}</span>
        </div>
      </div>
      <div class="card-body">
        <div class="card-comp">${p.competition}</div>
        <div class="card-org">${p.organizer}</div>
        <h3 class="card-title">${p.title}</h3>
        <p class="card-summary">${p.summary}</p>
        <div class="card-tags">
          ${p.tags.slice(0, 4).map((t) => `<span class="tag">${t}</span>`).join("")}
        </div>
        <div class="card-footer">
          <span>含 ${p.gallery.length} 张高清成品/材料图</span>
          <span class="card-more">详情与画廊 →</span>
        </div>
      </div>
    </article>`;
  }

  function renderCategoryGrid(containerSel, groupKey) {
    const grid = $(containerSel);
    if (!grid) return;
    const list = DATA.projects.filter((p) => p.sectionGroup === groupKey);
    grid.innerHTML = list.map(buildProjectCard).join("");

    $$(".project-card", grid).forEach((card) => {
      const open = () => openProjectModal(card.dataset.id);
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  function renderAllCategoryGrids() {
    renderCategoryGrid("#gridIp", "ip");
    renderCategoryGrid("#gridFilm", "film");
    renderCategoryGrid("#gridOther", "other");
  }

  // ---------- Project Detail Modal ----------
  function openProjectModal(id) {
    const p = DATA.projects.find((item) => item.id === id);
    if (!p) return;
    const modal = $("#projectModal");
    $("#modalComp").textContent = `赛事名称：${p.competition}`;
    $("#modalOrg").textContent = `举办方：${p.organizer}`;
    $("#modalTitle").textContent = `${p.title} — ${p.subtitle}`;
    $("#modalMeta").innerHTML = `
      <div class="modal-meta-cell"><span>担任角色</span><b>${p.role}</b></div>
      <div class="modal-meta-cell"><span>作品类别</span><b>${p.categoryLabel}</b></div>
      <div class="modal-meta-cell"><span>交付规格</span><b>${p.specs}</b></div>
      <div class="modal-meta-cell"><span>创作周期</span><b>${p.date}</b></div>
    `;
    $("#modalDesc").textContent = p.description;
    $("#modalHighlights").innerHTML = p.highlights.map((h) => `<li>${h}</li>`).join("");
    $("#modalGalleryCount").textContent = `共 ${p.gallery.length} 张 · 点击任意图片全屏高清放大`;
    $("#modalGallery").innerHTML = p.gallery
      .map(
        (g, idx) => `
      <figure class="modal-img-card" data-g-idx="${idx}">
        <img src="${g.src}" alt="${g.caption}" loading="lazy">
        <figcaption>${g.caption}</figcaption>
      </figure>`
      )
      .join("");
    $("#modalCompliance").textContent = p.complianceNote || "";

    $$(".modal-img-card", $("#modalGallery")).forEach((fig) => {
      fig.addEventListener("click", () => openLightbox(p.gallery, Number(fig.dataset.gIdx)));
    });

    modal.classList.add("open");
    document.body.style.overflow = "hidden";
    $(".modal-scroll", modal).scrollTop = 0;
  }

  function closeProjectModal() {
    const modal = $("#projectModal");
    if (!modal) return;
    modal.classList.remove("open");
    if (!$("#lightbox").classList.contains("open")) {
      document.body.style.overflow = "";
    }
  }

  // ---------- Full-Screen Lightbox ----------
  function openLightbox(images, startIndex = 0) {
    lbImages = images;
    lbIndex = startIndex;
    updateLightbox();
    $("#lightbox").classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function updateLightbox() {
    const item = lbImages[lbIndex];
    if (!item) return;
    $("#lbImg").src = item.src;
    $("#lbImg").alt = item.caption || item.alt || "";
    $("#lbCaption").textContent = `[${lbIndex + 1} / ${lbImages.length}]  ${item.caption || item.alt || ""}`;
    $("#lbPrev").style.display = lbImages.length > 1 ? "grid" : "none";
    $("#lbNext").style.display = lbImages.length > 1 ? "grid" : "none";
  }

  function closeLightbox() {
    $("#lightbox").classList.remove("open");
    if (!$("#projectModal").classList.contains("open")) {
      document.body.style.overflow = "";
    }
  }

  function stepLightbox(delta) {
    if (!lbImages.length) return;
    lbIndex = (lbIndex + delta + lbImages.length) % lbImages.length;
    updateLightbox();
  }

  // ---------- Bind Global Interactions ----------
  function bindEvents() {
    $$("[data-copy]").forEach((el) => {
      el.addEventListener("click", () => {
        copyText(el.dataset.copy, el.dataset.label || "内容");
      });
    });

    $$("[data-print]").forEach((btn) => {
      btn.addEventListener("click", () => {
        showToast("已切换至 A4 精装打印视图，请选择「另存为 PDF」");
        setTimeout(() => window.print(), 260);
      });
    });

    const openLdBtn = $("#openLineDeltaModal");
    if (openLdBtn) {
      openLdBtn.addEventListener("click", () => openProjectModal("linedelta"));
    }

    const viralZoom = $("#viralZoomBtn");
    if (viralZoom) {
      const openViral = () => {
        openLightbox(
          [
            {
              src: "assets/img/douyin_viral.jpg",
              caption: "抖音破圈实绩（@买菜不卖肉）｜AI Muse 纪录片级视觉短片：23.3 万浏览 · 5,187 点赞 · 1,170 评论 · 876 收藏"
            }
          ],
          0
        );
      };
      viralZoom.addEventListener("click", openViral);
      viralZoom.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openViral();
        }
      });
    }

    $("#modalClose").addEventListener("click", closeProjectModal);
    $("#projectModal").addEventListener("click", (e) => {
      if (e.target === $("#projectModal")) closeProjectModal();
    });

    $("#lbClose").addEventListener("click", closeLightbox);
    $("#lbPrev").addEventListener("click", () => stepLightbox(-1));
    $("#lbNext").addEventListener("click", () => stepLightbox(1));
    $("#lightbox").addEventListener("click", (e) => {
      if (e.target === $("#lightbox")) closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
      if ($("#lightbox").classList.contains("open")) {
        if (e.key === "Escape") closeLightbox();
        else if (e.key === "ArrowLeft") stepLightbox(-1);
        else if (e.key === "ArrowRight") stepLightbox(1);
      } else if ($("#projectModal").classList.contains("open")) {
        if (e.key === "Escape") closeProjectModal();
      }
    });

    // Nav active state on scroll
    const sections = $$("section[id]");
    const navLinks = $$(".nav-links a");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navLinks.forEach((a) =>
              a.classList.toggle("active", a.getAttribute("href") === `#${entry.target.id}`)
            );
          }
        });
      },
      { rootMargin: "-32% 0px -58% 0px" }
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initPortraitSwitcher();
    renderLineDeltaEvidence();
    renderAllCategoryGrids();
    bindEvents();
  });
})();
