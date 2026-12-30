/**
 * 馨雅 · 独立网页版作品集渲染与交互脚本（app.js）
 * 所有数据来源于 window.PORTFOLIO_DATA（portfolio-data.js）
 */
(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) {
    console.error("未能读取 portfolio-data.js 中的 PORTFOLIO_DATA。");
    return;
  }

  // 安全转义 HTML，避免特殊符号破坏结构
  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  const ICONS = {
    external: `<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h7v7M13 3L6.5 9.5"/><path d="M11 9.5v3a1 1 0 0 1-1 1H3.5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h3"/></svg>`,
    volumeOff: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M23 9l-6 6M17 9l6 6"/></svg>`,
    volumeOn: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`,
    expand: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>`,
    zoom: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5M11 8v6M8 11h6"/></svg>`,
    arrowUp: `<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 13V3M3.5 7.5L8 3l4.5 4.5"/></svg>`,
    headphones: `<svg class="headphones-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 27v-3a15 15 0 0 1 30 0v3"/><rect x="7" y="25" width="7" height="14" rx="3.5" fill="#D8D2C8"/><rect x="34" y="25" width="7" height="14" rx="3.5" fill="#D8D2C8"/></svg>`,
    paperclip: `<svg class="polaroid-clip" viewBox="0 0 36 74" fill="none" aria-hidden="true"><path d="M13 54V16a7 7 0 0 1 14 0v39a10 10 0 0 1-20 0V22a4 4 0 0 1 8 0v29" stroke="#8C8984" stroke-width="3.2" stroke-linecap="round"/><path d="M13 54V16a7 7 0 0 1 14 0v39a10 10 0 0 1-20 0V22a4 4 0 0 1 8 0v29" stroke="#D7D3CD" stroke-width="1.1" stroke-linecap="round"/></svg>`,
  };

  // 设置页面标题
  document.title = data.meta.pageTitle || "作品集";
  document.getElementById("brandMark").textContent = data.meta.brandMark || data.meta.author;

  // 1. 渲染导航栏
  function renderNav() {
    const html = data.navItems
      .map((item) => `<a href="${esc(item.href)}">${esc(item.label)}</a>`)
      .join("");
    document.getElementById("siteNav").innerHTML = html;
    document.getElementById("mobileNav").innerHTML = html;
  }

  // 2. 渲染封面 Hero
  function renderHero() {
    const { meta } = data;
    document.getElementById("hero").innerHTML = `
      <div class="hero-grid">
        <div class="hero-copy">
          <p class="hero-years">${esc(meta.years)}</p>
          <h1 class="hero-title">${esc(meta.title)}</h1>
          <p class="hero-subtitle">${esc(meta.subtitle)}</p>
          <div class="hero-divider" aria-hidden="true"></div>
          ${meta.tagline ? `<p class="hero-tagline">${esc(meta.tagline)}</p>` : ""}
          <div class="hero-actions">
            <a class="btn btn-primary" href="#articles">浏览作品 ↓</a>
            <a class="btn btn-secondary" href="#contact">联系我</a>
          </div>
        </div>
        <div class="hero-media">
          <figure class="portrait-frame">
            <img src="${esc(meta.portrait)}" alt="${esc(meta.portraitAlt || meta.author)}" fetchpriority="high" decoding="async" />
          </figure>
        </div>
      </div>
    `;
  }

  // 3. 渲染个人情况（含交互式筛选）
  let activeExpFilter = "all";

  function renderExperienceRows() {
    const container = document.getElementById("experienceLedger");
    if (!container) return;
    const rows =
      activeExpFilter === "all"
        ? data.profile.experiences
        : data.profile.experiences.filter((item) => item.category === activeExpFilter);

    container.innerHTML = rows
      .map(
        (exp) => `
        <div class="exp-row">
          <div class="exp-org">${esc(exp.org)}</div>
          <div class="exp-role">${exp.role ? esc(exp.role) : `<span style="opacity:.45">—</span>`}</div>
          <div class="exp-date">${esc(exp.date)}</div>
        </div>`
      )
      .join("");
  }

  function renderProfile() {
    const { profile } = data;
    const counts = { all: profile.experiences.length };
    profile.experiences.forEach((e) => {
      counts[e.category] = (counts[e.category] || 0) + 1;
    });

    const eduHtml = profile.education
      .map(
        (item) => `
        <li class="edu-item">
          <span class="edu-label">${esc(item.label)}</span>
          <span class="edu-sep" aria-hidden="true">|</span>
          <span class="edu-value ${item.highlight ? "is-highlight" : ""}">${esc(item.value)}</span>
        </li>`
      )
      .join("");

    const tabsHtml = profile.filters
      .map(
        (f) => `
        <button
          type="button"
          class="filter-tab ${f.key === activeExpFilter ? "active" : ""}"
          data-filter="${esc(f.key)}"
          aria-pressed="${f.key === activeExpFilter ? "true" : "false"}"
        >
          ${esc(f.label)}<span class="tab-count">${counts[f.key] || 0}</span>
        </button>`
      )
      .join("");

    document.getElementById("profile").innerHTML = `
      <div class="container reveal">
        <div class="profile-top">
          <h2 class="editorial-heading" id="profileHeading">${esc(profile.heading)}</h2>
          <div class="education-card">
            <ul class="edu-list">${eduHtml}</ul>
            <p class="honors-summary">${esc(profile.honorsSummary)}</p>
          </div>
        </div>
        <div class="ledger-toolbar">
          <h3 class="ledger-title">实践与实习经历</h3>
          <div class="filter-tabs" role="group" aria-label="按类别筛选实践经历">${tabsHtml}</div>
        </div>
        <div class="experience-ledger" id="experienceLedger"></div>
      </div>
    `;

    renderExperienceRows();

    document.querySelectorAll(".filter-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeExpFilter = btn.dataset.filter;
        document.querySelectorAll(".filter-tab").forEach((b) => {
          const isCurrent = b === btn;
          b.classList.toggle("active", isCurrent);
          b.setAttribute("aria-pressed", String(isCurrent));
        });
        renderExperienceRows();
      });
    });
  }

  // 4. 渲染获奖经历
  function renderAwards() {
    const { awards } = data;
    const rowsHtml = awards.items
      .map(
        (a) => `
        <li class="award-row ${a.major ? "is-major" : ""}">
          <span class="award-year">${esc(a.year)}</span>
          <span class="award-title">
            ${a.major ? `<span class="dot-major" aria-hidden="true"></span>` : ""}
            <span>${esc(a.title)}</span>
          </span>
        </li>`
      )
      .join("");

    document.getElementById("awards").innerHTML = `
      <div class="container reveal">
        <div class="awards-header">
          <h2 class="editorial-heading" id="awardsHeading">${esc(awards.heading)}</h2>
          <span class="awards-note"><span class="dot-major" aria-hidden="true"></span>重点荣誉 / 国家级与十强奖项</span>
        </div>
        <ul class="awards-list">${rowsHtml}</ul>
      </div>
    `;
  }

  // 辅助：生成横向编辑卡片（左缩略图 + 右垂直居中信息区，整卡可点且无重复文案）
  function articleCardHtml(item, isNavy) {
    const imgStyle = item.objectPosition ? ` style="object-position: ${esc(item.objectPosition)}"` : "";
    const mediaInner = item.poster
      ? `<img class="poster-bg" src="${esc(item.image)}" alt="" aria-hidden="true" decoding="async" />
          <img class="poster-fg" src="${esc(item.image)}" alt="${esc(item.title)}" decoding="async" />`
      : `<img src="${esc(item.image)}" alt="${esc(item.title)}"${imgStyle} decoding="async" />`;

    return `
      <article class="article-card ${isNavy ? "is-navy" : ""}">
        <div class="article-media${item.poster ? " is-poster" : ""}">
          ${mediaInner}
        </div>
        <div class="article-body">
          ${
            item.tag || item.highlight || item.secondaryUrl
              ? `<div class="article-meta-row">
                  <div class="article-meta-badges">
                    ${item.tag ? `<span class="article-tag">${esc(item.tag)}</span>` : ""}
                    ${item.highlight ? `<span class="article-highlight">${esc(item.highlight)}</span>` : ""}
                  </div>
                  ${
                    item.secondaryUrl
                      ? `<a class="article-link-pill" href="${esc(item.secondaryUrl)}" target="_blank" rel="noopener noreferrer">${esc(item.secondaryLabel || "备用链接")} ↗</a>`
                      : ""
                  }
                </div>`
              : ""
          }
          <h3 class="article-title">
            <a href="${esc(item.url)}" target="_blank" rel="noopener noreferrer">${esc(item.title)}</a>
          </h3>
        </div>
        <span class="article-arrow" aria-hidden="true">${ICONS.external}</span>
      </article>`;
  }

  // 5. 渲染 01 图文报道（左栏平台名 + 右栏双列横向卡片，无平台介绍文案）
  function renderArticles() {
    const sec = data.sections.articles;
    const groupsHtml = sec.groups
      .map((group) => {
        const isNavy = group.theme === "navy";
        const cardsHtml = group.items.map((item) => articleCardHtml(item, isNavy)).join("");

        return `
          <div class="article-platform-row ${isNavy ? "is-navy" : ""}">
            <div class="article-platform-rail">
              <h3 class="platform-rail-title">${esc(group.name)}</h3>
              <span class="platform-rail-rule" aria-hidden="true"></span>
            </div>
            <div class="articles-list-grid">${cardsHtml}</div>
          </div>`;
      })
      .join("");

    document.getElementById("articles").innerHTML = `
      <div class="container reveal">
        <div class="section-header-inline">
          <div class="chapter-heading-wrap">
            <span class="chapter-num">${esc(sec.number)}</span>
            <h2 class="chapter-title" id="articlesHeading">${esc(sec.title)}</h2>
          </div>
          ${sec.hint ? `<p class="chapter-hint">${ICONS.external} ${esc(sec.hint)}</p>` : ""}
        </div>
        ${groupsHtml}
      </div>
    `;
  }

  // 6. 渲染 02 视频与出镜（南山通手机样机 + 深圳新闻网 9:16 短视频）
  function renderVideos() {
    const sec = data.sections.videos;
    const nst = sec.nanshantong;
    const szn = sec.sznews;

    const phonesHtml = nst.items
      .map(
        (item) => `
        <figure class="phone-unit">
          <div class="phone-frame">
            <div class="phone-notch" aria-hidden="true"></div>
            <div class="phone-screen">
              <video
                class="managed-video auto-play-video"
                data-src="${esc(item.video)}"
                ${item.poster ? `poster="${esc(item.poster)}"` : ""}
                muted
                loop
                playsinline
                preload="none"
                aria-label="${esc(item.title)}"
                title="点击开启或关闭声音"
              ></video>
              <button
                class="video-mute-btn"
                type="button"
                data-toggle-mute
                aria-label="开启声音"
                aria-pressed="false"
                title="点击开启/关闭声音"
              >${ICONS.volumeOff}</button>
              <button
                class="video-expand-btn"
                type="button"
                data-open-video="${esc(item.video)}"
                data-video-title="${esc(item.title)}"
                data-video-subtitle="${esc(item.subtitle || nst.name)}"
                aria-label="放大观看 ${esc(item.title)}"
                title="影院模式观看"
              >${ICONS.expand}</button>
            </div>
          </div>
          <figcaption class="phone-caption">
            <strong>${esc(item.title)}</strong>
            ${item.subtitle ? `<span>${esc(item.subtitle)}</span>` : ""}
          </figcaption>
        </figure>`
      )
      .join("");

    const reelsHtml = szn
      ? szn.items
          .map(
            (item) => `
        <figure class="reel-unit">
          <div class="reel-screen">
            <video
              class="managed-video auto-play-video"
              data-src="${esc(item.video)}"
              ${item.poster ? `poster="${esc(item.poster)}"` : ""}
              muted
              loop
              playsinline
              preload="none"
              aria-label="${esc(item.title)}"
              title="点击开启或关闭声音"
            ></video>
            <button
              class="video-mute-btn"
              type="button"
              data-toggle-mute
              aria-label="开启声音"
              aria-pressed="false"
              title="点击开启/关闭声音"
            >${ICONS.volumeOff}</button>
            <button
              class="video-expand-btn"
              type="button"
              data-open-video="${esc(item.video)}"
              data-video-title="${esc(item.title)}"
              data-video-subtitle="${esc(item.subtitle || szn.name)}"
              aria-label="放大观看 ${esc(item.title)}"
              title="影院模式观看"
            >${ICONS.expand}</button>
          </div>
          <figcaption class="reel-caption">
            <strong class="reel-title" title="${esc(item.title)}">
              ${
                item.url
                  ? `<a href="${esc(item.url)}" target="_blank" rel="noopener noreferrer">${esc(item.title)}</a>`
                  : esc(item.title)
              }
            </strong>
            <div class="reel-meta-row">
              ${item.subtitle ? `<span class="reel-sub">${esc(item.subtitle)}</span>` : "<span></span>"}
              <div class="reel-links">
                ${
                  item.url
                    ? `<a class="reel-link" href="${esc(item.url)}" target="_blank" rel="noopener noreferrer">原报道 ${ICONS.external}</a>`
                    : ""
                }
                ${
                  item.secondaryUrl
                    ? `<a class="reel-link" href="${esc(item.secondaryUrl)}" target="_blank" rel="noopener noreferrer">${esc(item.secondaryLabel || "微信推文")} ${ICONS.external}</a>`
                    : ""
                }
              </div>
            </div>
          </figcaption>
        </figure>`
          )
          .join("")
      : "";

    document.getElementById("videos").innerHTML = `
      <div class="container reveal">
        <div class="section-header-inline">
          <div class="chapter-heading-wrap">
            <span class="chapter-num">${esc(sec.number)}</span>
            <h2 class="chapter-title" id="videosHeading">${esc(sec.title)}</h2>
          </div>
          ${sec.hint ? `<p class="chapter-hint">${esc(sec.hint)}</p>` : ""}
        </div>

        <div class="videos-subgroup">
          <div class="video-group-eyebrow">
            <span class="video-group-pill">${esc(nst.name)}</span>
            ${nst.desc ? `<p class="video-group-desc">${esc(nst.desc)}</p>` : ""}
          </div>
          <div class="phones-grid">${phonesHtml}</div>
        </div>

        ${
          szn
            ? `<div class="videos-subgroup">
                <div class="video-group-eyebrow">
                  <span class="video-group-pill">${esc(szn.name)}</span>
                  ${szn.desc ? `<p class="video-group-desc">${esc(szn.desc)}</p>` : ""}
                </div>
                <div class="reels-grid">${reelsHtml}</div>
              </div>`
            : ""
        }
      </div>
    `;
  }

  // 9. 渲染 04 自媒体与内容运营（36氪·硬氪数据复盘 + 个人小红书）
  const REPORT_MOTIFS = {
    rose: `<svg viewBox="0 0 96 96" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="14" y="54" width="12" height="28" rx="2"/><rect x="34" y="38" width="12" height="44" rx="2"/><rect x="54" y="22" width="12" height="60" rx="2"/><rect x="74" y="44" width="12" height="38" rx="2"/><path d="M10 18h76M10 18v68" opacity="0.5"/></svg>`,
    slate: `<svg viewBox="0 0 96 96" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 74L34 56L52 62L78 24"/><circle cx="14" cy="74" r="3.5" fill="currentColor"/><circle cx="34" cy="56" r="3.5" fill="currentColor"/><circle cx="52" cy="62" r="3.5" fill="currentColor"/><circle cx="78" cy="24" r="3.5" fill="currentColor"/><circle cx="62" cy="36" r="2.2" opacity="0.6"/><circle cx="28" cy="40" r="2.2" opacity="0.6"/></svg>`,
    sage: `<svg viewBox="0 0 96 96" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="76" cy="76" r="18"/><circle cx="76" cy="76" r="36" opacity="0.72"/><circle cx="76" cy="76" r="54" opacity="0.46"/><circle cx="76" cy="76" r="72" opacity="0.26"/></svg>`,
    ochre: `<svg viewBox="0 0 96 96" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 78h18V58h18V40h18V22h18"/><path d="M14 82h72" opacity="0.45"/><circle cx="68" cy="22" r="3.5" fill="currentColor" opacity="0.75"/></svg>`,
  };

  function renderSocialMedia() {
    const sec = data.sections.socialMedia;
    const ops = sec.yingkeOps;

    const reportsHtml = ops
      ? ops.reports
          .map(
            (rep) => `
          <button
            type="button"
            class="report-folio is-${esc(rep.tone || "rose")}"
            data-open-report="${esc(rep.file)}"
            data-report-title="硬氪公众号 · ${esc(rep.shortMonth || rep.month)} ${esc(rep.title)}"
            data-report-subtitle="${esc(rep.month)} · 月度内容数据复盘"
            aria-label="在线预览 ${esc(rep.shortMonth || rep.month)} ${esc(rep.title)}"
          >
            <div class="report-folio-top">
              <span class="report-folio-abbr">${esc(rep.abbr || "")}</span>
              <span class="report-folio-arrow" aria-hidden="true">${ICONS.external}</span>
            </div>
            <div class="report-folio-month">${esc(rep.shortMonth || rep.month)}</div>
            <h4 class="report-folio-title">${esc(rep.title)}</h4>
            ${
              rep.keywords && rep.keywords.length
                ? `<div class="report-folio-tags">${rep.keywords.map((k) => `<span>${esc(k)}</span>`).join("")}</div>`
                : ""
            }
            <span class="report-folio-motif" aria-hidden="true">${REPORT_MOTIFS[rep.tone] || ""}</span>
          </button>`
          )
          .join("")
      : "";

    const accountsHtml = sec.accounts
      .map(
        (acc) => `
        <figure class="tablet-unit">
          <a class="tablet-frame" href="${esc(acc.url)}" target="_blank" rel="noopener noreferrer" aria-label="打开小红书账号 ${esc(acc.handle)}">
            <div class="tablet-screen">
              <img src="${esc(acc.image)}" alt="小红书账号 ${esc(acc.handle)} 名片截图" loading="lazy" decoding="async" />
              <span class="social-hover-cue" aria-hidden="true">前往主页 ${ICONS.external}</span>
            </div>
          </a>
          <figcaption class="social-caption">
            <strong class="social-handle" title="${esc(acc.handle)}"><a href="${esc(acc.url)}" target="_blank" rel="noopener noreferrer">${esc(acc.handle)}</a></strong>
            ${acc.stats ? `<span class="social-stat-pill">${esc(acc.stats)}</span>` : ""}
          </figcaption>
        </figure>`
      )
      .join("");

    const notesHtml = (sec.viralNotes || [])
      .map(
        (note) => `
        <figure class="retro-unit">
          <div class="retro-browser">
            <div class="retro-titlebar" aria-hidden="true">
              <span class="retro-dots"><i></i><i></i><i></i></span>
            </div>
            <div class="retro-bar-strip" aria-hidden="true"></div>
            <a class="retro-viewport" href="${esc(note.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(note.title)}">
              <img src="${esc(note.image)}" alt="${esc(note.title)}" loading="lazy" decoding="async" />
              <span class="social-hover-cue" aria-hidden="true">阅读原笔记 ${ICONS.external}</span>
            </a>
          </div>
          <figcaption class="social-caption">
            ${note.views ? `<span class="article-highlight social-views-badge">${esc(note.views)}</span>` : ""}
            <strong class="social-note-title"><a href="${esc(note.url)}" target="_blank" rel="noopener noreferrer">${esc(note.title)}</a></strong>
          </figcaption>
        </figure>`
      )
      .join("");

    document.getElementById("social-media").innerHTML = `
      <div class="container reveal">
        <div class="section-header-inline">
          <div class="chapter-heading-wrap">
            <span class="chapter-num">${esc(sec.number)}</span>
            <h2 class="chapter-title" id="socialHeading">${esc(sec.title)}</h2>
          </div>
          ${sec.hint ? `<p class="chapter-hint">${ICONS.external} ${esc(sec.hint)}</p>` : ""}
        </div>

        ${
          ops
            ? `<div class="ops-band-intro">
                <h3 class="ops-band-title">${esc(ops.groupName)}</h3>
                ${ops.groupDesc ? `<p class="ops-band-desc">${esc(ops.groupDesc)}</p>` : ""}
              </div>
              <div class="reports-grid">${reportsHtml}</div>
              <div class="chapter-inner-divider" aria-hidden="true"><span></span></div>`
            : ""
        }

        <div class="xhs-band-head">
          <div class="subgroup-title-wrap">
            <h3 class="subgroup-title">${esc(sec.xhsGroupName || "个人小红书自媒体运营")}</h3>
          </div>
          ${sec.xhsHint ? `<p class="chapter-hint">${ICONS.external} ${esc(sec.xhsHint)}</p>` : ""}
        </div>
        <div class="social-showcase">
          <div class="social-group">
            <div class="social-group-head">
              <span>${esc(sec.accountsTitle || "个人账号主页")}</span>
              ${sec.accountsSummary ? `<span class="social-group-stat">${esc(sec.accountsSummary)}</span>` : ""}
            </div>
            <div class="social-pair-grid">${accountsHtml}</div>
          </div>
          <div class="social-group">
            <div class="social-group-head">
              <span>${esc(sec.notesTitle || "高阅读代表笔记")}</span>
              ${sec.notesSummary ? `<span class="social-group-stat">${esc(sec.notesSummary)}</span>` : ""}
            </div>
            <div class="social-pair-grid">${notesHtml}</div>
          </div>
        </div>
      </div>
    `;
  }

  // 10. 渲染 03 播客音频（方式 A：两屏独立交替背景，第一屏硬氪播客，第二屏监制与统筹实践）
  function renderPodcasts() {
    const sec = data.sections.podcasts;
    const yk = sec.yingke;

    const yingkeHtml = yk
      ? `<div class="podcast-flagship">
          <div class="flagship-profile">
            <a class="flagship-cover" href="${esc(yk.url)}" target="_blank" rel="noopener noreferrer" aria-label="前往硬氪小宇宙主页">
              <img src="${esc(yk.cover)}" alt="硬氪播客封面" loading="lazy" decoding="async" />
            </a>
            <div class="flagship-info">
              <div class="flagship-kicker">
                <span>${esc(yk.groupName)}</span>
                ${yk.period ? `<span class="flagship-period">${esc(yk.period)}</span>` : ""}
              </div>
              <h3 class="flagship-title">${esc(yk.showTitle)}</h3>
              <p class="flagship-sub">${esc(yk.showSub)}</p>
              ${yk.groupDesc ? `<p class="flagship-workflow">${esc(yk.groupDesc)}</p>` : ""}
              <a class="flagship-link" href="${esc(yk.url)}" target="_blank" rel="noopener noreferrer">前往小宇宙主页 ${ICONS.external}</a>
            </div>
          </div>
          <div class="flagship-stats">
            ${yk.stats
              .map(
                (s) => `
              <div class="flagship-stat ${s.accent ? "is-accent" : ""}">
                <strong>${esc(s.value)}</strong>
                <span>${esc(s.label)}</span>
              </div>`
              )
              .join("")}
          </div>
        </div>

        <div class="episode-shelf">
          ${yk.episodes
            .map(
              (ep) => `
            <a class="episode-item" href="${esc(ep.url)}" target="_blank" rel="noopener noreferrer" title="${esc(ep.title)}">
              <div class="episode-cover-wrap">
                <img src="${esc(ep.cover)}" alt="${esc(ep.title)}" loading="lazy" decoding="async" />
                <span class="social-hover-cue" aria-hidden="true">小宇宙收听 ${ICONS.external}</span>
              </div>
              <div class="episode-caption">
                <div class="episode-meta">
                  <span class="episode-ep">${esc(ep.ep)}</span>
                  <span class="episode-plays-text">${esc(ep.plays)}</span>
                </div>
                <h4 class="episode-title">${esc(ep.title)}</h4>
              </div>
            </a>`
            )
            .join("")}
        </div>`
      : "";

    const moreItems = sec.moreItems || [];
    const moreHtml = moreItems.length
      ? `<div class="chapter-inner-divider" aria-hidden="true"><span></span></div>
        <div class="podcast-more-layout">
          <div class="podcast-more-rail">
            <span class="podcast-more-kicker">03 · 延伸实践</span>
            <h3 class="podcast-more-heading" id="podcastMoreHeading">${esc(sec.moreLabel || "监制与统筹实践")}</h3>
            <span class="platform-rail-rule" aria-hidden="true"></span>
            ${sec.moreDesc ? `<p class="podcast-more-desc">${esc(sec.moreDesc)}</p>` : ""}
            ${sec.moreHint ? `<p class="podcast-more-hint">${ICONS.external} ${esc(sec.moreHint)}</p>` : ""}
          </div>
          <div class="podcast-gallery-grid">
            ${moreItems
              .map(
                (item) => `
              <a class="podcast-gallery-item" href="${esc(item.url)}" target="_blank" rel="noopener noreferrer" title="${esc(item.title)}">
                <div class="podcast-gallery-cover">
                  <img src="${esc(item.image)}" alt="${esc(item.title)}" loading="lazy" decoding="async" />
                  <span class="social-hover-cue" aria-hidden="true">小宇宙 ${ICONS.external}</span>
                </div>
                <div class="podcast-gallery-info">
                  ${item.badge ? `<span class="podcast-more-badge">${esc(item.badge)}</span>` : ""}
                  <h4 class="podcast-gallery-title">${esc(item.title)}</h4>
                  ${item.role ? `<p class="podcast-more-role">${esc(item.role)}</p>` : ""}
                  <span class="podcast-more-link">${esc(item.cta || "收听节目")} ${ICONS.external}</span>
                </div>
              </a>`
              )
              .join("")}
          </div>
        </div>`
      : "";

    document.getElementById("podcasts").innerHTML = `
      <div class="container reveal">
        <div class="section-header-inline">
          <div class="chapter-heading-wrap">
            <span class="chapter-num">${esc(sec.number)}</span>
            <h2 class="chapter-title" id="podcastHeading">${esc(sec.title)}</h2>
            ${ICONS.headphones}
          </div>
          ${sec.hint ? `<p class="chapter-hint">${ICONS.external} ${esc(sec.hint)}</p>` : ""}
        </div>

        ${yingkeHtml}
        ${moreHtml}
      </div>
    `;
  }

  // 11. 渲染页脚联系方式
  function renderFooter() {
    const c = data.contact || {};
    const chips = [];
    if (c.email) {
      chips.push(`
        <button type="button" class="contact-chip" data-copy="${esc(c.email)}" data-copy-label="邮箱">
          <span class="chip-label">邮箱</span>
          <span>${esc(c.email)}</span>
          <span class="chip-copy">复制</span>
        </button>`);
    }
    if (c.wechat) {
      chips.push(`
        <button type="button" class="contact-chip" data-copy="${esc(c.wechat)}" data-copy-label="微信 / 电话">
          <span class="chip-label">微信 / 电话</span>
          <span class="tabular-nums">${esc(c.wechat)}</span>
          <span class="chip-copy">复制</span>
        </button>`);
    }
    if (c.location) {
      chips.push(`
        <span class="contact-chip">
          <span class="chip-label">坐标</span>
          <span>${esc(c.location)}</span>
        </span>`);
    }

    document.getElementById("contact").innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <h2>${esc(c.heading || "联系我")}</h2>
            <p>${esc(c.note || "")}</p>
          </div>
          <div class="footer-contacts">${chips.join("")}</div>
        </div>
        <div class="footer-bottom">
          <span>${esc(c.copyright || "")}</span>
          <a class="back-to-top" href="#top">${ICONS.arrowUp} 回到顶部</a>
        </div>
      </div>
    `;
  }

  // 交互逻辑初始化
  function initInteractions() {
    // 1) 视频滚动自动播放（静音循环，滑出视口暂停；点击画面/喇叭切换声音）
    const inlineVideos = Array.from(document.querySelectorAll(".auto-play-video"));
    const videoModal = document.getElementById("videoModal");
    const modalVideoPlayer = document.getElementById("modalVideoPlayer");
    const modalTitle = document.getElementById("videoModalTitle");
    const modalSubtitle = document.getElementById("videoModalSubtitle");
    const visibleVideos = new Set();

    function syncMuteButton(video) {
      const btn = video.parentElement && video.parentElement.querySelector("[data-toggle-mute]");
      if (!btn) return;
      const isUnmuted = !video.muted;
      btn.classList.toggle("is-unmuted", isUnmuted);
      btn.setAttribute("aria-pressed", String(isUnmuted));
      btn.setAttribute("aria-label", isUnmuted ? "关闭声音" : "开启声音");
      btn.innerHTML = isUnmuted ? ICONS.volumeOn : ICONS.volumeOff;
    }

    function muteAllInlineVideos(except) {
      inlineVideos.forEach((v) => {
        if (v !== except && !v.muted) {
          v.muted = true;
          syncMuteButton(v);
        }
      });
    }

    function pauseAllInlineVideos() {
      inlineVideos.forEach((v) => {
        v.muted = true;
        syncMuteButton(v);
        if (!v.paused) v.pause();
      });
    }

    function ensureVideoSrc(v) {
      if (v && v.dataset && v.dataset.src) {
        v.src = v.dataset.src;
        v.preload = "metadata";
        v.removeAttribute("data-src");
      }
    }

    function resumeVisibleVideos() {
      if (!videoModal.hidden) return;
      visibleVideos.forEach((v) => {
        ensureVideoSrc(v);
        v.play().catch(() => {});
      });
    }

    if ("IntersectionObserver" in window && inlineVideos.length) {
      const preloadObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              ensureVideoSrc(entry.target);
              preloadObserver.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "600px 0px", threshold: 0.01 }
      );
      inlineVideos.forEach((v) => preloadObserver.observe(v));

      const videoObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const v = entry.target;
            if (entry.isIntersecting) {
              visibleVideos.add(v);
              if (videoModal.hidden) {
                ensureVideoSrc(v);
                v.play().catch(() => {});
              }
            } else {
              visibleVideos.delete(v);
              v.muted = true;
              syncMuteButton(v);
              if (!v.paused) v.pause();
            }
          });
        },
        { threshold: 0.35 }
      );
      inlineVideos.forEach((v) => videoObserver.observe(v));
    } else {
      inlineVideos.forEach((v) => {
        ensureVideoSrc(v);
        v.play().catch(() => {});
      });
    }

    inlineVideos.forEach((video) => {
      const toggleSound = () => {
        ensureVideoSrc(video);
        const willUnmute = video.muted;
        if (willUnmute) {
          muteAllInlineVideos(video);
          video.muted = false;
          video.play().catch(() => {});
        } else {
          video.muted = true;
        }
        syncMuteButton(video);
      };

      video.addEventListener("click", toggleSound);
      const muteBtn = video.parentElement && video.parentElement.querySelector("[data-toggle-mute]");
      if (muteBtn) {
        muteBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          toggleSound();
        });
      }
    });

    // 2) 影院模式视频弹窗 & HTML 复盘报告预览弹窗
    const reportModal = document.getElementById("reportModal");
    const modalReportFrame = document.getElementById("modalReportFrame");

    function closeModal(modalEl) {
      modalEl.hidden = true;
      document.body.style.overflow = "";
      if (modalEl === videoModal) {
        modalVideoPlayer.pause();
        modalVideoPlayer.removeAttribute("src");
        modalVideoPlayer.load();
        resumeVisibleVideos();
      } else if (modalEl === reportModal && modalReportFrame) {
        modalReportFrame.src = "about:blank";
      }
    }

    document.addEventListener("click", (e) => {
      const openReportBtn = e.target.closest("[data-open-report]");
      if (openReportBtn && reportModal && modalReportFrame) {
        pauseAllInlineVideos();
        document.getElementById("reportModalTitle").textContent = openReportBtn.dataset.reportTitle || "";
        document.getElementById("reportModalSubtitle").textContent = openReportBtn.dataset.reportSubtitle || "";
        document.getElementById("reportModalExtLink").href = openReportBtn.dataset.openReport;
        modalReportFrame.src = openReportBtn.dataset.openReport;
        reportModal.hidden = false;
        document.body.style.overflow = "hidden";
        return;
      }

      const openVidBtn = e.target.closest("[data-open-video]");
      if (openVidBtn) {
        pauseAllInlineVideos();
        modalTitle.textContent = openVidBtn.dataset.videoTitle || "";
        modalSubtitle.textContent = openVidBtn.dataset.videoSubtitle || "";
        modalVideoPlayer.src = openVidBtn.dataset.openVideo;
        modalVideoPlayer.muted = false;
        videoModal.hidden = false;
        document.body.style.overflow = "hidden";
        modalVideoPlayer.play().catch(() => {});
        return;
      }

      const closeBtn = e.target.closest("[data-close-modal]");
      if (closeBtn) {
        const target = document.getElementById(closeBtn.dataset.closeModal);
        if (target) closeModal(target);
        return;
      }

      if (e.target.classList.contains("modal-overlay")) {
        closeModal(e.target);
        return;
      }

      const copyBtn = e.target.closest("[data-copy]");
      if (copyBtn) {
        copyText(copyBtn.dataset.copy, copyBtn.dataset.copyLabel || "内容");
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        document.querySelectorAll(".modal-overlay:not([hidden])").forEach(closeModal);
      }
    });

    // 3) 一键复制 + Toast
    const toast = document.getElementById("toast");
    let toastTimer = null;

    function showToast(msg) {
      toast.textContent = msg;
      toast.hidden = false;
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        toast.hidden = true;
      }, 2400);
    }

    function copyText(text, label) {
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard
          .writeText(text)
          .then(() => showToast(`已复制${label}：${text}`))
          .catch(() => fallbackCopy(text, label));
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
      } catch {
        showToast(`请手动复制：${text}`);
      }
      document.body.removeChild(ta);
    }

    // 4) 移动端菜单
    const menuToggle = document.getElementById("menuToggle");
    const mobileDrawer = document.getElementById("mobileDrawer");

    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      mobileDrawer.hidden = isOpen;
    });

    mobileDrawer.addEventListener("click", (e) => {
      if (e.target.closest("a")) {
        menuToggle.setAttribute("aria-expanded", "false");
        mobileDrawer.hidden = true;
      }
    });

    // 5) 阅读进度条 & 吸顶阴影
    const progressBar = document.getElementById("progressBar");
    const header = document.getElementById("siteHeader");

    function updateScrollUI() {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      progressBar.style.transform = `scaleX(${ratio})`;
      header.classList.toggle("scrolled", scrollTop > 20);
    }

    window.addEventListener("scroll", updateScrollUI, { passive: true });
    updateScrollUI();

    // 6) 当前章节导航高亮
    const navLinks = Array.from(document.querySelectorAll(".site-nav a, .mobile-nav a"));
    const sectionIds = data.navItems.map((i) => i.href.slice(1));
    const observedSections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

    if ("IntersectionObserver" in window && observedSections.length) {
      const navObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const targetHref = `#${entry.target.id}`;
              navLinks.forEach((link) => {
                link.classList.toggle("active", link.getAttribute("href") === targetHref);
              });
            }
          });
        },
        { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
      );
      observedSections.forEach((sec) => navObserver.observe(sec));
    }

    // 7) 轻柔入场显现
    const reveals = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      const revObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revObserver.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "0px 0px -60px 0px", threshold: 0.04 }
      );
      reveals.forEach((el) => revObserver.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add("is-visible"));
    }
  }

  // 执行渲染
  renderNav();
  renderHero();
  renderProfile();
  renderAwards();
  renderArticles();
  renderVideos();
  renderPodcasts();
  renderSocialMedia();
  renderFooter();
  initInteractions();
})();
