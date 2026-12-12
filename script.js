
const STORAGE_KEYS = {
  theme: "uas_k3_theme",
  sidebarCollapsed: "uas_k3_sidebar_collapsed",
  profile: "uas_k3_profile_v2",
  completedSubs: "uas_k3_completed_v2",
  lastSub: "uas_k3_last_sub_v2",
  quizScores: "uas_k3_quiz_v2",
  demoVideoUrl: "uas_k3_demo_video_v1"
};

function extractYouTubeId(input) {
  const raw = String(input || "").trim();
  if (!raw) return null;
  if (/^[A-Za-z0-9_-]{11}$/.test(raw)) return raw;
  try {
    const url = new URL(raw);
    const host = url.hostname.replace(/^www\./, "").toLowerCase();
    if (host === "youtu.be") {
      const id = url.pathname.split("/").filter(Boolean)[0];
      return id && /^[A-Za-z0-9_-]{11}$/.test(id) ? id : null;
    }
    if (host === "youtube.com" || host === "m.youtube.com" || host === "youtube-nocookie.com") {
      const v = url.searchParams.get("v");
      if (v && /^[A-Za-z0-9_-]{11}$/.test(v)) return v;
      const parts = url.pathname.split("/").filter(Boolean);
      const markerIdx = parts.findIndex((p) => p === "embed" || p === "shorts" || p === "live");
      if (markerIdx !== -1 && parts[markerIdx + 1] && /^[A-Za-z0-9_-]{11}$/.test(parts[markerIdx + 1])) {
        return parts[markerIdx + 1];
      }
    }
  } catch (err) {
    return null;
  }
  return null;
}

function escapeHTML(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function readStorageJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch (err) {
    return fallback;
  }
}

function writeStorageJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (err) {
    return false;
  }
}

function getKelompokData() {
  const saved = readStorageJSON(STORAGE_KEYS.profile, null);
  if (!saved || !Array.isArray(saved.anggota) || saved.anggota.length !== 3) {
    return JSON.parse(JSON.stringify(DEFAULT_KELOMPOK));
  }
  return {
    namaKelompok: saved.namaKelompok || DEFAULT_KELOMPOK.namaKelompok,
    kelas: saved.kelas || DEFAULT_KELOMPOK.kelas,
    prodi: saved.prodi || DEFAULT_KELOMPOK.prodi,
    mataKuliah: saved.mataKuliah || DEFAULT_KELOMPOK.mataKuliah,
    dosenPengampu: saved.dosenPengampu || DEFAULT_KELOMPOK.dosenPengampu,
    judulMakalah: saved.judulMakalah || DEFAULT_KELOMPOK.judulMakalah,
    anggota: saved.anggota.map((item, idx) => ({
      nama: (item && item.nama) ? String(item.nama).trim() : "",
      nim: (item && item.nim) ? String(item.nim).trim() : "",
      peran: (item && item.peran) ? String(item.peran).trim() : (idx === 0 ? "Ketua Kelompok" : "Anggota"),
      email: (item && item.email) ? String(item.email).trim() : (DEFAULT_KELOMPOK.anggota[idx]?.email || ""),
      foto: (item && item.foto) ? String(item.foto).trim() : (DEFAULT_KELOMPOK.anggota[idx]?.foto || ""),
      bio: (item && item.bio) ? String(item.bio).trim() : (DEFAULT_KELOMPOK.anggota[idx]?.bio || "")
    }))
  };
}

function getCompletedSubs() {
  const list = readStorageJSON(STORAGE_KEYS.completedSubs, []);
  return Array.isArray(list) ? list : [];
}

function getAllSubbabsFlat() {
  const items = [];
  DATA_BAB.forEach((babObj, babIdx) => {
    babObj.sub.forEach((subObj, subIdx) => {
      items.push({ babIdx, subIdx, bab: babObj, sub: subObj });
    });
  });
  return items;
}

function copyTextSafely(text, onSuccess, onFail) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(onSuccess).catch(() => fallbackCopy(text, onSuccess, onFail));
    return;
  }
  fallbackCopy(text, onSuccess, onFail);
}

function fallbackCopy(text, onSuccess, onFail) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try {
    const ok = document.execCommand("copy");
    if (ok) onSuccess();
    else onFail();
  } catch (err) {
    onFail();
  } finally {
    ta.remove();
  }
}

let toastTimer = null;
function showToast(message) {
  const el = document.getElementById("toastRegion");
  if (!el) return;
  el.textContent = "";
  el.hidden = false;
  requestAnimationFrame(() => {
    el.textContent = message;
  });
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.hidden = true;
  }, 3600);
}

function syncGroupChrome() {
  const data = getKelompokData();
  const filledCount = data.anggota.filter((a) => a.nama && a.nim).length;
  const metaHeader = document.getElementById("headerGroupMeta");
  if (metaHeader) {
    const parts = [data.namaKelompok];
    if (data.kelas) parts.push("Kelas " + data.kelas);
    parts.push(data.prodi);
    metaHeader.textContent = parts.join(" | ");
  }

  const footerMeta = document.getElementById("footerGroupMeta");
  if (footerMeta) {
    const anggotaText = filledCount > 0
      ? data.anggota.filter((a) => a.nama).map((a) => a.nim ? `${a.nama} (${a.nim})` : a.nama).join(", ")
      : "3 Anggota Kelompok (lengkapi di halaman Profile Kelompok)";
    footerMeta.textContent = `${data.namaKelompok} | Kelas ${data.kelas || "-"} | ${anggotaText}`;
  }
}

function initThemeToggle() {
  const btn = document.getElementById("themeToggleBtn");
  const label = document.getElementById("themeToggleLabel");
  const sunIcon = document.getElementById("iconSun");
  const moonIcon = document.getElementById("iconMoon");

  function applyTheme(theme) {
    const isDark = theme === "dark";
    document.documentElement.dataset.theme = isDark ? "dark" : "light";
    if (btn) {
      btn.setAttribute("aria-pressed", String(isDark));
      btn.setAttribute("aria-label", isDark ? "Ganti ke mode terang" : "Ganti ke mode gelap");
    }
    if (label) label.textContent = isDark ? "Terang" : "Gelap";
    if (sunIcon) sunIcon.hidden = !isDark;
    if (moonIcon) moonIcon.hidden = isDark;
  }

  const saved = localStorage.getItem(STORAGE_KEYS.theme);
  const initial = saved === "dark" || saved === "light" ? saved : "light";
  applyTheme(initial);

  if (btn) {
    btn.addEventListener("click", () => {
      const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      try {
        localStorage.setItem(STORAGE_KEYS.theme, next);
      } catch (err) {
        // Abaikan jika penyimpanan browser diblokir
      }
      applyTheme(next);
      showToast(next === "dark" ? "Mode gelap diaktifkan." : "Mode terang diaktifkan.");
    });
  }
}

