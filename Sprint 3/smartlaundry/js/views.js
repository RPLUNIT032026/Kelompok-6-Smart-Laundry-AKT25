/* ==========================================================
   Wash Wash Laundry - Tampilan (HTML string per halaman)
   ========================================================== */
'use strict';

const IMG = 'assets/img/';

/* ---------- Ikon ---------- */
function icon(name, size = 18) {
  const s = size;
  const w = p => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
  const I = {
    dashboard: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/>',
    plus: '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
    clock: '<circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/>',
    list: '<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>',
    washer: '<rect x="4" y="2" width="16" height="20" rx="2.5"/><circle cx="12" cy="13" r="4.5"/><line x1="7" y1="6" x2="9" y2="6"/><circle cx="16" cy="6" r="0.8" fill="currentColor"/>',
    check: '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',
    inbox: '<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
    wallet: '<rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/>',
    sliders: '<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>',
    trend: '<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>',
    user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    help: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>',
    receipt: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
    archive: '<polyline points="21 8 21 21 3 21 3 8"/><rect x="1" y="3" width="22" height="5"/><line x1="10" y1="12" x2="14" y2="12"/>',
    menu: '<line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/>',
    x: '<line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/>',
    tick: '<polyline points="5 12.5 10 17.5 19 7.5"/>',
    eye: '<path d="M1 12s4-7.5 11-7.5S23 12 23 12s-4 7.5-11 7.5S1 12 1 12z"/><circle cx="12" cy="12" r="3"/>',
    eyeoff: '<path d="M17.94 17.94A10.9 10.9 0 0 1 12 19.5C5 19.5 1 12 1 12a18.5 18.5 0 0 1 5.06-5.94"/><path d="M9.9 4.74A10.5 10.5 0 0 1 12 4.5C19 4.5 23 12 23 12a18.6 18.6 0 0 1-2.16 3.19"/><path d="M14.12 14.12A3 3 0 1 1 9.88 9.88"/><line x1="1" y1="1" x2="23" y2="23"/>',
    key: '<circle cx="8" cy="15" r="4.5"/><line x1="11.2" y1="11.8" x2="21" y2="2"/><line x1="17" y1="6" x2="20" y2="9"/>',
    droplet: '<path d="M12 2.5S5 10 5 15a7 7 0 0 0 14 0c0-5-7-12.5-7-12.5z"/>',
    shirt: '<path d="M8 3L3 6.5l2.5 4L8 9.5V21h8V9.5l2.5 1 2.5-4L16 3a4 4 0 0 1-8 0z"/>',
    store: '<path d="M3 9l1.5-5h15L21 9"/><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/><path d="M5 12v8h14v-8"/>',
    shield: '<path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z"/>',
    spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>'
  };
  return w(I[name] || '');
}

/* ---------- Gambar mesin cuci (SVG animasi) ----------
   running = true  -> tabung berputar, air bergelombang, gelembung naik,
                      badan mesin bergetar, lampu menyala.
   running = false -> mesin diam (standby). */
let _washerSeq = 0;
/* Tahap siklus per layanan (persen waktu). Tahap ikut jenis layanan dan diperbarui tiap detik. */
const WW_PHASES = {
  reguler: [['soak', 0, 12], ['wash', 12, 50], ['rinse', 50, 68], ['spin', 68, 78], ['drying', 78, 100]],
  ekspres: [['wash', 0, 50], ['rinse', 50, 68], ['spin', 68, 78], ['drying', 78, 100]],
  cuci_basah: [['soak', 0, 25], ['wash', 25, 68], ['rinse', 68, 88], ['spin', 88, 100]]
};
const WW_LABEL = { soak: 'Merendam pakaian', wash: 'Mencuci dengan deterjen', rinse: 'Membilas busa', spin: 'Memeras pakaian', drying: 'Tahap pengeringan' };
const WW_SHORT = { soak: 'Rendam', wash: 'Cuci', rinse: 'Bilas', spin: 'Peras', drying: 'Kering' };
function wwList(kat) { return WW_PHASES[kat] || WW_PHASES.reguler; }
function wwPct(end, totalSec, now) { return Math.min(99.9, Math.max(0, (1 - (end - now) / (totalSec * 1000)) * 100)); }
function wwPhaseAt(kat, pct, force) {
  if (force === 'drying') return 'drying';
  const list = wwList(kat);
  for (const [n, , e] of list) if (pct < e) return n;
  return list[list.length - 1][0];
}
function wwScene(m, o, s) {
  if (!m || m.status !== 'running' || !m.end_time) return null;
  return { id: 'wws-' + m.id, end: m.end_time, total: ((s && s.durasi_menit) || 45) * 60, kat: s && s.kategori, force: o && o.status_order === 'pengeringan' ? 'drying' : '' };
}
function wwChips(kat, phase, id) {
  const names = wwList(kat).map(x => x[0]), at = names.indexOf(phase);
  return `<div class="ww-chips" data-ww-chips="${id}">${names.map((n, i) => `<span data-p="${n}" class="ww-chip ${i < at ? 'done' : i === at ? 'active' : ''}">${WW_SHORT[n]}</span>`).join('')}</div>`;
}

function washerArt(running, width = 64, scene = null) {
  const id = 'wm' + (++_washerSeq);
  const h = Math.round(width * 1.2);
  const phase = running && scene ? wwPhaseAt(scene.kat, wwPct(scene.end, scene.total, Date.now()), scene.force) : '';
  const sceneAttr = phase ? ` id="${scene.id}" data-ww-scene="1" data-end="${scene.end}" data-total="${scene.total}" data-kat="${scene.kat || 'reguler'}" data-force="${scene.force || ''}" data-phase="${phase}"` : '';
  return `<svg class="ww-washer ${running ? 'running' : 'idle'}"${sceneAttr} width="${width}" height="${h}" viewBox="0 0 100 120" role="img" aria-label="${running ? 'Mesin cuci berjalan' + (phase ? ': ' + WW_LABEL[phase] : '') : 'Mesin cuci standby'}">
    <defs><clipPath id="${id}"><circle cx="50" cy="72" r="25"/></clipPath></defs>
    <ellipse cx="50" cy="116" rx="36" ry="3.2" fill="#0F172A" opacity=".08"/>
    <g class="ww-drain"><ellipse class="ww-puddle" cx="50" cy="118" rx="22" ry="2.4" fill="#6395F8" opacity=".25"/>
      <circle class="d1" cx="38" cy="108" r="1.8" fill="#6395F8"/><circle class="d2" cx="50" cy="108" r="2.2" fill="#6395F8"/><circle class="d3" cx="62" cy="108" r="1.6" fill="#6395F8"/></g>
    <g class="ww-body">
      <rect x="9" y="5" width="82" height="108" rx="13" fill="#fff" stroke="#4B7EE8" stroke-width="3"/>
      <path d="M9 18a13 13 0 0 1 13-13h56a13 13 0 0 1 13 13v13H9z" fill="#EEF4FF"/>
      <line x1="9" y1="31" x2="91" y2="31" stroke="#4B7EE8" stroke-width="2.4"/>
      <rect x="17" y="13" width="26" height="10" rx="3" fill="#fff" stroke="#6395F8" stroke-width="2"/>
      <g class="ww-display"><line x1="21" y1="18" x2="${running ? 39 : 28}" y2="18" stroke="#6395F8" stroke-width="2.6" stroke-linecap="round"/></g>
      <circle class="ww-led" cx="61" cy="18" r="3.2" fill="${running ? '#10B981' : '#CBD5E1'}"/>
      <circle cx="75" cy="18" r="5.2" fill="#fff" stroke="#6395F8" stroke-width="2"/>
      <line class="ww-knob" x1="75" y1="18" x2="75" y2="14.2" stroke="#4B7EE8" stroke-width="2" stroke-linecap="round"/>
      <circle cx="50" cy="72" r="33" fill="#D6E4FF" stroke="#4B7EE8" stroke-width="3"/>
      <circle cx="50" cy="72" r="27.5" fill="${running ? '#EAF2FF' : '#F5F9FF'}" stroke="#93B4F5" stroke-width="2"/>
      <g clip-path="url(#${id})">
        <g class="ww-drum">
          <path d="M40 66q4-6 9-2l4-5 6 4-3 7q-6 3-12 1z" fill="#6395F8"/>
          <rect x="54" y="74" width="14" height="10" rx="3" fill="#FCD34D" transform="rotate(25 61 79)"/>
          <circle cx="42" cy="82" r="6.5" fill="#F9A8D4"/>
          <path d="M47 76h9l1 8h-11z" fill="#fff" stroke="#93B4F5" stroke-width="1.4"/>
        </g>
        <g class="ww-level"><g class="ww-water"><g class="ww-wave">
          <path d="M-50 ${running ? 68 : 86} q12.5 -6 25 0 t25 0 t25 0 t25 0 t25 0 t25 0 V110 H-50z" fill="#6395F8" opacity="${running ? '.42' : '.22'}"/>
        </g></g>
        <g class="ww-foam"><circle cx="30" cy="66" r="3.4"/><circle cx="36" cy="63" r="4.4"/><circle cx="43" cy="65" r="3.2"/><circle cx="50" cy="62" r="4.8"/><circle cx="57" cy="65" r="3.4"/><circle cx="64" cy="63" r="4.2"/><circle cx="71" cy="66" r="3"/><circle cx="40" cy="60" r="2.6"/><circle cx="56" cy="59" r="2.8"/></g></g>
        <g class="ww-bubbles">
          <circle class="b1" cx="40" cy="92" r="2.6" fill="#fff" stroke="#6395F8" stroke-width="1.2"/>
          <circle class="b2" cx="52" cy="94" r="3.4" fill="#fff" stroke="#6395F8" stroke-width="1.2"/>
          <circle class="b3" cx="62" cy="91" r="2.2" fill="#fff" stroke="#6395F8" stroke-width="1.2"/>
          <circle class="b4" cx="47" cy="93" r="1.8" fill="#fff" stroke="#6395F8" stroke-width="1.2"/>
        </g>
        <g class="ww-soap"><path class="s1" d="M44 48q3 5 0 9q-3-4 0-9z" fill="#A5C2FB"/><path class="s2" d="M52 48q3 5 0 9q-3-4 0-9z" fill="#A5C2FB"/><path class="s3" d="M59 48q3 5 0 9q-3-4 0-9z" fill="#A5C2FB"/></g>
        <g class="ww-drip"><circle class="t1" cx="42" cy="50" r="1.7" fill="#6395F8"/><circle class="t2" cx="50" cy="50" r="2" fill="#6395F8"/><circle class="t3" cx="58" cy="50" r="1.6" fill="#6395F8"/></g>
        <circle class="ww-warm" cx="50" cy="72" r="27" fill="#FCD34D"/>
        <g class="ww-heat" fill="none" stroke="#F59E0B" stroke-width="2" stroke-linecap="round"><path class="h1" d="M38 92q-4-6 0-12t0-12"/><path class="h2" d="M50 94q-4-6 0-12t0-12"/><path class="h3" d="M62 92q-4-6 0-12t0-12"/></g>
        <g class="ww-speed" fill="none" stroke="#93B4F5" stroke-width="2.2" stroke-linecap="round"><path d="M27 72a23 23 0 0 1 23-23"/><path d="M73 72a23 23 0 0 1-23 23"/><path d="M33 90a23 23 0 0 1-6-14"/><path d="M67 54a23 23 0 0 1 6 14"/></g>
      </g>
      <path d="M33 62a20 20 0 0 1 12-11" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" opacity=".85"/>
    </g>
  </svg>`;
}

/* ---------- Komponen kecil ---------- */
const ROLE_LABEL = { pengguna: 'Pelanggan', petugas: 'Petugas', owner: 'Owner' };
const ROLE_HOME = { pengguna: '/customer/dashboard', petugas: '/staff/dashboard', owner: '/owner/dashboard' };

