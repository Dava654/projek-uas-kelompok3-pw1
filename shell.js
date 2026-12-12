/**
 * Render kerangka navigasi bersama (header, sidebar, toast, footer)
 * agar keenam halaman MPA tidak menduplikasi markup yang sama.
 */
const NAV_GROUPS = [
  {
    label: "Portal",
    items: [
      {
        page: "dashboard",
        href: "index.html",
        label: "Dashboard",
        icon: '<rect x="3" y="3" width="7" height="9"></rect><rect x="14" y="3" width="7" height="5"></rect><rect x="14" y="12" width="7" height="9"></rect><rect x="3" y="16" width="7" height="5"></rect>'
      },
      {
        page: "profile",
        href: "profile.html",
        label: "Profile Kelompok",
        icon: '<circle cx="9" cy="8" r="3.5"></circle><path d="M3 19v-1.5A4.5 4.5 0 0 1 7.5 13h3A4.5 4.5 0 0 1 15 17.5V19"></path><circle cx="17" cy="9" r="2.5"></circle><path d="M17.5 13.5A3.5 3.5 0 0 1 21 17v2"></path>'
      }
    ]
  },
  {
    label: "Pembelajaran",
    items: [
      {
        page: "materi",
        href: "materi.html",
        label: "Materi Makalah",
        icon: '<path d="M4 5h6a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H4V5Z"></path><path d="M20 5h-6a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h7V5Z"></path>'
      },
      {
        page: "kuis",
        href: "kuis.html",
        label: "Kuis Evaluasi",
        icon: '<rect x="4" y="4" width="16" height="16"></rect><polyline points="8 12 11 15 16 9"></polyline>'
      },
      {
        page: "video",
        href: "video.html",
        label: "Video Tutorial",
        icon: '<rect x="3" y="5" width="18" height="14"></rect><polygon points="10 9 16 12 10 15 10 9"></polygon>'
      },
      {
        page: "download",
        href: "download.html",
        label: "Download Makalah",
        icon: '<path d="M12 4v11"></path><polyline points="7 11 12 16 17 11"></polyline><line x1="4" y1="20" x2="20" y2="20"></line>'
      }
    ]
  }
];

const FOOTER_NAV_LINKS = [
  { href: "index.html", label: "Dashboard" },
  { href: "profile.html", label: "Profile" },
  { href: "materi.html", label: "Materi" },
  { href: "kuis.html", label: "Kuis" },
  { href: "video.html", label: "Video" },
  { href: "download.html", label: "Download" }
];

function buildNavGroupsHtml(activePage) {
  return NAV_GROUPS.map((group) => {
    const itemsHtml = group.items.map((item) => {
      const currentAttr = item.page === activePage ? ' aria-current="page"' : "";
      return `
        <li>
          <a href="${item.href}" class="nav-link"${currentAttr} title="${item.label}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="square" aria-hidden="true">
              ${item.icon}
            </svg>
            <span class="nav-label-text">${item.label}</span>
          </a>
        </li>`;
    }).join("");

    return `
      <div class="nav-group">
        <p class="nav-group-label">${group.label}</p>
        <ul class="nav-list">${itemsHtml}</ul>
      </div>`;
  }).join("");
}