function initNavigationShell() {
  const shell = document.getElementById("appShell");
  const sidebar = document.getElementById("siteSidebar");
  const backdrop = document.getElementById("drawerBackdrop");
  const mobileOpenBtn = document.getElementById("mobileMenuBtn");
  const mobileCloseBtn = document.getElementById("mobileCloseBtn");
  const desktopCollapseBtn = document.getElementById("desktopCollapseBtn");
  let releaseTrap = null;

  function trapDrawerFocus() {
    if (!sidebar) return () => {};
    const focusable = sidebar.querySelectorAll(
      'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    if (!focusable.length) return () => {};
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    function onKeydown(e) {
      if (e.key === "Escape") {
        closeMobileDrawer(true);
        return;
      }
      if (e.key !== "Tab") return;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }

    sidebar.addEventListener("keydown", onKeydown);
    first.focus();
    return () => sidebar.removeEventListener("keydown", onKeydown);
  }

  function openMobileDrawer() {
    if (!sidebar || !backdrop) return;
    sidebar.classList.add("open");
    sidebar.setAttribute("role", "dialog");
    sidebar.setAttribute("aria-modal", "true");
    backdrop.classList.add("open");
    if (mobileOpenBtn) mobileOpenBtn.setAttribute("aria-expanded", "true");
    releaseTrap = trapDrawerFocus();
  }

  function closeMobileDrawer(restoreFocus = true) {
    if (!sidebar || !backdrop) return;
    const wasOpen = sidebar.classList.contains("open");
    sidebar.classList.remove("open");
    sidebar.removeAttribute("role");
    sidebar.removeAttribute("aria-modal");
    backdrop.classList.remove("open");
    if (mobileOpenBtn) {
      mobileOpenBtn.setAttribute("aria-expanded", "false");
      if (restoreFocus && wasOpen) mobileOpenBtn.focus();
    }
    if (releaseTrap) {
      releaseTrap();
      releaseTrap = null;
    }
  }

  if (mobileOpenBtn) {
    mobileOpenBtn.addEventListener("click", openMobileDrawer);
  }
  if (mobileCloseBtn) {
    mobileCloseBtn.addEventListener("click", () => closeMobileDrawer(true));
  }
  if (backdrop) {
    backdrop.addEventListener("click", () => closeMobileDrawer(true));
  }

  const desktopQuery = window.matchMedia("(min-width: 1080px)");
  desktopQuery.addEventListener("change", (e) => {
    if (e.matches) closeMobileDrawer(false);
  });

  if (desktopCollapseBtn && shell) {
    const savedCollapsed = localStorage.getItem(STORAGE_KEYS.sidebarCollapsed) === "true";
    if (savedCollapsed) {
      shell.classList.add("sidebar-collapsed");
      desktopCollapseBtn.setAttribute("aria-expanded", "false");
    }

    desktopCollapseBtn.addEventListener("click", () => {
      const collapsed = shell.classList.toggle("sidebar-collapsed");
      desktopCollapseBtn.setAttribute("aria-expanded", String(!collapsed));
      try {
        localStorage.setItem(STORAGE_KEYS.sidebarCollapsed, String(collapsed));
      } catch (err) {
        // Abaikan jika penyimpanan browser diblokir
      }
    });
  }

  const chapterContainer = document.getElementById("sidebarChaptersList");
  if (chapterContainer) {
    chapterContainer.innerHTML = DATA_BAB.map((bab, idx) => `
      <li>
        <a href="materi.html?bab=${idx}" class="sidebar-chapter-link">
          <span class="sidebar-chapter-num">${escapeHTML(bab.kode)}</span>
          <span>${escapeHTML(bab.bab.replace(/^BAB\s+[IVX]+\s+/, ""))}</span>
        </a>
      </li>
    `).join("");
  }
}

function initDashboardPage() {
  const allSubs = getAllSubbabsFlat();
  const completed = getCompletedSubs();
  const completedValid = completed.filter((id) => allSubs.some((x) => x.sub.id === id));
  const totalSubs = allSubs.length;
  const pct = totalSubs > 0 ? Math.round((completedValid.length / totalSubs) * 100) : 0;

  const progressText = document.getElementById("dashProgressText");
  const progressBar = document.getElementById("dashProgressBar");
  const progressBarTrack = document.getElementById("dashProgressTrack");
  const progressNote = document.getElementById("dashProgressNote");

  if (progressText) progressText.textContent = `${completedValid.length} dari ${totalSubs} subbab (${pct}%)`;
  if (progressBar) progressBar.style.width = `${pct}%`;
  if (progressBarTrack) progressBarTrack.setAttribute("aria-valuenow", String(pct));
  if (progressNote) {
    progressNote.textContent = completedValid.length === 0
      ? "Belum ada subbab yang ditandai selesai. Buka halaman Materi untuk mulai belajar dari BAB I."
      : completedValid.length === totalSubs
        ? "Seluruh 44 subbab makalah (BAB I sampai BAB VIII) sudah ditandai selesai dibaca."
        : `Tersisa ${totalSubs - completedValid.length} subbab lagi untuk menuntaskan seluruh makalah.`;
  }

  const continueLink = document.getElementById("dashContinueLink");
  const lastSub = readStorageJSON(STORAGE_KEYS.lastSub, null);
  if (continueLink && lastSub && DATA_BAB[lastSub.babIdx] && DATA_BAB[lastSub.babIdx].sub[lastSub.subIdx]) {
    const subInfo = DATA_BAB[lastSub.babIdx].sub[lastSub.subIdx];
    continueLink.href = `materi.html?bab=${lastSub.babIdx}&sub=${lastSub.subIdx}`;
    continueLink.textContent = `Lanjutkan: ${subInfo.judul}`;
  }

  const quizSummaryEl = document.getElementById("dashQuizSummary");
  if (quizSummaryEl) {
    const scores = readStorageJSON(STORAGE_KEYS.quizScores, {});
    const entries = Object.entries(scores);
    if (entries.length === 0) {
      quizSummaryEl.innerHTML = `
        <div class="state-box">
          <p><strong>Belum ada riwayat kuis.</strong></p>
          <p class="muted-text">Kerjakan kuis evaluasi 16 soal untuk menguji pemahaman BAB I sampai BAB VIII.</p>
          <div><a href="kuis.html" class="btn btn-secondary btn-sm">Buka Kuis Evaluasi</a></div>
        </div>
      `;
    } else {
      const bestAll = entries.reduce((best, cur) => (cur[1].persen > best[1].persen ? cur : best), entries[0]);
      quizSummaryEl.innerHTML = `
        <div class="state-box is-success">
          <p><strong>Skor terbaik tersimpan: ${bestAll[1].persen}%</strong> (${escapeHTML(bestAll[1].label)})</p>
          <p>${bestAll[1].benar} benar dari ${bestAll[1].total} soal. Total ${entries.length} kategori kuis sudah dicoba.</p>
          <div><a href="kuis.html" class="btn btn-secondary btn-sm">Lihat Riwayat dan Ulangi Kuis</a></div>
        </div>
      `;
    }
  }

  const chapterListEl = document.getElementById("dashChapterList");
  if (chapterListEl) {
    chapterListEl.innerHTML = DATA_BAB.map((bab, idx) => {
      const doneInBab = bab.sub.filter((s) => completedValid.includes(s.id)).length;
      const isComplete = doneInBab === bab.sub.length;
      return `
        <li class="chapter-index-item">
          <div class="chapter-index-meta">
            <span class="chapter-num-big">${escapeHTML(bab.kode)}</span>
            <div>
              <h3 class="chapter-index-title">${escapeHTML(bab.bab)}</h3>
              <p class="chapter-index-desc">${escapeHTML(bab.ringkasan)}</p>
            </div>
          </div>
          <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
            <span class="status-tag ${isComplete ? "is-ok" : ""}">${doneInBab}/${bab.sub.length} selesai</span>
            <a href="materi.html?bab=${idx}" class="btn btn-secondary btn-sm">Buka Bab ${escapeHTML(bab.kode)}</a>
          </div>
        </li>
      `;
    }).join("");
  }

  const rosterEl = document.getElementById("dashRosterBox");
  if (rosterEl) {
    const group = getKelompokData();
    const filled = group.anggota.filter((a) => a.nama && a.nim).length;
    const rows = group.anggota.map((a, i) => `
      <li class="roster-mini-item">
        <div>
          <span class="roster-name">${a.nama ? escapeHTML(a.nama) : `[Nama Anggota ${i + 1} belum diisi]`}</span>
          <div class="muted-text" style="font-size:0.82rem;">${escapeHTML(a.peran)}</div>
        </div>
        <span class="roster-nim">${a.nim ? escapeHTML(a.nim) : `[NIM Anggota ${i + 1}]`}</span>
      </li>
    `).join("");

    rosterEl.innerHTML = `
      <p class="muted-text" style="margin:0;">
        <strong>${escapeHTML(group.namaKelompok)}</strong> | Kelas ${escapeHTML(group.kelas || "-")}
      </p>
      <p class="muted-text" style="margin:4px 0 0; font-size:0.86rem;">
        Dosen Pengampu: ${escapeHTML(group.dosenPengampu)}
      </p>
      <ul class="roster-mini-list">${rows}</ul>
      <a href="profile.html" class="btn btn-secondary btn-sm">${filled < 3 ? "Lengkapi 3 Nama & 3 NIM" : "Kelola Data Kelompok"}</a>
    `;
  }
}

function initProfilePage() {
  const form = document.getElementById("profileForm");
  if (!form) return;

  const errorSummary = document.getElementById("profileErrorSummary");
  const statusBanner = document.getElementById("profileStatusBanner");
  const previewBox = document.getElementById("profilePreviewBox");
  const photoGallery = document.getElementById("memberPhotoGallery");
  const copyConfigBtn = document.getElementById("copyConfigBtn");
  const resetProfileBtn = document.getElementById("resetProfileBtn");

  function getInitials(name, fallbackIndex) {
    const parts = String(name || "").trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return `A${fallbackIndex + 1}`;
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }

  function renderPhotoGallery(data) {
    if (!photoGallery) return;
    photoGallery.innerHTML = data.anggota.map((m, idx) => {
      const fotoFile = m.foto || DEFAULT_KELOMPOK.anggota[idx]?.foto || `anggota${idx + 1}.jpg`;
      const displayName = m.nama || `Anggota ${idx + 1}`;
      const initials = getInitials(m.nama, idx);
      return `
        <div class="member-photo-frame">
          <img
            src="${escapeHTML(fotoFile)}?v=2"
            alt="Foto ${escapeHTML(displayName)}"
            width="480"
            height="600"
            decoding="async"
            class="member-photo-img"
            data-member-photo="${idx}"
          >
          <div class="member-photo-fallback" data-photo-fallback="${idx}" hidden>
            <span class="member-photo-initials" aria-hidden="true">${escapeHTML(initials)}</span>
            <p class="member-photo-filehint">${escapeHTML(fotoFile)}</p>
          </div>
        </div>
      `;
    }).join("");

    photoGallery.querySelectorAll("[data-member-photo]").forEach((img) => {
      const idx = img.getAttribute("data-member-photo");
      const fallback = photoGallery.querySelector(`[data-photo-fallback="${idx}"]`);
      const showFallback = () => {
        img.hidden = true;
        if (fallback) fallback.hidden = false;
      };
      img.addEventListener("error", showFallback);
      if (img.complete && img.naturalWidth === 0) {
        showFallback();
      }
    });
  }

  function fillFormFromData(data) {
    document.getElementById("namaKelompok").value = data.namaKelompok || "";
    document.getElementById("kelas").value = data.kelas || "";
    document.getElementById("prodi").value = data.prodi || "";
    document.getElementById("mataKuliah").value = data.mataKuliah || "";
    const dosenEl = document.getElementById("dosenPengampu");
    if (dosenEl) dosenEl.value = data.dosenPengampu || "";
    document.getElementById("judulMakalah").value = data.judulMakalah || "";

    data.anggota.forEach((member, idx) => {
      const num = idx + 1;
      document.getElementById(`anggotaNama${num}`).value = member.nama || "";
      document.getElementById(`anggotaNim${num}`).value = member.nim || "";
      document.getElementById(`anggotaPeran${num}`).value = member.peran || (num === 1 ? "Ketua Kelompok" : "Anggota");
    });
  }

  function renderProfilePreview(data) {
    if (!previewBox) return;
    const filled = data.anggota.filter((a) => a.nama && a.nim).length;
    const listHtml = data.anggota.map((m, idx) => `
      <li class="roster-mini-item">
        <div>
          <span class="roster-name">${m.nama ? escapeHTML(m.nama) : `[Nama Anggota ${idx + 1} belum diisi]`}</span>
          <div class="muted-text" style="font-size:0.84rem;">${escapeHTML(m.peran)}${m.email ? " | " + escapeHTML(m.email) : ""}</div>
        </div>
        <span class="roster-nim">${m.nim ? escapeHTML(m.nim) : `[NIM Anggota ${idx + 1}]`}</span>
      </li>
    `).join("");

    previewBox.innerHTML = `
      <div class="panel-head">
        <h2>Pratinjau Kartu Kelompok</h2>
        <span class="status-tag ${filled === 3 ? "is-ok" : "is-warn"}">${filled}/3 Anggota Terisi</span>
      </div>
      <p style="margin:0 0 6px;"><strong>${escapeHTML(data.namaKelompok)}</strong> | ${escapeHTML(data.mataKuliah)}</p>
      <p class="muted-text" style="margin:0 0 6px;">${escapeHTML(data.prodi)}${data.kelas ? " | Kelas " + escapeHTML(data.kelas) : ""}</p>
      <p class="muted-text" style="margin:0 0 8px;">Dosen Pengampu: ${escapeHTML(data.dosenPengampu)}</p>
      <p style="margin:0 0 14px; font-size:0.94rem;"><strong>Judul Makalah:</strong> ${escapeHTML(data.judulMakalah)}</p>
      <ul class="roster-mini-list">${listHtml}</ul>
    `;
  }

  function clearFieldErrors() {
    form.querySelectorAll("[aria-invalid='true']").forEach((el) => el.removeAttribute("aria-invalid"));
    form.querySelectorAll(".field-error").forEach((el) => {
      el.textContent = "";
      el.hidden = true;
    });
    if (errorSummary) {
      errorSummary.hidden = true;
      errorSummary.innerHTML = "";
    }
  }

  function setFieldError(inputId, message) {
    const input = document.getElementById(inputId);
    const errEl = document.getElementById(`${inputId}Error`);
    if (input) input.setAttribute("aria-invalid", "true");
    if (errEl) {
      errEl.textContent = message;
      errEl.hidden = false;
    }
    return input;
  }

  function collectFormData() {
    const dosenEl = document.getElementById("dosenPengampu");
    return {
      namaKelompok: document.getElementById("namaKelompok").value.trim(),
      kelas: document.getElementById("kelas").value.trim(),
      prodi: document.getElementById("prodi").value.trim(),
      mataKuliah: document.getElementById("mataKuliah").value.trim(),
      dosenPengampu: dosenEl ? dosenEl.value.trim() : DEFAULT_KELOMPOK.dosenPengampu,
      judulMakalah: document.getElementById("judulMakalah").value.trim(),
      anggota: [1, 2, 3].map((num, idx) => ({
        nama: document.getElementById(`anggotaNama${num}`).value.trim(),
        nim: document.getElementById(`anggotaNim${num}`).value.trim(),
        peran: document.getElementById(`anggotaPeran${num}`).value.trim() || (num === 1 ? "Ketua Kelompok" : "Anggota"),
        email: DEFAULT_KELOMPOK.anggota[idx]?.email || "",
        foto: DEFAULT_KELOMPOK.anggota[idx]?.foto || "",
        bio: DEFAULT_KELOMPOK.anggota[idx]?.bio || ""
      }))
    };
  }

  function syncPhotoGalleryText(data) {
    if (!photoGallery) return;
    data.anggota.forEach((m, idx) => {
      const imgEl = photoGallery.querySelector(`[data-member-photo="${idx}"]`);
      const displayName = m.nama || `Anggota ${idx + 1}`;
      if (imgEl) imgEl.alt = `Foto ${displayName}`;
    });
  }

  const initialData = getKelompokData();
  fillFormFromData(initialData);
  renderPhotoGallery(initialData);
  renderProfilePreview(initialData);

  form.addEventListener("input", () => {
    const live = collectFormData();
    syncPhotoGalleryText(live);
    renderProfilePreview(live);
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    clearFieldErrors();
    if (statusBanner) statusBanner.hidden = true;

    const payload = collectFormData();
    const invalidInputs = [];

    if (!payload.namaKelompok) {
      invalidInputs.push(setFieldError("namaKelompok", "Nama kelompok wajib diisi."));
    }
    if (!payload.prodi) {
      invalidInputs.push(setFieldError("prodi", "Program studi wajib diisi."));
    }
    if (!payload.judulMakalah) {
      invalidInputs.push(setFieldError("judulMakalah", "Judul makalah wajib diisi."));
    }

    payload.anggota.forEach((m, idx) => {
      const num = idx + 1;
      if (m.nama && !m.nim) {
        invalidInputs.push(setFieldError(`anggotaNim${num}`, `NIM Anggota ${num} wajib diisi jika nama sudah diisi.`));
      } else if (!m.nama && m.nim) {
        invalidInputs.push(setFieldError(`anggotaNama${num}`, `Nama Anggota ${num} wajib diisi jika NIM sudah diisi.`));
      } else if (m.nim && !/^[0-9A-Za-z.-]{5,20}$/.test(m.nim)) {
        invalidInputs.push(setFieldError(`anggotaNim${num}`, `Format NIM Anggota ${num} harus 5 sampai 20 karakter (angka/huruf).`));
      }
    });

    if (invalidInputs.length > 0) {
      if (errorSummary) {
        errorSummary.hidden = false;
        errorSummary.innerHTML = `<p><strong>Ditemukan ${invalidInputs.length} kolom yang perlu diperbaiki</strong> sebelum data kelompok disimpan.</p>`;
      }
      if (invalidInputs[0]) invalidInputs[0].focus();
      return;
    }

    const ok = writeStorageJSON(STORAGE_KEYS.profile, payload);
    if (!ok) {
      if (errorSummary) {
        errorSummary.hidden = false;
        errorSummary.innerHTML = "<p><strong>Penyimpanan gagal.</strong> Browser memblokir akses localStorage.</p>";
      }
      return;
    }

    renderPhotoGallery(payload);
    renderProfilePreview(payload);
    syncGroupChrome();
    if (statusBanner) {
      statusBanner.hidden = false;
      statusBanner.innerHTML = "<p><strong>Data kelompok berhasil disimpan.</strong> Perubahan langsung tampil di Dashboard, Footer, dan pratinjau Download.</p>";
    }
    showToast("Data kelompok tersimpan.");
  });

  if (copyConfigBtn) {
    copyConfigBtn.addEventListener("click", () => {
      const payload = collectFormData();
      const snippet = `const DEFAULT_KELOMPOK = ${JSON.stringify(payload, null, 2)};`;
      copyTextSafely(
        snippet,
        () => showToast("Konfigurasi DEFAULT_KELOMPOK berhasil disalin untuk ditempel ke script.js."),
        () => showToast("Gagal menyalin otomatis. Salin manual melalui penyimpanan browser.")
      );
    });
  }

  if (resetProfileBtn) {
    resetProfileBtn.addEventListener("click", () => {
      try {
        localStorage.removeItem(STORAGE_KEYS.profile);
      } catch (err) {
        // Abaikan jika penyimpanan browser diblokir
      }
      clearFieldErrors();
      const fresh = getKelompokData();
      fillFormFromData(fresh);
      renderPhotoGallery(fresh);
      renderProfilePreview(fresh);
      syncGroupChrome();
      if (statusBanner) {
        statusBanner.hidden = false;
        statusBanner.innerHTML = "<p><strong>Data dikembalikan ke data asli makalah Kelompok 3.</strong></p>";
      }
      showToast("Data kelompok dikembalikan ke bawaan makalah.");
    });
  }
}

function initMateriPage() {
  const root = document.getElementById("materiWorkspace");
  if (!root) return;

  const state = {
    query: "",
    filterBab: "all",
    activeBab: null,
    activeSub: null
  };

  function toggleSubCompleted(subId) {
    const current = getCompletedSubs();
    const exists = current.includes(subId);
    const updated = exists ? current.filter((id) => id !== subId) : [...current, subId];
    writeStorageJSON(STORAGE_KEYS.completedSubs, updated);
    showToast(exists ? "Tanda selesai dibaca dilepas." : "Subbab ditandai selesai dibaca.");
    render();
  }

  function updateUrlParams(babIdx, subIdx) {
    const url = new URL(window.location.href);
    url.searchParams.delete("bab");
    url.searchParams.delete("sub");
    if (babIdx !== null && babIdx !== undefined) {
      url.searchParams.set("bab", String(babIdx));
      if (subIdx !== null && subIdx !== undefined) {
        url.searchParams.set("sub", String(subIdx));
      }
    }
    window.history.replaceState({}, "", url.toString());
  }

  function renderCatalogResults() {
    const resultsWrap = document.getElementById("materiCatalogResults");
    if (!resultsWrap) return;

    const completed = getCompletedSubs();
    const q = state.query.trim().toLowerCase();

    let visibleCount = 0;
    const chapterCardsHtml = DATA_BAB.map((babObj, babIdx) => {
      if (state.filterBab !== "all" && String(babIdx) !== state.filterBab) {
        return "";
      }

      const matchingSubs = babObj.sub
        .map((subObj, subIdx) => ({ subObj, subIdx }))
        .filter(({ subObj }) => {
          if (!q) return true;
          const haystack = [
            babObj.bab,
            subObj.judul,
            subObj.ringkasan,
            subObj.penjelasan.join(" "),
            subObj.poinPenting.join(" "),
            subObj.script
          ].join(" ").toLowerCase();
          return haystack.includes(q);
        });

      if (matchingSubs.length === 0) return "";
      visibleCount += matchingSubs.length;

      const subsHtml = matchingSubs.map(({ subObj, subIdx }) => {
        const done = completed.includes(subObj.id);
        return `
          <article class="subbab-item">
            <div>
              <div class="subbab-item-top">
                <h3 class="subbab-item-title">${escapeHTML(subObj.judul)}</h3>
                <span class="status-tag ${done ? "is-ok" : ""}">${done ? "Selesai" : "Belum dibaca"}</span>
              </div>
              <p class="muted-text" style="margin:8px 0 0;">${escapeHTML(subObj.ringkasan)}</p>
            </div>
            <div>
              <button type="button" class="btn btn-primary btn-sm" data-open-sub="${babIdx}:${subIdx}">
                Pelajari dan Uji Kode
              </button>
            </div>
          </article>
        `;
      }).join("");

      return `
        <section class="panel" aria-labelledby="bab-heading-${babIdx}">
          <div class="panel-head">
            <div>
              <p class="section-kicker">Bab ${escapeHTML(babObj.kode)}</p>
              <h2 id="bab-heading-${babIdx}">${escapeHTML(babObj.bab)}</h2>
            </div>
            <span class="muted-text">${matchingSubs.length} subbab</span>
          </div>
          <p class="muted-text" style="margin:0 0 12px;">${escapeHTML(babObj.ringkasan)}</p>
          <div class="subbab-list">${subsHtml}</div>
        </section>
      `;
    }).join("");

    const pustakaHtml = state.filterBab === "all" && !q ? `
      <section class="panel" aria-labelledby="pustakaHeading">
        <div class="panel-head">
          <h2 id="pustakaHeading">Daftar Pustaka Makalah</h2>
          <span class="muted-text">${DAFTAR_PUSTAKA.length} referensi resmi</span>
        </div>
        <ol class="key-points-list" style="margin-top:0;">
          ${DAFTAR_PUSTAKA.map((ref) => `<li>${escapeHTML(ref)}</li>`).join("")}
        </ol>
      </section>
    ` : "";

    resultsWrap.innerHTML = visibleCount === 0 ? `
      <div class="state-box" role="status">
        <p><strong>Tidak ada materi yang cocok dengan kata kunci "${escapeHTML(state.query)}".</strong></p>
        <p class="muted-text">Periksa ejaan kata kunci atau kembalikan penyaring ke Semua Bab.</p>
        <div>
          <button type="button" class="btn btn-secondary btn-sm" id="resetMateriFilterBtn">Reset Pencarian dan Filter</button>
        </div>
      </div>
    ` : chapterCardsHtml + pustakaHtml;

    resultsWrap.querySelectorAll("[data-open-sub]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [bIdx, sIdx] = btn.getAttribute("data-open-sub").split(":").map(Number);
        state.activeBab = bIdx;
        state.activeSub = sIdx;
        updateUrlParams(bIdx, sIdx);
        writeStorageJSON(STORAGE_KEYS.lastSub, { babIdx: bIdx, subIdx: sIdx });
        renderDetail();
        window.scrollTo({ top: 0, behavior: "auto" });
      });
    });

    const resetBtn = document.getElementById("resetMateriFilterBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        state.query = "";
        state.filterBab = "all";
        updateUrlParams(null, null);
        renderCatalog();
      });
    }
  }

  function renderCatalog() {
    const filterBtns = [
      { value: "all", label: "Semua Bab (8)" },
      ...DATA_BAB.map((b, i) => ({ value: String(i), label: `Bab ${b.kode}` }))
    ].map((item) => `
      <button type="button" class="filter-btn" data-filter-bab="${item.value}" aria-pressed="${state.filterBab === item.value}">
        ${escapeHTML(item.label)}
      </button>
    `).join("");

    root.innerHTML = `
      <section class="panel" aria-label="Pencarian dan penyaring materi">
        <div class="materi-toolbar">
          <div class="field-group materi-search-wrap">
            <label for="materiSearchInput">Cari topik, tag HTML5, kelas Tailwind, atau fitur ES6+</label>
            <input type="search" id="materiSearchInput" class="field-input" value="${escapeHTML(state.query)}" placeholder="Contoh: Tailwind v4, Fetch API, KopiKita, TugasKu, semantic">
          </div>
          <div class="filter-tabs" role="group" aria-label="Saring berdasarkan bab">
            ${filterBtns}
          </div>
        </div>
      </section>
      <div id="materiCatalogResults" style="display:flex; flex-direction:column; gap:20px;"></div>
    `;

    const searchInput = document.getElementById("materiSearchInput");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        state.query = e.target.value;
        renderCatalogResults();
      });
    }

    root.querySelectorAll("[data-filter-bab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.filterBab = btn.getAttribute("data-filter-bab");
        updateUrlParams(state.filterBab === "all" ? null : Number(state.filterBab), null);
        root.querySelectorAll("[data-filter-bab]").forEach((b) => {
          b.setAttribute("aria-pressed", String(b.getAttribute("data-filter-bab") === state.filterBab));
        });
        renderCatalogResults();
      });
    });

    renderCatalogResults();
  }

  function renderDetail() {
    const babObj = DATA_BAB[state.activeBab];
    const subObj = babObj && babObj.sub[state.activeSub];
    if (!babObj || !subObj) {
      root.innerHTML = `
        <div class="state-box is-error" role="alert">
          <p><strong>Subbab yang diminta tidak ditemukan.</strong></p>
          <p>Parameter tautan tidak sesuai dengan daftar BAB I sampai BAB VIII.</p>
          <div><button type="button" class="btn btn-secondary btn-sm" id="backToCatalogErr">Kembali ke Daftar Materi</button></div>
        </div>
      `;
      const backErr = document.getElementById("backToCatalogErr");
      if (backErr) {
        backErr.addEventListener("click", () => {
          state.activeBab = null;
          state.activeSub = null;
          state.filterBab = "all";
          updateUrlParams(null, null);
          renderCatalog();
        });
      }
      return;
    }

    const flat = getAllSubbabsFlat();
    const curFlatIdx = flat.findIndex((item) => item.babIdx === state.activeBab && item.subIdx === state.activeSub);
    const prevItem = curFlatIdx > 0 ? flat[curFlatIdx - 1] : null;
    const nextItem = curFlatIdx < flat.length - 1 ? flat[curFlatIdx + 1] : null;
    const isDone = getCompletedSubs().includes(subObj.id);

    root.innerHTML = `
      <article class="panel">
        <div class="panel-head">
          <div>
            <p class="section-kicker">${escapeHTML(babObj.bab)}</p>
            <h2>${escapeHTML(subObj.judul)}</h2>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
            <span class="status-tag ${isDone ? "is-ok" : ""}">${isDone ? "Selesai dibaca" : "Belum ditandai selesai"}</span>
            <button type="button" class="btn ${isDone ? "btn-secondary" : "btn-primary"} btn-sm" id="toggleCompleteBtn">
              ${isDone ? "Batalkan Tanda Selesai" : "Tandai Selesai Dibaca"}
            </button>
          </div>
        </div>

        <div class="reading-prose">
          ${subObj.penjelasan.map((p) => `<p>${escapeHTML(p)}</p>`).join("")}
        </div>

        <h3>Poin Utama Pembahasan</h3>
        <ul class="key-points-list">
          ${subObj.poinPenting.map((pt) => `<li>${escapeHTML(pt)}</li>`).join("")}
        </ul>
      </article>

      <section class="panel" aria-labelledby="contohKodeHeading">
        <div class="panel-head">
          <h2 id="contohKodeHeading">Contoh Script Implementasi</h2>
          <button type="button" class="btn btn-secondary btn-sm" id="copyCodeBtn">Salin Kode</button>
        </div>
        <div class="code-panel">
          <div class="code-panel-bar">
            <span>Subbab ${escapeHTML(subObj.nomor)}</span>
            <span>HTML5 / Tailwind / JS ES6+</span>
          </div>
          <pre><code>${escapeHTML(subObj.script)}</code></pre>
        </div>
        <h3 style="margin-top:16px;">Ringkasan Keluaran</h3>
        <div class="output-sample">${escapeHTML(subObj.hasil)}</div>
      </section>

      <section class="panel" aria-labelledby="sandboxHeading">
        <div class="panel-head">
          <div>
            <h2 id="sandboxHeading">Live Code Sandbox</h2>
            <p class="muted-text" style="margin:4px 0 0;">Ubah kode HTML, CSS, atau JavaScript di bawah ini lalu klik Jalankan Kode untuk melihat hasilnya langsung.</p>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button type="button" class="btn btn-primary btn-sm" id="runSandboxBtn">Jalankan Kode</button>
            <button type="button" class="btn btn-secondary btn-sm" id="resetSandboxBtn">Reset Kode</button>
          </div>
        </div>

        <div id="sandboxError" class="state-box is-error" role="alert" hidden style="margin-bottom:12px;"></div>

        <div class="sandbox-grid">
          <div class="field-group">
            <label for="sandboxEditor">Editor Kode Percobaan</label>
            <textarea id="sandboxEditor" class="sandbox-editor" spellcheck="false">${escapeHTML(subObj.liveHtml)}</textarea>
          </div>
          <div class="sandbox-preview-wrap">
            <p id="sandboxPreviewLabel" style="margin:0; font-size:0.92rem; font-weight:600;">Hasil Pratinjau Terisolasi</p>
            <iframe id="sandboxFrame" class="sandbox-frame" title="Pratinjau Live Code Sandbox" aria-labelledby="sandboxPreviewLabel" width="600" height="375" sandbox="allow-scripts"></iframe>
          </div>
        </div>
      </section>

      <nav class="detail-nav-bar" aria-label="Navigasi antar subbab">
        <button type="button" class="btn btn-secondary" id="backToCatalogBtn">Kembali ke Semua Bab</button>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          ${prevItem ? `<button type="button" class="btn btn-secondary" id="prevSubBtn">&larr; ${escapeHTML(prevItem.sub.nomor)}</button>` : ""}
          ${nextItem ? `<button type="button" class="btn btn-dark" id="nextSubBtn">${escapeHTML(nextItem.sub.nomor)} &rarr;</button>` : `<a href="kuis.html" class="btn btn-primary">Uji Pemahaman di Kuis</a>`}
        </div>
      </nav>
    `;

    const frame = document.getElementById("sandboxFrame");
    const editor = document.getElementById("sandboxEditor");
    const sandboxErr = document.getElementById("sandboxError");

    function runSandbox() {
      if (!editor || !frame) return;
      const code = editor.value.trim();
      if (!code) {
        if (sandboxErr) {
          sandboxErr.hidden = false;
          sandboxErr.innerHTML = "<p><strong>Editor kode kosong.</strong> Tulis kode HTML/CSS/JS atau klik Reset Kode untuk memuat contoh bawaan.</p>";
        }
        return;
      }
      if (sandboxErr) sandboxErr.hidden = true;
      frame.srcdoc = code;
    }

    runSandbox();

    document.getElementById("runSandboxBtn")?.addEventListener("click", () => {
      runSandbox();
      showToast("Pratinjau sandbox diperbarui.");
    });

    document.getElementById("resetSandboxBtn")?.addEventListener("click", () => {
      if (editor) editor.value = subObj.liveHtml;
      runSandbox();
      showToast("Kode sandbox dikembalikan ke contoh bawaan.");
    });

    document.getElementById("copyCodeBtn")?.addEventListener("click", () => {
      copyTextSafely(
        subObj.script,
        () => showToast("Contoh script berhasil disalin."),
        () => showToast("Gagal menyalin otomatis. Pilih dan salin teks secara manual.")
      );
    });

    document.getElementById("toggleCompleteBtn")?.addEventListener("click", () => {
      toggleSubCompleted(subObj.id);
    });

    document.getElementById("backToCatalogBtn")?.addEventListener("click", () => {
      state.activeBab = null;
      state.activeSub = null;
      updateUrlParams(state.filterBab === "all" ? null : Number(state.filterBab), null);
      renderCatalog();
    });

    document.getElementById("prevSubBtn")?.addEventListener("click", () => {
      if (!prevItem) return;
      state.activeBab = prevItem.babIdx;
      state.activeSub = prevItem.subIdx;
      updateUrlParams(prevItem.babIdx, prevItem.subIdx);
      writeStorageJSON(STORAGE_KEYS.lastSub, { babIdx: prevItem.babIdx, subIdx: prevItem.subIdx });
      renderDetail();
      window.scrollTo({ top: 0, behavior: "auto" });
    });

    document.getElementById("nextSubBtn")?.addEventListener("click", () => {
      if (!nextItem) return;
      state.activeBab = nextItem.babIdx;
      state.activeSub = nextItem.subIdx;
      updateUrlParams(nextItem.babIdx, nextItem.subIdx);
      writeStorageJSON(STORAGE_KEYS.lastSub, { babIdx: nextItem.babIdx, subIdx: nextItem.subIdx });
      renderDetail();
      window.scrollTo({ top: 0, behavior: "auto" });
    });
  }

  function render() {
    if (state.activeBab !== null && state.activeSub !== null) {
      renderDetail();
    } else {
      renderCatalog();
    }
  }

  const params = new URLSearchParams(window.location.search);
  const babParam = params.get("bab");
  const subParam = params.get("sub");

  if (babParam !== null && subParam !== null) {
    state.activeBab = Number(babParam);
    state.activeSub = Number(subParam);
    if (DATA_BAB[state.activeBab] && DATA_BAB[state.activeBab].sub[state.activeSub]) {
      writeStorageJSON(STORAGE_KEYS.lastSub, { babIdx: state.activeBab, subIdx: state.activeSub });
    }
  } else if (babParam !== null) {
    if (DATA_BAB[Number(babParam)]) {
      state.filterBab = String(Number(babParam));
    } else {
      state.activeBab = -1;
      state.activeSub = -1;
    }
  }

  render();
}