function statusBadge(st, long) {
  const m = {
    menunggu: ['badge-amber', long ? 'Menunggu Mesin' : 'Menunggu'],
    dicuci: ['badge-blue', long ? 'Proses Cuci' : 'Dicuci'],
    pengeringan: ['badge-blue', 'Pengeringan'],
    selesai: ['badge-green', long ? 'Siap Diambil' : 'Selesai'],
    diambil: ['badge-gray', long ? 'Sudah Diambil' : 'Diambil']
  }[st] || ['badge-gray', st];
  return `<span class="badge ${m[0]}">${m[1]}</span>`;
}
function custStatusBadge(st) {
  const m = {
    menunggu: ['badge-amber', 'Menunggu Antrean'], dicuci: ['badge-blue', 'Sedang Dicuci'],
    pengeringan: ['badge-blue', 'Pengeringan'], selesai: ['badge-green', 'Selesai'], diambil: ['badge-gray', 'Sudah Diambil']
  }[st];
  return `<span class="badge ${m[0]}">${m[1]}</span>`;
}
function payBadge(o) {
  if (o.status_bayar === 'lunas') return `<span class="badge badge-green">Lunas (${o.metode_bayar.toUpperCase()})</span>`;
  return `<span class="badge badge-amber">${o.metode_bayar === 'qris' ? 'Menunggu QRIS' : 'Bayar di Tempat'}</span>`;
}
function stepper(st) {
  const idx = { menunggu: 1, dicuci: 2, pengeringan: 3, selesai: 4, diambil: 4 }[st] || 1;
  const cls = n => (idx > n ? 'done' : idx === n ? 'active' : '');
  const dot = (n, done) => done ? icon('tick', 16) : n;
  return `<div class="stepper">
    <div class="step-item ${cls(1)}"><div class="step-dot">${dot(1, idx > 1)}</div><div class="step-label">Menunggu Antrean</div></div>
    <div class="step-item ${cls(2)}"><div class="step-dot">${dot(2, idx > 2)}</div><div class="step-label">Proses Cuci</div></div>
    <div class="step-item ${cls(3)}"><div class="step-dot">${dot(3, idx > 3)}</div><div class="step-label">Pengeringan</div></div>
    <div class="step-item ${idx === 4 ? 'done active' : ''}"><div class="step-dot">${dot(4, idx === 4)}</div><div class="step-label">${st === 'diambil' ? 'Sudah Diambil' : 'Siap Diambil'}</div></div>
  </div>`;
}
function kpi(label, value, sub, ic, tone) {
  return `<div class="kpi-card"><div><div class="kpi-label">${label}</div><div class="kpi-value">${value}</div><div class="kpi-sub">${sub}</div></div><div class="kpi-icon icon-${tone}">${icon(ic, 19)}</div></div>`;
}
function emptyState(title, text, btn) {
  return `<div class="empty-state"><img src="${IMG}logo-icon.png" alt="Wash Wash" class="empty-logo-img"><h4>${title}</h4><p>${text}</p>${btn || ''}</div>`;
}
function pills(base, key, cur, items) {
  return `<div class="filter-pills">${items.map(([v, l]) => `<a href="#${base}?${key}=${v}" class="filter-pill ${cur === v ? 'active' : ''}">${l}</a>`).join('')}</div>`;
}
function joinOrders(list) {
  return list.map(o => ({ o, s: svcOf(o.service_id) || {}, u: usrOf(o.user_id) || {}, m: macOf(o.machine_id) || null }));
}

/* ---------- Layout aplikasi ---------- */
const MENUS = {
  pengguna: [['/customer/dashboard', 'dashboard', 'Dashboard'], ['#buat', 'plus', 'Buat Pesanan'], ['/customer/lacak', 'clock', 'Pantau / Lacak Status']],
  petugas: [['/staff/dashboard', 'dashboard', 'Dashboard'], ['/staff/antrean', 'list', 'Lihat Antrean'], ['/staff/mesin', 'washer', 'Monitoring Mesin Digital Twin']],
  owner: [['/owner/dashboard', 'dashboard', 'Dashboard'], ['/owner/mesin', 'washer', 'Monitoring Mesin'], ['/owner/laporan', 'wallet', 'Lihat Laporan'], ['/owner/layanan', 'sliders', 'Kelola Layanan'], ['/owner/kinerja', 'trend', 'Pantau Kinerja']]
};
const HELP_TEXT = { pengguna: 'Hubungi admin jika ada kendala cucian.', petugas: 'Panduan operasional mesin Digital Twin.', owner: 'Pusat dukungan pemilik outlet.' };

function sidebar(user, path) {
  const items = MENUS[user.role].map(([href, ic, label]) => {
    if (href === '#buat') return `<li class="nav-item"><button type="button" onclick="openModal('modalBuatPesanan')">${icon(ic, 17)} ${label}</button></li>`;
    return `<li class="nav-item ${path === href ? 'active' : ''}"><a href="#${href}">${icon(ic, 17)} ${label}</a></li>`;
  }).join('');
  return `<aside class="sidebar" id="appSidebar"><div>
    <div class="sidebar-brand"><img src="${IMG}logo-icon.png" alt="Logo" class="sidebar-logo-img"><div class="brand-text-wrap"><strong>WASH WASH</strong><span>LAUNDRY</span></div></div>
    <ul class="nav-menu">${items}</ul></div>
    <div class="sidebar-bottom">
      <div class="help-card"><h6>Butuh bantuan?</h6><p>${HELP_TEXT[user.role]}</p><button type="button" class="btn btn-soft btn-sm btn-block" onclick="openModal('modalBantuan')">Hubungi kami</button></div>
      <a href="#/logout" class="logout-link">${icon('logout', 17)} Logout</a>
    </div></aside>`;
}

function avatarMarkup(u, sizeClass = '') {
  const ini = esc((u.nama || 'U').charAt(0).toUpperCase());
  return u.foto_profil
    ? `<img src="${u.foto_profil}" alt="Foto profil ${esc(u.nama)}" class="avatar-photo ${sizeClass}">`
    : `<div class="avatar-circle ${sizeClass}">${ini}</div>`;
}

function profileChip(u) {
  const ini = esc((u.nama || 'U').charAt(0).toUpperCase());
  const rl = ROLE_LABEL[u.role];
  return `<div class="profile-dropdown-wrap" id="profileDropdownWrap">
    <button type="button" class="user-chip" onclick="toggleProfileMenu(event)" id="profileTriggerBtn">
      ${avatarMarkup(u)}
      <div class="user-chip-info"><strong>Halo, ${esc(u.nama)}</strong><span>${rl}</span></div>
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#64748B" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="margin-left:2px;"><polyline points="6 9 12 15 18 9"></polyline></svg>
    </button>
    <div class="profile-menu" id="profileDropdownMenu">
      <div class="profile-menu-header">${avatarMarkup(u, "lg")}
        <div style="min-width:0;"><div class="pm-name">${esc(u.nama)}</div><div class="pm-email">${esc(u.email)}</div><span class="badge badge-blue" style="margin-top:4px; font-size:10.5px;">${rl}</span></div></div>
      <div class="profile-menu-divider"></div>
      <button type="button" class="profile-menu-item" onclick="closeProfileMenu(); openModal('modalProfil');"><span class="pm-icon">${icon('user', 16)}</span><div><strong>Profil</strong><small>Lihat & edit data akun Anda</small></div></button>
      <button type="button" class="profile-menu-item" onclick="closeProfileMenu(); openModal('modalPengaturanAkun');"><span class="pm-icon">${icon('sliders', 16)}</span><div><strong>Pengaturan</strong><small>Ganti kata sandi & notifikasi</small></div></button>
      <button type="button" class="profile-menu-item" onclick="closeProfileMenu(); openModal('modalBantuan');"><span class="pm-icon">${icon('help', 16)}</span><div><strong>Bantuan</strong><small>Panduan alur & kontak admin</small></div></button>
      <div class="profile-menu-divider"></div>
      <a href="#/logout" class="profile-menu-item danger"><span class="pm-icon">${icon('logout', 16)}</span><div><strong>Keluar</strong><small>Logout dari akun</small></div></a>
    </div></div>`;
}

function profileModals(u) {
  const ini = esc((u.nama || 'U').charAt(0).toUpperCase());
  const chk = v => (v ? 'checked' : '');
  return `
  <div class="modal-backdrop" id="modalProfil"><div class="modal-card">
    <div class="modal-header"><div><h3 class="card-title">Profil Akun</h3><p class="card-subtitle">Terdaftar sejak ${fmtDate(u.created_at)} &bull; Peran: <strong>${ROLE_LABEL[u.role]}</strong></p></div>
      <button type="button" class="modal-close" onclick="closeModal('modalProfil')">${icon('x', 15)}</button></div>
    <div class="profile-banner-card">${avatarMarkup(u, "xl")}<div><h4 style="font-size:16px; font-weight:800; color:var(--text-dark);">${esc(u.nama)}</h4><p style="font-size:12.5px; color:var(--text-muted);">${esc(u.email)}</p></div></div>
    <form onsubmit="A.saveProfile(event)">
      <div class="form-group"><label class="form-label">Foto Profil</label><input type="file" id="profilePhotoInput" name="foto_profil" class="form-control" accept="image/png,image/jpeg,image/webp" onchange="A.previewProfilePhoto(event)"><small class="form-hint">JPG, PNG, atau WebP. Maksimal 600 KB.</small><div id="profilePhotoPreview" class="profile-photo-preview">${u.foto_profil ? `<img src="${u.foto_profil}" alt="Pratinjau foto profil">` : ''}</div></div>
      <div class="form-group"><label class="form-label">Nama Lengkap</label><input type="text" name="nama" class="form-control" value="${esc(u.nama)}" required></div>
      <div class="form-group"><label class="form-label">Email</label><input type="email" name="email" class="form-control" value="${esc(u.email)}" required></div>
      <div class="form-group"><label class="form-label">Nomor WhatsApp / HP</label><input type="text" name="no_hp" class="form-control" placeholder="0812xxxxxxxx" value="${esc(u.no_hp || '')}"></div>
      <div class="form-group"><label class="form-label">Alamat</label><textarea name="alamat" class="form-control" rows="2" placeholder="Masukkan alamat lengkap Anda...">${esc(u.alamat || '')}</textarea></div>
      <div class="form-group"><label class="form-label">Catatan Pribadi (Opsional)</label><input type="text" name="catatan_profil" class="form-control" placeholder="Contoh: Pewangi lembut / Shift pagi" value="${esc(u.catatan_profil || '')}"></div>
      <div style="display:grid; grid-template-columns:1fr 1.5fr; gap:10px; margin-top:18px;"><button type="button" class="btn btn-outline" onclick="closeModal('modalProfil')">Batal</button><button type="submit" class="btn btn-primary">Simpan Profil</button></div>
    </form></div></div>

  <div class="modal-backdrop" id="modalPengaturanAkun"><div class="modal-card">
    <div class="modal-header"><div><h3 class="card-title">Pengaturan</h3><p class="card-subtitle">Kelola preferensi notifikasi dan kata sandi akun</p></div>
      <button type="button" class="modal-close" onclick="closeModal('modalPengaturanAkun')">${icon('x', 15)}</button></div>
    <div class="role-selector-pills two-cols" style="margin-bottom:18px;"><button type="button" class="role-pill active" id="tabBtnPref" onclick="switchSettingsTab('pref')">Preferensi</button><button type="button" class="role-pill" id="tabBtnSec" onclick="switchSettingsTab('sec')">Ubah Kata Sandi</button></div>
    <div id="settingsPanelPref"><form onsubmit="A.saveSettings(event)">
      ${u.role === 'pengguna' ? `
      <div class="settings-role-note">Pengaturan pelanggan</div>
      <div class="setting-switch-row"><div><strong>Notifikasi status pesanan</strong><p>Pengingat saat cucian berubah status</p></div><input type="checkbox" name="notif_wa" class="toggle-checkbox" ${chk(u.notif_wa)}></div>
      <div class="setting-switch-row"><div><strong>Bukti transaksi melalui email</strong><p>Preferensi menerima ringkasan pembayaran</p></div><input type="checkbox" name="notif_email" class="toggle-checkbox" ${chk(u.notif_email)}></div>
      ` : u.role === 'petugas' ? `
      <div class="settings-role-note">Pengaturan operasional petugas</div>
      <div class="setting-switch-row"><div><strong>Pembaruan antrean otomatis</strong><p>Segarkan antrean dan status operasional</p></div><input type="checkbox" name="auto_refresh" class="toggle-checkbox" ${chk(u.auto_refresh)}></div>
      <div class="setting-switch-row"><div><strong>Pengingat tugas operasional</strong><p>Tampilkan pengingat perubahan status pesanan</p></div><input type="checkbox" name="notif_wa" class="toggle-checkbox" ${chk(u.notif_wa)}></div>
      ` : `
      <div class="settings-role-note">Pengaturan owner</div>
      <div class="setting-switch-row"><div><strong>Pembaruan dashboard otomatis</strong><p>Segarkan ringkasan dan monitoring Digital Twin</p></div><input type="checkbox" name="auto_refresh" class="toggle-checkbox" ${chk(u.auto_refresh)}></div>
      <div class="setting-switch-row"><div><strong>Ringkasan laporan</strong><p>Aktifkan preferensi ringkasan transaksi</p></div><input type="checkbox" name="notif_email" class="toggle-checkbox" ${chk(u.notif_email)}></div>
      `}
      <div style="display:grid; grid-template-columns:1fr 1.5fr; gap:10px; margin-top:18px;"><button type="button" class="btn btn-outline" onclick="closeModal('modalPengaturanAkun')">Tutup</button><button type="submit" class="btn btn-primary">Simpan Pengaturan</button></div>
    </form></div>
    <div id="settingsPanelSec" style="display:none;"><form onsubmit="A.changePw(event)">
      <div class="form-group"><label class="form-label">Kata Sandi Lama</label><div class="input-wrap"><input type="password" id="oldPassInput" name="old_password" class="form-control" placeholder="Masukkan kata sandi saat ini" required><button type="button" class="toggle-pass-btn" onclick="togglePassword('oldPassInput', this)" aria-label="Lihat kata sandi">${icon('eye', 17)}</button></div></div>
      <div class="form-group"><label class="form-label">Kata Sandi Baru (Min. 6 karakter)</label><div class="input-wrap"><input type="password" id="newPassModalInput" name="new_password" class="form-control" placeholder="Buat kata sandi baru" required><button type="button" class="toggle-pass-btn" onclick="togglePassword('newPassModalInput', this)" aria-label="Lihat kata sandi">${icon('eye', 17)}</button></div></div>
      <div class="form-group"><label class="form-label">Konfirmasi Kata Sandi Baru</label><input type="password" name="confirm_password" class="form-control" placeholder="Ketik ulang kata sandi baru" required></div>
      <div style="display:grid; grid-template-columns:1fr 1.5fr; gap:10px; margin-top:18px;"><button type="button" class="btn btn-outline" onclick="closeModal('modalPengaturanAkun')">Batal</button><button type="submit" class="btn btn-primary">Perbarui Kata Sandi</button></div>
    </form></div></div></div>`;
}

