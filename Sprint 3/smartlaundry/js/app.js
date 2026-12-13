/* ==========================================================
   Wash Wash Laundry - Router, aksi (pengganti PHP), dan UI helper
   ========================================================== */
'use strict';

/* ---------- UI helper (dipanggil dari HTML) ---------- */
function openModal(id) { const el = document.getElementById(id); if (el) el.classList.add('open'); }
function closeModal(id) { const el = document.getElementById(id); if (el) el.classList.remove('open'); A.flush(); }
function toggleSidebar() {
  const s = document.getElementById('appSidebar'), o = document.getElementById('sidebarOverlay');
  if (s) s.classList.toggle('open'); if (o) o.classList.toggle('open');
}
function toggleProfileMenu(e) { if (e) e.stopPropagation(); const m = document.getElementById('profileDropdownMenu'); if (m) m.classList.toggle('open'); }
function closeProfileMenu() { const m = document.getElementById('profileDropdownMenu'); if (m) m.classList.remove('open'); }
function switchSettingsTab(tab) {
  const pp = document.getElementById('settingsPanelPref'), ps = document.getElementById('settingsPanelSec');
  const bp = document.getElementById('tabBtnPref'), bs = document.getElementById('tabBtnSec');
  if (!pp || !ps) return;
  const sec = tab === 'sec';
  pp.style.display = sec ? 'none' : 'block'; ps.style.display = sec ? 'block' : 'none';
  bp.classList.toggle('active', !sec); bs.classList.toggle('active', sec);
}
function togglePassword(id, btn) {
  const i = document.getElementById(id); if (!i) return;
  const show = i.type === 'password';
  i.type = show ? 'text' : 'password';
  btn.innerHTML = icon(show ? 'eyeoff' : 'eye', 17);
  btn.setAttribute('aria-label', show ? 'Sembunyikan kata sandi' : 'Lihat kata sandi');
}
/* Isi form login dengan akun demo */
function fillDemo(role) {
  const d = DEMO_ACCOUNTS.find(x => x.role === role); if (!d) return;
  const e = document.getElementById('email'), p = document.getElementById('password');
  if (e) e.value = d.email; if (p) p.value = d.password;
  const box = document.getElementById('authAlert'); if (box) box.innerHTML = '';
}
function showAlert(type, html) {
  const box = document.getElementById('authAlert');
  if (box) box.innerHTML = `<div class="alert alert-${type}">${html}</div>`;
}
const fd = e => { e.preventDefault(); return Object.fromEntries(new FormData(e.target).entries()); };