function initKuisPage() {
  const scopeBar = document.getElementById("quizScopeBar");
  const quizContainer = document.getElementById("quizContainer");
  const historyBox = document.getElementById("quizHistoryBox");
  if (!scopeBar || !quizContainer) return;

  let activeScope = "all";
  let answers = {};
  let submitted = false;

  const scopes = [
    { key: "all", label: `Semua Bab (${DATA_KUIS.length} Soal)` },
    ...DATA_BAB.map((b, idx) => {
      const count = DATA_KUIS.filter((q) => q.babIndex === idx).length;
      return { key: String(idx), label: `Bab ${b.kode} (${count} Soal)` };
    })
  ];

  function getScopedQuestions() {
    if (activeScope === "all") return DATA_KUIS;
    const bIdx = Number(activeScope);
    return DATA_KUIS.filter((q) => q.babIndex === bIdx);
  }

  function renderScopeBar() {
    scopeBar.innerHTML = scopes.map((s) => `
      <button type="button" class="filter-btn" data-quiz-scope="${s.key}" aria-pressed="${activeScope === s.key}">
        ${escapeHTML(s.label)}
      </button>
    `).join("");

    scopeBar.querySelectorAll("[data-quiz-scope]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeScope = btn.getAttribute("data-quiz-scope");
        answers = {};
        submitted = false;
        renderScopeBar();
        renderQuiz();
      });
    });
  }

  function renderHistory() {
    if (!historyBox) return;
    const saved = readStorageJSON(STORAGE_KEYS.quizScores, {});
    const items = Object.values(saved);
    if (items.length === 0) {
      historyBox.innerHTML = `
        <div class="state-box">
          <p><strong>Belum ada riwayat nilai kuis.</strong></p>
          <p class="muted-text">Pilih cakupan bab di atas, jawab soal, lalu klik Periksa Jawaban untuk merekam skor Anda.</p>
        </div>
      `;
      return;
    }

    historyBox.innerHTML = `
      <ul class="roster-mini-list" style="margin:0;">
        ${items.map((item) => `
          <li class="roster-mini-item">
            <div>
              <span class="roster-name">${escapeHTML(item.label)}</span>
              <div class="muted-text" style="font-size:0.82rem;">Terakhir dicoba: ${escapeHTML(item.tanggal)}</div>
            </div>
            <span class="status-tag ${item.persen >= 75 ? "is-ok" : "is-warn"}">${item.persen}% (${item.benar}/${item.total})</span>
          </li>
        `).join("")}
      </ul>
      <div style="margin-top:12px;">
        <button type="button" class="btn btn-danger-outline btn-sm" id="clearQuizHistoryBtn">Hapus Riwayat Skor</button>
      </div>
    `;

    document.getElementById("clearQuizHistoryBtn")?.addEventListener("click", () => {
      try {
        localStorage.removeItem(STORAGE_KEYS.quizScores);
      } catch (err) {
        // Abaikan jika penyimpanan diblokir
      }
      renderHistory();
      showToast("Riwayat skor kuis telah dihapus.");
    });
  }

  function renderQuiz() {
    const questions = getScopedQuestions();
    const answeredCount = questions.filter((q) => answers[q.id] !== undefined).length;
    const scopeObj = scopes.find((s) => s.key === activeScope);

    let resultBannerHtml = "";
    if (submitted) {
      let correctCount = 0;
      questions.forEach((q) => {
        if (answers[q.id] === q.jawabanBenar) correctCount += 1;
      });
      const pct = Math.round((correctCount / questions.length) * 100);
      const passed = pct >= 75;
      resultBannerHtml = `
        <div class="state-box ${passed ? "is-success" : "is-info"}" role="status" style="margin-bottom:18px;">
          <p><strong>Hasil ${escapeHTML(scopeObj.label)}: Nilai ${pct}% (${correctCount} benar dari ${questions.length} soal)</strong></p>
          <p>${passed ? "Pemahaman Anda pada bagian ini sudah baik. Simak kembali pembahasan tiap nomor di bawah." : "Pelajari kembali pembahasan di bawah dan buka halaman Materi untuk memperdalam konsep yang belum tepat."}</p>
        </div>
      `;
    }

    const questionsHtml = questions.map((q, idx) => {
      const chosen = answers[q.id];
      const isRight = submitted && chosen === q.jawabanBenar;
      const statusHtml = submitted
        ? `<span class="status-tag ${isRight ? "is-ok" : "is-err"}">${isRight ? "Benar" : "Perlu diperbaiki"}</span>`
        : "";

      const optionsHtml = q.opsi.map((optText, optIdx) => {
        const checked = chosen === optIdx ? "checked" : "";
        const disabled = submitted ? "disabled" : "";
        return `
          <label class="quiz-option-label">
            <input type="radio" name="${escapeHTML(q.id)}" value="${optIdx}" ${checked} ${disabled}>
            <span>${escapeHTML(optText)}</span>
          </label>
        `;
      }).join("");

      const explanationHtml = submitted
        ? `<div class="quiz-explanation"><strong>Pembahasan:</strong> ${escapeHTML(q.pembahasan)}</div>`
        : "";

      return `
        <fieldset class="quiz-question-card" id="card-${escapeHTML(q.id)}">
          <legend class="quiz-question-text">${idx + 1}. ${escapeHTML(q.pertanyaan)}</legend>
          ${statusHtml ? `<div style="margin-bottom:10px;">${statusHtml}</div>` : ""}
          <div class="quiz-options">${optionsHtml}</div>
          ${explanationHtml}
        </fieldset>
      `;
    }).join("");

    quizContainer.innerHTML = `
      <div class="panel-head">
        <h2>${escapeHTML(scopeObj.label)}</h2>
        <span class="muted-text" id="quizCounterText">${answeredCount} dari ${questions.length} soal terjawab</span>
      </div>
      <div id="quizValidationBox" class="state-box is-error" role="alert" hidden style="margin-bottom:16px;"></div>
      ${resultBannerHtml}
      <form id="quizForm" novalidate>
        ${questionsHtml}
        <div class="form-actions">
          ${!submitted
            ? `<button type="submit" class="btn btn-primary">Periksa Jawaban</button>`
            : `<button type="button" class="btn btn-primary" id="retryQuizBtn">Ulangi Kuis Ini</button>`}
          <a href="materi.html" class="btn btn-secondary">Buka Halaman Materi</a>
        </div>
      </form>
    `;

    const form = document.getElementById("quizForm");
    if (form && !submitted) {
      form.addEventListener("change", (e) => {
        if (e.target.type === "radio") {
          answers[e.target.name] = Number(e.target.value);
          const countNow = questions.filter((q) => answers[q.id] !== undefined).length;
          const counter = document.getElementById("quizCounterText");
          if (counter) counter.textContent = `${countNow} dari ${questions.length} soal terjawab`;
        }
      });

      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const unanswered = questions
          .map((q, idx) => ({ q, nomor: idx + 1 }))
          .filter((item) => answers[item.q.id] === undefined);

        const valBox = document.getElementById("quizValidationBox");
        if (unanswered.length > 0) {
          if (valBox) {
            valBox.hidden = false;
            valBox.innerHTML = `
              <p><strong>Masih ada ${unanswered.length} soal yang belum dijawab</strong> (Nomor: ${unanswered.map((u) => u.nomor).join(", ")}).</p>
              <p>Lengkapi semua jawaban terlebih dahulu agar hasil evaluasi akurat.</p>
            `;
          }
          const firstMissing = document.getElementById(`card-${unanswered[0].q.id}`);
          if (firstMissing) firstMissing.scrollIntoView({ behavior: "smooth", block: "center" });
          return;
        }

        submitted = true;
        let correctCount = 0;
        questions.forEach((q) => {
          if (answers[q.id] === q.jawabanBenar) correctCount += 1;
        });
        const pct = Math.round((correctCount / questions.length) * 100);
        const scores = readStorageJSON(STORAGE_KEYS.quizScores, {});
        const prevBest = scores[activeScope] ? scores[activeScope].persen : -1;
        scores[activeScope] = {
          label: scopeObj.label,
          benar: correctCount,
          total: questions.length,
          persen: Math.max(prevBest, pct),
          tanggal: new Date().toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })
        };
        writeStorageJSON(STORAGE_KEYS.quizScores, scores);

        renderQuiz();
        renderHistory();
        showToast(`Kuis selesai. Nilai Anda: ${pct}%.`);
        window.scrollTo({ top: 0, behavior: "auto" });
      });
    }

    document.getElementById("retryQuizBtn")?.addEventListener("click", () => {
      answers = {};
      submitted = false;
      renderQuiz();
      showToast("Kuis diulang dari awal.");
    });
  }

  renderScopeBar();
  renderQuiz();
  renderHistory();
}

