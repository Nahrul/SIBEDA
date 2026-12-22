(function () {
  "use strict";

  const config = window.SIBEDA_CONFIG || {};
  const roles = {
    student: "Mahasiswa",
    lecturer: "Dosen",
    academic_staff: "Staf Akademik",
    system_admin: "Admin Sistem",
    leadership: "Pimpinan"
  };
  const pages = [
    ["dashboard", "Dashboard", "grid"],
    ["academic", "Data Akademik", "book"],
    ["classes", "Kelas & Jadwal", "calendar"],
    ["krs", "KRS", "clipboard"],
    ["grades", "Nilai & KHS", "chart"],
    ["announcements", "Pengumuman", "megaphone"],
    ["reports", "Laporan & Analitik", "report"],
    ["settings", "Pengguna & Pengaturan", "settings"]
  ];
  const rolePages = {
    student: ["dashboard", "classes", "krs", "grades", "announcements"],
    lecturer: ["dashboard", "classes", "grades", "announcements"],
    academic_staff: pages.filter((page) => page[0] !== "settings").map((page) => page[0]),
    system_admin: ["dashboard", "academic", "classes", "announcements", "reports", "settings"],
    leadership: ["dashboard", "reports", "announcements"]
  };
  const icons = {
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22z"/><path d="M4 5.5v14A2.5 2.5 0 0 1 6.5 17H20M8 7h8M8 11h7"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01"/>',
    clipboard: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4.5h6a1.5 1.5 0 0 0-3-1 1.5 1.5 0 0 0-3 1ZM8 10h8M8 14h8M8 18h5"/>',
    chart: '<path d="M4 19V5M4 19h17"/><path d="m7 15 4-4 3 2 6-7"/><path d="M16 6h4v4"/>',
    megaphone: '<path d="m3 11 18-5v12L3 13z"/><path d="m8 14 2 7h4l-2-8M21 10a3 3 0 0 1 0 5"/>',
    report: '<path d="M5 3h10l4 4v14H5z"/><path d="M14 3v5h5M8 12h8M8 16h8"/><path d="M8 8h2"/>',
    settings: '<path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z"/><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.7a8 8 0 0 1-1.8 1l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.8-1l-1.7.7-1.4-2.4 1.4-1.1a7 7 0 0 1 0-2l-1.4-1.1 1.4-2.4 1.7.7a8 8 0 0 1 1.8-1l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.8 1l1.7-.7 1.4 2.4-1.4 1.1a7 7 0 0 1 0 2Z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    close: '<path d="m18 6-12 12M6 6l12 12"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    download: '<path d="M12 3v12m0 0 4-4m-4 4-4-4M5 17v4h14v-4"/>',
    arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    pin: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM20 8v6m3-3h-6"/>',
    logout: '<path d="M10 17l5-5-5-5M15 12H3M12 3h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7"/>',
    check: '<path d="m5 12 4 4L19 6"/>'
  };
  const demo = {
    profile: { name: "Nadia Putri", email: "nadia.putri@kampus.ac.id", role: "academic_staff", initials: "NP", program: "Fakultas Ilmu Komputer" },
    academic: [
      { code: "IF210", name: "Struktur Data", type: "Mata Kuliah", sks: 3, program: "Informatika", status: "Aktif" },
      { code: "IF302", name: "Rekayasa Perangkat Lunak", type: "Mata Kuliah", sks: 3, program: "Informatika", status: "Aktif" },
      { code: "SI101", name: "Pengantar Sistem Informasi", type: "Mata Kuliah", sks: 2, program: "Sistem Informasi", status: "Aktif" },
      { code: "TI-01", name: "Teknologi Informasi", type: "Program Studi", sks: "—", program: "Fakultas Ilmu Komputer", status: "Aktif" },
      { code: "2025-GEN", name: "2025/2026 Ganjil", type: "Semester", sks: "—", program: "Universitas", status: "Berjalan" },
      { code: "M-24031", name: "Rafi Ahmad", type: "Mahasiswa", sks: "—", program: "Informatika", status: "Aktif" }
    ],
    classes: [
      { id: "KLS-IF210-A", code: "IF210-A", name: "Struktur Data", lecturer: "Dr. Ratna Sari, M.Kom.", day: "Senin", time: "08.00–09.40", room: "Lab Komputer 2", sks: 3, seats: "28 / 35", status: "Berlangsung" },
      { id: "KLS-IF302-B", code: "IF302-B", name: "Rekayasa Perangkat Lunak", lecturer: "Budi Prasetyo, M.T.", day: "Selasa", time: "10.00–12.30", room: "R. 304", sks: 3, seats: "31 / 35", status: "Berlangsung" },
      { id: "KLS-SI101-A", code: "SI101-A", name: "Pengantar Sistem Informasi", lecturer: "Dewi Anggraini, M.Kom.", day: "Rabu", time: "13.00–14.40", room: "R. 208", sks: 2, seats: "24 / 40", status: "Berlangsung" },
      { id: "KLS-IF205-A", code: "IF205-A", name: "Basis Data", lecturer: "Andi Wijaya, M.Kom.", day: "Kamis", time: "08.00–10.30", room: "Lab Komputer 1", sks: 3, seats: "33 / 35", status: "Berlangsung" },
      { id: "KLS-IF220-C", code: "IF220-C", name: "Jaringan Komputer", lecturer: "Siti Rahma, M.T.", day: "Jumat", time: "09.00–10.40", room: "R. 210", sks: 2, seats: "19 / 35", status: "Berlangsung" }
    ],
    krs: [
      { id: "KRS-250101", code: "IF210-A", name: "Struktur Data", lecturer: "Dr. Ratna Sari", day: "Senin", time: "08.00–09.40", sks: 3, status: "Disetujui" },
      { id: "KRS-250102", code: "IF302-B", name: "Rekayasa Perangkat Lunak", lecturer: "Budi Prasetyo", day: "Selasa", time: "10.00–12.30", sks: 3, status: "Disetujui" },
      { id: "KRS-250103", code: "SI101-A", name: "Pengantar Sistem Informasi", lecturer: "Dewi Anggraini", day: "Rabu", time: "13.00–14.40", sks: 2, status: "Menunggu" }
    ],
    grades: [
      { code: "IF101", name: "Algoritma dan Pemrograman", sks: 3, score: 88, letter: "A", semester: "2024/2025 Genap", status: "Dipublikasikan" },
      { code: "IF103", name: "Matematika Diskrit", sks: 3, score: 81, letter: "A−", semester: "2024/2025 Genap", status: "Dipublikasikan" },
      { code: "IF105", name: "Pengantar Teknologi Informasi", sks: 2, score: 76, letter: "B+", semester: "2024/2025 Genap", status: "Dipublikasikan" },
      { code: "IF202", name: "Basis Data", sks: 3, score: 91, letter: "A", semester: "2025/2026 Ganjil", status: "Dipublikasikan" },
      { code: "IF208", name: "Interaksi Manusia dan Komputer", sks: 2, score: "—", letter: "—", semester: "2025/2026 Ganjil", status: "Belum Dipublikasikan" }
    ],
    announcements: [
      { title: "Periode pengisian KRS semester ganjil", body: "Pengisian KRS semester 2025/2026 Ganjil dibuka pada 18–29 Agustus 2025. Mohon periksa jadwal dan konsultasikan rencana studi sebelum mengirim pengajuan.", category: "Akademik", date: "12 Agustus 2025", target: "Seluruh mahasiswa" },
      { title: "Pemutakhiran data mahasiswa", body: "Mahasiswa dimohon memastikan data profil dan kontak akademik telah sesuai. Perubahan data pokok dapat diajukan melalui bagian akademik fakultas.", category: "Informasi", date: "10 Agustus 2025", target: "Mahasiswa" },
      { title: "Jadwal layanan akademik pekan ini", body: "Layanan administrasi akademik tersedia Senin–Jumat, pukul 08.00–15.00, di gedung rektorat lantai 2.", category: "Layanan", date: "8 Agustus 2025", target: "Seluruh sivitas" }
    ],
    users: [
      { name: "Nadia Putri", email: "nadia.putri@kampus.ac.id", role: "Staf Akademik", unit: "Fakultas Ilmu Komputer", status: "Aktif" },
      { name: "Dr. Ratna Sari", email: "ratna.sari@kampus.ac.id", role: "Dosen", unit: "Informatika", status: "Aktif" },
      { name: "Rafi Ahmad", email: "rafi.ahmad@kampus.ac.id", role: "Mahasiswa", unit: "Informatika", status: "Aktif" },
      { name: "Laras Wibowo", email: "laras.wibowo@kampus.ac.id", role: "Pimpinan", unit: "Fakultas Ilmu Komputer", status: "Aktif" }
    ],
    audit: [
      { action: "Data mata kuliah diperbarui", subject: "Mata Kuliah · IF302", actor: "Nadia Putri", time: "Hari ini, 09.42", result: "Berhasil" },
      { action: "Pengajuan KRS ditinjau", subject: "KRS-250087 · Rafi Ahmad", actor: "Nadia Putri", time: "Kemarin, 14.15", result: "Berhasil" },
      { action: "Jadwal kelas dibuat", subject: "Kelas · IF220-C", actor: "Nadia Putri", time: "18 Agu 2025, 11.08", result: "Berhasil" }
    ]
  };
  const state = {
    page: "dashboard",
    role: config.demoRole && roles[config.demoRole] ? config.demoRole : "academic_staff",
    profile: null,
    token: null,
    demoAuthenticated: false,
    krs: [],
    selectedClasses: [],
    selectedSemesterId: "",
    selectedGradeIds: [],
    filters: { query: "", status: "Semua", announcement: "Semua", type: "Semua jenis data", day: "Semua hari", semester: "2025/2026 Ganjil" },
    loading: false,
    pageData: null
  };
  let installPrompt = null;
  let toastTimer = 0;
  let lastFocus = null;
  let searchTimer = 0;

  const esc = (value) => String(value == null ? "" : value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
  const icon = (name, size) => '<svg aria-hidden="true" width="' + (size || 20) + '" height="' + (size || 20) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + (icons[name] || icons.grid) + "</svg>";
  const isDemo = () => config.demoMode === true;
  const usesBackend = () => Boolean(state.token);
  const currentProfile = () => state.profile || demo.profile;
  const roleName = (role) => roles[role] || "Pengguna";
  const visiblePages = () => rolePages[state.role] || rolePages.student;
  const labelForPage = (key) => (pages.find((page) => page[0] === key) || [key, "SIBEDA"])[1];

  function announce(message) {
    const region = document.getElementById("live-region");
    if (region) region.textContent = message;
  }

  function notify(message, type) {
    const old = document.querySelector(".toast");
    if (old) old.remove();
    window.clearTimeout(toastTimer);
    const toast = document.createElement("div");
    toast.className = "toast" + (type === "error" ? " error" : "");
    toast.setAttribute("role", type === "error" ? "alert" : "status");
    toast.textContent = message;
    document.body.appendChild(toast);
    announce(message);
    toastTimer = window.setTimeout(() => toast.remove(), 6500);
  }

  function isConfigured() {
    return typeof config.apiUrl === "string" && config.apiUrl.trim() !== "" &&
      (isDemo() || typeof config.googleClientId === "string" && config.googleClientId.trim() !== "");
  }

  function setupScreen() {
    const instructions = isDemo() ?
      '<p>Mode demo memerlukan URL endpoint API Google Apps Script. Data dan perubahan akan diproses backend.</p>' +
      '<ol><li>Buka <code>frontend/js/config.js</code>.</li><li>Pastikan <code>demoMode: true</code> dan isi <code>apiUrl</code>.</li>' +
      '<li>Aktifkan autentikasi demo melalui Script Properties pada proyek Apps Script.</li></ol>' :
      '<p>Mode produksi memerlukan URL Web App Google Apps Script dan Google OAuth Client ID. Keduanya wajib diisi sebelum autentikasi dan data akademik dapat digunakan.</p>' +
      '<ol><li>Buka <code>frontend/js/config.js</code>.</li><li>Atur <code>demoMode: false</code>, lalu isi <code>apiUrl</code> dan <code>googleClientId</code>.</li>' +
      '<li>Pastikan backend telah dikonfigurasi untuk memvalidasi domain dan daftar pengguna kampus.</li></ol>';
    document.getElementById("app").innerHTML =
      '<main class="setup-screen"><section class="setup-card" aria-labelledby="setup-title">' +
      '<div class="brand-mark" aria-hidden="true">S</div><h1 id="setup-title">SIBEDA belum dikonfigurasi</h1>' +
      instructions + '<p><strong>SIBEDA tidak akan beralih otomatis ke data contoh saat API gagal.</strong></p></section></main>';
  }

  function loginScreen(message) {
    const loginContent = isDemo() ?
      '<p>Masuk dengan akun demo yang terhubung ke backend aktif. Perubahan akan tersimpan dan peran demo memakai lingkup akun yang terdaftar.</p>' +
      (message ? '<div class="error-banner" role="alert">' + esc(message) + "</div>" : "") +
      '<form id="demo-login-form" class="demo-login-form"><div class="form-field"><label for="demo-username">Username</label>' +
      '<input id="demo-username" name="username" type="text" autocomplete="username" required></div>' +
      '<div class="form-field"><label for="demo-password">Password</label>' +
      '<input id="demo-password" name="password" type="password" autocomplete="current-password" required></div>' +
      '<button class="button primary demo-login-submit" type="submit">Masuk ke demo</button>' +
      '<p class="demo-credentials">Akun demo: <strong>demo</strong> · Password: <strong>demo123</strong></p>' +
      '<p class="demo-login-note">Akun demo dapat menyimpan perubahan ke backend aktif dan berpindah peran. Gunakan hanya dengan data tugas/pengujian.</p></form>' :
      '<p>Gunakan akun Google kampus yang telah terdaftar. Akses dan peran Anda akan diverifikasi oleh server.</p>' +
      (message ? '<div class="error-banner" role="alert">' + esc(message) + "</div>" : "") +
      '<div id="google-signin" style="min-height:44px;margin-top:20px"></div>' +
      '<p class="caption" style="margin:15px 0 0;font-size:11px">ID token hanya disimpan sementara di memori halaman dan dikirim langsung ke API melalui body permintaan.</p>';
    document.getElementById("app").innerHTML =
      '<main class="setup-screen"><section class="setup-card login-card" aria-labelledby="login-title">' +
      '<div class="brand-mark" aria-hidden="true">S</div><p class="eyebrow">Portal akademik kampus</p><h1 id="login-title">Masuk ke SIBEDA</h1>' +
      loginContent + "</section></main>";
    document.title = "Masuk — SIBEDA";
    if (!isDemo()) loadGoogleIdentity();
  }

  function loadGoogleIdentity() {
    if (window.google && window.google.accounts && window.google.accounts.id) {
      renderGoogleButton();
      return;
    }
    const existing = document.querySelector('script[data-sibeda-gsi]');
    if (existing) return;
    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.defer = true;
    script.dataset.sibedaGsi = "true";
    script.onerror = () => showLoginError("Layanan masuk Google tidak dapat dimuat. Periksa koneksi internet atau konfigurasi OAuth.");
    script.onload = renderGoogleButton;
    document.head.appendChild(script);
  }

  function renderGoogleButton() {
    if (!window.google || !window.google.accounts || !window.google.accounts.id) return;
    const host = document.getElementById("google-signin");
    if (!host) return;
    host.innerHTML = "";
    window.google.accounts.id.initialize({
      client_id: config.googleClientId,
      callback: (response) => authenticate(response.credential)
    });
    window.google.accounts.id.renderButton(host, { theme: "outline", size: "large", shape: "rectangular", text: "signin_with", locale: "id" });
  }

  function showLoginError(message) {
    loginScreen(message);
  }

  async function api(action, data) {
    if (!isConfigured()) throw new Error(isDemo() ? "URL API demo belum dikonfigurasi." : "Konfigurasi API dan Google OAuth belum lengkap.");
    if (!state.token && action !== "demo.login") throw new Error("Sesi masuk tidak tersedia. Silakan masuk kembali.");
    let response;
    try {
      response = await fetch(config.apiUrl, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ action: action, data: data || {}, idToken: state.token || "" }),
        cache: "no-store"
      });
    } catch (error) {
      throw new Error("Tidak dapat menghubungi layanan SIBEDA. Periksa koneksi dan URL API, lalu coba lagi.");
    }
    let result;
    try {
      result = await response.json();
    } catch (error) {
      throw new Error("Layanan SIBEDA mengirim respons yang tidak dapat dibaca (HTTP " + response.status + ").");
    }
    if (!response.ok || !result || result.success !== true) {
      const message = result && typeof result.message === "string" ? result.message : "Permintaan gagal (HTTP " + response.status + ").";
      throw new Error(message);
    }
    return result.data;
  }

  async function authenticate(token) {
    if (!token) {
      showLoginError("Google tidak mengirim token identitas. Silakan coba masuk kembali.");
      return;
    }
    state.token = token;
    try {
      const profile = await api("auth.me", {});
      if (!profile || !roles[profile.role]) throw new Error("Peran akun tidak dikenali. Hubungi administrator kampus.");
      state.profile = profileFromApi(profile);
      state.role = profile.role;
      state.page = visiblePages()[0] || "dashboard";
      await loadPageData(state.page);
      render();
    } catch (error) {
      state.token = null;
      showLoginError(error.message);
    }
  }

  function profileFromApi(profile) {
    const name = profile.name || profile.nama || profile.displayName || "Pengguna SIBEDA";
    return {
      name: name,
      email: profile.email || "",
      role: profile.role,
      initials: initials(name),
      program: profile.program || profile.prodi || profile.unit || ""
    };
  }

  function initials(name) {
    return String(name).trim().split(/\s+/).slice(0, 2).map((part) => part.charAt(0)).join("").toUpperCase();
  }

  function demoProfileForRole(role) {
    const profiles = {
      student: { name: "Rafi Ahmad", email: "rafi.ahmad@kampus.ac.id", initials: "RA", program: "Informatika · 2023" },
      lecturer: { name: "Dr. Ratna Sari", email: "ratna.sari@kampus.ac.id", initials: "RS", program: "Program Studi Informatika" },
      academic_staff: demo.profile,
      system_admin: { name: "Arman Setiawan", email: "arman.setiawan@kampus.ac.id", initials: "AS", program: "Unit Teknologi Informasi" },
      leadership: { name: "Laras Wibowo", email: "laras.wibowo@kampus.ac.id", initials: "LW", program: "Fakultas Ilmu Komputer" }
    };
    return Object.assign({}, profiles[role] || demo.profile, { role: role });
  }

  function statusClass(status) {
    const text = String(status || "").toLowerCase();
    if (/disetujui|aktif|berhasil|dipublikasikan|lulus/.test(text)) return "success";
    if (/menunggu|diajukan|proses|belum/.test(text)) return "pending";
    if (/ditolak|tidak aktif|gagal/.test(text)) return "rejected";
    if (/berjalan|berlangsung|informasi/.test(text)) return "info";
    return "";
  }

  function badge(status) {
    return '<span class="badge ' + statusClass(status) + '">' + esc(status) + "</span>";
  }

  function navMarkup() {
    const nav = visiblePages().map((key) => {
      const item = pages.find((page) => page[0] === key);
      return '<button class="nav-link" type="button" data-page="' + esc(key) + '"' +
        (state.page === key ? ' aria-current="page"' : "") + ">" + icon(item[2]) + "<span>" + esc(item[1]) + "</span></button>";
    }).join("");
    return '<aside class="sidebar" id="sidebar" aria-label="Navigasi SIBEDA">' +
      '<a class="brand" href="./" aria-label="SIBEDA, ke dashboard"><span class="brand-mark" aria-hidden="true">S</span><span><strong>SIBEDA</strong><small>Sistem Informasi Akademik Kampus</small></span></a>' +
      '<p class="nav-label">Menu utama</p><nav class="nav-list" aria-label="Navigasi utama">' + nav + "</nav>" +
      '<div class="sidebar-bottom"><div class="sidebar-note">' + (isDemo() ?
        (usesBackend() ? "<strong>Akun demo terhubung</strong><br>Perubahan disimpan ke API aktif<br><span>Peran dan lingkup mengikuti backend</span>" :
          "<strong>Semester demo</strong><br>2025/2026 · Ganjil<br><span>Data akademik sepenuhnya fiktif</span>") :
        "<strong>Layanan SIBEDA</strong><br>Data sesuai akses akun<br><span>Terhubung melalui API kampus</span>") + "</div>" +
      '<button class="nav-link signout-link" type="button" data-action="signout">' + icon("logout") + "<span>Keluar</span></button></div></aside>";
  }

  function topbarMarkup() {
    const profile = currentProfile();
    return '<header class="topbar"><button class="icon-button menu-toggle" type="button" data-action="menu" aria-label="Buka navigasi" aria-expanded="false">' + icon("menu") + "</button>" +
      '<label class="global-search"><span class="sr-only">Cari di SIBEDA</span>' + icon("search") +
      '<input type="search" id="global-search" placeholder="Cari menu, kelas, atau informasi…" autocomplete="off"></label>' +
      '<div class="topbar-spacer"></div><button class="icon-button" type="button" data-action="notifications" aria-label="Lihat notifikasi">' + icon("bell") + '<span class="notification-dot"></span></button>' +
      '<button class="profile-button" type="button" data-action="profile" aria-label="Profil ' + esc(profile.name) + '">' +
      '<span class="avatar">' + esc(profile.initials || initials(profile.name)) + '</span><span class="profile-copy"><strong>' + esc(profile.name) +
      '</strong><small>' + esc(roleName(state.role)) + "</small></span></button></header>";
  }

  function demoBarMarkup() {
    if (!isDemo()) return "";
    const label = usesBackend() ? "MODE DEMO TERHUBUNG · perubahan tersimpan di backend aktif" : "MODE DEMO · seluruh data bersifat fiktif";
    return '<div class="demo-banner"><span class="demo-label">' + label + '</span><div class="demo-controls">' +
      '<label for="demo-role">Pratinjau peran</label><select id="demo-role" aria-label="Pilih peran demo">' +
      Object.keys(roles).map((role) => '<option value="' + role + '"' + (state.role === role ? " selected" : "") + ">" + esc(roles[role]) + "</option>").join("") +
      "</select></div></div>";
  }

  function shell(content) {
    return '<div class="app-shell">' + navMarkup() + '<button class="mobile-overlay" type="button" data-action="close-menu" aria-label="Tutup navigasi"></button>' +
      '<div class="main-area">' + topbarMarkup() + demoBarMarkup() + '<main id="main-content" class="page-wrap" tabindex="-1">' + content + "</main></div></div>";
  }

  function heading(title, subtitle, action) {
    return '<div class="page-heading"><div><p class="eyebrow">SIBEDA · ' + esc(labelForPage(state.page)) + '</p><h1>' + esc(title) + "</h1><p>" + esc(subtitle) +
      '</p></div><div class="heading-actions">' + (action || "") + "</div></div>";
  }

  function cardTitle(title, subtitle, action) {
    return '<div class="card-title"><div><h2>' + esc(title) + "</h2>" + (subtitle ? "<p>" + esc(subtitle) + "</p>" : "") +
      "</div>" + (action || "") + "</div>";
  }

  function stat(label, value, iconName, extra) {
    return '<article class="card stat-card"><div><span class="stat-label">' + esc(label) + '</span><strong class="stat-value">' + esc(value) +
      "</strong>" + (extra ? '<span class="stat-change">' + esc(extra) + "</span>" : "") + '</div><span class="stat-icon">' + icon(iconName, 19) + "</span></article>";
  }

  function dashboardAnalytics(role) {
    let title;
    let subtitle;
    let rows;
    let maxValue;
    if (role === "student") {
      title = "Perkembangan IP semester";
      subtitle = "Tren hasil studi Anda · skala maksimum 4,00";
      rows = [["2024/2025 Ganjil", 3.35, "3,35"], ["2024/2025 Genap", 3.54, "3,54"], ["2025/2026 Ganjil", 3.72, "3,72"]];
      maxValue = 4;
    } else if (role === "lecturer") {
      title = "Progres input nilai";
      subtitle = "Kelengkapan nilai pada kelas yang Anda ampu";
      rows = [["Pemrograman Web · IF201", 86, "86%"], ["Struktur Data · IF210", 68, "68%"], ["Rekayasa Perangkat Lunak · IF302", 74, "74%"], ["Jaringan Komputer · IF220", 92, "92%"]];
      maxValue = 100;
    } else if (role === "leadership") {
      title = "Tren mahasiswa aktif";
      subtitle = "Jumlah mahasiswa aktif per semester";
      rows = [["2023/2024 Genap", 2190, "2.190"], ["2024/2025 Ganjil", 2280, "2.280"], ["2024/2025 Genap", 2390, "2.390"], ["2025/2026 Ganjil", 2480, "2.480"]];
      maxValue = 2600;
    } else if (role === "system_admin") {
      title = "Kesehatan sistem";
      subtitle = "Indikator kesiapan data untuk pratinjau demo";
      rows = [["Akun aktif", 98, "98%"], ["Kelengkapan profil", 94, "94%"], ["Kelas terjadwal", 96, "96%"], ["Audit akses", 100, "100%"]];
      maxValue = 100;
    } else {
      title = "Kesiapan operasional akademik";
      subtitle = "Kelengkapan data semester 2025/2026 Ganjil";
      rows = [["Data mahasiswa", 94, "94%"], ["Pengajuan KRS", 78, "78%"], ["Publikasi nilai", 91, "91%"], ["Jadwal perkuliahan", 97, "97%"]];
      maxValue = 100;
    }
    const bars = rows.map((row) => {
      const width = Math.max(0, Math.min(100, Number(row[1]) / maxValue * 100));
      return '<div class="chart-row"><span class="chart-label">' + esc(row[0]) + '</span><div class="chart-track" role="img" aria-label="' +
        esc(row[0] + ": " + row[2]) + '"><span class="chart-fill" style="width:' + width + '%"></span></div><strong>' +
        esc(row[2]) + "</strong></div>";
    }).join("");
    const insight = role === "student" ? "IP semester ini meningkat dibandingkan dua semester sebelumnya." :
      role === "lecturer" ? "Kelas IF210 memiliki nilai yang paling perlu ditindaklanjuti." :
      role === "leadership" ? "Jumlah mahasiswa aktif menunjukkan tren pertumbuhan positif." :
      role === "system_admin" ? "Seluruh indikator demo berada di atas 90%." :
      "Prioritaskan tindak lanjut pengajuan KRS yang masih menunggu.";
    return '<section class="card analytics-card"><div class="card-pad">' + cardTitle(title, subtitle) +
      '<div class="chart-rows">' + bars + '</div><p class="chart-insight"><span aria-hidden="true">↗</span> ' + esc(insight) + "</p></div></section>";
  }

  function demoDashboard() {
    const role = state.role;
    const greeting = (role === "student" ? "Selamat datang kembali, " : "Selamat pagi, ") + currentProfile().name + "!";
    let stats;
    if (role === "student") {
      stats = stat("SKS semester ini", "8", "book", "Dari rencana studi") +
        stat("IP semester lalu", "3,72", "chart", "Hasil studi terpublikasi") +
        stat("Kelas terdaftar", "3", "calendar", "Semester 2025/2026") +
        stat("KRS", "Menunggu", "clipboard", "1 pengajuan ditinjau");
    } else if (role === "lecturer") {
      stats = stat("Kelas diampu", "4", "book", "Semester berjalan") +
        stat("Mahasiswa", "128", "users", "Dalam kelas Anda") +
        stat("Nilai diproses", "18", "chart", "Perlu ditinjau") +
        stat("Jadwal hari ini", "2", "calendar", "Kelas berikutnya 10.00");
    } else if (role === "leadership") {
      stats = stat("Mahasiswa aktif", "2.480", "users", "Ringkasan agregat") +
        stat("Kelas berjalan", "84", "book", "Semester ini") +
        stat("Program studi", "12", "report", "Di 5 fakultas") +
        stat("Kelengkapan nilai", "91%", "chart", "Pembaruan terakhir");
    } else if (role === "system_admin") {
      stats = stat("Akun aktif", "312", "users", "Seluruh peran") +
        stat("Akses ditinjau", "4", "settings", "Menunggu pemeriksaan") +
        stat("Aktivitas audit", "128", "report", "7 hari terakhir") +
        stat("Ketersediaan layanan", "99,8%", "check", "Status simulasi");
    } else {
      stats = stat("Mahasiswa aktif", "2.480", "users", "↑ 4,8% dari semester lalu") +
        stat("Kelas berjalan", "84", "book", "12 program studi") +
        stat("Pengajuan KRS", "36", "clipboard", "8 menunggu tinjauan") +
        stat("Kelengkapan data", "94%", "chart", "↑ 2,1% bulan ini");
    }
    const pageTitle = role === "student" ? "Ringkasan akademik Anda" :
      role === "lecturer" ? "Aktivitas mengajar Anda" :
      role === "leadership" ? "Ringkasan akademik kampus" :
      role === "system_admin" ? "Pemantauan sistem & akses" : "Ringkasan akademik";
    const welcomeText = role === "student" ? "Pantau rencana studi, jadwal kuliah, dan hasil akademik Anda dalam satu tempat." :
      role === "lecturer" ? "Berikut ringkasan kelas dan aktivitas akademik yang perlu Anda tindak lanjuti." :
      role === "leadership" ? "Ikhtisar agregat akademik untuk membantu pemantauan capaian semester berjalan." :
      role === "system_admin" ? "Pantau akses pengguna, audit, dan kesiapan layanan sistem dalam satu tampilan." :
      "Semua informasi operasional akademik kampus, tersaji ringkas untuk hari ini.";
    const next = role === "student"
      ? [["08.00", "Struktur Data", "IF210-A · Lab Komputer 2"], ["10.00", "Rekayasa Perangkat Lunak", "IF302-B · Ruang 304"], ["13.00", "Pengantar Sistem Informasi", "SI101-A · Ruang 208"]]
      : role === "lecturer"
        ? [["09.00", "Pemrograman Web", "IF201-A · Ruang 305"], ["13.00", "Bimbingan akademik", "Ruang dosen · FIK"]]
        : role === "system_admin"
          ? [["09.00", "Tinjauan permintaan akses", "4 permintaan menunggu"], ["11.00", "Pemeriksaan audit sistem", "128 aktivitas · 7 hari"], ["14.00", "Pemeriksaan integritas data", "Semua layanan beroperasi"]]
        : [["08.00", "Struktur Data · IF210-A", "Lab Komputer 2 · Dr. Ratna Sari"], ["10.00", "Rekayasa Perangkat Lunak", "Ruang 304 · Budi Prasetyo"], ["13.00", "Pengantar Sistem Informasi", "Ruang 208 · Dewi Anggraini"]];
    const schedule = next.map((row) => '<div class="agenda-item"><span class="agenda-time">' + esc(row[0]) +
      '</span><span class="agenda-line"></span><span class="agenda-copy"><strong>' + esc(row[1]) + "</strong><span>" + esc(row[2]) + "</span></span></div>").join("");
    const announcements = demo.announcements.slice(0, 2).map((item) =>
      '<div class="announcement-row"><span class="announcement-icon">' + icon("megaphone", 17) + '</span><div><strong>' +
      esc(item.title) + "</strong><small>" + esc(item.date) + " · " + esc(item.target) + "</small></div></div>").join("");
    const operationalTitle = role === "system_admin" ? "Status layanan sistem" : "Periode akademik";
    const operationalSubtitle = role === "system_admin" ? "Pemantauan lingkungan demo" : "Semester 2025/2026 Ganjil";
    const firstProgressLabel = role === "system_admin" ? "Ketersediaan API simulasi" : "Semester berjalan";
    const firstProgressValue = role === "system_admin" ? "99,8%" : "Hari ke-3 dari 150";
    const secondProgressLabel = role === "system_admin" ? "Akun dengan peran tervalidasi" : "Pengisian KRS";
    const secondProgressValue = role === "system_admin" ? "98%" : "18–29 Agu";
    const secondProgressWidth = role === "system_admin" ? "98%" : "24%";
    const headingSubtitle = role === "system_admin" ? "Ringkasan akses pengguna, audit, dan status layanan simulasi." : "Semester 2025/2026 Ganjil · diperbarui hari ini";
    const headingAction = role === "system_admin" ?
      '<button class="button" type="button" data-page="settings">' + icon("settings", 16) + "Kelola pengguna</button>" :
      '<button class="button" type="button" data-page="classes">' + icon("calendar", 16) + "Agenda akademik</button>";
    return heading(pageTitle, headingSubtitle, headingAction) +
      '<section class="welcome-panel"><div><p class="eyebrow" style="color:#c6d6eb">Rabu, 20 Agustus 2025</p><h2>' + esc(greeting) + "</h2><p>" + welcomeText +
      '</p></div><div class="welcome-date"><strong>20</strong><span>Agustus 2025</span></div></section>' +
      '<section class="stats-grid" aria-label="Ringkasan statistik">' + stats + "</section>" +
      dashboardAnalytics(role) +
      '<div class="dashboard-grid"><div class="dashboard-main"><section class="card card-pad">' +
      cardTitle(role === "student" ? "Jadwal kuliah Anda" : role === "lecturer" ? "Agenda mengajar" : "Jadwal akademik hari ini", "Rabu, 20 Agustus 2025", '<button class="text-link" type="button" data-page="classes">Lihat jadwal →</button>') +
      '<div class="agenda-list">' + schedule + "</div></section>" +
      '<section class="card card-pad">' + cardTitle("Pengumuman terbaru", "Informasi yang relevan untuk Anda", '<button class="text-link" type="button" data-page="announcements">Lihat semua →</button>') +
      announcements + "</section></div><aside class=\"dashboard-aside\">" +
      '<section class="card card-pad"><div class="calendar-head"><button type="button" data-action="month-prev" aria-label="Bulan sebelumnya">‹</button><strong>Agustus 2025</strong><button type="button" data-action="month-next" aria-label="Bulan berikutnya">›</button></div>' +
      '<div class="calendar-grid" aria-label="Kalender Agustus 2025">' +
      ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"].map((day) => '<span class="weekday">' + day + "</span>").join("") +
      Array.from({ length: 35 }, (_, i) => { const date = i - 4; if (date < 1 || date > 31) return "<span></span>"; return '<span class="' + (date === 20 ? "today" : [18, 22, 29].includes(date) ? "has-event" : "") + '">' + date + "</span>"; }).join("") +
      "</div><p style=\"margin:14px 0 0;color:#64748b;font-size:10px\">● 18 Agu · Periode KRS dimulai</p></section>" +
      '<section class="card card-pad">' + cardTitle(operationalTitle, operationalSubtitle) +
      '<div class="progress-label"><span>' + esc(firstProgressLabel) + '</span><strong>' + esc(firstProgressValue) + '</strong></div><div class="progress-track"><span style="width:' +
      (role === "system_admin" ? "99.8%" : "8%") + '"></span></div>' +
      '<div class="progress-label"><span>' + esc(secondProgressLabel) + '</span><strong>' + esc(secondProgressValue) + '</strong></div><div class="progress-track"><span style="width:' +
      secondProgressWidth + ';background:#f5a623"></span></div></section></aside></div>';
  }

  function headingForPage(key, title, subtitle, action) {
    state.page = key;
    return heading(title, subtitle, action);
  }

  function demoAcademicPage() {
    if (state.role === "student" || state.role === "lecturer") return restrictedView("Data master hanya tersedia untuk staf akademik yang berwenang.");
    const q = state.filters.query.toLowerCase();
    const list = demo.academic.filter((item) => (!q || Object.values(item).join(" ").toLowerCase().includes(q)) &&
      (state.filters.status === "Semua" || item.status === state.filters.status) &&
      (state.filters.type === "Semua jenis data" || item.type === state.filters.type));
    const rows = list.map((item) => "<tr><td><strong>" + esc(item.code) + "</strong></td><td><span class=\"table-primary\">" + esc(item.name) +
      '</span><span class="table-sub">' + esc(item.type) + "</span></td><td>" + esc(item.program) + "</td><td>" + esc(item.sks) +
      "</td><td>" + badge(item.status) + '</td><td><button class="row-action" type="button" data-action="detail" data-id="' + esc(item.code) + '">Detail</button></td></tr>').join("");
    return headingForPage("academic", "Data Akademik", "Kelola referensi akademik dalam lingkup kewenangan Anda.", '<button class="button primary" type="button" data-action="add-academic">' + icon("plus", 16) + "Tambah data</button>") +
      '<section class="card"><div class="toolbar"><input class="field" data-filter="query" type="search" placeholder="Cari kode, nama, atau program studi…" value="' + esc(state.filters.query) + '" aria-label="Cari data akademik">' +
      '<select class="select-field" data-filter="status" aria-label="Filter status"><option>Semua</option><option' + (state.filters.status === "Aktif" ? " selected" : "") + '>Aktif</option><option' + (state.filters.status === "Berjalan" ? " selected" : "") + '>Berjalan</option></select>' +
      '<select class="select-field" data-filter="type" aria-label="Jenis data"><option>Semua jenis data</option><option' + (state.filters.type === "Mata Kuliah" ? " selected" : "") + '>Mata Kuliah</option><option' + (state.filters.type === "Mahasiswa" ? " selected" : "") + '>Mahasiswa</option><option' + (state.filters.type === "Program Studi" ? " selected" : "") + '>Program Studi</option><option' + (state.filters.type === "Semester" ? " selected" : "") + '>Semester</option></select>' +
      '<span class="topbar-spacer"></span><span class="badge info">' + list.length + " data</span></div><div class=\"table-wrap\"><table><thead><tr><th>Kode</th><th>Nama / Jenis</th><th>Program Studi</th><th>SKS</th><th>Status</th><th>Aksi</th></tr></thead><tbody>" +
      (rows || '<tr><td colspan="6"><div class="empty-state"><strong>Tidak ada data yang cocok</strong>Ubah filter pencarian Anda.</div></td></tr>') + "</tbody></table></div></section>";
  }

  function demoClassesPage() {
    const q = state.filters.query.toLowerCase();
    let list = demo.classes.filter((item) => (!q || Object.values(item).join(" ").toLowerCase().includes(q)) &&
      (state.filters.day === "Semua hari" || item.day === state.filters.day) &&
      state.filters.semester === "2025/2026 Ganjil");
    if (state.role === "student") list = list.filter((item) => demo.krs.some((krs) => krs.code === item.code));
    if (state.role === "lecturer") list = list.slice(0, 3);
    const cards = list.map((item) => '<article class="class-card"><span class="badge info">' + esc(item.code) + "</span><h3>" + esc(item.name) +
      "</h3><p>" + esc(item.lecturer) + '</p><div class="class-meta"><span>' + icon("calendar", 14) + esc(item.day) + ", " + esc(item.time) +
      '</span><span>' + icon("pin", 14) + esc(item.room) + '</span><span>' + item.sks + " SKS</span></div><div class=\"class-footer\"><small>" +
      esc(item.seats) + ' kursi terisi</small><button class="row-action" type="button" data-action="detail" data-id="' + esc(item.id) + '">Lihat detail</button></div></article>').join("");
    const addAction = ["academic_staff", "system_admin"].includes(state.role) ?
      '<button class="button primary" type="button" data-action="add-class">' + icon("plus", 16) + "Buat kelas</button>" : "";
    return headingForPage("classes", "Kelas & Jadwal", "Jelajahi kelas dan pantau agenda perkuliahan semester berjalan.", addAction) +
      '<section class="card"><div class="toolbar"><input class="field" data-filter="query" type="search" placeholder="Cari mata kuliah, dosen, ruang…" value="' + esc(state.filters.query) + '" aria-label="Cari kelas">' +
      '<select class="select-field" data-filter="day" aria-label="Pilih hari"><option>Semua hari</option>' + ["Senin", "Selasa", "Rabu", "Kamis", "Jumat"].map((day) => '<option' + (state.filters.day === day ? " selected" : "") + ">" + day + "</option>").join("") + "</select>" +
      '<select class="select-field" data-filter="semester" aria-label="Pilih semester"><option' + (state.filters.semester === "2025/2026 Ganjil" ? " selected" : "") + '>2025/2026 Ganjil</option><option' + (state.filters.semester === "2024/2025 Genap" ? " selected" : "") + '>2024/2025 Genap</option></select></div><div class="class-grid">' +
      (cards || '<div class="empty-state"><strong>Kelas tidak ditemukan</strong>Coba kata kunci yang berbeda.</div>') + "</div></section>";
  }

  function demoKrsPage() {
    if (state.role !== "student" && state.role !== "academic_staff") return restrictedView("KRS pribadi mahasiswa hanya dapat dibuka oleh pemilik akun. Petugas hanya melihat antrean pengajuan.");
    const items = state.filters.semester === "2025/2026 Ganjil" ? state.krs : [];
    const sum = items.reduce((total, item) => total + Number(item.sks || 0), 0);
    const isStudent = state.role === "student";
    const add = isStudent ? '<button class="button primary" type="button" data-action="add-krs">' + icon("plus", 16) + "Tambah mata kuliah</button>" :
      '<button class="button" type="button" data-action="refresh">Perbarui antrean</button>';
    const rows = items.map((item, index) => "<tr><td><strong>" + esc(item.code) + '</strong><span class="table-sub">' + esc(item.id) +
      "</span></td><td><span class=\"table-primary\">" + esc(item.name) + '</span><span class="table-sub">' + esc(item.lecturer) +
      "</span></td><td>" + esc(item.day + " · " + item.time) + "</td><td>" + esc(item.sks) + "</td><td>" + badge(item.status) + "</td>" +
      '<td><button class="row-action" type="button" data-action="krs-detail" data-index="' + index + '">Lihat</button></td></tr>').join("");
    return headingForPage("krs", isStudent ? "Kartu Rencana Studi" : "Antrean Pengajuan KRS", isStudent ? "Rencanakan perkuliahan semester 2025/2026 Ganjil." : "Tinjau dan tindak lanjuti pengajuan mahasiswa.", add) +
      '<section class="card" style="margin-bottom:16px"><div class="krs-summary"><div class="summary-box"><span>Total SKS diambil</span><strong>' + sum + " SKS</strong><small>Batas sesuai aturan akademik</small></div>" +
      '<div class="summary-box"><span>Jumlah mata kuliah</span><strong>' + items.length + "</strong><small>Semester 2025/2026 Ganjil</small></div>" +
      '<div class="summary-box"><span>Status pengajuan</span><strong style="font-size:15px">' + (items.some((item) => item.status === "Menunggu") ? "Dalam tinjauan" : items.some((item) => item.status === "Diajukan") ? "Diajukan" : "Tersimpan") + "</strong><small>Periode 18–29 Agustus 2025</small></div></div>" +
      '<div class="notice">Contoh data untuk pratinjau. Batas SKS, periode pengisian, dan keputusan final ditentukan backend sesuai kebijakan resmi kampus.</div></section>' +
      '<section class="card"><div class="toolbar"><select class="select-field" data-filter="semester" aria-label="Pilih semester"><option' + (state.filters.semester === "2025/2026 Ganjil" ? " selected" : "") + '>2025/2026 Ganjil</option><option' + (state.filters.semester === "2024/2025 Genap" ? " selected" : "") + '>2024/2025 Genap</option></select><span class="topbar-spacer"></span>' +
      '<span class="badge pending">' + items.filter((item) => item.status === "Menunggu").length + " menunggu</span></div><div class=\"table-wrap\"><table><thead><tr><th>Kelas</th><th>Mata Kuliah / Dosen</th><th>Jadwal</th><th>SKS</th><th>Status</th><th></th></tr></thead><tbody>" +
      (rows || '<tr><td colspan="6"><div class="empty-state"><strong>Belum ada mata kuliah</strong>Tambahkan kelas untuk mulai menyusun KRS.</div></td></tr>') + "</tbody></table></div>" +
      (isStudent ? '<div style="display:flex;justify-content:flex-end;padding:16px"><button class="button primary" type="button" data-action="submit-krs" ' + (items.length ? "" : "disabled") + ">Ajukan KRS</button></div>" : "") + "</section>";
  }

  function demoGradesPage() {
    if (state.role === "system_admin") return restrictedView("Admin sistem tidak memiliki kewenangan otomatis untuk mengubah nilai.");
    const q = state.filters.query.toLowerCase();
    const list = demo.grades.filter((item) => (!q || Object.values(item).join(" ").toLowerCase().includes(q)) &&
      (state.filters.semester === "Semua semester" || item.semester === state.filters.semester));
    const student = state.role === "student";
    const rows = list.map((item, index) => "<tr><td><strong>" + esc(item.code) + '</strong><span class="table-sub">' + esc(item.sks) + " SKS</span></td><td><span class=\"table-primary\">" +
      esc(item.name) + '</span><span class="table-sub">' + esc(item.semester) + "</span></td><td>" + esc(item.score) + "</td><td><strong>" +
      esc(item.letter) + "</strong></td><td>" + badge(item.status) + '</td><td>' + (!student && item.status !== "Dipublikasikan" ?
      '<button class="row-action" type="button" data-action="grade-edit" data-index="' + index + '">Input nilai</button>' :
      '<button class="row-action" type="button" data-action="detail" data-id="' + esc(item.code) + '">Detail</button>') + "</td></tr>").join("");
    const actions = student ? '<button class="button" type="button" data-action="print-khs">' + icon("download", 16) + "Unduh ringkasan</button>" :
      '<button class="button primary" type="button" data-action="publish-grades">' + icon("check", 16) + "Publikasikan nilai</button>";
    return headingForPage("grades", student ? "Nilai & KHS" : "Pengelolaan Nilai", student ? "Lihat hasil studi yang telah dipublikasikan." : "Kelola nilai kelas sesuai penugasan dan kewenangan Anda.", actions) +
      (student ? '<div class="grade-summary"><article class="card"><span>IP Semester</span><strong>3,72</strong></article><article class="card"><span>IP Kumulatif</span><strong>3,65</strong></article><article class="card"><span>Total SKS lulus</span><strong>48</strong></article></div>' :
        '<section class="card card-pad" style="margin-bottom:15px"><div class="card-title"><div><h2>Ringkasan penginputan nilai</h2><p>Kelas yang ditugaskan kepada Anda</p></div><span class="badge pending">18 nilai perlu ditinjau</span></div><div class="progress-track"><span style="width:76%"></span></div><div class="progress-label"><span>76 dari 100 nilai selesai</span><strong>76%</strong></div></section>') +
      '<section class="card"><div class="toolbar"><input class="field" data-filter="query" type="search" placeholder="Cari kode atau mata kuliah…" value="' + esc(state.filters.query) + '" aria-label="Cari nilai">' +
      '<select class="select-field" data-filter="semester" aria-label="Pilih semester"><option' + (state.filters.semester === "Semua semester" ? " selected" : "") + '>Semua semester</option><option' + (state.filters.semester === "2025/2026 Ganjil" ? " selected" : "") + '>2025/2026 Ganjil</option><option' + (state.filters.semester === "2024/2025 Genap" ? " selected" : "") + '>2024/2025 Genap</option></select></div><div class="table-wrap"><table><thead><tr><th>Kode / SKS</th><th>Mata Kuliah / Semester</th><th>Nilai angka</th><th>Huruf</th><th>Status publikasi</th><th>Aksi</th></tr></thead><tbody>' +
      (rows || '<tr><td colspan="6"><div class="empty-state"><strong>Belum ada nilai yang cocok</strong>Coba filter semester yang lain.</div></td></tr>') + "</tbody></table></div></section>";
  }

  function demoAnnouncementsPage() {
    const q = state.filters.query.toLowerCase();
    const list = demo.announcements.filter((item) =>
      (!q || Object.values(item).join(" ").toLowerCase().includes(q)) &&
      (state.filters.announcement === "Semua" || item.category === state.filters.announcement));
    const cards = list.map((item) => '<article class="card announcement-card"><span class="announcement-icon">' + icon("megaphone", 20) +
      "</span><div><span class=\"badge info\">" + esc(item.category) + "</span><h3 style=\"margin-top:9px\">" + esc(item.title) + "</h3><p>" +
      esc(item.body) + '</p><footer><span>' + esc(item.date) + "</span><span>·</span><span>" + esc(item.target) +
      "</span></footer></div></article>").join("");
    const canEdit = ["academic_staff", "system_admin"].includes(state.role);
    const action = canEdit ? '<button class="button primary" type="button" data-action="add-announcement">' + icon("plus", 16) + "Buat pengumuman</button>" : "";
    return headingForPage("announcements", "Pengumuman", "Informasi akademik terbaru untuk sivitas kampus.", action) +
      '<section class="card" style="padding:14px;margin-bottom:15px"><div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px">' +
      '<div class="filter-chips" aria-label="Filter kategori">' + ["Semua", "Akademik", "Informasi", "Layanan"].map((category) =>
        '<button class="chip" type="button" data-announcement-filter="' + esc(category) + '" aria-pressed="' + (state.filters.announcement === category) + '">' + esc(category) + "</button>").join("") + "</div>" +
      '<input class="field" style="min-width:220px" type="search" data-filter="query" value="' + esc(state.filters.query) + '" placeholder="Cari pengumuman…" aria-label="Cari pengumuman"></div></section>' +
      '<section aria-label="Daftar pengumuman">' + (cards || '<div class="card empty-state"><strong>Belum ada pengumuman</strong>Belum ada informasi yang sesuai dengan filter Anda.</div>') + "</section>";
  }

  function demoReportsPage() {
    if (state.role === "student" || state.role === "lecturer" || state.role === "system_admin") return restrictedView("Laporan agregat hanya tersedia untuk staf akademik dan pimpinan kampus.");
    const leadership = state.role === "leadership";
    return headingForPage("reports", "Laporan & Analitik", "Pantau ringkasan akademik semester berjalan. Data ditampilkan secara agregat.", '<button class="button primary" type="button" data-action="export-report">' + icon("download", 16) + "Ekspor laporan</button>") +
      '<div class="report-grid"><article class="card"><p class="eyebrow">Mahasiswa terdaftar</p><div class="report-kpi">2.480 <small>↑ 4,8%</small></div><p class="table-sub">Semester 2025/2026 Ganjil</p></article>' +
      '<article class="card"><p class="eyebrow">Kelas aktif</p><div class="report-kpi">84 <small>12 program studi</small></div><p class="table-sub">Kapasitas terpakai 78%</p></article>' +
      '<article class="card"><p class="eyebrow">Pengajuan KRS</p><div class="report-kpi">1.920 <small>96% diproses</small></div><p class="table-sub">8 pengajuan menunggu tinjauan</p></article>' +
      '<article class="card"><p class="eyebrow">Publikasi nilai</p><div class="report-kpi">91% <small>+6% pekan ini</small></div><p class="table-sub">Data agregat semester berjalan</p></article></div>' +
      '<section class="card chart-card" style="margin-top:15px">' + cardTitle("Aktivitas akademik per semester", "Padanan tabel tersedia di bawah grafik.") +
      '<div class="bar-chart" role="img" aria-label="Grafik jumlah mahasiswa per semester: 2023 Genap 2100, 2024 Ganjil 2250, 2024 Genap 2350, 2025 Ganjil 2480">' +
      [["23G", 58], ["24Gjl", 68], ["24G", 76], ["25Gjl", 84]].map((item, index) => '<div class="bar-group"><span class="bar ' + (index === 3 ? "current" : "") + '" style="height:' + item[1] + '%"></span><small>' + item[0] + "</small></div>").join("") +
      '</div><div class="chart-legend"><span>Jumlah mahasiswa aktif</span><strong>2.480 · semester ini</strong></div>' +
      '<div class="table-wrap" style="margin-top:16px"><table><caption class="sr-only">Data jumlah mahasiswa aktif per semester</caption><thead><tr><th>Semester</th><th>Jumlah mahasiswa aktif</th><th>Perubahan</th></tr></thead><tbody><tr><td>2023/2024 Genap</td><td>2.100</td><td>—</td></tr><tr><td>2024/2025 Ganjil</td><td>2.250</td><td>+7,1%</td></tr><tr><td>2024/2025 Genap</td><td>2.350</td><td>+4,4%</td></tr><tr><td>2025/2026 Ganjil</td><td>2.480</td><td>+5,5%</td></tr></tbody></table></div></section>' +
      (leadership ? '<p class="table-sub" style="margin-top:12px">Tampilan pimpinan bersifat baca-saja; tidak ada tindakan pengubahan data.</p>' : "");
  }

  function demoSettingsPage() {
    if (state.role !== "academic_staff" && state.role !== "system_admin") return restrictedView("Pengelolaan pengguna, pengaturan, dan audit hanya tersedia bagi pengguna yang berwenang.");
    const admin = state.role === "system_admin";
    const userRows = demo.users.filter((user) => !state.filters.query || Object.values(user).join(" ").toLowerCase().includes(state.filters.query.toLowerCase())).map((user) => {
      const index = demo.users.indexOf(user);
      return "<tr><td><span class=\"table-primary\">" + esc(user.name) + '</span><span class="table-sub">' + esc(user.email) +
        "</span></td><td>" + esc(user.role) + "</td><td>" + esc(user.unit) + "</td><td>" + badge(user.status) + "</td><td><button class=\"row-action\" type=\"button\" data-action=\"user-detail\" data-index=\"" + index + "\">" +
        (admin ? "Kelola" : "Detail") + "</button></td></tr>";
    }).join("");
    const auditRows = demo.audit.map((item) => "<tr><td><strong>" + esc(item.action) + '</strong><span class="table-sub">' + esc(item.subject) +
      "</span></td><td>" + esc(item.actor) + "</td><td>" + esc(item.time) + "</td><td>" + badge(item.result) + "</td></tr>").join("");
    return headingForPage("settings", "Pengguna & Pengaturan", "Kelola akses, preferensi layanan, dan jejak audit.", admin ? '<button class="button primary" type="button" data-action="add-user">' + icon("plus", 16) + "Tambah pengguna</button>" : "") +
      '<section class="card" style="margin-bottom:16px"><div class="card-pad">' + cardTitle("Preferensi notifikasi", "Pengaturan demo hanya tersimpan sementara di halaman.") +
      '<div class="settings-list"><div class="setting-row"><div><strong>Notifikasi pengumuman</strong><span>Pemberitahuan saat ada informasi kampus baru</span></div><button class="toggle" data-action="toggle" role="switch" aria-checked="true" aria-label="Notifikasi pengumuman"></button></div>' +
      '<div class="setting-row"><div><strong>Pengingat periode akademik</strong><span>Pengingat tenggat KRS dan publikasi nilai</span></div><button class="toggle" data-action="toggle" role="switch" aria-checked="true" aria-label="Pengingat periode akademik"></button></div></div>' +
      '<p class="notice" style="margin:16px 0 0">Mode demo menggunakan data fiktif. Pengaturan notifikasi tidak dikirim ke layanan nyata.</p></div></section>' +
      (admin ? '<section class="card" style="margin-bottom:16px"><div class="card-pad">' + cardTitle("Daftar pengguna", "Akun kampus yang memiliki akses ke SIBEDA", '<input class="field" data-filter="query" type="search" placeholder="Cari nama atau email…" aria-label="Cari pengguna">') +
        '</div><div class="table-wrap"><table><thead><tr><th>Pengguna</th><th>Peran</th><th>Unit / Program Studi</th><th>Status</th><th>Aksi</th></tr></thead><tbody>' + userRows + "</tbody></table></div></section>" : "") +
      '<section class="card"><div class="card-pad">' + cardTitle("Log audit", "Riwayat aktivitas sensitif yang tercatat dalam sistem") +
      '</div><div class="table-wrap"><table><thead><tr><th>Aktivitas / Objek</th><th>Pelaku</th><th>Waktu</th><th>Hasil</th></tr></thead><tbody>' + auditRows + "</tbody></table></div></section>";
  }

  function restrictedView(message) {
    return heading(labelForPage(state.page), "Konten menyesuaikan kewenangan akun Anda.") +
      '<section class="card empty-state"><strong>Akses terbatas</strong>' + esc(message) + "</section>";
  }

  function productionHeadingAction() {
    if (state.page === "academic" && ["academic_staff", "system_admin"].includes(state.role)) {
      const entityLabels = {
        Mahasiswa: "mahasiswa",
        Dosen: "dosen",
        ProgramStudi: "program studi",
        Semester: "semester",
        MataKuliah: "mata kuliah"
      };
      const label = "Tambah " + (entityLabels[apiAcademicEntity()] || "data akademik");
      return '<button class="button primary" type="button" data-action="add-academic">' + icon("plus", 16) + label + "</button>";
    }
    if (state.page === "classes" && ["academic_staff", "system_admin"].includes(state.role)) {
      return '<button class="button primary" type="button" data-action="add-class">' + icon("plus", 16) + "Buat kelas</button>";
    }
    if (state.page === "krs" && state.role === "student") {
      return '<button class="button primary" type="button" data-action="submit-krs"' + (state.selectedClasses.length ? "" : " disabled") + ">" +
        icon("check", 16) + "Ajukan pilihan (" + state.selectedClasses.length + ")</button>";
    }
    if (state.page === "grades" && ["lecturer", "academic_staff"].includes(state.role)) {
      return '<button class="button primary" type="button" data-action="grade-production">' + icon("plus", 16) + "Input nilai</button>" +
        (state.role === "academic_staff" ? '<button class="button" type="button" data-action="publish-grades">' + icon("check", 16) + "Publikasikan</button>" : "");
    }
    if (state.page === "announcements" && ["academic_staff", "system_admin"].includes(state.role)) {
      return '<button class="button primary" type="button" data-action="add-announcement">' + icon("plus", 16) + "Buat pengumuman</button>";
    }
    if (state.page === "reports" && ["academic_staff", "leadership"].includes(state.role)) {
      return '<button class="button primary" type="button" data-action="export-report">' + icon("download", 16) + "Ekspor laporan</button>";
    }
    if (state.page === "settings" && state.role === "system_admin") {
      return '<button class="button primary" type="button" data-action="add-user">' + icon("plus", 16) + "Tambah pengguna</button>";
    }
    return "";
  }

  function responseItems(response) {
    if (Array.isArray(response)) return response;
    if (!response || typeof response !== "object") return [];
    if (Array.isArray(response.items)) return response.items;
    if (Array.isArray(response.data)) return response.data;
    return [];
  }

  function referenceOptions(items, idField, labelFor) {
    return items.filter((item) => item && item[idField] && item.status === "aktif").map((item) => ({
      value: item[idField],
      label: labelFor(item)
    }));
  }

  function responseTotal(response, items) {
    if (response && Number.isFinite(Number(response.total))) return Number(response.total);
    return items.length;
  }

  function firstValue(record, keys, fallback) {
    for (const key of keys) {
      if (record && record[key] !== undefined && record[key] !== null && record[key] !== "") return record[key];
    }
    return fallback === undefined ? "—" : fallback;
  }

  function apiAcademicEntity() {
    const entities = {
      "Semua jenis data": "MataKuliah",
      "Mata Kuliah": "MataKuliah",
      "Mahasiswa": "Mahasiswa",
      "Dosen": "Dosen",
      "Program Studi": "ProgramStudi",
      "Semester": "Semester",
      "Aturan Akademik": "AturanAkademik"
    };
    return entities[state.filters.type] || "MataKuliah";
  }

  function resolveRef(type, id, fallback) {
    if (id === undefined || id === null || id === "") return fallback || "—";
    const cache = state.refCache && state.refCache[type];
    if (cache && cache.has(String(id))) {
      const val = cache.get(String(id));
      if (val) return val;
    }
    return fallback || String(id);
  }

  async function ensureRefMaps(needed) {
    state.refCache = state.refCache || {};
    const tasks = [];
    const loaders = {
      ProgramStudi: () => api("academic.list", { entity: "ProgramStudi", limit: 200 }).then((res) => {
        const map = new Map();
        responseItems(res).forEach((item) => {
          if (item.prodi_id) map.set(String(item.prodi_id), item.nama_prodi || item.kode_prodi || "");
        });
        state.refCache.ProgramStudi = map;
      }),
      Semester: () => api("academic.list", { entity: "Semester", limit: 200 }).then((res) => {
        const map = new Map();
        responseItems(res).forEach((item) => {
          if (item.semester_id) {
            const label = [item.tahun_akademik, item.periode].filter(Boolean).join(" · ");
            map.set(String(item.semester_id), label);
          }
        });
        state.refCache.Semester = map;
      }),
      MataKuliah: () => api("academic.list", { entity: "MataKuliah", limit: 200 }).then((res) => {
        const map = new Map();
        responseItems(res).forEach((item) => {
          if (item.mk_id) map.set(String(item.mk_id), item.nama_mk || item.kode_mk || "");
        });
        state.refCache.MataKuliah = map;
      }),
      Dosen: () => api("academic.list", { entity: "Dosen", limit: 200 }).then((res) => {
        const map = new Map();
        responseItems(res).forEach((item) => {
          if (item.dosen_id) map.set(String(item.dosen_id), item.nama || item.nidn || "");
        });
        state.refCache.Dosen = map;
      }),
      Mahasiswa: () => api("academic.list", { entity: "Mahasiswa", limit: 200 }).then((res) => {
        const map = new Map();
        responseItems(res).forEach((item) => {
          if (item.mahasiswa_id) map.set(String(item.mahasiswa_id), item.nama || item.nim || "");
        });
        state.refCache.Mahasiswa = map;
      }),
      classes: () => api("classes.list", { limit: 200 }).then((res) => {
        const map = new Map();
        responseItems(res).forEach((item) => {
          if (item.kelas_id) map.set(String(item.kelas_id), item);
        });
        state.refCache.classes = map;
      })
    };
    (needed || []).forEach((key) => {
      if (!state.refCache[key] && loaders[key]) {
        tasks.push(loaders[key]().catch(() => {}));
      }
    });
    if (tasks.length) await Promise.all(tasks);
  }

  function productionKrsPage() {
    const applications = responseItems(state.pageData && state.pageData.applications);
    const classes = responseItems(state.pageData && state.pageData.classes);
    if (state.role !== "student") {
      const rows = applications.map((item) => {
        const studentName = firstValue(item, ["nama_mahasiswa", "nama"]) || resolveRef("Mahasiswa", item.mahasiswa_id);
        const clsObj = state.refCache && state.refCache.classes && item.kelas_id ? state.refCache.classes.get(String(item.kelas_id)) : null;
        const courseName = firstValue(item, ["nama_mk", "mata_kuliah", "nama_matakuliah"]) ||
          (clsObj ? (firstValue(clsObj, ["nama_mk", "mata_kuliah"]) || resolveRef("MataKuliah", clsObj.mk_id)) : "—");
        const classCode = firstValue(item, ["kode_kelas"]) || (clsObj && clsObj.kode_kelas) || resolveRef("classes", item.kelas_id, "—");
        return "<tr><td>" + esc(studentName) +
          "</td><td>" + esc(courseName) +
          "</td><td>" + esc(typeof classCode === "object" ? (classCode.kode_kelas || "—") : classCode) +
          "</td><td>" + badge(firstValue(item, ["status"], "—")) + "</td></tr>";
      }).join("");
      return heading("Antrean Pengajuan KRS", "Daftar pengajuan sesuai lingkup akses akun Anda.") +
        '<section class="card"><div class="table-wrap"><table><thead><tr><th>Mahasiswa</th><th>Mata Kuliah</th><th>Kelas</th><th>Status</th></tr></thead><tbody>' +
        (rows || '<tr><td colspan="4"><div class="empty-state"><strong>Belum ada pengajuan KRS</strong>Antrean akan tampil setelah tersedia dari API.</div></td></tr>') +
        "</tbody></table></div></section>";
    }
    const selected = new Set(state.selectedClasses);
    const selectedRows = classes.filter((item) => selected.has(String(firstValue(item, ["kelas_id", "id"]))));
    const classRows = classes.map((item) => {
      const id = String(firstValue(item, ["kelas_id", "id"], ""));
      const course = firstValue(item, ["nama_mk", "mata_kuliah", "nama_matakuliah", "nama", "name", "course_name"]) ||
        resolveRef("MataKuliah", item.mk_id);
      const code = firstValue(item, ["kode_kelas", "kode_mk", "code"], "—");
      const lecturer = firstValue(item, ["nama_dosen", "dosen", "lecturer"]) ||
        resolveRef("Dosen", item.dosen_id);
      const day = firstValue(item, ["hari", "day"], "—");
      const start = firstValue(item, ["jam_mulai", "start_time"], "");
      const end = firstValue(item, ["jam_selesai", "end_time"], "");
      const schedule = start && end ? day + " · " + start + "–" + end : day;
      const semesterId = String(firstValue(item, ["semester_id"], ""));
      const isSelected = selected.has(id);
      return "<tr><td><strong>" + esc(code) + "</strong></td><td>" + esc(course) +
        '</td><td>' + esc(lecturer) + "</td><td>" + esc(schedule) + "</td><td>" +
        esc(firstValue(item, ["sks", "jumlah_sks"], "—")) + '</td><td><input class="krs-check" type="checkbox" data-select-class="' + esc(id) +
        '" data-semester-id="' + esc(semesterId) + '" aria-label="Pilih kelas ' + esc(code) + '"' + (!id ? " disabled" : "") +
        (isSelected ? " checked" : "") + "></td></tr>";
    }).join("");
    const applicationRows = applications.map((item) => {
      const clsObj = state.refCache && state.refCache.classes && item.kelas_id ? state.refCache.classes.get(String(item.kelas_id)) : null;
      const classCode = firstValue(item, ["kode_kelas"]) || (clsObj && clsObj.kode_kelas) || "—";
      const courseName = firstValue(item, ["nama_mk", "mata_kuliah", "nama_matakuliah", "name"]) ||
        (clsObj ? (firstValue(clsObj, ["nama_mk", "mata_kuliah"]) || resolveRef("MataKuliah", clsObj.mk_id)) : "—");
      return "<tr><td>" + esc(classCode) +
        "</td><td>" + esc(courseName) +
        "</td><td>" + badge(firstValue(item, ["status"], "—")) + "</td></tr>";
    }).join("");
    const total = responseTotal(state.pageData && state.pageData.classes, classes);
    const semesterLabel = state.selectedSemesterId ? resolveRef("Semester", state.selectedSemesterId) : "semester belum ditentukan";
    return heading("Kartu Rencana Studi", "Pilih kelas dari katalog yang dikirim API. Validasi final dilakukan backend.",
      '<button class="button primary" type="button" data-action="submit-krs"' + (selectedRows.length ? "" : " disabled") + ">Ajukan pilihan (" + selectedRows.length + ")</button>") +
      '<section class="card card-pad" style="margin-bottom:16px"><div class="card-title"><div><h2>Kelas tersedia</h2><p>Pilihan: ' +
      selectedRows.length + " kelas · " + esc(semesterLabel) + '</p></div><span class="badge info">' + total + " data</span></div>" +
      '<div class="table-wrap"><table><thead><tr><th>Kelas</th><th>Mata Kuliah</th><th>Dosen</th><th>Jadwal</th><th>SKS</th><th>Pilih</th></tr></thead><tbody>' +
      (classRows || '<tr><td colspan="6"><div class="empty-state"><strong>Tidak ada kelas tersedia</strong>API tidak mengirimkan kelas yang dapat dipilih.</div></td></tr>') + "</tbody></table></div></section>" +
      '<section class="card"><div class="card-pad">' + cardTitle("KRS saat ini", "Daftar dan status yang dikirim API") +
      '</div><div class="table-wrap"><table><thead><tr><th>Kelas</th><th>Mata Kuliah</th><th>Status</th></tr></thead><tbody>' +
      (applicationRows || '<tr><td colspan="3"><div class="empty-state"><strong>Belum ada pengajuan KRS</strong>Anda dapat memilih kelas di atas untuk membuat pengajuan.</div></td></tr>') +
      "</tbody></table></div></section>";
  }

  function formatCellByKey(key, row) {
    const k = String(key).toLowerCase();
    const val = row[key];
    if (k === "status" || k === "status_publikasi") return badge(val || "—");
    if (k === "prodi_id") return esc(row.nama_prodi || resolveRef("ProgramStudi", val));
    if (k === "mk_id") return esc(row.nama_mk || resolveRef("MataKuliah", val));
    if (k === "semester_id") return esc(row.nama_semester || resolveRef("Semester", val));
    if (k === "dosen_id") return esc(row.nama_dosen || resolveRef("Dosen", val));
    if (k === "mahasiswa_id") return esc(row.nama_mahasiswa || resolveRef("Mahasiswa", val));
    if (k === "kelas_id") {
      const clsObj = state.refCache && state.refCache.classes && val ? state.refCache.classes.get(String(val)) : null;
      return esc(row.kode_kelas || (clsObj && clsObj.kode_kelas) || val || "—");
    }
    return esc(val && typeof val === "object" ? JSON.stringify(val) : (val == null || val === "" ? "—" : val));
  }

  function formatColumnLabel(key) {
    const map = {
      kode_kelas: "Kode Kelas",
      nama_mk: "Mata Kuliah",
      mk_id: "Mata Kuliah",
      nama_dosen: "Dosen",
      dosen_id: "Dosen",
      semester_id: "Semester",
      prodi_id: "Program Studi",
      mahasiswa_id: "Mahasiswa",
      kelas_id: "Kelas",
      kapasitas: "Kapasitas",
      hari: "Hari",
      jam_mulai: "Jam Mulai",
      jam_selesai: "Jam Selesai",
      ruang: "Ruang",
      sks: "SKS",
      nilai_angka: "Nilai Angka",
      nilai_huruf: "Nilai Huruf",
      status: "Status",
      status_publikasi: "Status Publikasi",
      judul: "Judul",
      isi: "Isi",
      target_role: "Target Peran",
      tanggal: "Tanggal",
      created_at: "Dibuat Pada",
      indikator: "Indikator",
      nilai: "Nilai"
    };
    const k = String(key).toLowerCase();
    return map[k] || String(key).replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
  }

  function productionGradesTable(rows) {
    const canPublish = state.role === "academic_staff";
    const hiddenKeys = new Set(["nilai_id", "krs_id", "id"]);
    const keys = Array.from(new Set(rows.flatMap((item) => Object.keys(item))))
      .filter((k) => !hiddenKeys.has(String(k).toLowerCase()))
      .slice(0, 7);
    const dataRows = rows.map((item) => {
      const id = String(firstValue(item, ["nilai_id"], ""));
      return "<tr>" + (canPublish ? '<td><input class="krs-check" type="checkbox" data-select-grade="' + esc(id) +
        '" aria-label="Pilih nilai ' + esc(id || firstValue(item, ["krs_id", "id"])) + '"' + (!id ? " disabled" : "") +
        (state.selectedGradeIds.includes(id) ? " checked" : "") + "></td>" : "") +
        keys.map((key) => "<td>" + formatCellByKey(key, item) + "</td>").join("") + "</tr>";
    }).join("");
    return '<div class="table-wrap"><table><thead><tr>' + (canPublish ? "<th>Pilih</th>" : "") +
      keys.map((key) => "<th>" + esc(formatColumnLabel(key)) + "</th>").join("") + "</tr></thead><tbody>" +
      (dataRows || '<tr><td colspan="' + (keys.length + (canPublish ? 1 : 0)) + '"><div class="empty-state"><strong>Belum ada data nilai</strong>Data nilai akan muncul setelah API mengirimkan catatan.</div></td></tr>') +
      "</tbody></table></div>";
  }

  function reportExportRows(data) {
    const items = responseItems(data);
    if (items.length) {
      const keys = Array.from(new Set(items.flatMap((item) => Object.keys(item || {}))));
      if (!keys.length) return [];
      return [keys].concat(items.map((item) => keys.map((key) => item[key] == null ? "" : item[key])));
    }
    const metrics = [];
    function flatten(value, prefix) {
      if (value && typeof value === "object" && !Array.isArray(value)) {
        Object.keys(value).forEach((key) => flatten(value[key], prefix ? prefix + "." + key : key));
      } else if (value !== undefined && value !== null) {
        metrics.push([prefix, value]);
      }
    }
    flatten(data, "");
    return metrics.length ? [["Indikator", "Nilai"]].concat(metrics) : [];
  }

  function productionAcademicPage() {
    const data = state.pageData;
    let rows = responseItems(data);
    if (state.filters.query) {
      const query = state.filters.query.toLowerCase();
      rows = rows.filter((row) => JSON.stringify(row).toLowerCase().includes(query));
    }
    const entity = apiAcademicEntity();
    const keysByEntity = {
      Mahasiswa: ["nim", "nama", "email_kampus", "prodi_id", "angkatan", "status"],
      Dosen: ["nidn", "nama", "email_kampus", "prodi_id", "status"],
      ProgramStudi: ["kode_prodi", "nama_prodi", "fakultas", "status"],
      Semester: ["tahun_akademik", "periode", "tanggal_mulai", "tanggal_selesai", "status"],
      AturanAkademik: ["jenis_aturan", "nilai_aturan", "semester_id", "status", "berlaku_mulai"],
      MataKuliah: ["kode_mk", "nama_mk", "sks", "prodi_id", "semester_rekomendasi", "status"]
    };
    const keys = keysByEntity[entity] || keysByEntity.MataKuliah;
    const labels = {
      nim: "NIM",
      nama: "Nama",
      email_kampus: "Email kampus",
      prodi_id: "Program studi",
      angkatan: "Angkatan",
      status: "Status",
      nidn: "NIDN",
      kode_prodi: "Kode prodi",
      nama_prodi: "Nama program studi",
      fakultas: "Fakultas",
      tahun_akademik: "Tahun akademik",
      periode: "Periode",
      tanggal_mulai: "Tanggal mulai",
      tanggal_selesai: "Tanggal selesai",
      jenis_aturan: "Jenis aturan",
      nilai_aturan: "Nilai aturan",
      semester_id: "Semester",
      berlaku_mulai: "Berlaku mulai",
      kode_mk: "Kode mata kuliah",
      nama_mk: "Nama mata kuliah",
      sks: "SKS",
      semester_rekomendasi: "Semester rekomendasi"
    };
    const visibleKeys = keys.filter((key) => rows.some((row) => row[key] !== undefined));
    const tableRows = rows.map((row) => {
      const cells = visibleKeys.map((key) => "<td>" + formatCellByKey(key, row) + "</td>").join("");
      const statusAction = entity === "Mahasiswa" && state.role === "system_admin" && row.mahasiswa_id ?
        '<td><button class="row-action" type="button" data-action="student-status" data-id="' + esc(row.mahasiswa_id) +
        '" data-status="' + esc(row.status) + '">' + (row.status === "aktif" ? "Nonaktifkan" : "Aktifkan") + "</button></td>" : "";
      return "<tr>" + cells + statusAction + "</tr>";
    }).join("");
    const columns = (visibleKeys.length || keys.length) + (entity === "Mahasiswa" && state.role === "system_admin" ? 1 : 0);
    const entityOptions = [
      { value: "Mata Kuliah", label: "Mata Kuliah" },
      { value: "Mahasiswa", label: "Mahasiswa" },
      { value: "Dosen", label: "Dosen" },
      { value: "Program Studi", label: "Program Studi" },
      { value: "Semester", label: "Semester" },
      { value: "Aturan Akademik", label: "Aturan Akademik" }
    ].filter((option) => state.role === "system_admin" || option.value !== "Program Studi");
    const selector = '<select class="select-field" data-filter="type" aria-label="Jenis data akademik">' +
      entityOptions.map((option) => '<option value="' + esc(option.value) + '"' +
        (state.filters.type === option.value || state.filters.type === "Semua jenis data" && option.value === "Mata Kuliah" ? " selected" : "") +
        ">" + esc(option.label) + "</option>").join("") + "</select>";
    return heading("Data Akademik", "Kelola data akademik tanpa memasukkan ID secara manual. ID relasi dibuat dan dipilih otomatis dari data yang tersedia.", productionHeadingAction()) +
      '<section class="card"><div class="toolbar"><input class="field" data-filter="query" type="search" value="' +
      esc(state.filters.query) + '" placeholder="Cari data…" aria-label="Cari data akademik">' + selector +
      '<span class="topbar-spacer"></span><span class="badge info">' + responseTotal(data, responseItems(data)) +
      " data</span></div><div class=\"table-wrap\"><table><thead><tr>" +
      (visibleKeys.length ? visibleKeys.map((key) => "<th>" + esc(labels[key] || key) + "</th>").join("") :
        keys.map((key) => "<th>" + esc(labels[key] || key) + "</th>").join("")) +
      (entity === "Mahasiswa" && state.role === "system_admin" ? "<th>Aksi</th>" : "") +
      "</tr></thead><tbody>" + (tableRows || '<tr><td colspan="' + columns +
        '"><div class="empty-state"><strong>Belum ada data pada daftar ini</strong>Staf yang berwenang dapat menambahkan data resmi melalui formulir.</div></td></tr>') +
      "</tbody></table></div></section>";
  }

  function productionSettingsPage() {
    const data = state.pageData;
    const rows = responseItems(data).filter((row) => !state.filters.query ||
      (String(row.nama || "") + " " + String(row.email || "")).toLowerCase().includes(state.filters.query.toLowerCase()));
    const tableRows = rows.map((row) => "<tr><td><strong>" + esc(row.nama || "—") + '</strong><span class="table-sub">' +
      esc(row.email || "—") + "</span></td><td>" + esc(roleName(row.role)) + "</td><td>" + badge(row.status || "—") +
      '</td><td><button class="row-action" type="button" data-action="user-status" data-id="' + esc(row.user_id) +
      '" data-role="' + esc(row.role) + '" data-entity="' + esc(row.entitas_id || "") + '" data-email="' + esc(row.email || "") +
      '" data-status="' + esc(row.status) +
      '">' + (row.status === "aktif" ? "Nonaktifkan" : "Aktifkan") + "</button></td></tr>").join("");
    return heading("Pengguna & Pengaturan", "Daftarkan akun dengan nama lengkap, lalu tautkan peran ke data akademik yang tersedia.", productionHeadingAction()) +
      '<section class="card"><div class="toolbar"><input class="field" data-filter="query" type="search" value="' + esc(state.filters.query) +
      '" placeholder="Cari nama atau email…" aria-label="Cari pengguna"><span class="topbar-spacer"></span><span class="badge info">' +
      responseTotal(data, responseItems(data)) + " pengguna</span></div><div class=\"table-wrap\"><table><thead><tr><th>Nama / Email</th><th>Peran</th><th>Status</th><th>Aksi</th></tr></thead><tbody>" +
      (tableRows || '<tr><td colspan="4"><div class="empty-state"><strong>Belum ada pengguna</strong>Tambahkan akun kampus yang telah memiliki data akademik terkait.</div></td></tr>') +
      "</tbody></table></div></section>";
  }

  function productionDataPage() {
    const data = state.pageData;
    if (state.page === "krs") return productionKrsPage();
    if (state.page === "academic") return productionAcademicPage();
    if (state.page === "settings") return productionSettingsPage();
    if (state.page === "dashboard") {
      const summary = data && typeof data === "object" ? data : {};
      const aggregate = summary.aggregate && typeof summary.aggregate === "object" ? summary.aggregate : {};
      const announcements = Array.isArray(summary.announcements) ? summary.announcements : [];
      let metrics = [];
      if (state.role === "student") {
        metrics = [
          ["KRS tercatat", Number(summary.krs && summary.krs.total || 0), "clipboard"],
          ["KRS menunggu", Number(summary.krs && summary.krs.pending || 0), "clock"],
          ["Nilai terpublikasi", Number(summary.publishedGradesCount || 0), "chart"],
          ["Jadwal mendatang", Array.isArray(summary.upcomingSchedule) ? summary.upcomingSchedule.length : 0, "calendar"]
        ];
      } else if (state.role === "lecturer") {
        metrics = [["Kelas diampu", Number(summary.classes || 0), "book"], ["Mahasiswa", Number(summary.students || 0), "users"],
          ["Nilai perlu diproses", Number(summary.gradesToProcess || 0), "chart"], ["Pengumuman", announcements.length, "megaphone"]];
      } else if (state.role === "leadership") {
        metrics = [["KRS menunggu", Number(aggregate.pendingKrs || 0), "clipboard"], ["Kelas aktif", Number(aggregate.activeClasses || 0), "book"],
          ["Pengumuman", announcements.length, "megaphone"]];
      } else if (state.role === "academic_staff") {
        metrics = [["KRS menunggu", Number(summary.pendingKrs || 0), "clipboard"], ["Kelas aktif", Number(summary.activeClasses || 0), "book"],
          ["Pengumuman", announcements.length, "megaphone"]];
      } else {
        metrics = [["Pengguna aktif", Number(summary.activeUsers || 0), "users"], ["Pengumuman", announcements.length, "megaphone"]];
      }
      const values = metrics.map((item) => item[1]);
      const maxValue = Math.max.apply(null, values.concat([1]));
      const stats = metrics.map((item) => stat(item[0], item[1], item[2], "Data API")).join("");
      const bars = metrics.map((item) => {
        const width = Math.max(0, Math.min(100, item[1] / maxValue * 100));
        return '<div class="chart-row"><span class="chart-label">' + esc(item[0]) + '</span><div class="chart-track" role="img" aria-label="' +
          esc(item[0] + ": " + item[1]) + '"><span class="chart-fill" style="width:' + width + '%"></span></div><strong>' +
          esc(item[1]) + "</strong></div>";
      }).join("");
      const title = state.role === "student" ? "Ringkasan akademik Anda" :
        state.role === "lecturer" ? "Aktivitas mengajar Anda" :
        state.role === "leadership" ? "Ringkasan akademik kampus" :
        state.role === "system_admin" ? "Pemantauan sistem & akses" : "Ringkasan akademik";
      const insight = state.role === "student" ? Number(summary.krs && summary.krs.pending || 0) + " pengajuan KRS Anda masih menunggu." :
        state.role === "lecturer" ? Number(summary.gradesToProcess || 0) + " nilai perlu diproses pada kelas Anda." :
        state.role === "leadership" ? Number(aggregate.pendingKrs || 0) + " pengajuan KRS menunggu tinjauan dalam lingkup laporan." :
        state.role === "academic_staff" ? Number(summary.pendingKrs || 0) + " pengajuan KRS menunggu tindak lanjut." :
        Number(summary.activeUsers || 0) + " akun aktif terdaftar di sistem.";
      return heading(title, "Ringkasan dihitung dari data backend sesuai peran dan lingkup akses Anda.") +
        '<section class="card card-pad"><h2 style="margin:0 0 8px;color:#1e3a5f;font-size:16px">Selamat datang, ' + esc(currentProfile().name) + "</h2><p style=\"margin:0;color:#475569;font-size:12px\">Data berikut dimuat dari backend dan perubahan akan tersimpan di layanan tersebut.</p></section>" +
        '<section class="stats-grid" aria-label="Ringkasan statistik">' + stats + "</section>" +
        '<section class="card analytics-card"><div class="card-pad">' + cardTitle("Indikator peran Anda", "Jumlah aktual yang dikirim oleh API SIBEDA") +
        '<div class="chart-rows">' + bars + '</div><p class="chart-insight">' + esc(insight) + "</p></div></section>";
    }
    let rows = responseItems(data);
    if (state.page === "reports" && !rows.length && data && typeof data === "object") {
      rows = reportExportRows(data).slice(1).map((row) => ({ indikator: row[0], nilai: row[1] }));
    }
    const headingText = labelForPage(state.page);
    if (state.filters.query) {
      const query = state.filters.query.toLowerCase();
      rows = rows.filter((row) => JSON.stringify(row).toLowerCase().includes(query));
    }
    if (!rows.length) return heading(headingText, "Data berasal dari API SIBEDA dan dibatasi sesuai akses akun.", productionHeadingAction()) +
      '<section class="card empty-state"><strong>Belum ada data untuk ditampilkan</strong>API merespons tanpa daftar data untuk bagian ini.</section>';
    if (state.page === "grades") {
      return heading(headingText, "Catatan nilai sesuai cakupan yang diberikan backend.", productionHeadingAction()) +
        '<section class="card"><div class="toolbar"><input class="field" data-filter="query" type="search" value="' + esc(state.filters.query) + '" placeholder="Cari nilai…" aria-label="Cari nilai">' +
        '<span class="topbar-spacer"></span><span class="badge info">' + responseTotal(data, responseItems(data)) + " data API</span></div>" + productionGradesTable(rows) + "</section>";
    }
    const hiddenKeys = new Set(["kelas_id", "nilai_id", "krs_id", "pengumuman_id", "user_id", "id"]);
    const keys = Array.from(new Set(rows.flatMap((row) => row && typeof row === "object" ? Object.keys(row) : [])))
      .filter((k) => !hiddenKeys.has(String(k).toLowerCase()))
      .slice(0, 6);
    if (!keys.length) return heading(headingText, "Data berasal dari API SIBEDA.", productionHeadingAction()) +
      '<section class="card empty-state"><strong>Data diterima</strong>Struktur data tidak menyediakan kolom yang dapat dirender sebagai tabel.</section>';
    const tableRows = rows.map((row) => "<tr>" + keys.map((key) => "<td>" + formatCellByKey(key, row) + "</td>").join("") + "</tr>").join("");
    return heading(headingText, "Data berasal dari API SIBEDA dan dibatasi sesuai akses akun.", productionHeadingAction()) +
      '<section class="card"><div class="toolbar"><input class="field" data-filter="query" type="search" value="' + esc(state.filters.query) + '" placeholder="Cari data…" aria-label="Cari data"><span class="topbar-spacer"></span><span class="badge info">' +
      responseTotal(data, responseItems(data)) + " data API</span></div><div class=\"table-wrap\"><table><thead><tr>" +
      keys.map((key) => "<th>" + esc(formatColumnLabel(key)) + "</th>").join("") + "</tr></thead><tbody>" + tableRows + "</tbody></table></div></section>";
  }

  function pageContent() {
    if (state.loading) return heading(labelForPage(state.page), "Memuat data dari layanan SIBEDA…") +
      '<section class="card empty-state" aria-live="polite"><strong>Sedang memuat</strong>Mohon tunggu sebentar.</section>';
    if (!isDemo() || usesBackend()) return productionDataPage();
    switch (state.page) {
      case "dashboard": return demoDashboard();
      case "academic": return demoAcademicPage();
      case "classes": return demoClassesPage();
      case "krs": return demoKrsPage();
      case "grades": return demoGradesPage();
      case "announcements": return demoAnnouncementsPage();
      case "reports": return demoReportsPage();
      case "settings": return demoSettingsPage();
      default: return demoDashboard();
    }
  }

  function render() {
    const app = document.getElementById("app");
    if (!isConfigured()) {
      setupScreen();
      return;
    }
    if (isDemo() && !state.demoAuthenticated) {
      loginScreen();
      return;
    }
    if (!isDemo() && !state.token) {
      loginScreen();
      return;
    }
    if (!state.profile) state.profile = demoProfileForRole(state.role);
    app.innerHTML = shell(pageContent());
    document.title = labelForPage(state.page) + " — SIBEDA";
  }

  const apiPages = {
    dashboard: "dashboard.get",
    academic: "academic.list",
    classes: "classes.list",
    krs: "krs.list",
    grades: "grades.list",
    announcements: "announcements.list",
    reports: "reports.get",
    settings: "admin.users.list"
  };

  function listRequest(page) {
    const data = {};
    if (state.filters.query && ["academic", "classes", "announcements", "settings"].includes(page)) data.q = state.filters.query;
    if (page === "academic") {
      data.entity = apiAcademicEntity();
    } else if (page === "classes") {
      if (state.selectedSemesterId) data.semester_id = state.selectedSemesterId;
    } else if (page === "krs") {
      if (state.selectedSemesterId) data.semester_id = state.selectedSemesterId;
      if (state.filters.status !== "Semua") data.status = state.filters.status;
    } else if (page === "grades") {
      if (state.selectedSemesterId) data.semester_id = state.selectedSemesterId;
    }
    return data;
  }

  async function loadPageData(page) {
    if (isDemo() && !usesBackend()) return;
    if (page === "settings" && state.role !== "system_admin") return;
    const action = apiPages[page];
    if (!action) return;
    state.loading = true;
    state.pageData = null;
    render();
    try {
      let data;
      if (page === "krs") {
        const results = await Promise.all([
          api("krs.list", listRequest("krs")),
          api("classes.list", listRequest("classes"))
        ]);
        data = { applications: results[0], classes: results[1] };
      } else {
        data = await api(action, listRequest(page));
      }
      const refNeeds = {
        academic: ["ProgramStudi", "Semester"],
        classes: ["MataKuliah", "Semester", "Dosen"],
        krs: ["MataKuliah", "Semester", "Dosen", "Mahasiswa", "classes"],
        grades: ["MataKuliah", "Semester", "Mahasiswa", "classes"],
        reports: ["ProgramStudi", "Semester"]
      };
      if (refNeeds[page]) await ensureRefMaps(refNeeds[page]);
      state.pageData = data;
      state.loading = false;
      render();
    } catch (error) {
      state.loading = false;
      state.pageData = null;
      render();
      showPageError(error.message);
    }
  }

  function showPageError(message) {
    notify(message, "error");
    const main = document.getElementById("main-content");
    if (!main) return;
    const existing = main.querySelector(".error-banner");
    if (existing) existing.remove();
    const banner = document.createElement("div");
    banner.className = "error-banner";
    banner.setAttribute("role", "alert");
    banner.innerHTML = "<span>" + esc(message) + '</span><button class="row-action" type="button" data-action="retry">Coba lagi</button>';
    main.insertBefore(banner, main.firstChild);
  }

  function navigate(page) {
    if (!visiblePages().includes(page)) {
      notify("Menu ini tidak tersedia untuk peran Anda.", "error");
      return;
    }
    window.clearTimeout(searchTimer);
    state.page = page;
    state.filters = { query: "", status: "Semua", announcement: "Semua", type: "Semua jenis data", day: "Semua hari", semester: page === "grades" ? "Semua semester" : "2025/2026 Ganjil" };
    if (page === "krs") {
      state.selectedClasses = [];
      state.selectedSemesterId = "";
    } else if (page === "grades") {
      state.selectedGradeIds = [];
      state.selectedSemesterId = "";
    }
    if (isDemo() && !usesBackend()) render();
    else loadPageData(page);
    closeMenu();
    window.history.replaceState(null, "", "#" + page);
  }

  function closeMenu() {
    const sidebar = document.getElementById("sidebar");
    const overlay = document.querySelector(".mobile-overlay");
    const button = document.querySelector('[data-action="menu"]');
    if (sidebar) sidebar.classList.remove("is-open");
    if (overlay) overlay.classList.remove("is-visible");
    if (button) button.setAttribute("aria-expanded", "false");
  }

  function openDialog(title, body, buttons) {
    lastFocus = document.activeElement;
    const wrapper = document.createElement("div");
    wrapper.className = "dialog-backdrop";
    wrapper.dataset.action = "backdrop";
    wrapper.innerHTML = '<section class="dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title"><div class="dialog-head"><h2 id="dialog-title">' +
      esc(title) + '</h2><button class="icon-button" type="button" data-action="close-dialog" aria-label="Tutup dialog">' + icon("close", 18) +
      "</button></div><div class=\"dialog-body\">" + body + '</div><div class="dialog-foot">' + buttons + "</div></section>";
    document.body.appendChild(wrapper);
    wrapper.querySelector('[data-action="close-dialog"]').focus();
    wrapper.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeDialog();
      if (event.key === "Tab") {
        const focusable = Array.from(wrapper.querySelectorAll("button, input, select, textarea, [href], [tabindex]:not([tabindex='-1'])")).filter((node) => !node.disabled);
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    });
  }

  function closeDialog() {
    const dialog = document.querySelector(".dialog-backdrop");
    if (dialog) dialog.remove();
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
  }

  function formDialog(title, fields, submitLabel, action) {
    const body = '<form id="action-form" data-form-action="' + esc(action) + '"><div class="form-grid">' + fields.map((field) => {
      const required = field.required === false ? "" : " required";
      const fieldId = "form-" + field.name;
      const control = field.options ? '<select id="' + esc(fieldId) + '" name="' + esc(field.name) + '"' + required + ">" + field.options.map((option) => {
        const value = typeof option === "string" ? option : option.value;
        const label = typeof option === "string" ? option : option.label;
        return '<option value="' + esc(value) + '">' + esc(label) + "</option>";
      }).join("") + "</select>" :
        field.multiline ? '<textarea id="' + esc(fieldId) + '" name="' + esc(field.name) + '" placeholder="' + esc(field.placeholder || "") + '"' + required + "></textarea>" :
          '<input id="' + esc(fieldId) + '" name="' + esc(field.name) + '" type="' + esc(field.type || "text") + '" placeholder="' + esc(field.placeholder || "") + '"' + required + ">";
      return '<div class="form-field ' + (field.full ? "full" : "") + '"><label for="' + esc(fieldId) + '">' + esc(field.label) + "</label>" + control + "</div>";
    }).join("") + "</div></form>";
    openDialog(title, body, '<button class="button" type="button" data-action="close-dialog">Batal</button><button class="button primary" form="action-form" type="submit">' + esc(submitLabel) + "</button>");
  }

  function detailDialog(item, title) {
    const rows = Object.entries(item || {}).map((entry) => '<div class="setting-row"><div><strong>' + esc(entry[0]) + "</strong><span>" + esc(entry[1]) + "</span></div></div>").join("");
    openDialog(title || "Detail", rows || "<p>Tidak ada rincian tambahan.</p>", '<button class="button" type="button" data-action="close-dialog">Tutup</button>');
  }

  function downloadCsv(filename, rows) {
    const csv = rows.map((row) => row.map((cell) => '"' + String(cell == null ? "" : cell).replace(/"/g, '""') + '"').join(",")).join("\r\n");
    const blob = new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = filename;
    anchor.click();
    URL.revokeObjectURL(url);
  }

  async function performAction(action, data) {
    if (isDemo() && !usesBackend()) {
      switch (action) {
        case "krs.submit":
          state.krs.forEach((item) => { item.status = "Diajukan"; });
          closeDialog();
          notify("Pengajuan KRS demo berhasil disimpan pada pratinjau.");
          render();
          return;
        case "academic.save":
          demo.academic.unshift({ code: data.code, name: data.name, type: data.type, sks: data.sks || "—", program: data.program, status: "Aktif" });
          closeDialog(); notify("Data akademik ditambahkan ke pratinjau demo."); render(); return;
        case "classes.save":
          demo.classes.unshift({ id: "KLS-DEMO-" + Date.now(), code: data.code, name: data.name, lecturer: data.lecturer, day: data.day, time: data.time, room: data.room, sks: Number(data.sks), seats: "0 / " + data.capacity, status: "Berlangsung" });
          closeDialog(); notify("Kelas ditambahkan ke pratinjau demo."); render(); return;
        case "announcements.save":
          demo.announcements.unshift({ title: data.title, body: data.body, category: data.category, date: "Hari ini", target: "Sivitas kampus" });
          closeDialog(); notify("Pengumuman ditambahkan ke pratinjau demo."); render(); return;
        case "grades.save":
          if (data.index !== undefined && demo.grades[data.index]) {
            demo.grades[data.index].score = Number(data.score);
            demo.grades[data.index].letter = data.score >= 85 ? "A" : data.score >= 75 ? "B" : "C";
            demo.grades[data.index].status = "Draf";
          }
          closeDialog(); notify("Nilai disimpan sebagai draf dalam pratinjau demo."); render(); return;
        case "admin.users.setRole":
          notify("Perubahan pengguna hanya dapat disimpan ke backend produksi.", "error"); closeDialog(); return;
        default:
          notify("Aksi ini belum tersedia dalam mode demo.", "error");
      }
      return;
    }
    try {
      await api(action, data);
      if (action === "krs.submit") {
        state.selectedClasses = [];
        state.selectedSemesterId = "";
      } else if (action === "grades.publish") {
        state.selectedGradeIds = [];
      }
      closeDialog();
      notify("Permintaan berhasil diproses oleh layanan SIBEDA.");
      await loadPageData(state.page);
    } catch (error) {
      notify(error.message, "error");
      const dialogBody = document.querySelector(".dialog-body");
      if (dialogBody) {
        const banner = document.createElement("div");
        banner.className = "error-banner";
        banner.setAttribute("role", "alert");
        banner.textContent = error.message;
        dialogBody.prepend(banner);
      }
    }
  }

  function attachHandlers() {
    document.addEventListener("click", async (event) => {
      const announcementFilter = event.target.closest("[data-announcement-filter]");
      if (announcementFilter) {
        state.filters.announcement = announcementFilter.dataset.announcementFilter;
        render();
        return;
      }
      const pageControl = event.target.closest("[data-page]");
      if (pageControl) { navigate(pageControl.dataset.page); return; }
      const button = event.target.closest("[data-action]");
      if (!button) return;
      const action = button.dataset.action;
      if (action === "menu") {
        const sidebar = document.getElementById("sidebar");
        const overlay = document.querySelector(".mobile-overlay");
        const visible = sidebar && !sidebar.classList.contains("is-open");
        if (sidebar) sidebar.classList.toggle("is-open", visible);
        if (overlay) overlay.classList.toggle("is-visible", visible);
        button.setAttribute("aria-expanded", String(Boolean(visible)));
      } else if (action === "close-menu") closeMenu();
      else if (action === "signout") {
        state.token = null; state.profile = null; state.pageData = null;
        if (isDemo()) { state.demoAuthenticated = false; state.page = "dashboard"; render(); notify("Anda telah keluar dari sesi demo."); }
        else { state.page = "dashboard"; loginScreen("Anda telah keluar dari sesi SIBEDA."); }
      } else if (action === "refresh" || action === "retry") {
        if (isDemo() && !usesBackend()) { render(); notify("Data pratinjau diperbarui."); } else loadPageData(state.page);
      } else if (action === "notifications") {
        if (isDemo() && !usesBackend()) openDialog("Notifikasi", '<p>Periode pengisian KRS semester ganjil dibuka mulai 18 Agustus.</p><p>3 nilai telah dipublikasikan pada semester sebelumnya.</p>', '<button class="button" type="button" data-action="close-dialog">Tutup</button>');
        else navigate("announcements");
      } else if (action === "profile") {
        const profile = currentProfile();
        detailDialog({ Nama: profile.name, Email: profile.email || "—", Peran: roleName(state.role), Unit: profile.program || "—" }, "Profil pengguna");
      } else if (action === "close-dialog") closeDialog();
      else if (action === "backdrop" && event.target === button) closeDialog();
      else if (action === "month-prev" || action === "month-next") notify("Kalender demo menampilkan semester berjalan.");
      else if (action === "add-academic") {
        if (isDemo() && !usesBackend()) {
          formDialog("Tambah data akademik", [
            { name: "code", label: "Kode", placeholder: "Contoh: IF310" }, { name: "name", label: "Nama" },
            { name: "type", label: "Jenis data", options: ["Mata Kuliah", "Mahasiswa", "Dosen", "Program Studi", "Semester"] },
            { name: "program", label: "Program studi / unit" }, { name: "sks", label: "SKS (jika mata kuliah)", type: "number", required: false }
          ], "Simpan", "academic.save");
        } else {
          try {
            const entity = apiAcademicEntity();
            if (entity === "ProgramStudi") {
              formDialog("Tambah program studi", [
                { name: "kode_prodi", label: "Kode program studi" },
                { name: "nama_prodi", label: "Nama program studi" },
                { name: "fakultas", label: "Fakultas", required: false }
              ], "Simpan program studi", "academic.save");
              return;
            }
            if (entity === "Semester") {
              formDialog("Tambah semester", [
                { name: "tahun_akademik", label: "Tahun akademik", placeholder: "2025/2026" },
                { name: "periode", label: "Periode", options: ["Ganjil", "Genap"] },
                { name: "tanggal_mulai", label: "Tanggal mulai", type: "date", required: false },
                { name: "tanggal_selesai", label: "Tanggal selesai", type: "date", required: false },
                { name: "krs_mulai", label: "Mulai pengisian KRS", type: "date", required: false },
                { name: "krs_selesai", label: "Akhir pengisian KRS", type: "date", required: false },
                { name: "status", label: "Status semester", options: [
                  { value: "nonaktif", label: "Belum aktif" },
                  { value: "aktif", label: "Aktif" }
                ] }
              ], "Simpan semester", "academic.save");
              return;
            }
            if (entity === "AturanAkademik") {
              const semesters = responseItems(await api("academic.list", { entity: "Semester", pageSize: 100 }));
              const semesterOptions = [{ value: "", label: "Aturan umum (semua semester)" }].concat(
                referenceOptions(semesters, "semester_id", (item) => item.tahun_akademik + " · " + item.periode)
              );
              formDialog("Tambah aturan akademik", [
                { name: "jenis_aturan", label: "Jenis aturan", options: [
                  { value: "batas_sks", label: "Batas SKS" },
                  { value: "nilai_min", label: "Nilai minimum" },
                  { value: "nilai_maks", label: "Nilai maksimum" }
                ] },
                { name: "nilai_aturan", label: "Nilai aturan", type: "number" },
                { name: "semester_id", label: "Lingkup semester", options: semesterOptions, required: false, full: true },
                { name: "berlaku_mulai", label: "Berlaku mulai", type: "date", required: false }
              ], "Simpan aturan", "academic.save");
              return;
            }
            const programs = responseItems(await api("academic.list", { entity: "ProgramStudi", pageSize: 100 }));
            const programOptions = referenceOptions(programs, "prodi_id", (program) =>
              (program.kode_prodi ? program.kode_prodi + " · " : "") + program.nama_prodi);
            if (!programOptions.length) {
              notify("Belum ada program studi aktif yang dapat dipilih. Tambahkan program studi terlebih dahulu.", "error");
              return;
            }
            if (entity === "Mahasiswa") {
              formDialog("Tambah data mahasiswa", [
                { name: "nim", label: "NIM" },
                { name: "nama", label: "Nama lengkap" },
                { name: "email_kampus", label: "Email kampus", type: "email", full: true },
                { name: "prodi_id", label: "Program studi", options: programOptions, full: true },
                { name: "angkatan", label: "Tahun angkatan", type: "number" }
              ], "Simpan data mahasiswa", "academic.save");
            } else if (entity === "Dosen") {
              formDialog("Tambah data dosen", [
                { name: "nidn", label: "NIDN" },
                { name: "nama", label: "Nama lengkap" },
                { name: "email_kampus", label: "Email kampus", type: "email" },
                { name: "prodi_id", label: "Program studi", options: programOptions, full: true }
              ], "Simpan data dosen", "academic.save");
            } else {
              formDialog("Tambah mata kuliah", [
                { name: "kode_mk", label: "Kode mata kuliah" },
                { name: "nama_mk", label: "Nama mata kuliah" },
                { name: "sks", label: "SKS", type: "number" },
                { name: "prodi_id", label: "Program studi", options: programOptions },
                { name: "semester_rekomendasi", label: "Semester rekomendasi", type: "number" }
              ], "Simpan mata kuliah", "academic.save");
            }
          } catch (error) {
            notify(error.message, "error");
          }
        }
      }
      else if (action === "add-class") {
        if (isDemo() && !usesBackend()) {
          formDialog("Buat kelas kuliah", [
            { name: "code", label: "Kode kelas", placeholder: "IF310-A" }, { name: "name", label: "Mata kuliah" },
            { name: "lecturer", label: "Dosen pengampu" }, { name: "day", label: "Hari", options: ["Senin", "Selasa", "Rabu", "Kamis", "Jumat"] },
            { name: "time", label: "Jam kuliah", placeholder: "08.00–09.40" }, { name: "room", label: "Ruang" },
            { name: "sks", label: "SKS", type: "number" }, { name: "capacity", label: "Kapasitas", type: "number" }
          ], "Simpan kelas", "classes.save");
          return;
        }
        try {
          const results = await Promise.all([
            api("academic.list", { entity: "MataKuliah", pageSize: 100 }),
            api("academic.list", { entity: "Semester", pageSize: 100 }),
            api("academic.list", { entity: "Dosen", pageSize: 100 })
          ]);
          const courses = referenceOptions(responseItems(results[0]), "mk_id", (item) => item.kode_mk + " · " + item.nama_mk);
          const semesters = referenceOptions(responseItems(results[1]), "semester_id", (item) => item.tahun_akademik + " · " + item.periode);
          const lecturers = referenceOptions(responseItems(results[2]), "dosen_id", (item) => item.nama + (item.nidn ? " · NIDN " + item.nidn : ""));
          if (!courses.length || !semesters.length || !lecturers.length) {
            notify("Kelas membutuhkan mata kuliah, semester, dan dosen aktif. Lengkapi data tersebut terlebih dahulu.", "error");
            return;
          }
          formDialog("Buat kelas kuliah", [
            { name: "mk_id", label: "Mata kuliah", options: courses, full: true },
            { name: "semester_id", label: "Semester", options: semesters },
            { name: "dosen_id", label: "Dosen pengampu", options: lecturers },
            { name: "kode_kelas", label: "Kode kelas" },
            { name: "kapasitas", label: "Kapasitas", type: "number" },
            { name: "hari", label: "Hari", options: ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"] },
            { name: "jam_mulai", label: "Jam mulai", type: "time" },
            { name: "jam_selesai", label: "Jam selesai", type: "time" },
            { name: "ruang", label: "Ruang" }
          ], "Simpan kelas", "classes.save");
        } catch (error) {
          notify(error.message, "error");
        }
      }
      else if (action === "add-announcement") formDialog("Buat pengumuman", isDemo() && !usesBackend() ? [
        { name: "title", label: "Judul", full: true }, { name: "category", label: "Kategori", options: ["Akademik", "Informasi", "Layanan"] },
        { name: "target", label: "Target peran", options: ["Semua", "Mahasiswa", "Dosen", "Staf Akademik"] },
        { name: "body", label: "Isi pengumuman", multiline: true, full: true }
      ] : [
        { name: "judul", label: "Judul", full: true }, { name: "isi", label: "Isi pengumuman", multiline: true, full: true },
        { name: "target_peran", label: "Target peran", options: [
          { value: "all", label: "Seluruh sivitas" }, { value: "student", label: "Mahasiswa" },
          { value: "lecturer", label: "Dosen" }, { value: "academic_staff", label: "Staf akademik" },
          { value: "system_admin", label: "Admin sistem" }, { value: "leadership", label: "Pimpinan" }
        ] },
        { name: "mulai_tayang", label: "Mulai tayang", type: "datetime-local" },
        { name: "akhir_tayang", label: "Akhir tayang (opsional)", type: "datetime-local", required: false },
        { name: "status", label: "Status", options: [{ value: "draf", label: "Draf" }, { value: "terbit", label: "Terbit" }, { value: "nonaktif", label: "Nonaktif" }] }
      ], "Simpan draf", "announcements.save");
      else if (action === "add-krs") {
        if (usesBackend()) {
          notify("Pilih kelas dari daftar API terlebih dahulu untuk mengajukan KRS.", "error");
          return;
        }
        const available = demo.classes.filter((item) => !state.krs.some((krs) => krs.code === item.code));
        if (!available.length) { notify("Semua kelas pratinjau sudah ditambahkan ke KRS."); return; }
        openDialog("Tambah mata kuliah", '<p>Pilih kelas yang ingin dimasukkan ke rencana studi.</p><div class="settings-list">' +
          available.map((item, index) => '<label class="setting-row"><span><strong>' + esc(item.name) + " · " + esc(item.code) + "</strong><span>" + esc(item.day + " · " + item.time + " · " + item.sks + " SKS") +
          '</span></span><input type="checkbox" class="krs-check" value="' + index + '" aria-label="Pilih ' + esc(item.name) + '"></label>').join("") + "</div>",
          '<button class="button" type="button" data-action="close-dialog">Batal</button><button class="button primary" type="button" data-action="confirm-add-krs">Tambahkan pilihan</button>');
      } else if (action === "confirm-add-krs") {
        const checked = Array.from(document.querySelectorAll(".dialog .krs-check:checked")).map((input) => Number(input.value));
        const available = demo.classes.filter((item) => !state.krs.some((krs) => krs.code === item.code));
        checked.forEach((index) => {
          const item = available[index];
          if (item) state.krs.push({ id: "KRS-" + Date.now() + "-" + index, code: item.code, name: item.name, lecturer: item.lecturer, day: item.day, time: item.time, sks: item.sks, status: "Draf" });
        });
        closeDialog(); render(); notify(checked.length + " mata kuliah ditambahkan ke draf KRS demo.");
      } else if (action === "submit-krs") {
        if (usesBackend()) {
          if (!state.selectedClasses.length) {
            notify("Pilih sedikitnya satu kelas dari daftar API sebelum mengajukan KRS.", "error");
            return;
          }
          if (!state.selectedSemesterId) {
            notify("Data kelas terpilih tidak memuat semester_id. Pengajuan tidak dikirim.", "error");
            return;
          }
          openDialog("Ajukan KRS?", "<p>Anda memilih " + state.selectedClasses.length +
            " kelas untuk semester " + esc(state.selectedSemesterId) + ".</p><p>Backend akan memvalidasi periode, batas SKS, jadwal, dan kapasitas sebelum menyimpan pengajuan.</p>",
            '<button class="button" type="button" data-action="close-dialog">Periksa lagi</button><button class="button primary" type="button" data-action="confirm-submit-krs">Kirim pengajuan</button>');
          return;
        }
        openDialog("Ajukan KRS?", "<p>Periksa kembali pilihan mata kuliah dan jadwal Anda sebelum mengirim pengajuan.</p><p><strong>" + state.krs.length + " mata kuliah · " +
          state.krs.reduce((sum, item) => sum + Number(item.sks || 0), 0) + " SKS</strong></p><p>Dalam mode produksi, backend akan memvalidasi periode, batas SKS, jadwal, dan kapasitas kelas.</p>",
          '<button class="button" type="button" data-action="close-dialog">Periksa lagi</button><button class="button primary" type="button" data-action="confirm-submit-krs">Ajukan KRS</button>');
      } else if (action === "confirm-submit-krs") {
        if (!usesBackend()) {
          await performAction("krs.submit", { semester: "2025-GEN", kelasIds: state.krs.map((item) => item.id) });
        } else {
          await performAction("krs.submit", {
            semester_id: state.selectedSemesterId,
            kelas_ids: state.selectedClasses.slice()
          });
        }
      } else if (action === "krs-detail") {
        const index = Number(button.dataset.index); detailDialog(state.krs[index], "Detail pengajuan KRS");
      } else if (action === "grade-edit") {
        const index = Number(button.dataset.index);
        formDialog("Input nilai mahasiswa", [{ name: "score", label: "Nilai angka (0–100)", type: "number" }], "Simpan draf", "grades.save");
        const form = document.getElementById("action-form");
        if (form) { form.dataset.index = String(index); form.dataset.record = JSON.stringify(demo.grades[index]); }
      } else if (action === "grade-production") {
        formDialog("Input nilai", isDemo() && !usesBackend() ? [
          { name: "kelasId", label: "ID kelas" },
          { name: "recordId", label: "ID peserta / KRS" },
          { name: "nilaiAngka", label: "Nilai angka (0–100)", type: "number" }
        ] : [
          { name: "krs_id", label: "ID KRS peserta" },
          { name: "nilai_angka", label: "Nilai angka (0–100)", type: "number" }
        ], "Simpan draf nilai", "grades.save");
      } else if (action === "publish-grades") {
        openDialog("Publikasikan nilai", isDemo() && !usesBackend() ?
          "<p>Nilai hanya dapat dipublikasikan setelah ditinjau dan divalidasi oleh peran yang berwenang.</p><p>Dalam demo, tindakan ini tidak mengubah data nilai.</p>" :
          "<p>Nilai akan dikirim ke backend untuk divalidasi dan dipublikasikan sesuai kewenangan akun Anda.</p>",
          '<button class="button" type="button" data-action="close-dialog">Batal</button><button class="button primary" type="button" data-action="confirm-publish">Lanjutkan</button>');
      } else if (action === "confirm-publish") {
        if (isDemo() && !usesBackend()) { closeDialog(); notify("Publikasi tidak dijalankan dalam mode demo.", "error"); }
        else if (!state.selectedGradeIds.length) {
          notify("Pilih setidaknya satu nilai berdasarkan nilai_id.", "error");
        } else performAction("grades.publish", { nilai_ids: state.selectedGradeIds.slice() });
      } else if (action === "export-report") {
        if (isDemo() && !usesBackend()) {
          downloadCsv("sibeda-laporan-akademik-demo.csv", [["Semester", "Mahasiswa Aktif"], ["2023/2024 Genap", 2100], ["2024/2025 Ganjil", 2250], ["2024/2025 Genap", 2350], ["2025/2026 Ganjil", 2480]]);
          notify("Laporan demo diunduh. Isinya hanya data fiktif.");
        } else {
          const rows = reportExportRows(state.pageData);
          if (!rows.length) {
            notify("Tidak ada data laporan dari API yang dapat diekspor.", "error");
            return;
          }
          try {
            downloadCsv("sibeda-laporan-akademik.csv", rows);
            notify("CSV dibuat dari data laporan API yang sudah dimuat.");
          } catch (error) {
            notify("Gagal membuat berkas CSV: " + error.message, "error");
          }
        }
      } else if (action === "print-khs") {
        if (isDemo() && !usesBackend()) {
          downloadCsv("sibeda-khs-demo.csv", [["Kode", "Mata Kuliah", "SKS", "Nilai Angka", "Nilai Huruf", "Semester"]].concat(
            demo.grades.filter((item) => item.status === "Dipublikasikan").map((item) => [item.code, item.name, item.sks, item.score, item.letter, item.semester])
          ));
          notify("Ringkasan KHS demo diunduh. Isinya hanya data fiktif.");
        } else notify("Unduhan resmi memerlukan ekspor dari backend kampus.", "error");
      } else if (action === "detail") {
        const id = button.dataset.id;
        const item = !usesBackend() && (demo.academic.find((row) => row.code === id) || demo.classes.find((row) => row.id === id || row.code === id) || demo.grades.find((row) => row.code === id));
        detailDialog(item || { Kode: id, Informasi: "Data demo fiktif" }, "Rincian data");
      } else if (action === "user-detail") {
        const user = demo.users[Number(button.dataset.index)];
        if (user && state.role === "system_admin") {
          openDialog("Kelola akses pengguna", "<p><strong>" + esc(user.name) + "</strong><br>" + esc(user.email) + "</p><p>Perubahan peran harus diproses backend dan tercatat pada audit log.</p>",
            '<button class="button" type="button" data-action="close-dialog">Tutup</button><button class="button primary" type="button" data-action="close-dialog">Selesai</button>');
        } else detailDialog(user, "Detail pengguna");
      } else if (action === "add-user") {
        if (isDemo() && !usesBackend()) notify("Pengelolaan pengguna nyata hanya tersedia di backend produksi.", "error");
        else {
          try {
            const results = await Promise.all([
              api("academic.list", { entity: "Mahasiswa", pageSize: 100 }),
              api("academic.list", { entity: "Dosen", pageSize: 100 }),
              api("academic.list", { entity: "ProgramStudi", pageSize: 100 })
            ]);
            const students = responseItems(results[0]).filter((item) => item.status === "aktif" && item.email_kampus);
            const lecturers = responseItems(results[1]).filter((item) => item.status === "aktif" && item.email_kampus);
            const programs = responseItems(results[2]).filter((item) => item.status === "aktif");
            const relationOptions = {
              student: students.map((item) => ({ value: item.mahasiswa_id, label: item.nama + " · " + item.nim, email: item.email_kampus })),
              lecturer: lecturers.map((item) => ({ value: item.dosen_id, label: item.nama + (item.nidn ? " · " + item.nidn : ""), email: item.email_kampus || "" })),
              academic_staff: programs.map((item) => ({ value: item.prodi_id, label: item.nama_prodi + " · Lingkup staf" })),
              leadership: programs.map((item) => ({ value: item.prodi_id, label: item.nama_prodi + " · Lingkup pimpinan" })),
              system_admin: [{ value: "", label: "Tidak memerlukan data terkait" }]
            };
            const userFields = [
              { name: "nama", label: "Nama lengkap" },
              { name: "email", label: "Email kampus", type: "email" },
              { name: "role", label: "Peran", options: Object.keys(roles).map((value) => ({ value: value, label: roles[value] })) },
              { name: "entitas_id", label: "Data terkait", options: [{ value: "", label: "Pilih data terkait" }], full: true }
            ];
            formDialog("Tambah pengguna", userFields, "Simpan pengguna", "admin.users.setRole");
            const roleField = document.getElementById("form-role");
            const entityField = document.getElementById("form-entitas_id");
            const nameField = document.getElementById("form-nama");
            const emailField = document.getElementById("form-email");
            const setEntityOptions = () => {
              const role = roleField.value;
              const options = relationOptions[role] || [];
              entityField.innerHTML = options.map((option) => '<option value="' + esc(option.value) + '">' + esc(option.label) + "</option>").join("");
              entityField.required = role !== "system_admin";
              entityField.disabled = !options.length;
              entityField.insertAdjacentHTML("afterbegin", '<option value="">Pilih data terkait</option>');
              entityField.value = "";
            };
            roleField.addEventListener("change", setEntityOptions);
            entityField.addEventListener("change", () => {
              const role = roleField.value;
              const selected = (relationOptions[role] || []).find((option) => option.value === entityField.value);
              if (!selected) return;
              if (role === "student" || role === "lecturer") {
                nameField.value = selected.label.split(" · ")[0];
                if (selected.email) emailField.value = selected.email;
              }
            });
            setEntityOptions();
          } catch (error) {
            notify(error.message, "error");
          }
        }
      } else if (action === "student-status") {
        const status = button.dataset.status === "aktif" ? "nonaktif" : "aktif";
        const confirmation = status === "nonaktif" ?
          "Mahasiswa dan akun masuk terkait akan dinonaktifkan. Lanjutkan?" :
          "Mahasiswa dan akun masuk terkait akan diaktifkan kembali. Lanjutkan?";
        if (window.confirm(confirmation)) await performAction("admin.students.setStatus", { mahasiswa_id: button.dataset.id, status: status });
      } else if (action === "user-status") {
        const status = button.dataset.status === "aktif" ? "nonaktif" : "aktif";
        if (button.dataset.role === "student") {
          const studentStatus = { email: button.dataset.email, status: status };
          if (button.dataset.entity) studentStatus.mahasiswa_id = button.dataset.entity;
          await performAction("admin.students.setStatus", studentStatus);
        } else {
          await performAction("admin.users.setRole", { user_id: button.dataset.id, status: status });
        }
      } else if (action === "toggle") {
        const current = button.getAttribute("aria-checked") === "true";
        button.setAttribute("aria-checked", String(!current));
        if (!isDemo() || usesBackend()) {
          button.setAttribute("aria-checked", String(current));
          notify("Pengaturan tidak disimpan. Coba lagi setelah layanan tersedia.", "error");
        } else notify("Preferensi demo diperbarui sementara.");
      }
    });

    document.addEventListener("change", async (event) => {
      const target = event.target;
      if (target.id === "demo-role" && isDemo()) {
        if (usesBackend()) {
          const previousRole = state.role;
          target.disabled = true;
          try {
            const session = await api("demo.role.switch", { role: target.value });
            if (!session || !session.sessionToken || !session.profile || !roles[session.profile.role]) {
              throw new Error("Backend tidak dapat mengganti peran sesi demo.");
            }
            state.token = session.sessionToken;
            state.role = session.profile.role;
            state.profile = profileFromApi(session.profile);
            state.page = "dashboard";
            state.filters = { query: "", status: "Semua", announcement: "Semua", type: "Semua jenis data", day: "Semua hari", semester: "2025/2026 Ganjil" };
            state.selectedClasses = [];
            state.selectedGradeIds = [];
            state.selectedSemesterId = "";
            await loadPageData(state.page);
          } catch (error) {
            state.role = previousRole;
            render();
            notify(error.message, "error");
          }
        } else {
          state.role = target.value;
          state.profile = demoProfileForRole(state.role);
          state.page = visiblePages()[0] || "dashboard";
          state.filters = { query: "", status: "Semua", announcement: "Semua", type: "Semua jenis data", day: "Semua hari", semester: "2025/2026 Ganjil" };
          render();
        }
      } else if (target.matches("[data-select-class]")) {
        const id = target.dataset.selectClass;
        const semesterId = target.dataset.semesterId || "";
        if (target.checked && state.selectedSemesterId && semesterId && state.selectedSemesterId !== semesterId) {
          target.checked = false;
          notify("Pilih kelas dari semester yang sama.", "error");
          return;
        }
        if (target.checked) {
          if (!state.selectedClasses.includes(id)) state.selectedClasses.push(id);
          if (semesterId) state.selectedSemesterId = semesterId;
        } else {
          state.selectedClasses = state.selectedClasses.filter((selectedId) => selectedId !== id);
          if (!state.selectedClasses.length) state.selectedSemesterId = "";
        }
        render();
      } else if (target.matches("[data-select-grade]")) {
        const id = target.dataset.selectGrade;
        if (!id) {
          target.checked = false;
          notify("Catatan ini tidak memiliki nilai_id sehingga tidak dapat dipublikasikan.", "error");
          return;
        }
        if (target.checked && !state.selectedGradeIds.includes(id)) state.selectedGradeIds.push(id);
        else if (!target.checked) state.selectedGradeIds = state.selectedGradeIds.filter((selectedId) => selectedId !== id);
        render();
      } else if (target.matches('[data-filter="status"]')) {
        state.filters.status = target.value;
        if (isDemo() && !usesBackend()) render();
        else loadPageData(state.page);
      } else if (target.matches('[data-filter="type"], [data-filter="day"], [data-filter="semester"]')) {
        state.filters[target.dataset.filter] = target.value;
        if (isDemo() && !usesBackend()) render();
        else loadPageData(state.page);
      } else if (target.matches('[role="switch"]')) {
        const current = target.getAttribute("aria-checked") === "true";
        target.setAttribute("aria-checked", String(!current));
      }
    });

    document.addEventListener("input", (event) => {
      const target = event.target;
      if (target.matches('[data-filter="query"]')) {
        const selectionStart = target.selectionStart;
        state.filters.query = target.value;
        const position = target.closest("#main-content") ? document.getElementById("main-content").scrollTop : 0;
        render();
        const newInput = document.querySelector('[data-filter="query"]');
        if (newInput) { newInput.focus(); try { newInput.setSelectionRange(selectionStart, selectionStart); } catch (error) {} }
        const main = document.getElementById("main-content");
        if (main) main.scrollTop = position;
        if (usesBackend() && ["academic", "classes", "announcements", "settings"].includes(state.page)) {
          window.clearTimeout(searchTimer);
          const searchPage = state.page;
          searchTimer = window.setTimeout(() => {
            if (state.page === searchPage) loadPageData(searchPage);
          }, 350);
        }
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.target.id !== "global-search" || event.key !== "Enter") return;
      const value = event.target.value.trim().toLowerCase();
      if (!value) return;
      const page = pages.find((item) => item[1].toLowerCase().includes(value));
      if (page && visiblePages().includes(page[0])) {
        navigate(page[0]);
        return;
      }
      if (["announcements", "academic", "classes", "grades", "settings"].includes(state.page)) {
        state.filters.query = value;
        render();
        const searchField = document.querySelector('[data-filter="query"]');
        if (searchField) searchField.focus();
      } else notify("Menu tidak ditemukan. Coba kata kunci seperti KRS, kelas, nilai, atau pengumuman.");
    });

    document.addEventListener("submit", async (event) => {
      const demoLoginForm = event.target.closest("#demo-login-form");
      if (demoLoginForm) {
        event.preventDefault();
        if (!demoLoginForm.reportValidity()) return;
        const credentials = new FormData(demoLoginForm);
        const username = String(credentials.get("username") || "").trim();
        const password = String(credentials.get("password") || "");
        const submit = demoLoginForm.querySelector(".demo-login-submit");
        submit.disabled = true;
        const previous = demoLoginForm.querySelector(".demo-login-error");
        if (previous) previous.remove();
        try {
          const session = await api("demo.login", {
            username: username,
            password: password,
            role: roles[config.demoRole] ? config.demoRole : "system_admin"
          });
          if (!session || !session.sessionToken || !session.profile || !roles[session.profile.role]) {
            throw new Error("Backend mengirimkan sesi demo yang tidak valid.");
          }
          state.token = session.sessionToken;
          state.demoAuthenticated = true;
          state.role = session.profile.role;
          state.profile = profileFromApi(session.profile);
          state.page = "dashboard";
          await loadPageData(state.page);
          announce("Berhasil masuk ke demo SIBEDA sebagai " + roleName(state.role) + ".");
        } catch (error) {
          const banner = document.createElement("div");
          banner.className = "error-banner demo-login-error";
          banner.setAttribute("role", "alert");
          banner.textContent = error.message;
          demoLoginForm.insertBefore(banner, submit);
          demoLoginForm.querySelector("#demo-password").value = "";
          demoLoginForm.querySelector("#demo-password").focus();
          submit.disabled = false;
        }
        return;
      }
      const form = event.target.closest("#action-form");
      if (!form) return;
      event.preventDefault();
      if (!form.reportValidity()) return;
      const data = Object.fromEntries(new FormData(form).entries());
      if (form.dataset.index !== undefined) data.index = Number(form.dataset.index);
      if (form.dataset.formAction === "grades.save") {
        const score = Number(data.score !== undefined ? data.score : data.nilaiAngka !== undefined ? data.nilaiAngka : data.nilai_angka);
        if (!Number.isFinite(score) || score < 0 || score > 100) {
          const field = form.querySelector('[name="score"], [name="nilaiAngka"], [name="nilai_angka"]');
          field.setCustomValidity("Nilai harus berada di antara 0 sampai 100.");
          field.reportValidity(); field.addEventListener("input", () => field.setCustomValidity(""), { once: true });
          return;
        }
        if (data.score !== undefined) {
          data.kelasId = "KLS-DEMO";
          data.record = form.dataset.record || "";
        } else if (data.nilaiAngka !== undefined) {
          data.nilaiAngka = score;
        } else {
          data.record = { krs_id: data.krs_id, nilai_angka: score };
          delete data.krs_id;
          delete data.nilai_angka;
        }
      }
      if (form.dataset.formAction === "academic.save" && usesBackend()) {
        await performAction(form.dataset.formAction, { entity: apiAcademicEntity(), record: data });
        return;
      }
      if (form.dataset.formAction === "classes.save" && usesBackend()) {
        const record = {
          mk_id: data.mk_id,
          semester_id: data.semester_id,
          dosen_id: data.dosen_id,
          kode_kelas: data.kode_kelas,
          kapasitas: data.kapasitas
        };
        const schedule = [{
          hari: data.hari,
          jam_mulai: data.jam_mulai,
          jam_selesai: data.jam_selesai,
          ruang: data.ruang
        }];
        await performAction(form.dataset.formAction, { record: record, schedule: schedule });
        return;
      }
      if (form.dataset.formAction === "announcements.save" && usesBackend()) {
        await performAction(form.dataset.formAction, { record: data });
        return;
      }
      if (form.dataset.formAction === "announcements.save" && !usesBackend()) {
        data.targetPeran = data.target;
        delete data.target;
      }
      await performAction(form.dataset.formAction, data);
    });
  }

  function registerPwa() {
    if ("serviceWorker" in navigator && location.protocol !== "file:") {
      window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js").catch(() => {
          notify("PWA offline tidak tersedia pada sesi ini. Aplikasi tetap dapat digunakan saat daring.", "error");
        });
      });
    }
    window.addEventListener("beforeinstallprompt", (event) => {
      event.preventDefault();
      installPrompt = event;
      if (!document.querySelector('[data-action="install"]')) {
        const button = document.createElement("button");
        button.className = "button small";
        button.dataset.action = "install";
        button.textContent = "Pasang aplikasi";
        const topbar = document.querySelector(".topbar");
        if (topbar) topbar.appendChild(button);
      }
    });
    window.addEventListener("appinstalled", () => {
      installPrompt = null;
      const button = document.querySelector('[data-action="install"]');
      if (button) button.remove();
      notify("SIBEDA berhasil dipasang pada perangkat ini.");
    });
  }

  document.addEventListener("click", async (event) => {
    const button = event.target.closest('[data-action="install"]');
    if (!button || !installPrompt) return;
    installPrompt.prompt();
    const choice = await installPrompt.userChoice;
    if (choice.outcome === "accepted") button.remove();
    installPrompt = null;
  });

  function init() {
    if (!isConfigured()) {
      setupScreen();
      return;
    }
    if (isDemo()) {
      state.role = roles[config.demoRole] ? config.demoRole : "academic_staff";
      const hashPage = window.location.hash.slice(1);
      if (visiblePages().includes(hashPage)) state.page = hashPage;
      render();
      attachHandlers();
    } else {
      loginScreen();
      attachHandlers();
    }
    registerPwa();
  }

  init();
}());
