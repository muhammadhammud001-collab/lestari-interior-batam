/* ==========================================================================
   LESTARI INTERIORS BATAM — VERBATIM INVARO UI & 60FPS MOTION ENGINE
   - Desktop Header: Exact 50% right .mega-menu, NO backdrop dimming, flush 60x60 X,
     15px solid white dots, rolling letters, bottom-right 340x340 starburst.
   - Mobile Header: Exact .nav-menu-block dropdown below navbar (no X, no watermark).
   - Pure 60fps rAF scroll engine (zero CSS transition conflict, zero layout thrash).
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.LESTARI_DATA;

  /* 12-Ray Rounded Capsule Starburst around Open Center (Exact match to Invaro) */
  const rays = [];
  for (let deg = 0; deg < 360; deg += 30) {
    rays.push(
      `<rect x="14.4" y="1" width="3.2" height="8.6" rx="1.6" transform="rotate(${deg} 16 16)" />`
    );
  }
  window.STARBURST_SVG = `<svg viewBox="0 0 32 32" width="100%" height="100%" fill="currentColor" aria-hidden="true">${rays.join("")}</svg>`;

  window.ARROW_UP_RIGHT_SVG = `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M7 17L17 7M17 7H8M17 7V16"/></svg>`;
  window.ARROW_RIGHT_SVG = `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4 12H20M20 12L14 6M20 12L14 18"/></svg>`;
  window.EYE_SVG = `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="3"/></svg>`;

  function buildRollingChars(text) {
    return text
      .split("")
      .map((ch, idx) => {
        const c = ch === " " ? "&nbsp;" : ch;
        const d = (idx * 0.02).toFixed(3);
        return `<span class="roll-char" style="transition-delay:${d}s">${c}</span>`;
      })
      .join("");
  }

  window.buildTag = function (label, light = false) {
    return `
      <div class="tag-wrap${light ? " light" : ""}">
        <span class="tag-icon" data-circle-spin>${window.STARBURST_SVG}</span>
        <span class="tag-text">${label}</span>
      </div>
    `;
  };

  window.buildButton = function (label, href, variant = "primary", external = false) {
    const ext = external ? ' target="_blank" rel="noopener noreferrer"' : "";
    const cls = variant === "primary" ? "button" : `button ${variant}`;
    return `
      <a href="${href}" class="${cls}"${ext}>
        <span class="button-dot"></span>
        <span class="button-text">${label}</span>
        <span class="button-overlay"></span>
      </a>
    `;
  };

  window.buildHoverBelt = function (label = "Lihat detail") {
    const item = `<span class="hover-belt-loop">${window.EYE_SVG}<span class="view-text">${label}</span></span>`;
    const half = item.repeat(5);
    return `
      <div class="hover-belt" aria-hidden="true">
        <div class="hover-belt-track">${half}${half}</div>
      </div>
    `;
  };

  window.buildPillars = function () {
    return `
      <div class="overlay-holder" aria-hidden="true">
        <div class="pillar _01"></div><div class="pillar _02"></div>
        <div class="pillar _03"></div><div class="pillar _04"></div>
        <div class="pillar _05"></div><div class="pillar _06"></div>
        <div class="pillar _07"></div><div class="pillar _08"></div>
      </div>
    `;
  };

  /* ========================================================================
     100% VERBATIM HEADER: DESKTOP .nav-mega-menu & MOBILE .nav-menu-block
     ======================================================================== */
  function renderHeader() {
    const mount = document.getElementById("site-navbar");
    if (!mount) return;

    const variant = mount.getAttribute("data-variant") || "base";
    const navClass =
      variant === "light" ? "navbar bg-light" : variant === "no-bg" ? "navbar no-bg" : "navbar";

    const menuItems = [
      { label: "Beranda", href: "index.html" },
      { label: "Tentang", href: "about.html" },
      { label: "Layanan", href: "services.html" },
      { label: "Katalog", href: "katalog.html" },
      { label: "Galeri", href: "projects.html" },
      { label: "Artikel", href: "blogs.html" },
      { label: "Kontak", href: "contact.html" },
    ];

    const desktopLinks = menuItems
      .map((item) => {
        const chars = buildRollingChars(item.label);
        return `
          <a href="${item.href}" class="nav-menu-link-wrap">
            <span class="nav-dot"></span>
            <span class="nav-menu-text-wrap">
              <span class="nav-menu-text">${chars}</span>
              <span class="nav-menu-text" aria-hidden="true">${chars}</span>
            </span>
          </a>
        `;
      })
      .join("");

    const mobileLinks = menuItems
      .map(
        (item) => `
        <a href="${item.href}" class="nav-menu-link-wrap">
          <span class="nav-dot"></span>
          <span class="nav-menu-text">${item.label}</span>
        </a>
      `
      )
      .join("");

    mount.innerHTML = `
      <header class="${navClass}">
        <div class="container">
          <div class="nav-flex">
            <a href="index.html" class="brand" aria-label="Lestari Interiors Beranda">
              <img
                src="assets/images/logo-lockup.png"
                alt="Lestari Interiors — Rekomendasi Gorden & Blinds"
                class="brand-lockup-img"
              />
            </a>

            <!-- Desktop Menu Pill (> 991px) -->
            <button
              type="button"
              class="nav-menu-wrap desk"
              id="desk-menu-btn"
              aria-label="Buka Menu"
              aria-expanded="false"
              aria-controls="nav-mega-menu"
            >
              <span class="menu-text">Menu</span>
              <span class="menu-button-inner" aria-hidden="true">
                <span class="nav-menu-line"></span>
                <span class="nav-menu-line"></span>
                <span class="nav-menu-line"></span>
              </span>
            </button>

            <!-- Tablet/Mobile Menu Pill (<= 991px) -->
            <button
              type="button"
              class="nav-menu-wrap tab"
              id="mob-menu-btn"
              aria-label="Menu Navigasi"
              aria-expanded="false"
              aria-controls="mobile-nav-overlay"
            >
              <span class="menu-text">Menu</span>
              <span class="menu-button-inner" aria-hidden="true">
                <span class="nav-menu-line"></span>
                <span class="nav-menu-line"></span>
                <span class="nav-menu-line"></span>
              </span>
            </button>
          </div>
        </div>

        <!-- Verbatim Mobile Dropdown Overlay (.w-nav-overlay > .nav-menu-block) -->
        <div class="mobile-nav-overlay" id="mobile-nav-overlay" aria-hidden="true" inert>
          <nav class="nav-menu-block" aria-label="Navigasi Mobile">
            <div class="nav-menu-list">
              ${mobileLinks}
            </div>
          </nav>
        </div>
      </header>

      <!-- Verbatim Desktop Right 50% Slide-Over (.nav-mega-menu > .mega-menu, NO backdrop dimming) -->
      <div class="nav-mega-menu" id="nav-mega-menu" aria-hidden="true" inert>
        <div class="mega-menu-dismiss-zone" id="mega-menu-dismiss"></div>
        <aside class="mega-menu" aria-label="Navigasi Utama">
          <button type="button" class="cross-icon-wrap" id="desk-menu-close" aria-label="Tutup Menu">
            <svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.35">
              <path d="M4 4L22 22M22 4L4 22" />
            </svg>
          </button>

          <nav class="nav-menu-list">
            ${desktopLinks}
          </nav>

          <div class="brand-icon-nav" data-circle-spin aria-hidden="true">
            ${window.STARBURST_SVG}
          </div>
        </aside>
      </div>
    `;

    const deskBtn = document.getElementById("desk-menu-btn");
    const deskClose = document.getElementById("desk-menu-close");
    const deskDismiss = document.getElementById("mega-menu-dismiss");
    const megaMenu = document.getElementById("nav-mega-menu");

    const mobBtn = document.getElementById("mob-menu-btn");
    const mobOverlay = document.getElementById("mobile-nav-overlay");

    function openDeskMenu() {
      megaMenu.classList.add("is-open");
      megaMenu.setAttribute("aria-hidden", "false");
      megaMenu.removeAttribute("inert");
      deskBtn.setAttribute("aria-expanded", "true");
      deskClose.focus();
    }

    function closeDeskMenu(restoreFocus = false) {
      const wasOpen = megaMenu.classList.contains("is-open");
      megaMenu.classList.remove("is-open");
      megaMenu.setAttribute("aria-hidden", "true");
      megaMenu.setAttribute("inert", "");
      deskBtn.setAttribute("aria-expanded", "false");
      if (restoreFocus && wasOpen) {
        deskBtn.focus();
      }
    }

    function closeMobMenu(restoreFocus = false) {
      const wasOpen = mobOverlay.classList.contains("is-open");
      mobOverlay.classList.remove("is-open");
      mobOverlay.setAttribute("aria-hidden", "true");
      mobOverlay.setAttribute("inert", "");
      mobBtn.setAttribute("aria-expanded", "false");
      if (restoreFocus && wasOpen) {
        mobBtn.focus();
      }
    }

    function toggleMobMenu() {
      const open = !mobOverlay.classList.contains("is-open");
      if (open) {
        mobOverlay.classList.add("is-open");
        mobOverlay.setAttribute("aria-hidden", "false");
        mobOverlay.removeAttribute("inert");
        mobBtn.setAttribute("aria-expanded", "true");
      } else {
        closeMobMenu(false);
      }
    }

    deskBtn.addEventListener("click", openDeskMenu);
    deskClose.addEventListener("click", () => closeDeskMenu(true));
    deskDismiss.addEventListener("click", () => closeDeskMenu(false));
    mobBtn.addEventListener("click", toggleMobMenu);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (document.querySelector(".lightbox-modal.is-open")) return;
        closeDeskMenu(true);
        closeMobMenu(true);
      }
    });
  }

  /* ========================================================================
     100% VERBATIM FOOTER (#121212)
     ======================================================================== */
  function renderFooter() {
    const mount = document.getElementById("site-footer");
    if (!mount) return;

    mount.innerHTML = `
      <footer class="footer">
        <div class="footer-img-wrap">
          <img
            src="assets/images/generated/footer-interior-wide.jpg"
            alt="Interior Gorden Custom Lestari Interiors Batam"
            class="footer-img"
            loading="lazy"
            decoding="async"
            data-parallax-img
          />
        </div>

        <div class="container">
          <div class="footer-top">
            <div class="footer-left">
              <a href="index.html" class="footer-brand-wrap" aria-label="Lestari Interiors">
                <img
                  src="assets/images/logo-lockup.png"
                  alt="Lestari Interiors — Rekomendasi Gorden & Blinds"
                  loading="lazy"
                  decoding="async"
                />
              </a>
              <p class="footer-para">
                Gorden custom metode uap, vertical &amp; horizontal blinds, serta wallpaper dinding dengan gratis survei dan pemasangan ke seluruh Kota Batam.
              </p>

              <form class="footer-form" id="footer-wa-form">
                <label class="footer-label" for="footer-wa-input">Jadwal Survei WhatsApp</label>
                <div class="footer-field-wrap">
                  <input
                    id="footer-wa-input"
                    type="text"
                    class="footer-field"
                    placeholder="Tulis area Batam Anda..."
                    required
                  />
                  <button type="submit" class="newsletter-button" aria-label="Kirim ke WhatsApp">
                    ${window.ARROW_RIGHT_SVG}
                  </button>
                </div>
              </form>
            </div>

            <div class="footer-right">
              <div class="footer-menu-wrap">
                <p class="body-text-s grey">Halaman Utama</p>
                <div class="footer-menu">
                  <a href="index.html" class="footer-link">Beranda</a>
                  <a href="about.html" class="footer-link">Tentang</a>
                  <a href="services.html" class="footer-link">Layanan</a>
                  <a href="katalog.html" class="footer-link">Katalog</a>
                  <a href="projects.html" class="footer-link">Galeri</a>
                  <a href="blogs.html" class="footer-link">Artikel</a>
                  <a href="contact.html" class="footer-link">Kontak</a>
                </div>
              </div>

              <div class="footer-menu-wrap">
                <p class="body-text-s grey">Layanan</p>
                <div class="footer-menu">
                  <a href="services.html#gorden-blackout" class="footer-link">Gorden Blackout</a>
                  <a href="services.html#model-minimalis-spanyol" class="footer-link">Minimalis &amp; Spanyol</a>
                  <a href="services.html#vertical-horizontal-blinds" class="footer-link">Window Blinds</a>
                  <a href="services.html#wallpaper-aksesoris" class="footer-link">Wallpaper &amp; Rel</a>
                  <a href="services.html#survei-ukur-pasang" class="footer-link">Survei Gratis</a>
                </div>
              </div>

              <div class="footer-menu-wrap">
                <p class="body-text-s grey">Lokasi &amp; Kontak</p>
                <div class="footer-menu">
                  <a href="${DATA.brand.whatsappSurveyUrl}" target="_blank" rel="noopener noreferrer" class="footer-link">WA ${DATA.brand.phoneDisplay}</a>
                  <a href="${DATA.brand.mapsUrl}" target="_blank" rel="noopener noreferrer" class="footer-link">Ps. Mega Legenda A3/7</a>
                  <a href="${DATA.brand.instagram}" target="_blank" rel="noopener noreferrer" class="footer-link">Instagram</a>
                  <a href="${DATA.brand.tiktok}" target="_blank" rel="noopener noreferrer" class="footer-link">TikTok</a>
                  <a href="${DATA.brand.facebook}" target="_blank" rel="noopener noreferrer" class="footer-link" aria-label="Facebook Lestari Interiors">Facebook</a>
                  <a href="${DATA.brand.whatsappSurveyUrl}" target="_blank" rel="noopener noreferrer" class="footer-link">Chat WhatsApp</a>
                </div>
              </div>
            </div>
          </div>

          <div class="footer-bottom">
            <div class="footer-bottom-content">
              <div class="social-media-wrapper">
                <a href="${DATA.brand.whatsappSurveyUrl}" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="WhatsApp">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
                </a>
                <a href="${DATA.brand.instagram}" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="Instagram">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/></svg>
                </a>
                <a href="${DATA.brand.tiktok}" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="TikTok">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>
                </a>
                <a href="${DATA.brand.facebook}" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="Facebook Lestari Interiors">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                </a>
                <a href="${DATA.brand.mapsUrl}" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="Google Maps">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 21s-6-5.686-6-10a6 6 0 1 1 12 0c0 4.314-6 10-6 10z"/><circle cx="12" cy="11" r="2.2"/></svg>
                </a>
              </div>
              <p class="body-text-s grey">
                Copyright © Lestari Interiors Batam — Ps. Mega Legenda, Ruko No. 7 Blok A3, Batam Kota
              </p>
            </div>

            <div class="footer-big-text-wrap">
              <div class="footer-big-text" data-split>LESTARI - INTERIORS</div>
            </div>
          </div>
        </div>
      </footer>
    `;

    const form = document.getElementById("footer-wa-form");
    const input = document.getElementById("footer-wa-input");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = input.value.trim();
      if (!val) return;
      const msg = encodeURIComponent(
        `Halo Lestari Interiors Batam, lokasi saya di ${val} dan ingin menjadwalkan survei gratis ke rumah.`
      );
      window.open(`${DATA.brand.whatsappUrl}?text=${msg}`, "_blank", "noopener,noreferrer");
      input.value = "";
    });
  }

  /* ========================================================================
     SHARED BENEFITS SECTION (Desktop 2x2 + Mobile Horizontal Loop)
     ======================================================================== */
  window.renderBenefits = function (mountId) {
    const mount = document.getElementById(mountId);
    if (!mount) return;

    const cardsData = [
      {
        title: "Survei & Pasang Gratis",
        desc: "Tim datang langsung membawa buku sampel katalog ke alamat Anda dan memasang rapi di seluruh Kota Batam.",
        icon: `<svg viewBox="0 0 44 44" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="22" cy="22" r="16"/><path d="M22 10V22L30 26"/></svg>`,
      },
      {
        title: "Finishing Metode Uap",
        desc: "Pembentukan lipatan vertikal menggunakan teknik uap sehingga gelombang gorden jatuh lurus sejak hari pertama.",
        icon: `<svg viewBox="0 0 44 44" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M10 8V36M18 8V36M26 8V36M34 8V36"/><path d="M8 12H36"/></svg>`,
      },
      {
        title: "Paket Aksesoris Lengkap",
        desc: "Tersedia paket bundling jahit custom, rel balok, tali, hook, dan kawat—fleksibel pesan per meter atau per lembar.",
        icon: `<svg viewBox="0 0 44 44" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="7" y="11" width="30" height="22"/><path d="M7 18H37"/></svg>`,
      },
    ];

    const desktopCards = cardsData
      .map(
        (c) => `
        <div class="benefit-card" data-reveal>
          <div class="benefit-icon">${c.icon}</div>
          <div class="benefit-card-content">
            <h3 class="h6 v2">${c.title}</h3>
            <p class="body-text-m">${c.desc}</p>
          </div>
        </div>
      `
      )
      .join("");

    const loopCards = cardsData
      .map(
        (c) => `
        <div class="benefit-card">
          <div class="benefit-icon">${c.icon}</div>
          <div class="benefit-card-content">
            <h3 class="h6 v2">${c.title}</h3>
            <p class="body-text-m">${c.desc}</p>
          </div>
        </div>
      `
      )
      .join("");

    mount.innerHTML = `
      <div class="container">
        <div class="benefit-wrapper">
          <div class="benefit-left" data-reveal>
            ${window.buildTag("Keunggulan")}
            <h2 class="summary-text benefit-summary">
              Solusi gorden custom terima beres di Batam—dari kunjungan katalog gratis ke rumah hingga instalasi rapi.
            </h2>
            ${window.buildButton("Survei Gratis WA", DATA.brand.whatsappSurveyUrl, "primary", true)}
          </div>

          <div class="benefit-right">
            ${desktopCards}
            <div class="img-wrap shutter">
              <img
                src="assets/images/generated/curtain-accessories-rail.jpg"
                alt="Kelengkapan rel dan aksesoris gorden Lestari Interiors Batam"
                class="benefit-img"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>

        <!-- Mobile / Tablet Horizontal Marquee Loop (.benefit-card-wrap) -->
        <div class="benefit-card-wrap">
          <div style="margin-bottom:28px">
            ${window.buildTag("Keunggulan")}
            <h2 class="summary-text benefit-summary">
              Solusi gorden custom terima beres di Batam—dari kunjungan katalog gratis ke rumah hingga instalasi rapi.
            </h2>
            ${window.buildButton("Survei Gratis WA", DATA.brand.whatsappSurveyUrl, "primary", true)}
          </div>
          <div class="benefit-card-loop">
            ${loopCards}${loopCards}
          </div>
        </div>
      </div>
    `;
  };

  /* ========================================================================
     SHARED FAQ ACCORDION
     ======================================================================== */
  window.renderFaqs = function (mountId) {
    const mount = document.getElementById(mountId);
    if (!mount) return;

    mount.innerHTML = DATA.faqs
      .map(
        (f, i) => `
        <div class="faq-item${i === 0 ? " is-open" : ""}">
          <button type="button" class="faq-title-wrap" aria-expanded="${i === 0 ? "true" : "false"}">
            <span class="body-text-m faq-index-hide">${f.num}</span>
            <span class="faq-title">${f.q}</span>
            <span class="faq-icon-wrap" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M12 4V20M4 12H20" />
              </svg>
            </span>
          </button>
          <div class="faq-panel">
            <div class="faq-panel-inner">
              <div class="faq-text-wrap">
                <p class="body-text-m faq-text">${f.a}</p>
              </div>
            </div>
          </div>
        </div>
      `
      )
      .join("");

    const items = mount.querySelectorAll(".faq-item");
    items.forEach((item) => {
      item.querySelector(".faq-title-wrap").addEventListener("click", () => {
        const open = item.classList.contains("is-open");
        items.forEach((el) => {
          el.classList.remove("is-open");
          el.querySelector(".faq-title-wrap").setAttribute("aria-expanded", "false");
        });
        if (!open) {
          item.classList.add("is-open");
          item.querySelector(".faq-title-wrap").setAttribute("aria-expanded", "true");
        }
      });
    });
  };

  /* ========================================================================
     HONEST CDN IMAGE FALLBACK (Log error + informational state, never fake photo)
     ======================================================================== */
  window.attachCdnFallbacks = function (root = document) {
    const imgs = root.querySelectorAll('img[data-cdn-img], img[src*="cdn.jsdelivr.net"], img[data-src*="cdn.jsdelivr.net"]');
    imgs.forEach((img) => {
      if (img.dataset.fallbackBound) return;
      img.dataset.fallbackBound = "1";

      function handleFail() {
        const failedUrl = img.currentSrc || img.getAttribute("src") || img.dataset.src || "(unknown)";
        console.warn("[Lestari Interiors] Gagal memuat aset gambar CDN:", failedUrl);
        if (img.dataset.fallbackApplied) return;
        img.dataset.fallbackApplied = "1";
        img.classList.add("is-cdn-failed");

        const host = img.parentElement;
        if (!host) return;
        host.classList.add("has-cdn-fallback");

        if (!host.querySelector(".cdn-fallback-state")) {
          const box = document.createElement("div");
          box.className = "cdn-fallback-state";
          box.setAttribute("role", "status");
          box.innerHTML =
            '<p class="body-text-s black">Foto dokumentasi belum dapat dimuat saat ini.</p>' +
            '<p class="body-text-s">Hubungi WhatsApp kami untuk melihat foto lengkap.</p>';
          host.appendChild(box);
        }
      }

      img.addEventListener("error", handleFail);
      if (img.complete && img.getAttribute("src") && img.naturalWidth === 0) {
        handleFail();
      }
    });
  };

  /* ========================================================================
     60FPS MOTION ENGINE (Word Masks, 8-Pillar Shutters, Passive rAF Scrub)
     ======================================================================== */
  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function prepareAnimations() {
    const reduced = prefersReducedMotion();

    // 1. Lightweight GPU word masks (3-5 nodes per heading -> zero lag!)
    document.querySelectorAll("[data-split]").forEach((el) => {
      if (el.dataset.splitReady) return;
      el.dataset.splitReady = "1";
      const words = el.textContent.trim().split(/\s+/);
      el.innerHTML = words
        .map((w, i) => {
          const delay = reduced ? "0.00" : (i * 0.06).toFixed(2);
          return `<span class="word-mask"><span class="word-inner" style="transition-delay:${delay}s">${w}</span></span>`;
        })
        .join(" ");
    });

    // 2. 8-Pillar white shutter overlays
    document.querySelectorAll(".img-wrap.shutter").forEach((wrap) => {
      if (!wrap.querySelector(".overlay-holder")) {
        wrap.insertAdjacentHTML("beforeend", window.buildPillars());
      }
    });

    // 3. Single IntersectionObserver (or immediate reveal under reduced motion)
    const targets = document.querySelectorAll("[data-split], [data-reveal], .img-wrap.shutter");
    if (reduced || !("IntersectionObserver" in window)) {
      targets.forEach((t) => {
        t.classList.add("is-inview", "is-revealed");
      });
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-inview");
            if (entry.target.classList.contains("shutter")) {
              entry.target.classList.add("is-revealed");
            }
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );

    targets.forEach((t) => io.observe(t));
  }

  function initSmoothScrollScrub() {
    if (prefersReducedMotion()) return;
    let ticking = false;

    function frame() {
      ticking = false;
      const sy = window.scrollY || window.pageYOffset;
      const vh = window.innerHeight;

      // 1. Starburst continuous scroll rotation
      const angle = (sy * 0.24) % 360;
      document.querySelectorAll("[data-circle-spin]").forEach((el) => {
        el.style.transform = `rotate(${angle.toFixed(1)}deg)`;
      });

      // 2. 3D rotateY on Home About swatch emblem
      const swatch = document.querySelector(".sub-vector");
      if (swatch && window.innerWidth > 767) {
        const r = swatch.getBoundingClientRect();
        if (r.bottom > 0 && r.top < vh) {
          const p = (vh - r.top) / (vh + r.height);
          const ry = (p - 0.5) * 140;
          swatch.style.transform = `rotateY(${ry.toFixed(1)}deg)`;
        }
      }

      // 3. Subtle parallax only on wide landscape banners (never crops vertical curtain photos!)
      document.querySelectorAll("[data-parallax-img]").forEach((img) => {
        const box = img.parentElement;
        const r = box.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        const p = (vh - r.top) / (vh + r.height);
        const y = (p - 0.5) * -28;
        img.style.transform = `scale(1.06) translate3d(0, ${y.toFixed(1)}px, 0)`;
      });

      // 4. Desktop staggered offset on Home Projects row 2 (.project-left / .project-right)
      if (window.innerWidth > 991) {
        const pLeft = document.querySelector(".project-left");
        const pRight = document.querySelector(".project-right");
        if (pLeft && pRight) {
          const r = pLeft.parentElement.getBoundingClientRect();
          if (r.bottom > -100 && r.top < vh + 100) {
            const p = (vh - r.top) / (vh + r.height);
            pLeft.style.transform = `translate3d(0, ${((p - 0.5) * -36).toFixed(1)}px, 0)`;
            pRight.style.transform = `translate3d(0, ${((p - 0.5) * 36).toFixed(1)}px, 0)`;
          }
        }
      }
    }

    function onScroll() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(frame);
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    frame();
  }

  window.refreshMotion = prepareAnimations;

  document.addEventListener("DOMContentLoaded", () => {
    renderHeader();
    renderFooter();
    if (typeof window.initPage === "function") {
      window.initPage();
    }
    window.attachCdnFallbacks();
    prepareAnimations();
    initSmoothScrollScrub();
  });
})();