function initDemoVideoSection() {
  const frame = document.getElementById("demoVideoFrame");
  const titleEl = document.getElementById("demoVideoTitle");
  const metaEl = document.getElementById("demoVideoMeta");
  const descEl = document.getElementById("demoVideoDesc");
  const badgeEl = document.getElementById("demoVideoBadge");
  const extLink = document.getElementById("demoVideoExternalLink");
  const form = document.getElementById("demoVideoForm");
  const urlInput = document.getElementById("demoVideoUrlInput");
  const urlError = document.getElementById("demoVideoUrlError");
  const resetBtn = document.getElementById("demoVideoResetBtn");

  if (!frame || typeof DEMO_PRESENTASI_KELOMPOK === "undefined") return;

  const dataKelompok = getKelompokData();
  const defaultId = extractYouTubeId(DEMO_PRESENTASI_KELOMPOK.youtubeUrl) || DEMO_PRESENTASI_KELOMPOK.youtubeId;

  function applyDemoVideo(ytId, isCustom) {
    const watchUrl = `https://www.youtube.com/watch?v=${encodeURIComponent(ytId)}`;
    frame.src = `https://www.youtube.com/embed/${encodeURIComponent(ytId)}`;
    if (titleEl) titleEl.textContent = DEMO_PRESENTASI_KELOMPOK.judul;
    if (metaEl) metaEl.textContent = `${dataKelompok.namaKelompok} | ${dataKelompok.kelas} | ${dataKelompok.prodi}`;
    if (descEl) descEl.textContent = DEMO_PRESENTASI_KELOMPOK.deskripsi;
    if (extLink) extLink.href = watchUrl;
    if (urlInput) urlInput.value = watchUrl;
    if (badgeEl) {
      badgeEl.textContent = isCustom ? "Tautan Kustom (Tersimpan di Browser)" : DEMO_PRESENTASI_KELOMPOK.statusLabel;
      badgeEl.className = isCustom ? "status-tag is-ok" : "status-tag";
    }
  }

  let savedUrl = "";
  try {
    savedUrl = localStorage.getItem(STORAGE_KEYS.demoVideoUrl) || "";
  } catch (err) {
    savedUrl = "";
  }
  const savedId = extractYouTubeId(savedUrl);
  applyDemoVideo(savedId || defaultId, Boolean(savedId));

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const raw = urlInput ? urlInput.value.trim() : "";
    const parsedId = extractYouTubeId(raw);
    if (!parsedId) {
      if (urlError) {
        urlError.hidden = false;
        urlError.textContent = "Tautan YouTube tidak valid. Contoh: https://www.youtube.com/watch?v=UB1O30fR-EE atau https://youtu.be/UB1O30fR-EE";
      }
      return;
    }
    if (urlError) urlError.hidden = true;
    try {
      localStorage.setItem(STORAGE_KEYS.demoVideoUrl, raw);
    } catch (err) {
      // Abaikan jika storage dibatasi
    }
    applyDemoVideo(parsedId, true);
    showToast("Link YouTube video demo kelompok berhasil diterapkan.");
  });

  resetBtn?.addEventListener("click", () => {
    if (urlError) urlError.hidden = true;
    try {
      localStorage.removeItem(STORAGE_KEYS.demoVideoUrl);
    } catch (err) {
      // Abaikan jika storage dibatasi
    }
    applyDemoVideo(defaultId, false);
    showToast("Link video demo dikembalikan ke bawaan.");
  });
}