function renderAppShell() {
  const activePage = document.body.dataset.page || "";
  const appShell = document.getElementById("appShell");
  const mainContent = document.getElementById("main-content");
  if (!appShell || !mainContent) return;

  if (!document.querySelector(".site-header")) {
    const header = document.createElement("header");
    header.className = "site-header";
    header.innerHTML = `
      <div class="header-inner">
        <a href="index.html" class="brand-link">
          <img src="logo.jpg" alt="Logo Kelompok 3" width="48" height="48" fetchpriority="high" decoding="async" class="brand-logo">
          <div class="brand-text">
            <p class="brand-title">e-Tutorial Web Programming</p>
            <p class="brand-meta" id="headerGroupMeta">Kelompok 3 | Teknik Informatika</p>
          </div>
        </a>
        <div class="header-actions">
          <button type="button" id="desktopCollapseBtn" class="header-btn desktop-collapse-btn" aria-expanded="true" aria-controls="siteSidebar" aria-label="Perkecil atau perlebar bilah navigasi">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="square" aria-hidden="true">
              <rect x="3" y="4" width="18" height="16"></rect>
              <line x1="9" y1="4" x2="9" y2="20"></line>
            </svg>
            <span>Panel</span>
          </button>
          <button type="button" id="themeToggleBtn" class="header-btn" aria-pressed="false" aria-label="Ganti ke mode gelap">
            <svg id="iconMoon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="square" aria-hidden="true">
              <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"></path>
            </svg>
            <svg id="iconSun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="square" aria-hidden="true" hidden>
              <circle cx="12" cy="12" r="4"></circle>
              <line x1="12" y1="2" x2="12" y2="5"></line>
              <line x1="12" y1="19" x2="12" y2="22"></line>
              <line x1="2" y1="12" x2="5" y2="12"></line>
              <line x1="19" y1="12" x2="22" y2="12"></line>
              <line x1="4.9" y1="4.9" x2="7.1" y2="7.1"></line>
              <line x1="16.9" y1="16.9" x2="19.1" y2="19.1"></line>
              <line x1="19.1" y1="4.9" x2="16.9" y2="7.1"></line>
              <line x1="7.1" y1="16.9" x2="4.9" y2="19.1"></line>
            </svg>
            <span id="themeToggleLabel">Gelap</span>
          </button>
          <button type="button" id="mobileMenuBtn" class="header-btn mobile-menu-btn" aria-expanded="false" aria-controls="siteSidebar">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="square" aria-hidden="true">
              <line x1="4" y1="7" x2="20" y2="7"></line>
              <line x1="4" y1="12" x2="20" y2="12"></line>
              <line x1="4" y1="17" x2="20" y2="17"></line>
            </svg>
            <span>Menu</span>
          </button>
        </div>
      </div>
    `;
    appShell.parentNode.insertBefore(header, appShell);
  }

  if (!document.getElementById("drawerBackdrop")) {
    const backdrop = document.createElement("div");
    backdrop.id = "drawerBackdrop";
    backdrop.className = "drawer-backdrop";
    appShell.parentNode.insertBefore(backdrop, appShell);
  }

  if (!document.getElementById("siteSidebar")) {
    const sidebar = document.createElement("aside");
    sidebar.id = "siteSidebar";
    sidebar.className = "site-sidebar";
    sidebar.setAttribute("aria-label", "Navigasi portal");
    sidebar.innerHTML = `
      <div class="sidebar-drawer-head">
        <p class="sidebar-drawer-title">Menu Navigasi</p>
        <button type="button" id="mobileCloseBtn" class="btn btn-secondary btn-sm" aria-label="Tutup menu navigasi">Tutup</button>
      </div>
      <nav aria-label="Menu utama">
        ${buildNavGroupsHtml(activePage)}
      </nav>
      <div class="sidebar-chapters">
        <p class="nav-group-label">Pintasan Bab</p>
        <ul id="sidebarChaptersList" class="sidebar-chapter-list"></ul>
      </div>
    `;
    appShell.insertBefore(sidebar, mainContent);
  }

  if (!document.getElementById("toastRegion")) {
    const toast = document.createElement("div");
    toast.id = "toastRegion";
    toast.className = "toast-banner";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    toast.setAttribute("aria-atomic", "true");
    toast.hidden = true;
    appShell.after(toast);
  }

  if (!document.querySelector(".site-footer")) {
    const footer = document.createElement("footer");
    footer.className = "site-footer";
    const footerLinksHtml = FOOTER_NAV_LINKS.map(
      (link) => `<li><a href="${link.href}">${link.label}</a></li>`
    ).join("");
    footer.innerHTML = `
      <div class="footer-inner">
        <div class="footer-identity">
          <p><strong>e-Tutorial Web Programming</strong> | Proyek UAS Kelompok</p>
          <p id="footerGroupMeta">Kelompok 3 | Teknik Informatika</p>
        </div>
        <nav aria-label="Navigasi bawah">
          <ul class="footer-links">${footerLinksHtml}</ul>
        </nav>
      </div>
    `;
    const toastRegion = document.getElementById("toastRegion");
    if (toastRegion) {
      toastRegion.after(footer);
    } else {
      appShell.after(footer);
    }
  }
}