function infoModals() {
  return `
  <div class="modal-backdrop" id="modalPrivasi"><div class="modal-card">
    <div class="modal-header"><div><h3 class="card-title">Kebijakan Privasi</h3><p class="card-subtitle">Wash Wash Laundry - Smart Laundry Digital Twin</p></div><button type="button" class="modal-close" onclick="closeModal('modalPrivasi')">${icon('x', 15)}</button></div>
    <div style="font-size:13.5px; color:#475569; display:flex; flex-direction:column; gap:10px;">
      <p><strong>1. Data yang Kami Kumpulkan:</strong> Kami menyimpan nama lengkap, alamat email, nomor WhatsApp/HP, alamat, dan riwayat transaksi laundry Anda untuk kebutuhan pemrosesan pesanan serta pelacakan status mesin cuci.</p>
      <p><strong>2. Keamanan Akun:</strong> Kata sandi Anda tidak disimpan apa adanya, melainkan diubah menjadi hash SHA-256 sehingga tidak dapat dibaca langsung.</p>
      <p><strong>3. Penyimpanan Data:</strong> Pada versi web ini, seluruh data disimpan di browser perangkat yang digunakan (localStorage) dan tidak dikirim ke server mana pun.</p>
      <p><strong>4. Penggunaan Data:</strong> Data pesanan digunakan secara real-time pada sistem Digital Twin untuk mengalokasikan kapasitas mesin cuci dan menghitung laporan pendapatan operasional.</p>
    </div>
    <div style="margin-top:18px; text-align:right;"><button type="button" class="btn btn-primary btn-sm" onclick="closeModal('modalPrivasi')">Saya Mengerti</button></div></div></div>

  <div class="modal-backdrop" id="modalSyarat"><div class="modal-card">
    <div class="modal-header"><div><h3 class="card-title">Syarat & Ketentuan Layanan</h3><p class="card-subtitle">Aturan Penggunaan Sistem & Layanan Cuci</p></div><button type="button" class="modal-close" onclick="closeModal('modalSyarat')">${icon('x', 15)}</button></div>
    <div style="font-size:13.5px; color:#475569; display:flex; flex-direction:column; gap:10px;">
      <p><strong>1. Pemesanan & Pembayaran:</strong> Pelanggan dapat memilih pembayaran QRIS (berlaku 15 menit per invoice) atau Bayar di Tempat saat serah terima di outlet.</p>
      <p><strong>2. Estimasi Berat:</strong> Berat yang dimasukkan saat pemesanan online akan diverifikasi kembali oleh petugas saat cucian diterima di outlet.</p>
      <p><strong>3. Barang Berharga:</strong> Harap periksa saku pakaian sebelum diserahkan. Wash Wash Laundry tidak bertanggung jawab atas benda yang tertinggal di dalam saku.</p>
    </div>
    <div style="margin-top:18px; text-align:right;"><button type="button" class="btn btn-primary btn-sm" onclick="closeModal('modalSyarat')">Tutup</button></div></div></div>

  <div class="modal-backdrop" id="modalBantuan"><div class="modal-card">
    <div class="modal-header"><div><h3 class="card-title">Pusat Bantuan Wash Wash Laundry</h3><p class="card-subtitle">Panduan Penggunaan & Kontak Outlet</p></div><button type="button" class="modal-close" onclick="closeModal('modalBantuan')">${icon('x', 15)}</button></div>
    <div style="font-size:13.5px; color:#475569; display:flex; flex-direction:column; gap:12px;">
      <div class="alert alert-info" style="margin-bottom:0;"><strong>Alur Sistem (Mulai dari Nol):</strong><br>
        1. Klik <b>Daftar sekarang</b> untuk membuat akun dan pilih peran (<b>Pelanggan</b>, <b>Petugas</b>, atau <b>Owner</b>).<br>
        2. Masuk menggunakan Email & Kata Sandi—sistem otomatis mengarahkan ke dashboard sesuai peran Anda.<br>
        3. Pelanggan membuat pesanan & menyelesaikan pembayaran QRIS/Tunai, Petugas menjalankan mesin cuci Digital Twin, dan Owner memantau laporan pendapatan.</div>
      <p><strong>Jam Operasional Outlet:</strong> Senin - Minggu, 07.00 - 21.00 WIB</p>
      <p><strong>WhatsApp Admin:</strong> 0812-0000-8899</p>
      <p><strong>Email Dukungan:</strong> bantuan@washwashlaundry.id</p>
    </div>
    <div style="margin-top:18px; text-align:right;"><button type="button" class="btn btn-primary btn-sm" onclick="closeModal('modalBantuan')">Selesai</button></div></div></div>`;
}

function buatPesananModal(u) {
  const services = db.services.filter(s => s.is_active);
  const idle = db.machines.filter(m => m.status === 'idle');
  const first = services[0] || { id: 1, harga_per_kg: 7000 };
  return `<div class="modal-backdrop" id="modalBuatPesanan"><div class="modal-card">
    <div class="modal-header"><div><h3 class="card-title">Buat Pesanan Baru</h3><p class="card-subtitle">Smart Laundry Digital Twin System</p></div><button type="button" class="modal-close" onclick="closeModal('modalBuatPesanan')">${icon('x', 15)}</button></div>
    <form onsubmit="A.createOrder(event)">
      <div class="form-group"><label class="form-label">Pilih Jenis Layanan Mesin</label>
        ${services.map((s, i) => `<div class="service-option-card ${i === 0 ? 'selected' : ''}" data-id="${s.id}" data-price="${s.harga_per_kg}" onclick="A.selectService(this)">
          <div><strong style="font-size:13.5px;">${esc(s.nama_layanan)}</strong><div style="font-size:11.5px; color:#64748B;">Estimasi: ${esc(s.estimasi_teks)}</div></div>
          <strong style="color:var(--primary-dark); font-size:13.5px;">${rp(s.harga_per_kg)}/kg</strong></div>`).join('')}
      </div>
      <div class="form-group"><label class="form-label">Perkiraan Berat Cucian (Kg)</label>
        <div class="weight-stepper"><button type="button" class="weight-btn" onclick="A.changeWeight(-1)">-</button><strong id="weightDisplay" style="font-size:16px;">1 kg</strong><button type="button" class="weight-btn" onclick="A.changeWeight(1)">+</button></div></div>
      <div class="form-group"><label class="form-label">Pilih Unit Mesin Tersedia</label>
        <select name="machine_id" class="form-control"><option value="">Otomatis oleh Petugas (Rekomendasi)</option>
          ${idle.map(m => `<option value="${m.id}">${esc(m.nama_mesin)} - Kapasitas ${m.kapasitas_kg} kg (Siap Pakai)</option>`).join('')}</select></div>
      <div class="form-group"><label class="form-label">Catatan Tambahan (Opsional)</label><input type="text" name="catatan" class="form-control" placeholder="Contoh: Pisahkan baju putih..." value="${esc(u.catatan_profil || '')}"></div>
      <div class="form-group"><label class="form-label">Metode Pembayaran</label>
        <div class="pay-grid">
          <div class="pay-option selected" onclick="A.selectPayment('qris', this)"><span>Simulasi QRIS (Invoice 15 Menit)</span><span class="radio-dot"></span></div>
          <div class="pay-option" onclick="A.selectPayment('tunai', this)"><span>Bayar di Tempat (Kasir Outlet)</span><span class="radio-dot"></span></div></div></div>
      <div class="total-box"><div><div style="font-size:12px; color:#92400E; font-weight:600;">Total Estimasi Biaya</div><div style="font-size:11px; color:#B45309;" id="payNoteText">Akan menampilkan kode QRIS & batas waktu bayar</div></div>
        <div style="font-size:20px; font-weight:800; color:#92400E;" id="totalPriceDisplay">${rp(first.harga_per_kg)}</div></div>
      <div style="display:grid; grid-template-columns: 1fr 2fr; gap:10px;"><button type="button" class="btn btn-outline" onclick="closeModal('modalBuatPesanan')">Batal</button><button type="submit" class="btn btn-primary">Kirim Pesanan</button></div>
    </form></div></div>`;
}

function appLayout(user, path, title, body, opts = {}) {
  const flash = A.takeFlash();
  const alerts = (flash.msg ? `<div class="alert alert-success">${esc(flash.msg)}</div>` : '') + (flash.err ? `<div class="alert alert-danger">${esc(flash.err)}</div>` : '');
  return `<div class="sidebar-overlay" id="sidebarOverlay" onclick="toggleSidebar()"></div>
  <div class="app-layout">${sidebar(user, path)}
    <div class="main-area">
      <header class="topbar"><div class="topbar-left"><button type="button" class="mobile-menu-btn" onclick="toggleSidebar()" aria-label="Menu">${icon('menu', 20)}</button>
        <div class="page-heading"><h1>${title}</h1><p>${tanggalIndo(Date.now())}</p></div></div>
        <div class="topbar-right">${opts.sync ? `<div class="sync-badge"><span class="dot-live"></span> ${opts.sync}</div>` : ''}${profileChip(user)}</div></header>
      <div class="content-container">${alerts}${body}</div>
    </div></div>
  ${profileModals(user)}${infoModals()}${user.role === 'pengguna' ? buatPesananModal(user) : ''}${opts.modals || ''}`;
}