function initVideoPage() {
  initDemoVideoSection();
  const filterWrap = document.getElementById("videoFilterBar");
  const playlistEl = document.getElementById("videoPlaylist");
  const iframeEl = document.getElementById("videoPlayerFrame");
  const titleEl = document.getElementById("videoActiveTitle");
  const metaEl = document.getElementById("videoActiveMeta");
  const descEl = document.getElementById("videoActiveDesc");
  const externalLink = document.getElementById("videoExternalLink");
  const loadStatus = document.getElementById("videoLoadStatus");
  const playlistIdBox = document.getElementById("playlistIdList");

  if (!playlistEl || !iframeEl) return;

  let activeCategory = "Semua";
  let activeVideoId = DATA_VIDEO[0].id;

  const categories = ["Semua", "HTML", "Tailwind CSS", "CSS", "JavaScript"];

  function loadVideo(video) {
    activeVideoId = video.id;
    if (loadStatus) {
      loadStatus.hidden = false;
      loadStatus.className = "state-box is-info";
      loadStatus.innerHTML = `<p>Memuat pemutar video <strong>${escapeHTML(video.judul)}</strong> dari YouTube...</p>`;
    }

    iframeEl.src = `https://www.youtube.com/embed/${encodeURIComponent(video.youtubeId)}`;
    iframeEl.title = `Video Tutorial: ${video.judul}`;

    if (titleEl) titleEl.textContent = video.judul;
    if (metaEl) metaEl.textContent = `${video.kanal} | Kategori ${video.kategori} | ${video.keterkaitanBab}`;
    if (descEl) descEl.textContent = video.deskripsi;
    if (externalLink) {
      externalLink.href = `https://www.youtube.com/watch?v=${encodeURIComponent(video.youtubeId)}`;
    }
    renderPlaylist();
  }

  iframeEl.addEventListener("load", () => {
    if (loadStatus) loadStatus.hidden = true;
  });

  iframeEl.addEventListener("error", () => {
    if (loadStatus) {
      loadStatus.hidden = false;
      loadStatus.className = "state-box is-error";
      loadStatus.innerHTML = "<p><strong>Pemutar video gagal dimuat.</strong> Pastikan perangkat terhubung ke internet atau buka tautan YouTube secara langsung di bawah.</p>";
    }
  });

  function renderFilters() {
    if (!filterWrap) return;
    filterWrap.innerHTML = categories.map((cat) => `
      <button type="button" class="filter-btn" data-video-cat="${escapeHTML(cat)}" aria-pressed="${activeCategory === cat}">
        ${escapeHTML(cat)}
      </button>
    `).join("");

    filterWrap.querySelectorAll("[data-video-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.getAttribute("data-video-cat");
        renderFilters();
        renderPlaylist();
      });
    });
  }

  function renderPlaylist() {
    const filtered = activeCategory === "Semua"
      ? DATA_VIDEO
      : DATA_VIDEO.filter((v) => v.kategori === activeCategory);

    if (filtered.length === 0) {
      playlistEl.innerHTML = `
        <li class="state-box">
          <p><strong>Tidak ada video pada kategori ini.</strong></p>
          <p class="muted-text">Pilih kategori Semua untuk menampilkan seluruh daftar putar.</p>
        </li>
      `;
      return;
    }

    playlistEl.innerHTML = filtered.map((v) => `
      <li>
        <button type="button" class="playlist-btn" data-select-video="${escapeHTML(v.id)}" aria-current="${v.id === activeVideoId}">
          <span class="playlist-btn-title">${escapeHTML(v.judul)}</span>
          <span class="playlist-btn-meta">${escapeHTML(v.kategori)} | ${escapeHTML(v.kanal)}</span>
        </button>
      </li>
    `).join("");

    playlistEl.querySelectorAll("[data-select-video]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const chosen = DATA_VIDEO.find((v) => v.id === btn.getAttribute("data-select-video"));
        if (chosen) loadVideo(chosen);
      });
    });
  }

  if (playlistIdBox) {
    playlistIdBox.innerHTML = REFERENSI_PLAYLIST_ID.map((item) => `
      <li class="mpa-map-item">
        <div>
          <a href="${escapeHTML(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(item.judul)}</a>
          <div class="muted-text" style="font-size:0.86rem;">Kanal: ${escapeHTML(item.kanal)}</div>
        </div>
        <span class="status-tag">YouTube</span>
      </li>
    `).join("");
  }

  renderFilters();
  loadVideo(DATA_VIDEO[0]);
}