/* ---------- Aksi aplikasi ---------- */
const A = {
  flashData: { msg: '', err: '' },
  pending: false,
  ms: { service: 0, price: 0, weight: 1, metode: 'qris' },
  arsipYm: null,

  takeFlash() { const f = this.flashData; this.flashData = { msg: '', err: '' }; return f; },
  ok(msg) { this.flashData = { msg, err: '' }; render(); window.scrollTo(0, 0); },
  fail(err) { this.flashData = { msg: '', err }; render(); window.scrollTo(0, 0); },
  commit() {
    if (!saveDB()) { this.fail('Penyimpanan browser penuh atau diblokir. Unduh cadangan lalu arsipkan riwayat lama (menu Laporan Keuangan).'); return false; }
    return true;
  },
  who() { const u = currentUser(); if (!u) { go('/login'); } return u; },
  need(role) { const u = this.who(); return u && u.role === role ? u : null; },
  flush() { if (this.pending && !isBusy()) { this.pending = false; render(); } },

  /* ----- Auth ----- */
  login(e) {
    const f = fd(e); const email = (f.email || '').trim().toLowerCase();
    if (!email || !f.password) return showAlert('danger', 'Email dan kata sandi wajib diisi.');
    const u = db.users.find(x => x.email.toLowerCase() === email);
    if (!u) return showAlert('danger', 'Akun dengan email tersebut belum terdaftar. Silakan klik <b>Daftar sekarang</b> untuk membuat akun terlebih dahulu.');
    if (hashPw(f.password, u.salt) !== u.password) return showAlert('danger', 'Kata sandi salah. Gunakan fitur <b>Lupa kata sandi?</b> jika perlu mengatur ulang.');
    setSession(u.id, !!f.remember);
    go(ROLE_HOME[u.role]);
  },
  register(e) {
    const f = fd(e);
    const nama = (f.nama || '').trim(), email = (f.email || '').trim().toLowerCase();
    const role = ['pengguna', 'petugas', 'owner'].includes(f.role) ? f.role : 'pengguna';
    if (!nama || !email || !f.password) return showAlert('danger', 'Nama lengkap, email, dan kata sandi wajib diisi.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return showAlert('danger', 'Format email tidak valid.');
    if (f.password.length < 6) return showAlert('danger', 'Kata sandi minimal 6 karakter.');
    if (f.password !== f.confirm_password) return showAlert('danger', 'Konfirmasi kata sandi tidak cocok.');
    if (db.users.some(x => x.email.toLowerCase() === email)) return showAlert('danger', 'Email sudah terdaftar. Silakan masuk atau gunakan email lain.');

    // Kode akses hanya di codingan (tidak ditampilkan di UI).
    // Ganti nilai di bawah ini jika ingin kode berbeda.
    const STAFF_CODE = 'WASHSTAFF2026';
    const OWNER_CODE = 'WASHOWNER2026';
    const kode = (f.kode_akses || '').trim().toUpperCase();
    if (role === 'petugas') {
      if (!kode) return showAlert('danger', 'Peran Petugas memerlukan kode akses.');
      if (kode !== STAFF_CODE) return showAlert('danger', 'Kode akses petugas tidak valid.');
    }
    if (role === 'owner') {
      if (!kode) return showAlert('danger', 'Peran Owner memerlukan kode akses.');
      if (kode !== OWNER_CODE) return showAlert('danger', 'Kode akses owner tidak valid.');
    }

    const salt = newSalt();
    db.users.push({ id: nextId('user'), nama, email, no_hp: (f.no_hp || '').trim(), alamat: '', catatan_profil: '', notif_wa: 1, notif_email: 1, auto_refresh: 1, salt, password: hashPw(f.password, salt), role, created_at: Date.now() });
    if (!saveDB()) return showAlert('danger', 'Gagal menyimpan: penyimpanan browser diblokir atau penuh.');
    this.flashData = { msg: 'Akun berhasil dibuat! Silakan masuk dengan email dan kata sandi Anda.', err: '' };
    go('/login');
  },

  resetPw(e) {
    const f = fd(e); const email = (f.email || '').trim().toLowerCase();
    if (!email || !f.new_password) return showAlert('danger', 'Email dan kata sandi baru wajib diisi.');
    if (f.new_password.length < 6) return showAlert('danger', 'Kata sandi baru minimal 6 karakter.');
    if (f.new_password !== f.confirm_password) return showAlert('danger', 'Konfirmasi kata sandi tidak cocok.');
    if (isDemoEmail(email)) return showAlert('danger', 'Kata sandi akun demo bersifat tetap dan tidak bisa diatur ulang. Lihat daftar akun demo di halaman masuk.');
    const u = db.users.find(x => x.email.toLowerCase() === email);
    if (!u) return showAlert('danger', 'Email tidak ditemukan dalam sistem. Pastikan Anda sudah mendaftar.');
    u.salt = newSalt(); u.password = hashPw(f.new_password, u.salt);
    if (!saveDB()) return showAlert('danger', 'Gagal menyimpan perubahan.');
    this.flashData = { msg: 'Kata sandi berhasil diatur ulang! Silakan masuk dengan kata sandi baru.', err: '' };
    go('/login');
  },

  /* ----- Profil ----- */
  previewProfilePhoto(e) {
    const file = e.target.files && e.target.files[0];
    const preview = document.getElementById('profilePhotoPreview');
    if (!file || !preview) return;
    if (!/^image\/(png|jpeg|webp)$/.test(file.type) || file.size > 600 * 1024) {
      e.target.value = ''; preview.innerHTML = '';
      return this.fail('Foto harus JPG, PNG, atau WebP dan maksimal 600 KB.');
    }
    const reader = new FileReader();
    reader.onload = () => { preview.innerHTML = `<img src="${reader.result}" alt="Pratinjau foto profil">`; };
    reader.readAsDataURL(file);
  },
  saveProfile(e) {
    const u = this.who(); if (!u) return; const f = fd(e);
    const nama = (f.nama || '').trim(), email = (f.email || '').trim().toLowerCase();
    if (!nama || !email) return this.fail('Nama lengkap dan email tidak boleh kosong.');
    if (db.users.some(x => x.id !== u.id && x.email.toLowerCase() === email)) return this.fail('Email sudah digunakan oleh akun lain.');
    const fileInput = e.target.querySelector('input[name="foto_profil"]');
    const file = fileInput && fileInput.files && fileInput.files[0];
    const apply = foto => {
      Object.assign(u, { nama, email, no_hp: (f.no_hp || '').trim(), alamat: (f.alamat || '').trim(), catatan_profil: (f.catatan_profil || '').trim() });
      if (foto !== undefined) u.foto_profil = foto;
      if (this.commit()) this.ok('Profil akun berhasil diperbarui!');
    };
    if (!file) return apply(undefined);
    if (!/^image\/(png|jpeg|webp)$/.test(file.type) || file.size > 600 * 1024) return this.fail('Foto harus JPG, PNG, atau WebP dan maksimal 600 KB.');
    const reader = new FileReader();
    reader.onload = () => apply(reader.result);
    reader.onerror = () => this.fail('Foto profil gagal dibaca. Coba pilih file lain.');
    reader.readAsDataURL(file);
  },
  changePw(e) {
    const u = this.who(); if (!u) return; const f = fd(e);
    if (u.demo) return this.fail('Kata sandi akun demo bersifat tetap dan tidak bisa diubah. Daftar akun baru jika ingin sandi sendiri.');
    if (hashPw(f.old_password, u.salt) !== u.password) return this.fail('Kata sandi lama tidak sesuai.');
    if ((f.new_password || '').length < 6) return this.fail('Kata sandi baru minimal 6 karakter.');
    if (f.new_password !== f.confirm_password) return this.fail('Konfirmasi kata sandi baru tidak cocok.');
    u.salt = newSalt(); u.password = hashPw(f.new_password, u.salt);
    if (this.commit()) this.ok('Kata sandi akun berhasil diubah!');
  },
  saveSettings(e) {
    const u = this.who(); if (!u) return; e.preventDefault();
    const x = new FormData(e.target);
    u.notif_wa = x.has('notif_wa') ? 1 : 0; u.notif_email = x.has('notif_email') ? 1 : 0; u.auto_refresh = x.has('auto_refresh') ? 1 : 0;
    if (this.commit()) this.ok('Pengaturan akun berhasil disimpan!');
  },

  /* ----- Pelanggan: pesanan & pembayaran ----- */
  selectService(el) {
    document.querySelectorAll('.service-option-card').forEach(c => c.classList.remove('selected'));
    el.classList.add('selected');
    this.ms.service = parseInt(el.dataset.id, 10); this.ms.price = parseInt(el.dataset.price, 10);
    this.updateTotal();
  },
  changeWeight(d) {
    this.ms.weight = Math.max(1, Math.min(30, this.ms.weight + d));
    document.getElementById('weightDisplay').textContent = this.ms.weight + ' kg';
    this.updateTotal();
  },
  updateTotal() { const el = document.getElementById('totalPriceDisplay'); if (el) el.textContent = rp(this.ms.price * this.ms.weight); },
  selectPayment(method, el) {
    document.querySelectorAll('.pay-option').forEach(p => p.classList.remove('selected'));
    el.classList.add('selected');
    this.ms.metode = method;
    document.getElementById('payNoteText').textContent = method === 'qris' ? 'Akan menampilkan kode QRIS & batas waktu bayar' : 'Dibayar tunai saat cucian diserahkan di outlet';
  },
  createOrder(e) {
    const u = this.need('pengguna'); if (!u) return; const f = fd(e);
    const s = db.services.find(x => x.id === this.ms.service && x.is_active);
    if (!s) return this.fail('Layanan tidak valid.');
    const berat = Math.max(1, Math.min(30, this.ms.weight));
    const metode = this.ms.metode === 'tunai' ? 'tunai' : 'qris';
    const total = Math.round(s.harga_per_kg * berat);
    const no = nextId('orderNo'); const kode = 'WW-' + no;
    const now = new Date(); const yymmdd = String(now.getFullYear()).slice(2) + p2(now.getMonth() + 1) + p2(now.getDate());
    const rnd = Array.from({ length: 6 }, () => '0123456789ABCDEF'[Math.floor(Math.random() * 16)]).join('');
    const mid = parseInt(f.machine_id, 10); const mac = macOf(mid);
    const o = {
      id: nextId('order'), kode_order: kode, kode_ref: metode === 'qris' ? `QRIS-${yymmdd}-${rnd}` : `CASH-${yymmdd}-${no}`,
      qris_expires_at: metode === 'qris' ? Date.now() + 15 * 60000 : null, uang_diterima: null, kembalian: null,
      user_id: u.id, service_id: s.id, machine_id: mac && mac.status === 'idle' ? mac.id : null, berat_kg: berat, total_harga: total,
      catatan: (f.catatan || '').trim(), metode_bayar: metode, status_bayar: 'belum_bayar', status_order: 'menunggu',
      created_at: Date.now(), paid_at: null, completed_at: null
    };
    db.orders.push(o);
    addLog(o.machine_id, o.id, `Pesanan baru ${kode} dibuat oleh ${u.nama} (${metode === 'qris' ? 'Menunggu Pembayaran QRIS' : 'Bayar di Tempat'})`, u.nama);
    if (!saveDB()) { db.orders.pop(); return this.fail('Gagal menyimpan pesanan: penyimpanan browser penuh.'); }
    go('/customer/bayar?order=' + encodeURIComponent(kode));
  },
  confirmQris(id) {
    const u = this.need('pengguna'); if (!u) return;
    const o = ordOf(id); if (!o || o.user_id !== u.id || o.status_bayar === 'lunas') return;
    if (o.qris_expires_at && o.qris_expires_at <= Date.now()) return this.fail('Kode QRIS sudah kedaluwarsa. Terbitkan ulang kode baru.');
    o.status_bayar = 'lunas'; o.paid_at = Date.now(); o.uang_diterima = o.total_harga; o.kembalian = 0;
    addLog(o.machine_id, o.id, `Pembayaran QRIS pesanan ${o.kode_order} terverifikasi Lunas (${rp(o.total_harga)})`, u.nama);
    if (this.commit()) this.ok('Pembayaran QRIS berhasil dikonfirmasi Lunas! Pesanan siap diproses petugas.');
  },
  renewQris(id) {
    const u = this.need('pengguna'); if (!u) return;
    const o = ordOf(id); if (!o || o.user_id !== u.id || o.status_bayar === 'lunas') return;
    const now = new Date(); const yymmdd = String(now.getFullYear()).slice(2) + p2(now.getMonth() + 1) + p2(now.getDate());
    o.kode_ref = `QRIS-${yymmdd}-${Array.from({ length: 6 }, () => '0123456789ABCDEF'[Math.floor(Math.random() * 16)]).join('')}`;
    o.qris_expires_at = Date.now() + 15 * 60000;
    if (this.commit()) this.ok('Kode QRIS baru telah diterbitkan (berlaku 15 menit).');
  },

  /* ----- Petugas ----- */
  markPaid(e, id) {
    const u = this.need('petugas'); if (!u) return; const f = fd(e);
    const o = ordOf(id); if (!o || o.status_bayar === 'lunas') return;
    const tagihan = o.total_harga; const val = parseInt(f.uang_diterima, 10);
    const terima = !isNaN(val) && val >= tagihan ? val : tagihan; const kembali = Math.max(0, terima - tagihan);
    o.status_bayar = 'lunas'; o.paid_at = Date.now(); o.uang_diterima = terima; o.kembalian = kembali;
    addLog(null, o.id, `Pembayaran tunai pesanan ${o.kode_order} diterima (Lunas, Kembali ${rp(kembali)})`, u.nama);
    if (this.commit()) this.ok(`Pembayaran ${o.kode_order} Lunas. Kembalian: ${rp(kembali)}.`);
  },
  startMachine(e, id) {
    const u = this.need('petugas'); if (!u) return; const f = fd(e);
    const o = ordOf(id), m = macOf(parseInt(f.machine_id, 10));
    if (!o || o.status_order !== 'menunggu' || !m || m.status !== 'idle') return this.fail('Pesanan tidak valid atau mesin sedang digunakan.');
    const durasi = (svcOf(o.service_id) || {}).durasi_menit || 45;
    m.status = 'running'; m.current_order_id = o.id; m.end_time = Date.now() + durasi * 60000;
    o.machine_id = m.id; o.status_order = 'dicuci';
    addLog(m.id, o.id, `Petugas menyalakan ${m.nama_mesin} untuk pesanan ${o.kode_order} (${durasi} menit)`, u.nama);
    if (this.commit()) this.ok(`${m.nama_mesin} berhasil dijalankan untuk pesanan ${o.kode_order}.`);
  },
  toDrying(id) {
    if (!this.need('petugas')) return; const o = ordOf(id);
    if (!o || o.status_order !== 'dicuci') return;
    o.status_order = 'pengeringan';
    if (this.commit()) this.ok('Status pesanan diperbarui ke tahap Pengeringan.');
  },
  finishMachine(id) {
    const u = this.need('petugas'); if (!u) return; const m = macOf(id);
    if (m) {
      const o = ordOf(m.current_order_id);
      m.status = 'idle'; m.current_order_id = null; m.end_time = null; m.total_cycles++;
      if (o) { o.status_order = 'selesai'; o.completed_at = Date.now(); addLog(m.id, o.id, `${m.nama_mesin} diselesaikan petugas untuk pesanan ${o.kode_order}`, u.nama); }
    }
    if (this.commit()) this.ok('Siklus mesin selesai. Cucian siap diambil pelanggan.');
  },
  handover(id) {
    if (!this.need('petugas')) return; const o = ordOf(id);
    if (!o || o.status_order !== 'selesai') return;
    o.status_order = 'diambil';
    if (this.commit()) this.ok('Cucian telah diserahkan kepada pelanggan.');
  },

  /* ----- Owner: layanan ----- */
  updateService(e, id) {
    if (!this.need('owner')) return; const f = fd(e); const s = svcOf(id); if (!s) return;
    s.harga_per_kg = Math.max(0, parseInt(f.harga_per_kg, 10) || 0); s.durasi_menit = Math.max(1, parseInt(f.durasi_menit, 10) || 45); s.estimasi_teks = (f.estimasi_teks || '').trim();
    if (this.commit()) this.ok('Tarif dan durasi layanan berhasil diperbarui.');
  },
  addService(e) {
    if (!this.need('owner')) return; const f = fd(e);
    const nama = (f.nama_layanan || '').trim(); if (!nama) return this.fail('Nama layanan wajib diisi.');
    db.services.push({ id: nextId('service'), nama_layanan: nama, kategori: ['reguler', 'ekspres', 'cuci_basah'].includes(f.kategori) ? f.kategori : 'reguler', harga_per_kg: Math.max(0, parseInt(f.harga_per_kg, 10) || 0), durasi_menit: Math.max(1, parseInt(f.durasi_menit, 10) || 45), estimasi_teks: (f.estimasi_teks || '').trim(), deskripsi: (f.deskripsi || '').trim(), is_active: 1 });
    if (this.commit()) this.ok('Layanan baru berhasil ditambahkan.');
  },

  /* ----- Owner: arsip bulanan & cadangan ----- */
  exportMonth(ym) {
    if (!this.need('owner')) return;
    const list = db.orders.filter(o => ymOf(o.created_at) === ym).sort((a, b) => a.id - b.id);
    downloadFile(`riwayat-pesanan-${ym}.csv`, ordersToCSV(list));
  },
  openArsip(ym) {
    if (!this.need('owner')) return;
    const m = archivableByMonth().find(x => x.ym === ym); if (!m || !m.ok) return;
    this.arsipYm = ym;
    document.getElementById('arsipSub').textContent = ymLabel(ym);
    document.getElementById('arsipBody').innerHTML = `
      <p><strong>${m.ok} pesanan</strong> (Sudah Diambil &amp; Lunas, total <strong>${rp(m.pendapatan)}</strong>) akan dihapus dari riwayat aktif.</p>
      <p>Sebelum dihapus, file <b>CSV</b> berisi pesanan bulan ini otomatis terunduh. Simpan file itu baik-baik.</p>
      <p>Ringkasan bulan ini (jumlah pesanan, berat, pendapatan QRIS/tunai) tetap tersimpan di tabel rekap, sehingga <b>Total Pendapatan tidak berkurang</b>.</p>
      ${m.keep ? `<div class="alert alert-info" style="margin-bottom:0;">${m.keep} pesanan bulan ini belum selesai/lunas dan <b>tidak</b> ikut dihapus.</div>` : ''}
      <p style="color:var(--red-text); font-weight:600;">Tindakan ini tidak bisa dibatalkan.</p>`;
    document.getElementById('arsipConfirm').value = ''; document.getElementById('arsipGo').disabled = true;
    openModal('modalArsip');
  },
  arsipCheck() { document.getElementById('arsipGo').disabled = document.getElementById('arsipConfirm').value.trim() !== 'ARSIPKAN'; },
  doArsip() {
    const u = this.need('owner'); if (!u || !this.arsipYm) return;
    if (document.getElementById('arsipConfirm').value.trim() !== 'ARSIPKAN') return;
    const ym = this.arsipYm;
    const target = db.orders.filter(o => ymOf(o.created_at) === ym && o.status_order === 'diambil' && o.status_bayar === 'lunas').sort((a, b) => a.id - b.id);
    downloadFile(`arsip-pesanan-${ym}.csv`, ordersToCSV(target));
    const n = archiveMonth(ym, u.nama);
    this.arsipYm = null;
    closeModal('modalArsip');
    this.ok(`Riwayat ${ymLabel(ym)} diarsipkan: ${n} pesanan dibersihkan. Ringkasan tersimpan di tabel rekap.`);
  },
  exportBackup() {
    if (!this.need('owner')) return;
    downloadFile(`cadangan-washwash-${ymdOf(Date.now())}.json`, JSON.stringify(db, null, 1), 'application/json');
  },
  importBackup(e) {
    if (!this.need('owner')) return;
    const file = e.target.files && e.target.files[0]; e.target.value = '';
    if (!file) return;
    const rd = new FileReader();
    rd.onload = () => {
      try {
        const d = JSON.parse(rd.result);
        if (!d || !Array.isArray(d.users) || !Array.isArray(d.orders) || !Array.isArray(d.services) || !Array.isArray(d.machines) || !d.seq) throw new Error('format');
        if (!confirm('Pulihkan data dari file ini? Seluruh data di browser ini akan DIGANTI dengan isi cadangan.')) return;
        d.logs = d.logs || []; d.rekap = d.rekap || [];
        db = d;
        if (this.commit()) { clearSession(); this.flashData = { msg: 'Data berhasil dipulihkan. Silakan masuk kembali.', err: '' }; go('/login'); }
      } catch (err) { this.fail('File cadangan tidak valid.'); }
    };
    rd.readAsText(file);
  }
};

/* ---------- Router ---------- */
const ROUTES = {
  '/login': { pub: true, view: () => viewLogin() },
  '/register': { pub: true, view: () => viewRegister() },
  '/lupa': { pub: true, view: () => viewLupa() },
  '/customer/dashboard': { role: 'pengguna', view: (u) => viewCustDashboard(u) },
  '/customer/lacak': { role: 'pengguna', view: (u, q) => viewCustLacak(u, q) },
  '/customer/bayar': { role: 'pengguna', view: (u, q) => viewCustBayar(u, q) },
  '/staff/dashboard': { role: 'petugas', view: (u) => viewStaffDashboard(u) },
  '/staff/antrean': { role: 'petugas', view: (u, q) => viewStaffAntrean(u, q) },
  '/staff/mesin': { role: 'petugas', view: (u) => viewStaffMesin(u) },
  '/owner/dashboard': { role: 'owner', view: (u) => viewOwnerDashboard(u) },
  '/owner/laporan': { role: 'owner', view: (u, q) => viewOwnerLaporan(u, q) },
  '/owner/layanan': { role: 'owner', view: (u) => viewOwnerLayanan(u) },
  '/owner/mesin': { role: 'owner', view: (u) => viewOwnerMesin(u) },
  '/owner/kinerja': { role: 'owner', view: (u) => viewOwnerKinerja(u) }
};
const TITLES = { '/login': 'Masuk', '/register': 'Daftar Akun', '/lupa': 'Reset Kata Sandi', '/customer/dashboard': 'Dashboard Pelanggan', '/customer/lacak': 'Pantau & Lacak Status', '/customer/bayar': 'Detail Pembayaran', '/staff/dashboard': 'Dashboard Petugas', '/staff/antrean': 'Lihat Antrean', '/staff/mesin': 'Monitoring Mesin Digital Twin', '/owner/dashboard': 'Ringkasan operasional', '/owner/laporan': 'Lihat Laporan', '/owner/layanan': 'Kelola Layanan', '/owner/mesin': 'Monitoring Mesin', '/owner/kinerja': 'Pantau Kinerja' };

function parseHash() {
  const h = (location.hash || '').replace(/^#/, '') || '/';
  const [path, qs] = h.split('?');
  const q = {}; (qs || '').split('&').filter(Boolean).forEach(p => { const [k, v] = p.split('='); q[decodeURIComponent(k)] = decodeURIComponent(v || ''); });
  return { path, q };
}
function go(path) {
  const target = '#' + path;
  if (location.hash === target) render(); else location.hash = target;
}
let lastPath = null;
function render() {
  syncDigitalTwin();
  const { path, q } = parseHash();
  const user = currentUser();
  const app = document.getElementById('app');

  if (path === '/logout') { clearSession(); A.flashData = { msg: 'Anda telah berhasil keluar.', err: '' }; return go('/login'); }
  const route = ROUTES[path];
  if (!route) return go(user ? ROLE_HOME[user.role] : '/login');
  if (route.pub && user) return go(ROLE_HOME[user.role]);
  if (!route.pub && !user) return go('/login');
  if (route.role && user.role !== route.role) return go(ROLE_HOME[user.role]);

  app.innerHTML = route.view(user, q);
  document.title = `${TITLES[path]} - Wash Wash Laundry`;
  A.pending = false;
  const first = document.querySelector('.service-option-card');
  A.ms = { service: first ? parseInt(first.dataset.id, 10) : 0, price: first ? parseInt(first.dataset.price, 10) : 0, weight: 1, metode: 'qris' };
  if (path !== lastPath) window.scrollTo(0, 0);
  lastPath = path;
  tick();
}

/* ---------- Penyegaran otomatis (Digital Twin) ---------- */
function isBusy() {
  if (document.querySelector('.modal-backdrop.open')) return true;
  const a = document.activeElement;
  return !!(a && /^(INPUT|SELECT|TEXTAREA)$/.test(a.tagName) && a.closest('#app') && !a.closest('.auth-wrapper'));
}
function refresh() { if (isBusy()) { A.pending = true; return; } render(); }

function fmtClock(sec) { return String(Math.floor(sec / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0'); }
function tick() {
  const now = Date.now();
  document.querySelectorAll('[data-endtime]').forEach(el => {
    const end = parseInt(el.dataset.endtime, 10), total = parseInt(el.dataset.totalsec || '2700', 10);
    const diff = Math.ceil((end - now) / 1000);
    if (diff <= 0) { el.textContent = '00:00'; return; }
    el.textContent = fmtClock(diff);
    const bar = document.getElementById(el.dataset.bar);
    if (bar && total > 0) bar.style.width = Math.min(100, Math.max(5, Math.round((total - diff) / total * 100))) + '%';
  });
  document.querySelectorAll('svg[data-ww-scene]').forEach(el => {
    const ph = wwPhaseAt(el.dataset.kat, wwPct(parseInt(el.dataset.end, 10), parseInt(el.dataset.total, 10) || 2700, now), el.dataset.force);
    if (el.dataset.phase !== ph) el.dataset.phase = ph;
    document.querySelectorAll('[data-ww-label="' + el.id + '"]').forEach(l => { if (l.textContent !== WW_LABEL[ph]) l.textContent = WW_LABEL[ph]; });
    document.querySelectorAll('[data-ww-chips="' + el.id + '"]').forEach(box => {
      const names = wwList(el.dataset.kat).map(x => x[0]), at = names.indexOf(ph);
      box.querySelectorAll('[data-p]').forEach(c => { const i = names.indexOf(c.dataset.p); c.className = 'ww-chip ' + (i < at ? 'done' : i === at ? 'active' : ''); });
    });
  });
  const q = document.getElementById('qrisTimer');
  if (q) {
    const rem = Math.ceil((parseInt(q.dataset.qrisEnd, 10) - now) / 1000);
    if (rem <= 0) { q.textContent = '00:00'; refresh(); } else q.textContent = fmtClock(rem);
  }
}
setInterval(() => { if (syncDigitalTwin()) refresh(); tick(); }, 1000);

/* ---------- Mulai ---------- */
window.addEventListener('hashchange', render);
window.addEventListener('storage', e => {
  if (e.key === DB_KEY && e.newValue) { try { db = JSON.parse(e.newValue); refresh(); } catch (err) { /* abaikan */ } }
});
document.addEventListener('click', e => {
  if (e.target.classList && e.target.classList.contains('modal-backdrop')) { e.target.classList.remove('open'); A.flush(); }
  const w = document.getElementById('profileDropdownWrap');
  if (w && !w.contains(e.target)) closeProfileMenu();
});
document.addEventListener('focusout', () => setTimeout(() => A.flush(), 50));

document.addEventListener('DOMContentLoaded', () => {
  try {
    loadDB();
    if (!storageOK) {
      document.getElementById('app').innerHTML = '<div style="padding:40px; font-family:sans-serif;"><h2>Penyimpanan browser tidak tersedia</h2><p>Aplikasi ini menyimpan data di browser (localStorage). Matikan mode privat / izinkan penyimpanan situs, lalu muat ulang.</p></div>';
      return;
    }
    render();
  } catch (err) {
    if (window.__washWashBootError) window.__washWashBootError('Kesalahan: ' + (err && err.message ? err.message : err));
  }
});
/* ==========================================================
   Wash Wash Laundry - Router, aksi (pengganti PHP), dan UI helper
   ========================================================== */
'use strict';

/* ---------- UI helper (dipanggil dari HTML) ---------- */
function openModal(id) { const el = document.getElementById(id); if (el) el.classList.add('open'); }
function closeModal(id) { const el = document.getElementById(id); if (el) el.classList.remove('open'); A.flush(); }
function toggleSidebar() {
  const s = document.getElementById('appSidebar'), o = document.getElementById('sidebarOverlay');
  if (s) s.classList.toggle('open'); if (o) o.classList.toggle('open');
}
function toggleProfileMenu(e) { if (e) e.stopPropagation(); const m = document.getElementById('profileDropdownMenu'); if (m) m.classList.toggle('open'); }
function closeProfileMenu() { const m = document.getElementById('profileDropdownMenu'); if (m) m.classList.remove('open'); }
function switchSettingsTab(tab) {
  const pp = document.getElementById('settingsPanelPref'), ps = document.getElementById('settingsPanelSec');
  const bp = document.getElementById('tabBtnPref'), bs = document.getElementById('tabBtnSec');
  if (!pp || !ps) return;
  const sec = tab === 'sec';
  pp.style.display = sec ? 'none' : 'block'; ps.style.display = sec ? 'block' : 'none';
  bp.classList.toggle('active', !sec); bs.classList.toggle('active', sec);
}
function togglePassword(id, btn) {
  const i = document.getElementById(id); if (!i) return;
  const show = i.type === 'password';
  i.type = show ? 'text' : 'password';
  btn.innerHTML = icon(show ? 'eyeoff' : 'eye', 17);
  btn.setAttribute('aria-label', show ? 'Sembunyikan kata sandi' : 'Lihat kata sandi');
}
/* Isi form login dengan akun demo */
function fillDemo(role) {
  const d = DEMO_ACCOUNTS.find(x => x.role === role); if (!d) return;
  const e = document.getElementById('email'), p = document.getElementById('password');
  if (e) e.value = d.email; if (p) p.value = d.password;
  const box = document.getElementById('authAlert'); if (box) box.innerHTML = '';
}
function showAlert(type, html) {
  const box = document.getElementById('authAlert');
  if (box) box.innerHTML = `<div class="alert alert-${type}">${html}</div>`;
}
const fd = e => { e.preventDefault(); return Object.fromEntries(new FormData(e.target).entries()); };

/* ---------- Aksi aplikasi ---------- */
const A = {
  flashData: { msg: '', err: '' },
  pending: false,
  ms: { service: 0, price: 0, weight: 1, metode: 'qris' },
  arsipYm: null,

  takeFlash() { const f = this.flashData; this.flashData = { msg: '', err: '' }; return f; },
  ok(msg) { this.flashData = { msg, err: '' }; render(); window.scrollTo(0, 0); },
  fail(err) { this.flashData = { msg: '', err }; render(); window.scrollTo(0, 0); },
  commit() {
    if (!saveDB()) { this.fail('Penyimpanan browser penuh atau diblokir. Unduh cadangan lalu arsipkan riwayat lama (menu Laporan Keuangan).'); return false; }
    return true;
  },
  who() { const u = currentUser(); if (!u) { go('/login'); } return u; },
  need(role) { const u = this.who(); return u && u.role === role ? u : null; },
  flush() { if (this.pending && !isBusy()) { this.pending = false; render(); } },

  /* ----- Auth ----- */
  login(e) {
    const f = fd(e); const email = (f.email || '').trim().toLowerCase();
    if (!email || !f.password) return showAlert('danger', 'Email dan kata sandi wajib diisi.');
    const u = db.users.find(x => x.email.toLowerCase() === email);
    if (!u) return showAlert('danger', 'Akun dengan email tersebut belum terdaftar. Silakan klik <b>Daftar sekarang</b> untuk membuat akun terlebih dahulu.');
    if (hashPw(f.password, u.salt) !== u.password) return showAlert('danger', 'Kata sandi salah. Gunakan fitur <b>Lupa kata sandi?</b> jika perlu mengatur ulang.');
    setSession(u.id, !!f.remember);
    go(ROLE_HOME[u.role]);
  },
  register(e) {
    const f = fd(e);
    const nama = (f.nama || '').trim(), email = (f.email || '').trim().toLowerCase();
    const role = ['pengguna', 'petugas', 'owner'].includes(f.role) ? f.role : 'pengguna';
    if (!nama || !email || !f.password) return showAlert('danger', 'Nama lengkap, email, dan kata sandi wajib diisi.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return showAlert('danger', 'Format email tidak valid.');
    if (f.password.length < 6) return showAlert('danger', 'Kata sandi minimal 6 karakter.');
    if (f.password !== f.confirm_password) return showAlert('danger', 'Konfirmasi kata sandi tidak cocok.');
    if (db.users.some(x => x.email.toLowerCase() === email)) return showAlert('danger', 'Email sudah terdaftar. Silakan masuk atau gunakan email lain.');

    // Kode akses hanya di codingan (tidak ditampilkan di UI).
    // Ganti nilai di bawah ini jika ingin kode berbeda.
    const STAFF_CODE = 'WASHSTAFF2026';
    const OWNER_CODE = 'WASHOWNER2026';
    const kode = (f.kode_akses || '').trim().toUpperCase();
    if (role === 'petugas') {
      if (!kode) return showAlert('danger', 'Peran Petugas memerlukan kode akses.');
      if (kode !== STAFF_CODE) return showAlert('danger', 'Kode akses petugas tidak valid.');
    }
    if (role === 'owner') {
      if (!kode) return showAlert('danger', 'Peran Owner memerlukan kode akses.');
      if (kode !== OWNER_CODE) return showAlert('danger', 'Kode akses owner tidak valid.');
    }

    const salt = newSalt();
    db.users.push({ id: nextId('user'), nama, email, no_hp: (f.no_hp || '').trim(), alamat: '', catatan_profil: '', notif_wa: 1, notif_email: 1, auto_refresh: 1, salt, password: hashPw(f.password, salt), role, created_at: Date.now() });
    if (!saveDB()) return showAlert('danger', 'Gagal menyimpan: penyimpanan browser diblokir atau penuh.');
    this.flashData = { msg: 'Akun berhasil dibuat! Silakan masuk dengan email dan kata sandi Anda.', err: '' };
    go('/login');
  },

  resetPw(e) {
    const f = fd(e); const email = (f.email || '').trim().toLowerCase();
    if (!email || !f.new_password) return showAlert('danger', 'Email dan kata sandi baru wajib diisi.');
    if (f.new_password.length < 6) return showAlert('danger', 'Kata sandi baru minimal 6 karakter.');
    if (f.new_password !== f.confirm_password) return showAlert('danger', 'Konfirmasi kata sandi tidak cocok.');
    if (isDemoEmail(email)) return showAlert('danger', 'Kata sandi akun demo bersifat tetap dan tidak bisa diatur ulang. Lihat daftar akun demo di halaman masuk.');
    const u = db.users.find(x => x.email.toLowerCase() === email);
    if (!u) return showAlert('danger', 'Email tidak ditemukan dalam sistem. Pastikan Anda sudah mendaftar.');
    u.salt = newSalt(); u.password = hashPw(f.new_password, u.salt);
    if (!saveDB()) return showAlert('danger', 'Gagal menyimpan perubahan.');
    this.flashData = { msg: 'Kata sandi berhasil diatur ulang! Silakan masuk dengan kata sandi baru.', err: '' };
    go('/login');
  },

  /* ----- Profil ----- */
  previewProfilePhoto(e) {
    const file = e.target.files && e.target.files[0];
    const preview = document.getElementById('profilePhotoPreview');
    if (!file || !preview) return;
    if (!/^image\/(png|jpeg|webp)$/.test(file.type) || file.size > 600 * 1024) {
      e.target.value = ''; preview.innerHTML = '';
      return this.fail('Foto harus JPG, PNG, atau WebP dan maksimal 600 KB.');
    }
    const reader = new FileReader();
    reader.onload = () => { preview.innerHTML = `<img src="${reader.result}" alt="Pratinjau foto profil">`; };
    reader.readAsDataURL(file);
  },
  saveProfile(e) {
    const u = this.who(); if (!u) return; const f = fd(e);
    const nama = (f.nama || '').trim(), email = (f.email || '').trim().toLowerCase();
    if (!nama || !email) return this.fail('Nama lengkap dan email tidak boleh kosong.');
    if (db.users.some(x => x.id !== u.id && x.email.toLowerCase() === email)) return this.fail('Email sudah digunakan oleh akun lain.');
    const fileInput = e.target.querySelector('input[name="foto_profil"]');
    const file = fileInput && fileInput.files && fileInput.files[0];
    const apply = foto => {
      Object.assign(u, { nama, email, no_hp: (f.no_hp || '').trim(), alamat: (f.alamat || '').trim(), catatan_profil: (f.catatan_profil || '').trim() });
      if (foto !== undefined) u.foto_profil = foto;
      if (this.commit()) this.ok('Profil akun berhasil diperbarui!');
    };
    if (!file) return apply(undefined);
    if (!/^image\/(png|jpeg|webp)$/.test(file.type) || file.size > 600 * 1024) return this.fail('Foto harus JPG, PNG, atau WebP dan maksimal 600 KB.');
    const reader = new FileReader();
    reader.onload = () => apply(reader.result);
    reader.onerror = () => this.fail('Foto profil gagal dibaca. Coba pilih file lain.');
    reader.readAsDataURL(file);
  },
  changePw(e) {
    const u = this.who(); if (!u) return; const f = fd(e);
    if (u.demo) return this.fail('Kata sandi akun demo bersifat tetap dan tidak bisa diubah. Daftar akun baru jika ingin sandi sendiri.');
    if (hashPw(f.old_password, u.salt) !== u.password) return this.fail('Kata sandi lama tidak sesuai.');
    if ((f.new_password || '').length < 6) return this.fail('Kata sandi baru minimal 6 karakter.');
    if (f.new_password !== f.confirm_password) return this.fail('Konfirmasi kata sandi baru tidak cocok.');
    u.salt = newSalt(); u.password = hashPw(f.new_password, u.salt);
    if (this.commit()) this.ok('Kata sandi akun berhasil diubah!');
  },
  saveSettings(e) {
    const u = this.who(); if (!u) return; e.preventDefault();
    const x = new FormData(e.target);
    u.notif_wa = x.has('notif_wa') ? 1 : 0; u.notif_email = x.has('notif_email') ? 1 : 0; u.auto_refresh = x.has('auto_refresh') ? 1 : 0;
    if (this.commit()) this.ok('Pengaturan akun berhasil disimpan!');
  },

  /* ----- Pelanggan: pesanan & pembayaran ----- */
  selectService(el) {
    document.querySelectorAll('.service-option-card').forEach(c => c.classList.remove('selected'));
    el.classList.add('selected');
    this.ms.service = parseInt(el.dataset.id, 10); this.ms.price = parseInt(el.dataset.price, 10);
    this.updateTotal();
  },
  changeWeight(d) {
    this.ms.weight = Math.max(1, Math.min(30, this.ms.weight + d));
    document.getElementById('weightDisplay').textContent = this.ms.weight + ' kg';
    this.updateTotal();
  },
  updateTotal() { const el = document.getElementById('totalPriceDisplay'); if (el) el.textContent = rp(this.ms.price * this.ms.weight); },
  selectPayment(method, el) {
    document.querySelectorAll('.pay-option').forEach(p => p.classList.remove('selected'));
    el.classList.add('selected');
    this.ms.metode = method;
    document.getElementById('payNoteText').textContent = method === 'qris' ? 'Akan menampilkan kode QRIS & batas waktu bayar' : 'Dibayar tunai saat cucian diserahkan di outlet';
  },
  createOrder(e) {
    const u = this.need('pengguna'); if (!u) return; const f = fd(e);
    const s = db.services.find(x => x.id === this.ms.service && x.is_active);
    if (!s) return this.fail('Layanan tidak valid.');
    const berat = Math.max(1, Math.min(30, this.ms.weight));
    const metode = this.ms.metode === 'tunai' ? 'tunai' : 'qris';
    const total = Math.round(s.harga_per_kg * berat);
    const no = nextId('orderNo'); const kode = 'WW-' + no;
    const now = new Date(); const yymmdd = String(now.getFullYear()).slice(2) + p2(now.getMonth() + 1) + p2(now.getDate());
    const rnd = Array.from({ length: 6 }, () => '0123456789ABCDEF'[Math.floor(Math.random() * 16)]).join('');
    const mid = parseInt(f.machine_id, 10); const mac = macOf(mid);
    const o = {
      id: nextId('order'), kode_order: kode, kode_ref: metode === 'qris' ? `QRIS-${yymmdd}-${rnd}` : `CASH-${yymmdd}-${no}`,
      qris_expires_at: metode === 'qris' ? Date.now() + 15 * 60000 : null, uang_diterima: null, kembalian: null,
      user_id: u.id, service_id: s.id, machine_id: mac && mac.status === 'idle' ? mac.id : null, berat_kg: berat, total_harga: total,
      catatan: (f.catatan || '').trim(), metode_bayar: metode, status_bayar: 'belum_bayar', status_order: 'menunggu',
      created_at: Date.now(), paid_at: null, completed_at: null
    };
    db.orders.push(o);
    addLog(o.machine_id, o.id, `Pesanan baru ${kode} dibuat oleh ${u.nama} (${metode === 'qris' ? 'Menunggu Pembayaran QRIS' : 'Bayar di Tempat'})`, u.nama);
    if (!saveDB()) { db.orders.pop(); return this.fail('Gagal menyimpan pesanan: penyimpanan browser penuh.'); }
    go('/customer/bayar?order=' + encodeURIComponent(kode));
  },
  confirmQris(id) {
    const u = this.need('pengguna'); if (!u) return;
    const o = ordOf(id); if (!o || o.user_id !== u.id || o.status_bayar === 'lunas') return;
    if (o.qris_expires_at && o.qris_expires_at <= Date.now()) return this.fail('Kode QRIS sudah kedaluwarsa. Terbitkan ulang kode baru.');
    o.status_bayar = 'lunas'; o.paid_at = Date.now(); o.uang_diterima = o.total_harga; o.kembalian = 0;
    addLog(o.machine_id, o.id, `Pembayaran QRIS pesanan ${o.kode_order} terverifikasi Lunas (${rp(o.total_harga)})`, u.nama);
    if (this.commit()) this.ok('Pembayaran QRIS berhasil dikonfirmasi Lunas! Pesanan siap diproses petugas.');
  },
  renewQris(id) {
    const u = this.need('pengguna'); if (!u) return;
    const o = ordOf(id); if (!o || o.user_id !== u.id || o.status_bayar === 'lunas') return;
    const now = new Date(); const yymmdd = String(now.getFullYear()).slice(2) + p2(now.getMonth() + 1) + p2(now.getDate());
    o.kode_ref = `QRIS-${yymmdd}-${Array.from({ length: 6 }, () => '0123456789ABCDEF'[Math.floor(Math.random() * 16)]).join('')}`;
    o.qris_expires_at = Date.now() + 15 * 60000;
    if (this.commit()) this.ok('Kode QRIS baru telah diterbitkan (berlaku 15 menit).');
  },

  /* ----- Petugas ----- */
  markPaid(e, id) {
    const u = this.need('petugas'); if (!u) return; const f = fd(e);
    const o = ordOf(id); if (!o || o.status_bayar === 'lunas') return;
    const tagihan = o.total_harga; const val = parseInt(f.uang_diterima, 10);
    const terima = !isNaN(val) && val >= tagihan ? val : tagihan; const kembali = Math.max(0, terima - tagihan);
    o.status_bayar = 'lunas'; o.paid_at = Date.now(); o.uang_diterima = terima; o.kembalian = kembali;
    addLog(null, o.id, `Pembayaran tunai pesanan ${o.kode_order} diterima (Lunas, Kembali ${rp(kembali)})`, u.nama);
    if (this.commit()) this.ok(`Pembayaran ${o.kode_order} Lunas. Kembalian: ${rp(kembali)}.`);
  },
  startMachine(e, id) {
    const u = this.need('petugas'); if (!u) return; const f = fd(e);
    const o = ordOf(id), m = macOf(parseInt(f.machine_id, 10));
    if (!o || o.status_order !== 'menunggu' || !m || m.status !== 'idle') return this.fail('Pesanan tidak valid atau mesin sedang digunakan.');
    const durasi = (svcOf(o.service_id) || {}).durasi_menit || 45;
    m.status = 'running'; m.current_order_id = o.id; m.end_time = Date.now() + durasi * 60000;
    o.machine_id = m.id; o.status_order = 'dicuci';
    addLog(m.id, o.id, `Petugas menyalakan ${m.nama_mesin} untuk pesanan ${o.kode_order} (${durasi} menit)`, u.nama);
    if (this.commit()) this.ok(`${m.nama_mesin} berhasil dijalankan untuk pesanan ${o.kode_order}.`);
  },
  toDrying(id) {
    if (!this.need('petugas')) return; const o = ordOf(id);
    if (!o || o.status_order !== 'dicuci') return;
    o.status_order = 'pengeringan';
    if (this.commit()) this.ok('Status pesanan diperbarui ke tahap Pengeringan.');
  },
  finishMachine(id) {
    const u = this.need('petugas'); if (!u) return; const m = macOf(id);
    if (m) {
      const o = ordOf(m.current_order_id);
      m.status = 'idle'; m.current_order_id = null; m.end_time = null; m.total_cycles++;
      if (o) { o.status_order = 'selesai'; o.completed_at = Date.now(); addLog(m.id, o.id, `${m.nama_mesin} diselesaikan petugas untuk pesanan ${o.kode_order}`, u.nama); }
    }
    if (this.commit()) this.ok('Siklus mesin selesai. Cucian siap diambil pelanggan.');
  },
  handover(id) {
    if (!this.need('petugas')) return; const o = ordOf(id);
    if (!o || o.status_order !== 'selesai') return;
    o.status_order = 'diambil';
    if (this.commit()) this.ok('Cucian telah diserahkan kepada pelanggan.');
  },

  /* ----- Owner: layanan ----- */
  updateService(e, id) {
    if (!this.need('owner')) return; const f = fd(e); const s = svcOf(id); if (!s) return;
    s.harga_per_kg = Math.max(0, parseInt(f.harga_per_kg, 10) || 0); s.durasi_menit = Math.max(1, parseInt(f.durasi_menit, 10) || 45); s.estimasi_teks = (f.estimasi_teks || '').trim();
    if (this.commit()) this.ok('Tarif dan durasi layanan berhasil diperbarui.');
  },
  addService(e) {
    if (!this.need('owner')) return; const f = fd(e);
    const nama = (f.nama_layanan || '').trim(); if (!nama) return this.fail('Nama layanan wajib diisi.');
    db.services.push({ id: nextId('service'), nama_layanan: nama, kategori: ['reguler', 'ekspres', 'cuci_basah'].includes(f.kategori) ? f.kategori : 'reguler', harga_per_kg: Math.max(0, parseInt(f.harga_per_kg, 10) || 0), durasi_menit: Math.max(1, parseInt(f.durasi_menit, 10) || 45), estimasi_teks: (f.estimasi_teks || '').trim(), deskripsi: (f.deskripsi || '').trim(), is_active: 1 });
    if (this.commit()) this.ok('Layanan baru berhasil ditambahkan.');
  },

  /* ----- Owner: arsip bulanan & cadangan ----- */
  exportMonth(ym) {
    if (!this.need('owner')) return;
    const list = db.orders.filter(o => ymOf(o.created_at) === ym).sort((a, b) => a.id - b.id);
    downloadFile(`riwayat-pesanan-${ym}.csv`, ordersToCSV(list));
  },
  openArsip(ym) {
    if (!this.need('owner')) return;
    const m = archivableByMonth().find(x => x.ym === ym); if (!m || !m.ok) return;
    this.arsipYm = ym;
    document.getElementById('arsipSub').textContent = ymLabel(ym);
    document.getElementById('arsipBody').innerHTML = `
      <p><strong>${m.ok} pesanan</strong> (Sudah Diambil &amp; Lunas, total <strong>${rp(m.pendapatan)}</strong>) akan dihapus dari riwayat aktif.</p>
      <p>Sebelum dihapus, file <b>CSV</b> berisi pesanan bulan ini otomatis terunduh. Simpan file itu baik-baik.</p>
      <p>Ringkasan bulan ini (jumlah pesanan, berat, pendapatan QRIS/tunai) tetap tersimpan di tabel rekap, sehingga <b>Total Pendapatan tidak berkurang</b>.</p>
      ${m.keep ? `<div class="alert alert-info" style="margin-bottom:0;">${m.keep} pesanan bulan ini belum selesai/lunas dan <b>tidak</b> ikut dihapus.</div>` : ''}
      <p style="color:var(--red-text); font-weight:600;">Tindakan ini tidak bisa dibatalkan.</p>`;
    document.getElementById('arsipConfirm').value = ''; document.getElementById('arsipGo').disabled = true;
    openModal('modalArsip');
  },
  arsipCheck() { document.getElementById('arsipGo').disabled = document.getElementById('arsipConfirm').value.trim() !== 'ARSIPKAN'; },
  doArsip() {
    const u = this.need('owner'); if (!u || !this.arsipYm) return;
    if (document.getElementById('arsipConfirm').value.trim() !== 'ARSIPKAN') return;
    const ym = this.arsipYm;
    const target = db.orders.filter(o => ymOf(o.created_at) === ym && o.status_order === 'diambil' && o.status_bayar === 'lunas').sort((a, b) => a.id - b.id);
    downloadFile(`arsip-pesanan-${ym}.csv`, ordersToCSV(target));
    const n = archiveMonth(ym, u.nama);
    this.arsipYm = null;
    closeModal('modalArsip');
    this.ok(`Riwayat ${ymLabel(ym)} diarsipkan: ${n} pesanan dibersihkan. Ringkasan tersimpan di tabel rekap.`);
  },
  exportBackup() {
    if (!this.need('owner')) return;
    downloadFile(`cadangan-washwash-${ymdOf(Date.now())}.json`, JSON.stringify(db, null, 1), 'application/json');
  },
  importBackup(e) {
    if (!this.need('owner')) return;
    const file = e.target.files && e.target.files[0]; e.target.value = '';
    if (!file) return;
    const rd = new FileReader();
    rd.onload = () => {
      try {
        const d = JSON.parse(rd.result);
        if (!d || !Array.isArray(d.users) || !Array.isArray(d.orders) || !Array.isArray(d.services) || !Array.isArray(d.machines) || !d.seq) throw new Error('format');
        if (!confirm('Pulihkan data dari file ini? Seluruh data di browser ini akan DIGANTI dengan isi cadangan.')) return;
        d.logs = d.logs || []; d.rekap = d.rekap || [];
        db = d;
        if (this.commit()) { clearSession(); this.flashData = { msg: 'Data berhasil dipulihkan. Silakan masuk kembali.', err: '' }; go('/login'); }
      } catch (err) { this.fail('File cadangan tidak valid.'); }
    };
    rd.readAsText(file);
  }
};

/* ---------- Router ---------- */
const ROUTES = {
  '/login': { pub: true, view: () => viewLogin() },
  '/register': { pub: true, view: () => viewRegister() },
  '/lupa': { pub: true, view: () => viewLupa() },
  '/customer/dashboard': { role: 'pengguna', view: (u) => viewCustDashboard(u) },
  '/customer/lacak': { role: 'pengguna', view: (u, q) => viewCustLacak(u, q) },
  '/customer/bayar': { role: 'pengguna', view: (u, q) => viewCustBayar(u, q) },
  '/staff/dashboard': { role: 'petugas', view: (u) => viewStaffDashboard(u) },
  '/staff/antrean': { role: 'petugas', view: (u, q) => viewStaffAntrean(u, q) },
  '/staff/mesin': { role: 'petugas', view: (u) => viewStaffMesin(u) },
  '/owner/dashboard': { role: 'owner', view: (u) => viewOwnerDashboard(u) },
  '/owner/laporan': { role: 'owner', view: (u, q) => viewOwnerLaporan(u, q) },
  '/owner/layanan': { role: 'owner', view: (u) => viewOwnerLayanan(u) },
  '/owner/mesin': { role: 'owner', view: (u) => viewOwnerMesin(u) },
  '/owner/kinerja': { role: 'owner', view: (u) => viewOwnerKinerja(u) }
};
const TITLES = { '/login': 'Masuk', '/register': 'Daftar Akun', '/lupa': 'Reset Kata Sandi', '/customer/dashboard': 'Dashboard Pelanggan', '/customer/lacak': 'Pantau & Lacak Status', '/customer/bayar': 'Detail Pembayaran', '/staff/dashboard': 'Dashboard Petugas', '/staff/antrean': 'Lihat Antrean', '/staff/mesin': 'Monitoring Mesin Digital Twin', '/owner/dashboard': 'Ringkasan operasional', '/owner/laporan': 'Lihat Laporan', '/owner/layanan': 'Kelola Layanan', '/owner/mesin': 'Monitoring Mesin', '/owner/kinerja': 'Pantau Kinerja' };

function parseHash() {
  const h = (location.hash || '').replace(/^#/, '') || '/';
  const [path, qs] = h.split('?');
  const q = {}; (qs || '').split('&').filter(Boolean).forEach(p => { const [k, v] = p.split('='); q[decodeURIComponent(k)] = decodeURIComponent(v || ''); });
  return { path, q };
}
function go(path) {
  const target = '#' + path;
  if (location.hash === target) render(); else location.hash = target;
}
let lastPath = null;
function render() {
  syncDigitalTwin();
  const { path, q } = parseHash();
  const user = currentUser();
  const app = document.getElementById('app');

  if (path === '/logout') { clearSession(); A.flashData = { msg: 'Anda telah berhasil keluar.', err: '' }; return go('/login'); }
  const route = ROUTES[path];
  if (!route) return go(user ? ROLE_HOME[user.role] : '/login');
  if (route.pub && user) return go(ROLE_HOME[user.role]);
  if (!route.pub && !user) return go('/login');
  if (route.role && user.role !== route.role) return go(ROLE_HOME[user.role]);

  app.innerHTML = route.view(user, q);
  document.title = `${TITLES[path]} - Wash Wash Laundry`;
  A.pending = false;
  const first = document.querySelector('.service-option-card');
  A.ms = { service: first ? parseInt(first.dataset.id, 10) : 0, price: first ? parseInt(first.dataset.price, 10) : 0, weight: 1, metode: 'qris' };
  if (path !== lastPath) window.scrollTo(0, 0);
  lastPath = path;
  tick();
}

/* ---------- Penyegaran otomatis (Digital Twin) ---------- */
function isBusy() {
  if (document.querySelector('.modal-backdrop.open')) return true;
  const a = document.activeElement;
  return !!(a && /^(INPUT|SELECT|TEXTAREA)$/.test(a.tagName) && a.closest('#app') && !a.closest('.auth-wrapper'));
}
function refresh() { if (isBusy()) { A.pending = true; return; } render(); }

function fmtClock(sec) { return String(Math.floor(sec / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0'); }
function tick() {
  const now = Date.now();
  document.querySelectorAll('[data-endtime]').forEach(el => {
    const end = parseInt(el.dataset.endtime, 10), total = parseInt(el.dataset.totalsec || '2700', 10);
    const diff = Math.ceil((end - now) / 1000);
    if (diff <= 0) { el.textContent = '00:00'; return; }
    el.textContent = fmtClock(diff);
    const bar = document.getElementById(el.dataset.bar);
    if (bar && total > 0) bar.style.width = Math.min(100, Math.max(5, Math.round((total - diff) / total * 100))) + '%';
  });
  document.querySelectorAll('svg[data-ww-scene]').forEach(el => {
    const ph = wwPhaseAt(el.dataset.kat, wwPct(parseInt(el.dataset.end, 10), parseInt(el.dataset.total, 10) || 2700, now), el.dataset.force);
    if (el.dataset.phase !== ph) el.dataset.phase = ph;
    document.querySelectorAll('[data-ww-label="' + el.id + '"]').forEach(l => { if (l.textContent !== WW_LABEL[ph]) l.textContent = WW_LABEL[ph]; });
    document.querySelectorAll('[data-ww-chips="' + el.id + '"]').forEach(box => {
      const names = wwList(el.dataset.kat).map(x => x[0]), at = names.indexOf(ph);
      box.querySelectorAll('[data-p]').forEach(c => { const i = names.indexOf(c.dataset.p); c.className = 'ww-chip ' + (i < at ? 'done' : i === at ? 'active' : ''); });
    });
  });
  const q = document.getElementById('qrisTimer');
  if (q) {
    const rem = Math.ceil((parseInt(q.dataset.qrisEnd, 10) - now) / 1000);
    if (rem <= 0) { q.textContent = '00:00'; refresh(); } else q.textContent = fmtClock(rem);
  }
}
setInterval(() => { if (syncDigitalTwin()) refresh(); tick(); }, 1000);

/* ---------- Mulai ---------- */
window.addEventListener('hashchange', render);
window.addEventListener('storage', e => {
  if (e.key === DB_KEY && e.newValue) { try { db = JSON.parse(e.newValue); refresh(); } catch (err) { /* abaikan */ } }
});
document.addEventListener('click', e => {
  if (e.target.classList && e.target.classList.contains('modal-backdrop')) { e.target.classList.remove('open'); A.flush(); }
  const w = document.getElementById('profileDropdownWrap');
  if (w && !w.contains(e.target)) closeProfileMenu();
});
document.addEventListener('focusout', () => setTimeout(() => A.flush(), 50));

document.addEventListener('DOMContentLoaded', () => {
  try {
    loadDB();
    if (!storageOK) {
      document.getElementById('app').innerHTML = '<div style="padding:40px; font-family:sans-serif;"><h2>Penyimpanan browser tidak tersedia</h2><p>Aplikasi ini menyimpan data di browser (localStorage). Matikan mode privat / izinkan penyimpanan situs, lalu muat ulang.</p></div>';
      return;
    }
    render();
  } catch (err) {
    if (window.__washWashBootError) window.__washWashBootError('Kesalahan: ' + (err && err.message ? err.message : err));
  }
});
vv