/* ---------- Halaman Auth ---------- */
function authLeft() {
  return `<div class="auth-left"><div class="brand-top-tag">smart laundry digital twin</div>
    <div><div class="brand-kicker">WASH WASH<br>LAUNDRY</div><h1 class="auth-hero-title">Cucian beres.<br>tinggal santai.</h1>
      <p class="auth-hero-desc">Selamat datang di wash wash laundry!<br>Pesan layanan dan pantau cucian lewat satu akun.<br>Biar urusan baju kotor nggak memenuhi harimu.</p>
      <div class="auth-features"><div class="auth-feat-item"><h4>Pesan lebih praktis</h4><p>Pilih layanan laundry sesuai kebutuhanmu.</p></div>
        <div class="auth-feat-item"><h4>Riwayat tetap rapi</h4><p>Lihat kembali pesanan tanpa perlu cari di chat.</p></div></div></div>
    <div class="mascot-showcase"><img src="${IMG}logo-washwash.png" alt="Wash Wash Laundry Logo" class="mascot-img-asli"></div>
    <div class="auth-left-footer"><h5>Masuk dulu, sisanya lebih mudah.</h5><p>Pesanan dan riwayat laundry kamu, dalam satu akun.</p></div></div>`;
}
function authShell(inner) {
  const flash = A.takeFlash();
  return `<div class="auth-wrapper">${authLeft()}<div class="auth-right">
    <div class="auth-top-help">Butuh bantuan? <a href="javascript:void(0)" onclick="openModal('modalBantuan')"><strong>Hubungi kami</strong></a></div>
    <div class="auth-form-box">${inner(flash)}</div>
    <div class="auth-bottom-links"><div class="links"><button type="button" onclick="openModal('modalPrivasi')">Kebijakan Privasi</button><button type="button" onclick="openModal('modalSyarat')">Syarat & Ketentuan</button><button type="button" onclick="openModal('modalBantuan')">Bantuan</button></div>
      <div>&copy; ${new Date().getFullYear()} Smart Laundry. Semua hak dilindungi.</div></div></div></div>${infoModals()}`;
}
function passField(id, name, label, ph) {
  return `<div class="form-group"><label class="form-label">${label}</label><div class="input-wrap"><input type="password" id="${id}" name="${name}" class="form-control" placeholder="${ph}" required><button type="button" class="toggle-pass-btn" onclick="togglePassword('${id}', this)" aria-label="Lihat kata sandi">${icon('eye', 17)}</button></div></div>`;
}

function viewLogin() {
  return authShell(f => `<h2>Selamat datang kembali</h2><p class="subtitle">Masuk menggunakan email dan kata sandi akun Anda.</p>
    <div id="authAlert">${f.msg ? `<div class="alert alert-success">${esc(f.msg)}</div>` : ''}${f.err ? `<div class="alert alert-danger">${esc(f.err)}</div>` : ''}</div>
    <form onsubmit="A.login(event)">
      <div class="form-group"><label class="form-label" for="email">Email</label><input type="email" id="email" name="email" class="form-control" placeholder="nama@email.com" required></div>
      ${passField('password', 'password', 'Kata sandi', 'Masukkan kata sandi')}
      <div class="form-row-between"><label class="checkbox-label"><input type="checkbox" name="remember"> Ingat saya</label><a href="#/lupa">Lupa kata sandi?</a></div>
      <button type="submit" class="btn btn-primary btn-block">Masuk</button></form>
    <div class="auth-switch-text">Belum punya akun? <a href="#/register"><strong>Daftar sekarang</strong></a></div>
    ${demoBox()}`);
}
function demoBox() {
  const lbl = { pengguna: 'Pelanggan', petugas: 'Petugas', owner: 'Owner' };
  return `<p class="demo-line">Coba akun demo: ${DEMO_ACCOUNTS.map(d => `<a href="javascript:void(0)" onclick="fillDemo('${d.role}')">${lbl[d.role]}</a>`).join(' &middot; ')}</p>`;
}
function viewRegister() {
  return authShell(() => `<h2>Buat akun baru</h2><p class="subtitle">Pilih jenis akun melalui kartu di bawah, lalu lengkapi data pendaftaran.</p><div id="authAlert"></div>
    <form onsubmit="A.register(event)">
      <div class="form-group">
        <label class="form-label">Pilih Jenis Akun</label>
        <input type="hidden" id="role" name="role" value="pengguna">
        <div class="role-choice-grid">
          <button type="button" class="role-choice-card active" data-role="pengguna" aria-pressed="true" onclick="selectRole('pengguna')">
            <span class="role-choice-icon">${icon('user', 22)}</span>
            <strong>Pelanggan</strong>
            <small>Pesan & pantau cucian</small>
          </button>
          <button type="button" class="role-choice-card" data-role="petugas" aria-pressed="false" onclick="selectRole('petugas')">
            <span class="role-choice-icon">${icon('washer', 22)}</span>
            <strong>Petugas</strong>
            <small>Kelola antrean & mesin</small>
          </button>
          <button type="button" class="role-choice-card" data-role="owner" aria-pressed="false" onclick="selectRole('owner')">
            <span class="role-choice-icon">${icon('wallet', 22)}</span>
            <strong>Owner</strong>
            <small>Laporan & kelola bisnis</small>
          </button>
        </div>
      </div>
      <div class="form-group" id="accessCodeGroup" style="display:none;">
        <label class="form-label" for="kode_akses">Kode Akses</label>
        <input type="password" id="kode_akses" name="kode_akses" class="form-control" placeholder="Masukkan kode akses" autocomplete="off" autocapitalize="off" spellcheck="false">
        <small class="form-hint">Kode diberikan admin laundry. Tidak ditampilkan di halaman ini.</small>
      </div>
      <div class="form-group"><label class="form-label">Nama Lengkap</label><input type="text" name="nama" class="form-control" placeholder="Masukkan nama lengkap" required></div>
      <div class="form-group"><label class="form-label">Email</label><input type="email" name="email" class="form-control" placeholder="nama@email.com" required></div>
      <div class="form-group"><label class="form-label">Nomor WhatsApp / HP</label><input type="text" name="no_hp" class="form-control" placeholder="0812xxxxxxxx"></div>
      ${passField('regPass', 'password', 'Kata Sandi', 'Minimal 6 karakter')}
      <div class="form-group"><label class="form-label">Konfirmasi Kata Sandi</label><input type="password" name="confirm_password" class="form-control" placeholder="Ulangi kata sandi" required></div>
      <button type="submit" class="btn btn-primary btn-block">Daftar Sekarang</button></form>
    <div class="auth-switch-text">Sudah punya akun? <a href="#/login"><strong>Masuk di sini</strong></a></div>`);
}