function initDownloadPage() {
  const checkboxWrap = document.getElementById("downloadChapterChecks");
  const previewWrap = document.getElementById("downloadPreviewSheet");
  const errorBox = document.getElementById("downloadErrorBox");
  const includeProfileCheck = document.getElementById("includeProfileCheck");
  const docxLink = document.getElementById("downloadDocxLink");

  if (docxLink) {
    docxLink.href = MAKALAH_FILE.urlEncoded;
    docxLink.setAttribute("download", MAKALAH_FILE.namaFile);
    docxLink.addEventListener("click", () => {
      showToast(`Mengunduh berkas makalah asli: ${MAKALAH_FILE.namaFile}`);
    });
  }

  if (!checkboxWrap || !previewWrap) return;

  let selectedBabIndices = DATA_BAB.map((_, i) => i);

  function renderCheckboxes() {
    checkboxWrap.innerHTML = DATA_BAB.map((bab, idx) => `
      <label class="checkbox-item">
        <input type="checkbox" value="${idx}" ${selectedBabIndices.includes(idx) ? "checked" : ""}>
        <span><strong>Bab ${escapeHTML(bab.kode)}:</strong> ${escapeHTML(bab.bab.replace(/^BAB\s+[IVX]+\s+/, ""))}</span>
      </label>
    `).join("");

    checkboxWrap.querySelectorAll("input[type='checkbox']").forEach((cb) => {
      cb.addEventListener("change", () => {
        const val = Number(cb.value);
        if (cb.checked) {
          if (!selectedBabIndices.includes(val)) selectedBabIndices.push(val);
        } else {
          selectedBabIndices = selectedBabIndices.filter((x) => x !== val);
        }
        selectedBabIndices.sort((a, b) => a - b);
        if (errorBox) errorBox.hidden = true;
        renderPreview();
      });
    });
  }

  function buildPlainText() {
    const group = getKelompokData();
    const withProfile = includeProfileCheck ? includeProfileCheck.checked : true;
    let out = "RINGKASAN MAKALAH PEMROGRAMAN WEB 1 - KELOMPOK 3\n";
    out += "==================================================================\n";
    if (withProfile) {
      out += `Judul Makalah : ${group.judulMakalah}\n`;
      out += `Kelompok      : ${group.namaKelompok} | Kelas ${group.kelas || "-"}\n`;
      out += `Mata Kuliah   : ${group.mataKuliah}\n`;
      out += `Program Studi : ${group.prodi}\n`;
      out += `Dosen Pengampu: ${group.dosenPengampu}\n`;
      out += "Anggota Kelompok:\n";
      group.anggota.forEach((a, i) => {
        const nm = a.nama || `[Nama Anggota ${i + 1} belum diisi]`;
        const ni = a.nim || `[NIM Anggota ${i + 1}]`;
        out += `  ${i + 1}. ${nm} (${ni}) - ${a.peran}\n`;
      });
      out += "------------------------------------------------------------------\n\n";
    }

    selectedBabIndices.forEach((idx) => {
      const bab = DATA_BAB[idx];
      out += `${bab.bab}\n`;
      bab.sub.forEach((sub) => {
        out += `  ${sub.judul}\n`;
        sub.penjelasan.forEach((p) => {
          out += `    ${p}\n`;
        });
        out += "\n";
      });
    });

    out += "DAFTAR PUSTAKA\n";
    DAFTAR_PUSTAKA.forEach((ref, idx) => {
      out += `  ${idx + 1}. ${ref}\n`;
    });
    return out;
  }

  function buildStandaloneHtml() {
    const bodyContent = previewWrap.innerHTML;
    return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Ringkasan Makalah Kelompok 3 - Pemrograman Web 1</title>
  <style>
    body { font-family: Georgia, serif; max-width: 820px; margin: 32px auto; padding: 0 20px; color: #0f1a24; line-height: 1.65; }
    .paper-doc-title { font-size: 1.35rem; font-weight: 700; margin: 0 0 6px; }
    h3 { color: #9a4a07; margin: 18px 0 8px; }
    .paper-preview-header { border-bottom: 2px solid #0f1a24; padding-bottom: 12px; margin-bottom: 20px; }
    .paper-sub-block { margin-left: 14px; margin-bottom: 12px; }
  </style>
</head>
<body>
${bodyContent}
</body>
</html>`;
  }

  function renderPreview() {
    if (selectedBabIndices.length === 0) {
      previewWrap.innerHTML = `
        <div class="state-box">
          <p><strong>Belum ada bab yang dipilih untuk ringkasan.</strong></p>
          <p class="muted-text">Centang minimal satu bab di panel kiri, atau gunakan tombol Unduh Makalah Asli (.docx) di atas.</p>
        </div>
      `;
      return;
    }

    const group = getKelompokData();
    const withProfile = includeProfileCheck ? includeProfileCheck.checked : true;
    const headerHtml = withProfile ? `
      <div class="paper-preview-header">
        <p class="paper-doc-title">${escapeHTML(group.judulMakalah)}</p>
        <p style="margin:0 0 4px;"><strong>${escapeHTML(group.namaKelompok)}</strong> | Kelas ${escapeHTML(group.kelas || "-")} | ${escapeHTML(group.mataKuliah)}</p>
        <p class="muted-text" style="margin:0 0 6px; font-size:0.88rem;">${escapeHTML(group.prodi)} | Dosen: ${escapeHTML(group.dosenPengampu)}</p>
        <p class="muted-text" style="margin:0; font-size:0.88rem;">
          Anggota: ${group.anggota.map((a, i) => `${a.nama ? escapeHTML(a.nama) : `[Nama Anggota ${i + 1}]`} (${a.nim ? escapeHTML(a.nim) : `[NIM ${i + 1}]`})`).join("; ")}
        </p>
      </div>
    ` : "";

    const chaptersHtml = selectedBabIndices.map((idx) => {
      const bab = DATA_BAB[idx];
      return `
        <section class="paper-chapter-block">
          <h3>${escapeHTML(bab.bab)}</h3>
          ${bab.sub.map((sub) => `
            <div class="paper-sub-block">
              <p style="margin:0 0 4px;"><strong>${escapeHTML(sub.judul)}</strong></p>
              ${sub.penjelasan.map((p) => `<p style="margin:0 0 8px; font-size:0.93rem;">${escapeHTML(p)}</p>`).join("")}
            </div>
          `).join("")}
        </section>
      `;
    }).join("");

    previewWrap.innerHTML = headerHtml + chaptersHtml;
  }

  function requireSelection() {
    if (selectedBabIndices.length === 0) {
      if (errorBox) {
        errorBox.hidden = false;
        errorBox.innerHTML = "<p><strong>Pilih minimal satu bab terlebih dahulu</strong> sebelum mengunduh ringkasan atau mencetak.</p>";
      }
      return false;
    }
    if (errorBox) errorBox.hidden = true;
    return true;
  }

  function triggerDownload(content, filename, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  document.getElementById("selectAllChaptersBtn")?.addEventListener("click", () => {
    selectedBabIndices = DATA_BAB.map((_, i) => i);
    renderCheckboxes();
    renderPreview();
  });

  document.getElementById("clearAllChaptersBtn")?.addEventListener("click", () => {
    selectedBabIndices = [];
    renderCheckboxes();
    renderPreview();
  });

  includeProfileCheck?.addEventListener("change", renderPreview);

  document.getElementById("downloadTxtBtn")?.addEventListener("click", () => {
    if (!requireSelection()) return;
    triggerDownload(buildPlainText(), "Ringkasan_Makalah_Kelompok3_PW1.txt", "text/plain;charset=utf-8");
    showToast("Berkas ringkasan .txt mulai diunduh.");
  });

  document.getElementById("downloadHtmlBtn")?.addEventListener("click", () => {
    if (!requireSelection()) return;
    triggerDownload(buildStandaloneHtml(), "Ringkasan_Makalah_Kelompok3_PW1.html", "text/html;charset=utf-8");
    showToast("Berkas dokumen .html mulai diunduh.");
  });

  document.getElementById("printPdfBtn")?.addEventListener("click", () => {
    if (!requireSelection()) return;
    window.print();
  });

  renderCheckboxes();
  renderPreview();
}

document.addEventListener("DOMContentLoaded", () => {
  if (typeof renderAppShell === "function") renderAppShell();
  initThemeToggle();
  initNavigationShell();
  syncGroupChrome();

  const page = document.body.dataset.page;
  if (page === "dashboard") initDashboardPage();
  else if (page === "profile") initProfilePage();
  else if (page === "materi") initMateriPage();
  else if (page === "kuis") initKuisPage();
  else if (page === "video") initVideoPage();
  else if (page === "download") initDownloadPage();
});