function selectRole(role) {
  const hidden = document.getElementById('role');
  if (hidden) hidden.value = role;
  document.querySelectorAll('.role-choice-card').forEach(el => {
    const active = el.dataset.role === role; el.classList.toggle('active', active); el.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
  const group = document.getElementById('accessCodeGroup');
  const input = document.getElementById('kode_akses');
  if (!group) return;
  if (role === 'petugas' || role === 'owner') {
    group.style.display = 'block';
    if (input) input.required = true;
  } else {
    group.style.display = 'none';
    if (input) { input.required = false; input.value = ''; }
  }
}

function viewLupa() {
  return authShell(() => `<h2>Lupa kata sandi?</h2><p class="subtitle">Masukkan email terdaftar untuk mengatur ulang kata sandi akunmu.</p><div id="authAlert"></div>
    <form onsubmit="A.resetPw(event)">
      <div class="form-group"><label class="form-label">Email Terdaftar</label><input type="email" name="email" class="form-control" placeholder="nama@email.com" required></div>
      ${passField('newPass', 'new_password', 'Kata Sandi Baru', 'Minimal 6 karakter')}
      <div class="form-group"><label class="form-label">Konfirmasi Kata Sandi Baru</label><input type="password" name="confirm_password" class="form-control" placeholder="Ulangi kata sandi baru" required></div>
      <button type="submit" class="btn btn-primary btn-block">Simpan Kata Sandi Baru</button></form>
    <div class="auth-switch-text">Ingat kata sandi Anda? <a href="#/login"><strong>Kembali ke halaman masuk</strong></a></div>`);
}

/* ---------- Kartu mesin (dipakai petugas & owner) ---------- */
function machineCards(variant) {
  return db.machines.slice().sort((a, b) => a.id - b.id).map(m => {
    const o = m.current_order_id ? ordOf(m.current_order_id) : null;
    const run = m.status === 'running' && m.end_time;
    const s = o ? svcOf(o.service_id) : null;
    const totalSec = ((s && s.durasi_menit) || 45) * 60;
    const u = o ? usrOf(o.user_id) : null;
    const nameBlock = variant === 'staffMesin'
      ? `<div><span class="machine-name">${esc(m.nama_mesin)}</span><div style="font-size:11px; color:var(--text-light);">Kode: ${esc(m.kode_mesin)} &bull; Kapasitas ${m.kapasitas_kg} kg</div></div>`
      : `<span class="machine-name">${esc(m.nama_mesin)}</span>`;
    const idleSub = { staffDash: 'Belum ada siklus aktif', staffMesin: `Standby (${m.total_cycles} siklus selesai)`, owner: `Total ${m.total_cycles} siklus selesai` }[variant];
    const idleInfo = { staffDash: `Kapasitas ${m.kapasitas_kg} kg &bull; Menunggu pesanan`, staffMesin: 'Unit bersih & siap menerima muatan baru', owner: `Kapasitas ${m.kapasitas_kg} kg &bull; Standby` }[variant];
    const finishLbl = variant === 'staffMesin' ? 'Selesaikan Siklus Sekarang' : 'Selesaikan Sekarang';
    const scene = run ? wwScene(m, o, s) : null;
    const ph0 = scene ? wwPhaseAt(scene.kat, wwPct(scene.end, scene.total, Date.now()), scene.force) : '';
    return `<div class="machine-card ${run ? 'running' : 'idle'}">
      <div class="machine-top">${nameBlock}${run ? '<span class="badge badge-blue">Berjalan</span>' : '<span class="badge badge-gray">Siap Pakai</span>'}</div>
      <div class="machine-timer-row"><div class="machine-art-box">${washerArt(!!run, 92, scene)}</div><div>
        ${run ? `<div class="machine-countdown" data-endtime="${m.end_time}" data-totalsec="${totalSec}" data-bar="bar-${m.id}">--:--</div><div class="machine-stage-label" data-ww-label="${scene ? scene.id : ''}">${ph0 ? WW_LABEL[ph0] : ''}</div>`
              : `<div class="machine-countdown" style="color:var(--text-light);">00:00</div><div style="font-size:11px; color:var(--text-light);">${idleSub}</div>`}</div></div>
      <div style="font-size:12px; color:var(--text-muted); margin-bottom:6px;">${run && o ? `<strong>${esc(o.kode_order)}</strong> &bull; ${esc(u ? u.nama : '-')} (${Number(o.berat_kg)} kg)` : idleInfo}</div>
      <div class="progress-track"><div class="progress-fill" id="bar-${m.id}" style="width: ${run ? '35%' : '0%'};"></div></div>
      ${run && variant !== 'owner' ? `<div style="margin-top:10px;"><button type="button" class="btn btn-success btn-sm btn-block" onclick="A.finishMachine(${m.id})">${finishLbl}</button></div>` : ''}
    </div>`;
  }).join('');
}

function logTable(n) {
  const logs = logsDesc(n);
  if (!logs.length) return null;
  return `<div class="table-responsive"><table><thead><tr><th>Waktu</th><th>Aktivitas</th><th>Operator / Sumber</th></tr></thead><tbody>
    ${logs.map(l => `<tr><td>${fmtDT(l.created_at)}</td><td><strong>${esc(l.aktivitas)}</strong></td><td><span class="badge badge-blue">${esc(l.actor_name)}</span></td></tr>`).join('')}</tbody></table></div>`;
}

/* ======================= PELANGGAN ======================= */
function viewCustDashboard(u) {
  const mine = db.orders.filter(o => o.user_id === u.id);
  const aktif = mine.filter(o => o.status_order === 'dicuci' || o.status_order === 'pengeringan').length;
  const tunggu = mine.filter(o => o.status_order === 'menunggu').length;
  const selesai = mine.filter(o => o.status_order === 'selesai' || o.status_order === 'diambil').length;
  const desc = mine.slice().sort((a, b) => b.id - a.id);
  const act = desc.find(o => o.status_order !== 'diambil');
  const hist = joinOrders(desc.slice(0, 5));

  let activeHTML;
  if (!act) {
    activeHTML = emptyState('Belum ada cucian aktif', 'Antrean Anda masih kosong. Klik tombol di bawah untuk mulai membuat pesanan laundry pertama Anda.', `<button type="button" class="btn btn-primary btn-sm" onclick="openModal('modalBuatPesanan')">${icon('plus', 15)} Buat Pesanan Pertama</button>`);
  } else {
    const s = svcOf(act.service_id) || {}, m = macOf(act.machine_id);
    const wScene = m && m.current_order_id === act.id ? wwScene(m, act, s) : null;
    const wRun = !!wScene;
    const wPh = wScene ? wwPhaseAt(wScene.kat, wwPct(wScene.end, wScene.total, Date.now()), wScene.force) : '';
    activeHTML = `<div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; background:#F8FAFC; padding:14px 16px; border-radius:12px;">
      <div style="display:flex; align-items:center; gap:12px;">${m ? `<div class="machine-art-box">${washerArt(wRun, wRun ? 92 : 54, wScene)}</div>` : ''}<div><strong>${esc(act.kode_order)}</strong> &bull; ${esc(s.nama_layanan)} (${Number(act.berat_kg)} kg)
        <div style="font-size:12.5px; color:#64748B; margin-top:2px;">Total: <strong>${rp(act.total_harga)}</strong> &bull; Pembayaran: <span class="badge ${act.status_bayar === 'lunas' ? 'badge-green' : 'badge-amber'}">${act.status_bayar === 'lunas' ? 'Lunas' : 'Belum Lunas'}</span></div>${wPh ? `<div class="machine-stage-label" data-ww-label="${wScene.id}">${WW_LABEL[wPh]}</div>${wwChips(wScene.kat, wPh, wScene.id)}` : ''}</div></div>
      <div style="display:flex; gap:8px; align-items:center;"><a href="#/customer/bayar?order=${encodeURIComponent(act.kode_order)}" class="btn btn-outline btn-sm">${act.status_bayar === 'lunas' ? 'Lihat Detail' : 'Bayar / QRIS'}</a>
        ${m ? `<span class="badge badge-blue">Unit: ${esc(m.nama_mesin)}</span>` : '<span class="badge badge-gray">Menunggu Alokasi Mesin</span>'}</div></div>${stepper(act.status_order)}`;
  }

  const histHTML = !hist.length
    ? `<div class="empty-state" style="padding:24px 16px;"><p style="margin-bottom:0;">Belum ada riwayat pesanan tercatat.</p></div>`
    : `<div class="table-responsive"><table><thead><tr><th>No. Order</th><th>Tanggal</th><th>Layanan & Berat</th><th>Total Harga</th><th>Status</th><th>Aksi</th></tr></thead><tbody>
      ${hist.map(({ o, s }) => `<tr><td><strong>${esc(o.kode_order)}</strong></td><td>${fmtDT(o.created_at)}</td><td>${esc(s.nama_layanan)} • ${Number(o.berat_kg)} kg</td><td><strong>${rp(o.total_harga)}</strong></td><td>${custStatusBadge(o.status_order)}</td>
        <td><a href="#/customer/bayar?order=${encodeURIComponent(o.kode_order)}" class="btn btn-soft btn-sm">Detail</a></td></tr>`).join('')}</tbody></table></div>`;

  return appLayout(u, '/customer/dashboard', 'Dashboard Pelanggan', `
    <div class="hero-banner"><div><h2>Buat Harimu Lebih Santai</h2><p>Buat pesanan, bayar lewat QRIS atau kasir outlet, dan pantau proses cucianmu.</p></div>
      <button type="button" class="btn btn-primary" onclick="openModal('modalBuatPesanan')">${icon('plus', 15)} Buat Pesanan Baru</button></div>
    <div class="kpi-grid">${kpi('Cucian Aktif', aktif, 'pesanan diproses', 'washer', 'blue')}${kpi('Menunggu Antrean', tunggu, 'pesanan menunggu', 'clock', 'amber')}${kpi('Selesai', selesai, 'pesanan siap / diambil', 'check', 'green')}</div>
    <div class="card waiting-room-card"><div class="card-header"><div><h3 class="card-title">Estimasi Ruang Tunggu</h3><p class="card-subtitle">Perkiraan berdasarkan antrean aktif, bukan sensor ruangan</p></div><span class="badge badge-blue">SIMULASI</span></div>
      ${(() => { const waitingNow = db.orders.filter(o => o.status_order === 'menunggu' || o.status_order === 'dicuci' || o.status_order === 'pengeringan').length; const level = waitingNow >= 8 ? ['Padat', 'badge-amber', 'Antrean sedang ramai'] : waitingNow >= 4 ? ['Cukup ramai', 'badge-blue', 'Ada beberapa pesanan berjalan'] : ['Lega', 'badge-green', 'Kondisi antrean relatif ringan']; return `<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;"><div><strong style="font-size:20px;">${level[0]}</strong><p class="card-subtitle" style="margin:4px 0 0;">${level[2]}</p></div><span class="badge ${level[1]}">${waitingNow} pesanan aktif</span></div>`; })()}
    </div>
    <div class="card"><div class="card-header"><div><h3 class="card-title">Pelacakan Pesanan Aktif</h3><p class="card-subtitle">Status real-time terhubung dengan mesin cuci Digital Twin</p></div><a href="#/customer/lacak" class="btn btn-soft btn-sm">Lihat Semua Status</a></div>${activeHTML}</div>
    <div class="card"><div class="card-header"><div><h3 class="card-title">Riwayat Pesanan Terbaru</h3><p class="card-subtitle">5 transaksi terakhir akun Anda</p></div><a href="#/customer/lacak" class="btn btn-outline btn-sm">Riwayat Lengkap</a></div>${histHTML}</div>`);
}

function viewCustLacak(u, q) {
  const filter = q.status || 'semua';
  let list = db.orders.filter(o => o.user_id === u.id);
  if (filter === 'aktif') list = list.filter(o => o.status_order !== 'diambil');
  else if (filter === 'selesai') list = list.filter(o => o.status_order === 'diambil');
  list = joinOrders(list.sort((a, b) => b.id - a.id));
  const body = !list.length
    ? `<div class="card">${emptyState('Belum ada pesanan ditemukan', 'Buat pesanan baru untuk mulai melacak proses pencucian secara real-time.', `<button type="button" class="btn btn-primary btn-sm" onclick="openModal('modalBuatPesanan')">${icon('plus', 15)} Buat Pesanan</button>`)}</div>`
    : list.map(({ o, s, m }) => `<div class="card"><div class="card-header"><div>
        <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;"><h3 class="card-title">${esc(o.kode_order)} &mdash; ${esc(s.nama_layanan)}</h3>
          <span class="badge ${o.status_bayar === 'lunas' ? 'badge-green' : 'badge-amber'}">${o.status_bayar === 'lunas' ? 'Lunas (' + o.metode_bayar.toUpperCase() + ')' : (o.metode_bayar === 'qris' ? 'Menunggu QRIS' : 'Bayar di Tempat')}</span></div>
        <p class="card-subtitle">Dibuat pada ${fmtDT(o.created_at)} &bull; Berat ${Number(o.berat_kg)} kg &bull; Total <strong>${rp(o.total_harga)}</strong></p></div>
        <div style="display:flex; gap:8px; align-items:center;"><a href="#/customer/bayar?order=${encodeURIComponent(o.kode_order)}" class="btn btn-soft btn-sm">${o.status_bayar === 'lunas' ? 'Lihat Detail' : 'Bayar / QRIS'}</a>
          ${m ? `<span class="badge badge-blue">Unit: ${esc(m.nama_mesin)}</span>` : '<span class="badge badge-gray">Menunggu Mesin</span>'}</div></div>
        ${stepper(o.status_order)}
        ${o.catatan ? `<div style="font-size:12.5px; color:var(--text-muted); background:#F8FAFC; padding:10px 14px; border-radius:10px;"><strong>Catatan:</strong> ${esc(o.catatan)}</div>` : ''}</div>`).join('');
  return appLayout(u, '/customer/lacak', 'Pantau / Lacak Status', `
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:20px;">
      ${pills('/customer/lacak', 'status', filter, [['semua', 'Semua Pesanan'], ['aktif', 'Sedang Berjalan'], ['selesai', 'Riwayat Diambil']])}
      <button type="button" class="btn btn-primary btn-sm" onclick="openModal('modalBuatPesanan')">${icon('plus', 15)} Buat Pesanan Baru</button></div>${body}`);
}

function viewCustBayar(u, q) {
  const mine = db.orders.filter(o => o.user_id === u.id).sort((a, b) => b.id - a.id);
  const cur = q.order ? mine.find(o => o.kode_order === q.order) : mine[0];
  let body;
  if (!cur) {
    body = `<div class="card">${emptyState('Belum ada pesanan', 'Buat pesanan laundry terlebih dahulu untuk melihat detail pembayaran dan status.', `<button type="button" class="btn btn-primary btn-sm" onclick="openModal('modalBuatPesanan')">${icon('plus', 15)} Buat Pesanan Baru</button>`)}</div>`;
  } else {
    const s = svcOf(cur.service_id) || {};
    const paid = cur.status_bayar === 'lunas', isQris = cur.metode_bayar === 'qris';
    const expired = !paid && isQris && cur.qris_expires_at && cur.qris_expires_at <= Date.now();
    const row = (l, v) => `<div style="display:flex; justify-content:space-between; margin-bottom:8px;"><span style="color:var(--text-muted); font-size:13px;">${l}</span><strong>${v}</strong></div>`;
    let left;
    if (paid) {
      left = `<div style="background:#F8FAFC; border:1px dashed #CBD5E1; border-radius:14px; padding:18px; margin-bottom:16px;">
        ${row('Pelanggan', esc(u.nama))}${row('Layanan & Berat', `${esc(s.nama_layanan)} (${Number(cur.berat_kg)} kg)`)}${row('Metode Pembayaran', isQris ? 'QRIS (Simulasi)' : 'Tunai di Tempat')}${row('Waktu Pelunasan', fmtDT(cur.paid_at || Date.now()))}
        ${!isQris && cur.uang_diterima != null ? row('Uang Diterima', rp(cur.uang_diterima)) + row('Kembalian', rp(cur.kembalian || 0)) : ''}
        <div style="border-top:1px solid var(--border); margin-top:10px; padding-top:10px; display:flex; justify-content:space-between; align-items:center;"><span style="font-weight:700;">Total Dibayar</span><span style="font-size:20px; font-weight:800; color:var(--green-text);">${rp(cur.total_harga)}</span></div></div>
        <div style="display:flex; gap:10px; flex-wrap:wrap;" class="no-print"><button type="button" class="btn btn-outline btn-sm" onclick="window.print()">Cetak Bukti</button><a href="#/customer/lacak" class="btn btn-primary btn-sm">Pantau Status Cucian</a></div>`;
    } else if (isQris) {
      left = `<div style="text-align:center; background:#F8FAFC; border:1.5px solid var(--primary-border); border-radius:16px; padding:20px; margin-bottom:16px;">
        <div style="font-size:12px; font-weight:800; color:var(--primary-dark); letter-spacing:0.5px; margin-bottom:10px;">SIMULASI QRIS WASH WASH LAUNDRY</div>
        <img src="${qrDataURL(cur.kode_order + '|' + cur.total_harga)}" alt="Kode QRIS Simulasi" style="width:180px; height:180px; object-fit:contain; background:#fff; padding:8px; border-radius:12px; border:1px solid var(--border); margin:0 auto 12px; display:block; image-rendering:pixelated;">
        <div style="font-size:22px; font-weight:800; color:var(--text-dark); margin-bottom:4px;">${rp(cur.total_harga)}</div>
        ${expired ? '<div class="badge badge-red" style="margin-top:6px;">Waktu pembayaran QRIS habis</div>'
                  : `<div style="font-size:12.5px; color:var(--text-muted);">Sisa waktu bayar: <strong id="qrisTimer" data-qris-end="${cur.qris_expires_at}" style="color:var(--primary-dark); font-variant-numeric:tabular-nums;">15:00</strong></div>`}</div>
        ${expired ? `<button type="button" class="btn btn-primary btn-block" onclick="A.renewQris(${cur.id})">Terbitkan Ulang Kode QRIS Simulasi (15 Menit)</button>`
                  : `<button type="button" class="btn btn-success btn-block" onclick="A.confirmQris(${cur.id})">Simulasikan Pembayaran QRIS</button>`}`;
    } else {
      left = `<div style="background:var(--amber-bg); border:1px solid var(--amber-border); border-radius:14px; padding:18px; margin-bottom:16px;">
        <div style="font-size:14px; font-weight:800; color:#92400E; margin-bottom:6px;">Pembayaran Tunai di Outlet</div>
        <p style="font-size:13px; color:#78350F; margin-bottom:12px;">Silakan serahkan cucian Anda ke petugas di kasir outlet dan lakukan pembayaran sebesar <strong>${rp(cur.total_harga)}</strong>. Petugas akan menginput uang diterima, menghitung kembalian, dan menandai status menjadi <strong>Lunas</strong>.</p>
        <div style="font-size:12.5px; color:#92400E;">Layanan: <strong>${esc(s.nama_layanan)}</strong> &bull; Berat: <strong>${Number(cur.berat_kg)} kg</strong></div></div>
        <a href="#/customer/lacak" class="btn btn-primary btn-sm">Lihat Status Antrean</a>`;
    }
    const list = mine.map(inv => {
      const sel = inv.id === cur.id, sv = svcOf(inv.service_id) || {};
      return `<a href="#/customer/bayar?order=${encodeURIComponent(inv.kode_order)}" style="display:flex; justify-content:space-between; align-items:center; padding:12px 14px; border-radius:12px; border:1.5px solid ${sel ? 'var(--primary)' : 'var(--border)'}; background:${sel ? 'var(--primary-soft)' : '#fff'}; color:var(--text-dark);">
        <div><strong>${esc(inv.kode_order)}</strong> &bull; <span style="font-size:12.5px; color:var(--text-muted);">${esc(sv.nama_layanan)}</span><div style="font-size:11.5px; color:var(--text-muted);">${inv.metode_bayar === 'qris' ? 'QRIS' : 'Tunai di Tempat'} &bull; ${rp(inv.total_harga)}</div></div>
        <span class="badge ${inv.status_bayar === 'lunas' ? 'badge-green' : 'badge-amber'}">${inv.status_bayar === 'lunas' ? 'Lunas' : 'Belum Lunas'}</span></a>`;
    }).join('');
    body = `<div class="owner-mid-grid" style="grid-template-columns: 1.15fr 1fr; align-items:start;">
      <div class="card" style="margin-bottom:0;"><div class="card-header"><div><h3 class="card-title">${paid ? 'Detail Pembayaran' : (isQris ? 'Invoice Pembayaran QRIS' : 'Instruksi Bayar di Tempat')}</h3>
        <p class="card-subtitle">Pesanan <strong>${esc(cur.kode_order)}</strong> &bull; Ref: <code>${esc(cur.kode_ref || '-')}</code></p></div><span class="badge ${paid ? 'badge-green' : 'badge-amber'}">${paid ? 'LUNAS' : 'BELUM LUNAS'}</span></div>${left}</div>
      <div class="card no-print" style="margin-bottom:0;"><div class="card-header"><div><h3 class="card-title">Daftar Pesanan</h3><p class="card-subtitle">Pilih pesanan untuk melihat detail pembayaran</p></div></div>
        <div style="display:flex; flex-direction:column; gap:10px;">${list}</div></div></div>`;
  }
  return appLayout(u, '/customer/bayar', 'Detail Pembayaran', body);
}

/* ======================= PETUGAS ======================= */
function orderRowsSorted(list) {
  const rank = { menunggu: 0, dicuci: 1, pengeringan: 2, selesai: 3, diambil: 4 };
  return list.slice().sort((a, b) => rank[a.status_order] - rank[b.status_order] || b.id - a.id);
}
const idleMachines = () => db.machines.filter(m => m.status === 'idle').sort((a, b) => a.id - b.id);

function viewStaffDashboard(u) {
  const todayY = ymdOf(Date.now());
  const masuk = db.orders.filter(o => ymdOf(o.created_at) === todayY).length;
  const antre = db.orders.filter(o => o.status_order === 'menunggu').length;
  const siap = db.orders.filter(o => o.status_order === 'selesai').length;
  const aktif = db.machines.filter(m => m.status === 'running').length;
  const idle = idleMachines();
  const rows = joinOrders(orderRowsSorted(db.orders.filter(o => o.status_order !== 'diambil')).slice(0, 6));

  const table = !rows.length
    ? emptyState('Antrean masih kosong', 'Belum ada pelanggan yang membuat pesanan. Mesin cuci akan tetap standby hingga ada pesanan masuk.')
    : `<div class="table-responsive"><table><thead><tr><th>Kode</th><th>Pelanggan</th><th>Layanan</th><th>Berat</th><th>Mesin</th><th>Status Cucian</th><th>Pembayaran</th><th>Aksi Petugas</th></tr></thead><tbody>
      ${rows.map(({ o, s, u: cu, m }) => {
        const st = o.status_order;
        const pay = o.status_bayar === 'lunas' ? '<span class="badge badge-green">Lunas</span>'
          : `<form onsubmit="A.markPaid(event, ${o.id})" style="display:flex; gap:4px; align-items:center;"><input type="number" name="uang_diterima" class="form-control" style="padding:5px 7px; font-size:11.5px; width:96px;" min="${o.total_harga}" value="${o.total_harga}" title="Nominal uang diterima"><button type="submit" class="btn btn-soft btn-sm">Lunas</button></form>`;
        let aksi;
        if (st === 'menunggu') aksi = idle.length
          ? `<form onsubmit="A.startMachine(event, ${o.id})" style="display:flex; gap:6px; align-items:center;"><select name="machine_id" class="form-control" style="padding:6px 8px; font-size:12px; width:auto;">${idle.map(im => `<option value="${im.id}" ${o.machine_id === im.id ? 'selected' : ''}>${esc(im.nama_mesin)}</option>`).join('')}</select><button type="submit" class="btn btn-primary btn-sm">Mulai Mesin</button></form>`
          : '<span class="badge badge-red">Semua Mesin Penuh</span>';
        else if (st === 'dicuci') aksi = `<button type="button" class="btn btn-soft btn-sm" onclick="A.toDrying(${o.id})">Tahap Pengeringan</button>`;
        else if (st === 'selesai') aksi = `<button type="button" class="btn btn-success btn-sm" onclick="A.handover(${o.id})">Serahkan ke Pelanggan</button>`;
        else aksi = '<span style="font-size:12px; color:var(--text-light);">Selesai</span>';
        return `<tr><td><strong>${esc(o.kode_order)}</strong></td><td>${esc(cu.nama)}</td><td>${esc(s.nama_layanan)}</td><td>${Number(o.berat_kg)} kg</td><td>${m ? `<span class="badge badge-blue">${esc(m.nama_mesin)}</span>` : '-'}</td><td>${statusBadge(st)}</td><td>${pay}</td><td>${aksi}</td></tr>`;
      }).join('')}</tbody></table></div>`;

  return appLayout(u, '/staff/dashboard', 'Dashboard Petugas', `
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:20px;"><div><h2 style="font-size:22px; font-weight:800;">Selamat pagi, ${esc(u.nama.split(' ')[0])}!</h2><p style="font-size:13.5px; color:var(--text-muted);">Pantau antrean dan proses laundry, semua dalam satu tempat.</p></div></div>
    <div class="kpi-grid">${kpi('Antrean Masuk', masuk, 'pesanan masuk hari ini', 'inbox', 'blue')}${kpi('Diproses Mesin', aktif, 'sedang dicuci otomatis', 'washer', 'amber')}${kpi('Siap Diambil', siap, 'menunggu pelanggan', 'check', 'green')}${kpi('Mesin Aktif', `${aktif} / ${db.machines.length}`, 'kapasitas digunakan', 'washer', 'blue')}</div>
    <div class="card"><div class="card-header"><div><h3 class="card-title">Monitoring mesin Digital Twin</h3><p class="card-subtitle">Digital twin tersinkronisasi dengan kondisi mesin secara real-time</p></div><a href="#/staff/mesin" class="btn btn-soft btn-sm">Buka Monitoring Mesin</a></div><div class="machines-grid">${machineCards('staffDash')}</div></div>
    <div class="card"><div class="card-header"><div><h3 class="card-title">Antrean pesanan</h3><p class="card-subtitle">Layanan cuci kering tanpa setrika</p></div><a href="#/staff/antrean" class="btn btn-outline btn-sm">Lihat Semua</a></div>${table}</div>`,
    { sync: 'Simulator Digital Twin aktif' });
}

function viewStaffAntrean(u, q) {
  const filter = q.status || 'semua';
  const c = f => db.orders.filter(f).length;
  const idle = idleMachines();
  let list = db.orders.slice();
  if (filter === 'menunggu') list = list.filter(o => o.status_order === 'menunggu');
  else if (filter === 'proses') list = list.filter(o => o.status_order === 'dicuci' || o.status_order === 'pengeringan');
  else if (filter === 'selesai') list = list.filter(o => o.status_order === 'selesai');
  else if (filter === 'diambil') list = list.filter(o => o.status_order === 'diambil');
  const rows = joinOrders(orderRowsSorted(list));

  const cards = !rows.length
    ? `<div class="card">${emptyState('Tidak ada data antrean pada filter ini', 'Antrean cucian akan otomatis masuk begitu pelanggan mengirimkan pesanan baru.')}</div>`
    : `<div class="queue-cards-grid">${rows.map(({ o, s, u: cu, m }) => {
        const st = o.status_order;
        let aksi;
        if (st === 'menunggu') aksi = idle.length
          ? `<form onsubmit="A.startMachine(event, ${o.id})" style="display:flex; gap:8px;"><select name="machine_id" class="form-control" style="padding:8px 10px; font-size:12.5px;">${idle.map(im => `<option value="${im.id}" ${o.machine_id === im.id ? 'selected' : ''}>${esc(im.nama_mesin)} (${im.kapasitas_kg}kg)</option>`).join('')}</select><button type="submit" class="btn btn-primary btn-sm" style="white-space:nowrap;">Jalankan</button></form>`
          : '<div class="badge badge-red" style="width:100%; justify-content:center; padding:8px;">Semua Mesin Sedang Digunakan</div>';
        else if (st === 'dicuci') aksi = `<button type="button" class="btn btn-primary btn-sm btn-block" onclick="A.toDrying(${o.id})">Pindah ke Pengeringan (${esc(m ? m.nama_mesin : '-')})</button>`;
        else if (st === 'pengeringan') aksi = `<a href="#/staff/mesin" class="btn btn-soft btn-sm btn-block">Pantau di Mesin Digital Twin (${esc(m ? m.nama_mesin : '-')})</a>`;
        else if (st === 'selesai') aksi = `<button type="button" class="btn btn-success btn-sm btn-block" onclick="A.handover(${o.id})">Serahkan Cucian ke Pelanggan</button>`;
        else aksi = '<div style="text-align:center; font-size:12px; color:var(--text-light); padding:6px 0;">Transaksi Selesai</div>';
        return `<div class="queue-item-card">
          <div class="queue-card-top"><div><span class="queue-code">${esc(o.kode_order)}</span><span style="font-size:11.5px; color:var(--text-light); margin-left:6px;">${fmtShortDT(o.created_at)}</span></div>${statusBadge(st, true)}</div>
          <div class="queue-customer-box"><strong>${esc(cu.nama)}</strong><span>${esc(s.nama_layanan)} &bull; <strong>${Number(o.berat_kg)} kg</strong> (${s.durasi_menit} mnt)</span>${o.catatan ? `<div class="queue-note">Catatan: ${esc(o.catatan)}</div>` : ''}</div>
          <div class="queue-meta-row"><div><span style="font-size:11.5px; color:var(--text-muted); display:block;">Tagihan</span><strong>${rp(o.total_harga)}</strong></div>
            <div style="text-align:right;"><span style="font-size:11.5px; color:var(--text-muted); display:block;">Status Pembayaran</span>${o.status_bayar === 'lunas' ? `<span class="badge badge-green">Lunas (${o.metode_bayar.toUpperCase()})</span>` : `<span class="badge badge-amber">${o.metode_bayar === 'qris' ? 'Menunggu QRIS' : 'Belum Lunas (Tunai)'}</span>`}</div></div>
          <div class="queue-card-actions">
            ${o.status_bayar !== 'lunas' ? `<form onsubmit="A.markPaid(event, ${o.id})" style="display:flex; gap:6px; margin-bottom:8px;"><input type="number" name="uang_diterima" class="form-control" style="padding:7px 9px; font-size:12px;" min="${o.total_harga}" value="${o.total_harga}" placeholder="Uang diterima"><button type="submit" class="btn btn-soft btn-sm" style="white-space:nowrap;">Konfirmasi Lunas</button></form>` : ''}
            ${aksi}</div></div>`;
      }).join('')}</div>`;

  return appLayout(u, '/staff/antrean', 'Lihat Antrean', `
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:20px;">
      ${pills('/staff/antrean', 'status', filter, [['semua', `Semua (${db.orders.length})`], ['menunggu', `Menunggu Mesin (${c(o => o.status_order === 'menunggu')})`], ['proses', `Sedang Diproses (${c(o => o.status_order === 'dicuci' || o.status_order === 'pengeringan')})`], ['selesai', `Siap Ambil (${c(o => o.status_order === 'selesai')})`], ['diambil', 'Riwayat Diambil']])}
      <a href="#/staff/mesin" class="btn btn-soft btn-sm">Cek Unit Mesin (${idle.length} Tersedia)</a></div>${cards}`, { sync: 'Antrean real-time' });
}

function viewStaffMesin(u) {
  const lt = logTable(10);
  return appLayout(u, '/staff/mesin', 'Monitoring Mesin Digital Twin', `
    <div class="card"><div class="card-header"><div><h3 class="card-title">Status unit mesin cuci simulasi</h3><p class="card-subtitle">Pantau hitungan mundur siklus dan selesaikan proses secara real-time</p></div><a href="#/staff/antrean?status=menunggu" class="btn btn-primary btn-sm">Alokasikan dari Antrean</a></div><div class="machines-grid">${machineCards('staffMesin')}</div></div>
    <div class="card"><div class="card-header"><div><h3 class="card-title">Log aktivitas mesin terkini</h3><p class="card-subtitle">Catatan simulasi Digital Twin dan tindakan petugas pada unit mesin</p></div></div>
      ${lt || '<div class="empty-state" style="padding:24px 16px;"><p style="margin-bottom:0;">Belum ada riwayat aktivitas mesin tercatat.</p></div>'}</div>`, { sync: 'Simulator Digital Twin aktif' });
}

/* ======================= OWNER ======================= */
function viewOwnerDashboard(u) {
  const st = stats();
  const mesinAktif = db.machines.filter(m => m.status === 'running').length;
  const util = db.machines.length ? Math.round(mesinAktif / db.machines.length * 100) : 0;
  const tingkat = st.totalPesanan ? Math.round(st.pesananSelesai / st.totalPesanan * 100) : 0;
  const days = []; let max = 10000;
  for (let i = 6; i >= 0; i--) {
    const t = Date.now() - i * 86400000, d = new Date(t);
    const rev = revenueOnDay(ymdOf(t)); if (rev > max) max = rev;
    days.push({ label: `${p2(d.getDate())}/${p2(d.getMonth() + 1)}`, rev, today: i === 0 });
  }
  const logs = logsDesc(6);
  const trans = joinOrders(db.orders.slice().sort((a, b) => b.id - a.id).slice(0, 5));
  return appLayout(u, '/owner/dashboard', 'Ringkasan operasional', `
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:20px;"><div><h2 style="font-size:22px; font-weight:800;">Bisnis bersih, hasil lebih.</h2><p style="font-size:13.5px; color:var(--text-muted);">Ringkasan performa Wash Wash Laundry dalam satu pandangan.</p></div><a href="#/owner/kinerja" class="btn btn-soft btn-sm">Pantau Kinerja</a></div>
    <div class="kpi-grid">${kpi('Total Pendapatan', rp(st.pendapatan), 'dari periode ini', 'wallet', 'blue')}${kpi('Pesanan Selesai', st.pesananSelesai, 'transaksi selesai', 'check', 'amber')}${kpi('Utilisasi Mesin', util + '%', `${mesinAktif} dari ${db.machines.length} unit`, 'washer', 'blue')}${kpi('Kinerja Petugas', tingkat + '%', 'ketepatan waktu', 'trend', 'green')}</div>
    <div class="owner-mid-grid">
      <div class="card" style="margin-bottom:0;"><div class="card-header"><div><h3 class="card-title">Pendapatan 7 Hari Terakhir</h3><p class="card-subtitle">Grafik pemasukan real-time berdasarkan transaksi lunas</p></div><span class="badge badge-blue">IDR</span></div>
        <div class="bar-chart-wrap">${days.map(d => `<div class="bar-col" title="${d.label}: ${rp(d.rev)}"><div style="font-size:10px; color:var(--text-muted); margin-bottom:4px;">${d.rev > 0 ? Math.round(d.rev / 1000) + 'k' : '0'}</div><div class="bar-stick ${d.today ? 'highlight' : ''}" style="height: ${d.rev > 0 ? Math.max(12, Math.round(d.rev / max * 100)) : 4}%;"></div><div class="bar-label">${d.label}</div></div>`).join('')}</div></div>
      <div class="card" style="margin-bottom:0;"><div class="card-header"><div><h3 class="card-title">Log Machine History</h3><p class="card-subtitle">Aktivitas simulator & operasional mesin</p></div><a href="#/owner/mesin" class="badge badge-green">Lihat Mesin</a></div>
        ${!logs.length ? '<div class="empty-state" style="padding:28px 10px;"><p style="margin-bottom:0;">Belum ada aktivitas mesin. Log akan terisi saat pesanan dibuat dan mesin dijalankan.</p></div>'
          : `<div style="display:flex; flex-direction:column; gap:12px;">${logs.map(l => `<div style="border-left:3px solid var(--primary); padding-left:10px;"><div style="font-size:12.5px; font-weight:600; color:var(--text-dark);">${esc(l.aktivitas)}</div><div style="font-size:11px; color:var(--text-light);">${fmtShortDT(l.created_at)} &bull; ${esc(l.actor_name)}</div></div>`).join('')}</div>`}</div></div>
    <div class="card"><div class="card-header"><div><h3 class="card-title">Transaksi Terbaru</h3><p class="card-subtitle">Ringkasan 5 pesanan terakhir</p></div><a href="#/owner/laporan" class="btn btn-outline btn-sm">Buka Laporan Keuangan</a></div>
      ${!trans.length ? emptyState('Belum ada transaksi keuangan', 'Saldo pendapatan masih <strong>Rp 0</strong> hingga pelanggan melakukan pemesanan dan pembayaran.')
        : `<div class="table-responsive"><table><thead><tr><th>ID Order</th><th>Pelanggan</th><th>Layanan</th><th>Tanggal</th><th>Berat</th><th>Total</th><th>Status Bayar</th></tr></thead><tbody>
          ${trans.map(({ o, s, u: cu }) => `<tr><td><strong>${esc(o.kode_order)}</strong></td><td>${esc(cu.nama)}</td><td>${esc(s.nama_layanan)}</td><td>${fmtDate(o.created_at)}</td><td>${Number(o.berat_kg)} kg</td><td><strong>${rp(o.total_harga)}</strong></td><td>${o.status_bayar === 'lunas' ? '<span class="badge badge-green">Lunas (Masuk Kas)</span>' : '<span class="badge badge-amber">Menunggu Bayar</span>'}</td></tr>`).join('')}</tbody></table></div>`}</div>`,
    { sync: 'Sinkronisasi langsung aktif' });
}

function viewOwnerLaporan(u, q) {
  const f = q.bayar || 'semua';
  const st = stats();
  let list = db.orders.slice();
  if (f === 'lunas') list = list.filter(o => o.status_bayar === 'lunas');
  else if (f === 'belum_bayar') list = list.filter(o => o.status_bayar === 'belum_bayar');
  const rows = joinOrders(list.sort((a, b) => b.id - a.id));
  const months = archivableByMonth();
  const rekap = db.rekap.slice().sort((a, b) => b.ym.localeCompare(a.ym));

  const arsip = `<div class="card" id="arsip">
    <div class="card-header"><div><h3 class="card-title">Arsip & Bersihkan Riwayat Bulanan</h3><p class="card-subtitle">Tutup buku bulan lalu: unduh CSV, hapus pesanan yang sudah selesai &amp; lunas, total pendapatan tetap tercatat.</p></div><span class="badge badge-blue">Khusus Owner</span></div>
    <div class="alert alert-info" style="margin-bottom:14px;">Hanya <b>bulan yang sudah lewat</b> yang bisa diarsipkan, dan hanya pesanan berstatus <b>Sudah Diambil + Lunas</b>. Pesanan yang belum selesai/lunas tidak ikut dihapus. Ringkasan (jumlah pesanan &amp; pendapatan) disimpan di tabel rekap di bawah, jadi Total Pendapatan di dashboard tidak berubah.</div>
    ${!months.length ? '<p style="font-size:13px; color:var(--text-muted);">Belum ada riwayat dari bulan sebelumnya yang bisa diarsipkan.</p>'
      : `<div class="table-responsive"><table><thead><tr><th>Bulan</th><th>Siap diarsipkan</th><th>Pendapatan</th><th>Tidak ikut dihapus</th><th>Aksi</th></tr></thead><tbody>
        ${months.map(m => `<tr><td><strong>${ymLabel(m.ym)}</strong></td><td>${m.ok} pesanan</td><td>${rp(m.pendapatan)}</td><td>${m.keep ? `<span class="badge badge-amber">${m.keep} belum selesai/lunas</span>` : '-'}</td>
          <td style="white-space:nowrap;"><button type="button" class="btn btn-outline btn-sm" onclick="A.exportMonth('${m.ym}')">Unduh CSV</button> <button type="button" class="btn btn-soft btn-sm" ${m.ok ? '' : 'disabled'} onclick="A.openArsip('${m.ym}')">Arsipkan &amp; Reset</button></td></tr>`).join('')}</tbody></table></div>`}
    ${rekap.length ? `<h4 style="font-size:14px; font-weight:800; margin:18px 0 8px;">Rekap Bulan yang Sudah Diarsipkan</h4><div class="table-responsive"><table><thead><tr><th>Bulan</th><th>Pesanan</th><th>Berat</th><th>QRIS</th><th>Tunai</th><th>Total Pendapatan</th><th>Diarsipkan</th></tr></thead><tbody>
      ${rekap.map(r => `<tr><td><strong>${ymLabel(r.ym)}</strong></td><td>${r.jumlah_pesanan}</td><td>${Math.round(r.berat_kg * 100) / 100} kg</td><td>${rp(r.qris)}</td><td>${rp(r.tunai)}</td><td><strong>${rp(r.pendapatan)}</strong></td><td style="font-size:12px; color:var(--text-muted);">${fmtDT(r.diarsipkan_pada)}<br>oleh ${esc(r.diarsipkan_oleh)}</td></tr>`).join('')}</tbody></table></div>` : ''}
  </div>

  <div class="card"><div class="card-header"><div><h3 class="card-title">Cadangan Data</h3><p class="card-subtitle">Data tersimpan di browser ini. Unduh cadangan berkala atau pindahkan data ke perangkat lain.</p></div></div>
    <div style="display:flex; gap:10px; flex-wrap:wrap;"><button type="button" class="btn btn-outline btn-sm" onclick="A.exportBackup()">Unduh Cadangan (.json)</button>
      <label class="btn btn-soft btn-sm" style="cursor:pointer;">Pulihkan dari File<input type="file" accept=".json,application/json" style="display:none;" onchange="A.importBackup(event)"></label></div></div>`;

  const modal = `<div class="modal-backdrop" id="modalArsip"><div class="modal-card">
    <div class="modal-header"><div><h3 class="card-title">Arsipkan &amp; Reset Riwayat</h3><p class="card-subtitle" id="arsipSub"></p></div><button type="button" class="modal-close" onclick="closeModal('modalArsip')">${icon('x', 15)}</button></div>
    <div id="arsipBody" style="font-size:13.5px; color:#475569; display:flex; flex-direction:column; gap:10px;"></div>
    <div class="form-group" style="margin-top:14px;"><label class="form-label">Ketik <b>ARSIPKAN</b> untuk melanjutkan</label><input type="text" id="arsipConfirm" class="form-control" autocomplete="off" placeholder="ARSIPKAN" oninput="A.arsipCheck()"></div>
    <div style="display:grid; grid-template-columns:1fr 1.5fr; gap:10px;"><button type="button" class="btn btn-outline" onclick="closeModal('modalArsip')">Batal</button><button type="button" class="btn btn-primary" id="arsipGo" disabled onclick="A.doArsip()">Unduh CSV & Arsipkan</button></div></div></div>`;

  return appLayout(u, '/owner/laporan', 'Laporan Keuangan', `
    <div class="kpi-grid">${kpi('Total Pemasukan Lunas', rp(st.pendapatan), 'sudah masuk kas', 'wallet', 'green')}${kpi('Pembayaran Digital / QRIS', rp(st.qris), 'terkonfirmasi lunas', 'trend', 'blue')}${kpi('Pembayaran Tunai Lunas', rp(st.tunai), 'diterima petugas', 'receipt', 'blue')}${kpi('Menunggu Pelunasan', rp(st.piutang), 'QRIS / bayar di tempat', 'clock', 'amber')}</div>
    <div class="card"><div class="card-header"><div><h3 class="card-title">Buku Kas & Rincian Transaksi</h3><p class="card-subtitle">Seluruh riwayat pembayaran masuk dari pesanan pelanggan</p></div>
      ${pills('/owner/laporan', 'bayar', f, [['semua', 'Semua'], ['lunas', 'Lunas'], ['belum_bayar', 'Belum Lunas']])}</div>
      ${!rows.length ? emptyState('Belum ada data transaksi', 'Laporan keuangan akan otomatis terisi setelah pelanggan melakukan transaksi.')
        : `<div class="table-responsive"><table><thead><tr><th>ID Order</th><th>Tanggal</th><th>Pelanggan</th><th>Layanan</th><th>Berat</th><th>Metode</th><th>Nominal</th><th>Status Kas</th></tr></thead><tbody>
          ${rows.map(({ o, s, u: cu }) => `<tr><td><strong>${esc(o.kode_order)}</strong></td><td>${fmtDT(o.created_at)}</td><td>${esc(cu.nama)}</td><td>${esc(s.nama_layanan)}</td><td>${Number(o.berat_kg)} kg</td><td>${o.metode_bayar === 'qris' ? 'QRIS (Simulasi)' : 'Tunai di Tempat'}</td><td><strong>${rp(o.total_harga)}</strong></td><td>${o.status_bayar === 'lunas' ? '<span class="badge badge-green">Lunas</span>' : '<span class="badge badge-amber">Menunggu Bayar</span>'}</td></tr>`).join('')}</tbody></table></div>`}</div>
    ${arsip}`, { sync: 'Kas Real-time', modals: modal });
}

function viewOwnerLayanan(u) {
  const modal = `<div class="modal-backdrop" id="modalTambahLayanan"><div class="modal-card">
    <div class="modal-header"><div><h3 class="card-title">Tambah Layanan Laundry</h3><p class="card-subtitle">Layanan baru akan langsung tersedia untuk pelanggan</p></div><button type="button" class="modal-close" onclick="closeModal('modalTambahLayanan')">${icon('x', 15)}</button></div>
    <form onsubmit="A.addService(event)">
      <div class="form-group"><label class="form-label">Nama Layanan</label><input type="text" name="nama_layanan" class="form-control" placeholder="Contoh: Cuci Bedcover / Selimut" required></div>
      <div class="form-group"><label class="form-label">Kategori Mesin</label><select name="kategori" class="form-control"><option value="reguler">Reguler</option><option value="ekspres">Ekspres</option><option value="cuci_basah">Cuci Basah</option></select></div>
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px;"><div class="form-group"><label class="form-label">Harga per Kg (Rp)</label><input type="number" name="harga_per_kg" class="form-control" value="10000" min="0" required></div><div class="form-group"><label class="form-label">Durasi Mesin (Menit)</label><input type="number" name="durasi_menit" class="form-control" value="45" min="1" required></div></div>
      <div class="form-group"><label class="form-label">Estimasi Selesai</label><input type="text" name="estimasi_teks" class="form-control" value="1 Hari" required></div>
      <div class="form-group"><label class="form-label">Deskripsi Singkat</label><input type="text" name="deskripsi" class="form-control" placeholder="Keterangan layanan"></div>
      <button type="submit" class="btn btn-primary btn-block">Simpan Layanan</button></form></div></div>`;
  const cards = db.services.slice().sort((a, b) => a.id - b.id).map(s => `<div class="card" style="margin-bottom:0; display:flex; flex-direction:column; justify-content:space-between;"><div>
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;"><span class="badge badge-blue">${esc(s.kategori.toUpperCase().replace('_', ' '))}</span><span class="badge badge-green">Aktif</span></div>
      <h3 style="font-size:17px; font-weight:800; margin-bottom:4px;">${esc(s.nama_layanan)}</h3>
      <p style="font-size:12.5px; color:var(--text-muted); margin-bottom:14px;">${esc(s.deskripsi || 'Layanan standar Wash Wash Laundry.')}</p>
      <div style="font-size:24px; font-weight:800; color:var(--primary-dark); margin-bottom:12px;">${rp(s.harga_per_kg)} <span style="font-size:13px; font-weight:500; color:var(--text-muted);">/ kg</span></div>
      <div style="font-size:12.5px; color:var(--text-muted); margin-bottom:16px;">Durasi Mesin: <strong>${s.durasi_menit} menit</strong> &bull; Estimasi: <strong>${esc(s.estimasi_teks)}</strong></div></div>
      <form onsubmit="A.updateService(event, ${s.id})" style="border-top:1px solid var(--border); padding-top:14px;">
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-bottom:8px;"><div><label style="font-size:11px; font-weight:700; color:var(--text-muted);">Harga/kg (Rp)</label><input type="number" name="harga_per_kg" class="form-control" style="padding:7px 10px;" min="0" value="${s.harga_per_kg}" required></div>
          <div><label style="font-size:11px; font-weight:700; color:var(--text-muted);">Siklus (Menit)</label><input type="number" name="durasi_menit" class="form-control" style="padding:7px 10px;" min="1" value="${s.durasi_menit}" required></div></div>
        <div style="margin-bottom:10px;"><label style="font-size:11px; font-weight:700; color:var(--text-muted);">Estimasi Selesai</label><input type="text" name="estimasi_teks" class="form-control" style="padding:7px 10px;" value="${esc(s.estimasi_teks)}" required></div>
        <button type="submit" class="btn btn-soft btn-sm btn-block">Simpan Perubahan</button></form></div>`).join('');
  return appLayout(u, '/owner/layanan', 'Kelola Layanan', `
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:20px;"><div><h2 style="font-size:22px; font-weight:800;">Paket & Tarif Layanan</h2><p style="font-size:13.5px; color:var(--text-muted);">Atur tarif per kilogram dan durasi siklus mesin cuci Digital Twin.</p></div><button type="button" class="btn btn-primary" onclick="openModal('modalTambahLayanan')">${icon('plus', 15)} Tambah Layanan</button></div>
    <div class="services-cards-grid">${cards}</div>`, { modals: modal });
}

function viewOwnerMesin(u) {
  const lt = logTable(15);
  return appLayout(u, '/owner/mesin', 'Mesin Digital Twin', `
    <div class="card"><div class="card-header"><div><h3 class="card-title">Status & Utilisasi Unit Mesin</h3><p class="card-subtitle">Pemantauan real-time kondisi seluruh mesin cuci outlet</p></div><span class="badge badge-blue">${db.machines.length} Unit Terdaftar</span></div><div class="machines-grid">${machineCards('owner')}</div></div>
    <div class="card"><div class="card-header"><div><h3 class="card-title">Log Machine History</h3><p class="card-subtitle">Audit riwayat operasional mesin cuci oleh petugas dan simulator Digital Twin</p></div></div>
      ${lt || '<div class="empty-state" style="padding:28px 16px;"><p style="margin-bottom:0;">Belum ada catatan aktivitas mesin.</p></div>'}</div>`, { sync: 'Monitoring Pemilik' });
}

function viewOwnerKinerja(u) {
  const st = stats();
  const tingkat = st.totalPesanan ? Math.round(st.pesananSelesai / st.totalPesanan * 100) : 0;
  const done = db.orders.filter(o => o.completed_at);
  const avgMin = done.length ? Math.round(done.reduce((t, o) => t + (o.completed_at - o.created_at), 0) / done.length / 60000) : 0;
  const menunggu = db.orders.filter(o => o.status_order === 'menunggu').length;
  const aktif = db.machines.filter(m => m.status === 'running').length;
  const staff = db.users.filter(x => x.role === 'petugas');
  const rows = staff.map(s => {
    const lg = db.logs.filter(l => l.actor_name === s.nama);
    return { s, n: lg.length, last: lg.length ? Math.max(...lg.map(l => l.created_at)) : null };
  }).sort((a, b) => b.n - a.n);
  const maxN = Math.max(1, ...rows.map(r => r.n));
  const mesin = db.machines.slice().sort((a, b) => a.id - b.id);
  const maxC = Math.max(1, ...mesin.map(m => m.total_cycles));
  const bar = (n, max) => `<div class="progress-track" style="margin:6px 0 0;"><div class="progress-fill" style="width:${Math.round(n / max * 100)}%;"></div></div>`;
  return appLayout(u, '/owner/kinerja', 'Pantau Kinerja', `
    <div class="kpi-grid">${kpi('Tingkat Penyelesaian', tingkat + '%', `${st.pesananSelesai} dari ${st.totalPesanan} pesanan`, 'check', 'green')}${kpi('Rata-rata Waktu Proses', avgMin + ' mnt', 'dibuat sampai selesai', 'clock', 'blue')}${kpi('Antrean Menunggu', menunggu, 'belum dapat mesin', 'inbox', 'amber')}${kpi('Utilisasi Mesin', `${aktif} / ${db.machines.length}`, 'unit sedang berjalan', 'washer', 'blue')}</div>
    <div class="owner-mid-grid">
      <div class="card" style="margin-bottom:0;"><div class="card-header"><div><h3 class="card-title">Aktivitas Petugas</h3><p class="card-subtitle">Jumlah tindakan tercatat di log (pembayaran, jalankan mesin, dll.)</p></div></div>
        ${!rows.length ? '<div class="empty-state" style="padding:24px 16px;"><p style="margin-bottom:0;">Belum ada petugas terdaftar.</p></div>'
          : `<div style="display:flex; flex-direction:column; gap:14px;">${rows.map(r => `<div><div style="display:flex; justify-content:space-between; gap:10px; font-size:13px;"><strong>${esc(r.s.nama)}</strong><span style="color:var(--text-muted);">${r.n} tindakan${r.last ? ' &bull; terakhir ' + fmtShortDT(r.last) : ''}</span></div>${bar(r.n, maxN)}</div>`).join('')}</div>`}</div>
      <div class="card" style="margin-bottom:0;"><div class="card-header"><div><h3 class="card-title">Siklus per Mesin</h3><p class="card-subtitle">Total siklus cuci yang sudah selesai</p></div></div>
        <div style="display:flex; flex-direction:column; gap:14px;">${mesin.map(m => `<div><div style="display:flex; justify-content:space-between; font-size:13px;"><strong>${esc(m.nama_mesin)}</strong><span style="color:var(--text-muted);">${m.total_cycles} siklus ${m.status === 'running' ? '&bull; berjalan' : ''}</span></div>${bar(m.total_cycles, maxC)}</div>`).join('')}</div></div></div>`, { sync: 'Kinerja real-time' });
}
