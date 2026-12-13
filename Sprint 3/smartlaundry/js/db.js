/* ==========================================================
   Wash Wash Laundry - "Database" berbasis localStorage
   Menggantikan MySQL/XAMPP. Semua data tersimpan di browser.
   ========================================================== */
'use strict';

const DB_KEY = 'ww_db_v1';
const SESSION_KEY = 'ww_session_v1';

/* ---------- Util umum ---------- */
function esc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
function rp(n) { return 'Rp ' + Math.round(Number(n) || 0).toLocaleString('id-ID'); }

const BULAN_PENDEK = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
const BULAN_PANJANG = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
const HARI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
const p2 = n => String(n).padStart(2, '0');

function fmtDate(ts) { const d = new Date(ts); return `${p2(d.getDate())} ${BULAN_PENDEK[d.getMonth()]} ${d.getFullYear()}`; }
function fmtDT(ts) { const d = new Date(ts); return `${fmtDate(ts)}, ${p2(d.getHours())}:${p2(d.getMinutes())}`; }
function fmtShortDT(ts) { const d = new Date(ts); return `${p2(d.getDate())} ${BULAN_PENDEK[d.getMonth()]} ${p2(d.getHours())}:${p2(d.getMinutes())}`; }
function tanggalIndo(ts) { const d = new Date(ts); return `${HARI[d.getDay()]}, ${p2(d.getDate())} ${BULAN_PANJANG[d.getMonth()]} ${d.getFullYear()}`; }
function ymOf(ts) { const d = new Date(ts); return `${d.getFullYear()}-${p2(d.getMonth() + 1)}`; }
function ymdOf(ts) { const d = new Date(ts); return `${ymOf(ts)}-${p2(d.getDate())}`; }
function ymLabel(ym) { const [y, m] = ym.split('-'); return `${BULAN_PANJANG[+m - 1]} ${y}`; }

/* Hash SHA-256 murni JS (sinkron, jalan di file:// maupun http://) */
function sha256(str) {
  const K = [0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
  const bytes = Array.from(new TextEncoder().encode(str));
  const l = bytes.length * 8;
  bytes.push(0x80);
  while (bytes.length % 64 !== 56) bytes.push(0);
  for (let i = 7; i >= 0; i--) bytes.push(i >= 4 ? 0 : (l >>> (i * 8)) & 0xff);
  const H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
  const rotr = (x, n) => (x >>> n) | (x << (32 - n));
  for (let o = 0; o < bytes.length; o += 64) {
    const w = new Array(64);
    for (let i = 0; i < 16; i++) w[i] = (bytes[o+i*4] << 24) | (bytes[o+i*4+1] << 16) | (bytes[o+i*4+2] << 8) | bytes[o+i*4+3];
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i-15], 7) ^ rotr(w[i-15], 18) ^ (w[i-15] >>> 3);
      const s1 = rotr(w[i-2], 17) ^ rotr(w[i-2], 19) ^ (w[i-2] >>> 10);
      w[i] = (w[i-16] + s0 + w[i-7] + s1) | 0;
    }
    let [a, b, c, d, e, f, g, h] = H;
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const t1 = (h + S1 + ch + K[i] + w[i]) | 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const mj = (a & b) ^ (a & c) ^ (b & c);
      const t2 = (S0 + mj) | 0;
      h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
    }
    H[0] = (H[0] + a) | 0; H[1] = (H[1] + b) | 0; H[2] = (H[2] + c) | 0; H[3] = (H[3] + d) | 0;
    H[4] = (H[4] + e) | 0; H[5] = (H[5] + f) | 0; H[6] = (H[6] + g) | 0; H[7] = (H[7] + h) | 0;
  }
  return H.map(x => (x >>> 0).toString(16).padStart(8, '0')).join('');
}
function newSalt() { return Math.random().toString(36).slice(2) + Date.now().toString(36); }
function hashPw(pw, salt) { return sha256('ww-laundry|' + salt + '|' + pw); }

/* ---------- Akun dummy (demo) ----------
   Tiap peran punya sandi sendiri-sendiri. Akun ini otomatis dibuat
   (kalau belum ada) setiap aplikasi dibuka, jadi selalu bisa dipakai login.
   Ganti email/sandi di sini kalau mau. */
const DEMO_ACCOUNTS = [
  { role: 'pengguna', nama: 'Pelanggan Demo', email: 'pelanggan@washwash.id', password: 'pelanggan123', no_hp: '081200000001' },
  { role: 'petugas',  nama: 'Petugas Demo',   email: 'petugas@washwash.id',   password: 'petugas#2026',  no_hp: '081200000002' },
  { role: 'owner',    nama: 'Owner Demo',     email: 'owner@washwash.id',     password: 'owner#2026',    no_hp: '081200000003' }
];
const isDemoEmail = email => DEMO_ACCOUNTS.some(d => d.email === String(email || '').trim().toLowerCase());

function ensureDemoAccounts() {
  let added = false;
  DEMO_ACCOUNTS.forEach(d => {
    if (db.users.some(u => u.email.toLowerCase() === d.email)) return;
    const salt = newSalt();
    db.users.push({ id: nextId('user'), nama: d.nama, email: d.email, no_hp: d.no_hp, alamat: '', catatan_profil: '', notif_wa: 1, notif_email: 1, auto_refresh: 1, salt, password: hashPw(d.password, salt), role: d.role, demo: true, created_at: Date.now() });
    added = true;
  });
  return added;
}

/* ---------- Data awal ---------- */
function seedDB() {
  // Akun dummy ditambahkan oleh ensureDemoAccounts(). Pesanan mulai kosong.
  return {
    v: 1,
    seq: { user: 1, service: 4, machine: 5, order: 1, orderNo: 1001, log: 1 },
    users: [],
    services: [
      { id: 1, nama_layanan: 'Cuci Kering Reguler', kategori: 'reguler', harga_per_kg: 7000, durasi_menit: 30, estimasi_teks: '1 - 2 Hari', deskripsi: 'Cuci bersih, pengeringan penuh, dan lipat rapi standar harian.', is_active: 1 },
      { id: 2, nama_layanan: 'Cuci Kering Ekspres', kategori: 'ekspres', harga_per_kg: 12000, durasi_menit: 20, estimasi_teks: '4 - 6 Jam', deskripsi: 'Prioritas antrean mesin dengan pengeringan cepat selesai di hari yang sama.', is_active: 1 },
      { id: 3, nama_layanan: 'Cuci Basah Saja', kategori: 'cuci_basah', harga_per_kg: 5000, durasi_menit: 25, estimasi_teks: '2 - 3 Jam', deskripsi: 'Pencucian dan bilas bersih tanpa pengeringan panas (siap jemur).', is_active: 1 }
    ],
    machines: [
      { id: 1, kode_mesin: 'M-01', nama_mesin: 'Mesin 01', kapasitas_kg: 15, status: 'idle', current_order_id: null, end_time: null, total_cycles: 0 },
      { id: 2, kode_mesin: 'M-02', nama_mesin: 'Mesin 02', kapasitas_kg: 15, status: 'idle', current_order_id: null, end_time: null, total_cycles: 0 },
      { id: 3, kode_mesin: 'M-03', nama_mesin: 'Mesin 03', kapasitas_kg: 15, status: 'idle', current_order_id: null, end_time: null, total_cycles: 0 },
      { id: 4, kode_mesin: 'M-04', nama_mesin: 'Mesin 04', kapasitas_kg: 20, status: 'idle', current_order_id: null, end_time: null, total_cycles: 0 }
    ],
    orders: [],
    logs: [],
    rekap: []
  };
}

let db = null;
let storageOK = true;

/* Perbaiki data lama/rusak di localStorage supaya aplikasi tidak crash.
   Kalau bentuknya terlalu beda, pakai data awal yang baru. */
function normalizeDB(d) {
  const base = seedDB();
  if (!d || typeof d !== 'object' || Array.isArray(d)) return base;
  ['users', 'services', 'machines', 'orders', 'logs', 'rekap'].forEach(k => { if (!Array.isArray(d[k])) d[k] = base[k]; });
  if (!d.services.length) d.services = base.services;
  if (!d.machines.length) d.machines = base.machines;
  if (!d.seq || typeof d.seq !== 'object') d.seq = {};
  const maxId = arr => arr.reduce((m, x) => Math.max(m, Number(x && x.id) || 0), 0);
  Object.keys(base.seq).forEach(k => {
    const list = { user: d.users, service: d.services, machine: d.machines, order: d.orders, log: d.logs }[k];
    const need = list ? maxId(list) + 1 : 1;
    if (!(d.seq[k] >= need)) d.seq[k] = Math.max(need, base.seq[k]);
  });
  d.users = d.users.filter(u => u && u.email && u.salt && u.password);
  return d;
}

function loadDB() {
  try {
    const raw = localStorage.getItem(DB_KEY);
    db = raw ? normalizeDB(JSON.parse(raw)) : seedDB();
  } catch (e) {
    // data rusak atau localStorage bermasalah: mulai dari data awal
    db = seedDB();
    try { localStorage.setItem(DB_KEY, '1'); localStorage.removeItem(DB_KEY); } catch (e2) { storageOK = false; }
  }
  ensureDemoAccounts();
  saveDB();
  return db;
}
function saveDB() {
  try { localStorage.setItem(DB_KEY, JSON.stringify(db)); return true; }
  catch (e) { storageOK = false; return false; }
}
function nextId(name) { return db.seq[name]++; }

/* ---------- Sesi login ---------- */
function getSessionId() {
  try {
    const s = sessionStorage.getItem(SESSION_KEY) || localStorage.getItem(SESSION_KEY);
    return s ? parseInt(s, 10) : null;
  } catch (e) { return null; }
}
function setSession(uid, remember) {
  try {
    sessionStorage.removeItem(SESSION_KEY); localStorage.removeItem(SESSION_KEY);
    (remember ? localStorage : sessionStorage).setItem(SESSION_KEY, String(uid));
  } catch (e) { /* abaikan */ }
}
function clearSession() {
  try { sessionStorage.removeItem(SESSION_KEY); localStorage.removeItem(SESSION_KEY); } catch (e) { /* abaikan */ }
}
function currentUser() {
  const id = getSessionId();
  return id ? db.users.find(u => u.id === id) || null : null;
}

/* ---------- Query helper ---------- */
const svcOf = id => db.services.find(s => s.id === id);
const usrOf = id => db.users.find(u => u.id === id);
const macOf = id => db.machines.find(m => m.id === id);
const ordOf = id => db.orders.find(o => o.id === id);

function addLog(machine_id, order_id, aktivitas, actor_name) {
  db.logs.push({ id: nextId('log'), machine_id: machine_id || null, order_id: order_id || null, aktivitas, actor_name: actor_name || 'Sistem', created_at: Date.now() });
  if (db.logs.length > 400) db.logs = db.logs.slice(-400);
}
const logsDesc = n => db.logs.slice().sort((a, b) => b.id - a.id).slice(0, n);

/* Digital Twin: mesin yang waktunya habis otomatis selesai */
function syncDigitalTwin() {
  const now = Date.now();
  let changed = false;
  db.machines.forEach(m => {
    if (m.status === 'running' && m.end_time && m.end_time <= now) {
      const o = ordOf(m.current_order_id);
      m.status = 'idle'; m.current_order_id = null; m.end_time = null; m.total_cycles++;
      if (o && (o.status_order === 'dicuci' || o.status_order === 'pengeringan')) {
        o.status_order = 'selesai'; o.completed_at = now;
        addLog(m.id, o.id, `${m.nama_mesin} selesai mencuci pesanan ${o.kode_order}`, 'Simulator Digital Twin');
      }
      changed = true;
    }
  });
  if (changed) saveDB();
  return changed;
}

/* ---------- Agregat (data aktif + rekap arsip) ---------- */
function stats() {
  const lunas = db.orders.filter(o => o.status_bayar === 'lunas');
  const sum = a => a.reduce((t, o) => t + o.total_harga, 0);
  const rk = (f) => db.rekap.reduce((t, r) => t + (r[f] || 0), 0);
  const selesaiAktif = db.orders.filter(o => o.status_order === 'selesai' || o.status_order === 'diambil').length;
  return {
    pendapatan: sum(lunas) + rk('pendapatan'),
    qris: sum(lunas.filter(o => o.metode_bayar === 'qris')) + rk('qris'),
    tunai: sum(lunas.filter(o => o.metode_bayar === 'tunai')) + rk('tunai'),
    piutang: sum(db.orders.filter(o => o.status_bayar === 'belum_bayar')),
    totalPesanan: db.orders.length + rk('jumlah_pesanan'),
    pesananSelesai: selesaiAktif + rk('jumlah_pesanan')   // pesanan yang diarsipkan sudah pasti selesai & lunas
  };
}
function revenueOnDay(ymd) {
  let t = db.orders.filter(o => o.status_bayar === 'lunas' && o.paid_at && ymdOf(o.paid_at) === ymd).reduce((s, o) => s + o.total_harga, 0);
  db.rekap.forEach(r => { if (r.harian && r.harian[ymd]) t += r.harian[ymd]; });
  return t;
}

/* ---------- Arsip bulanan (reset riwayat aman) ---------- */
function archivableByMonth() {
  const cur = ymOf(Date.now());
  const map = {};
  db.orders.forEach(o => {
    const ym = ymOf(o.created_at);
    if (ym >= cur) return;                       // bulan berjalan tidak boleh diarsipkan
    map[ym] = map[ym] || { ym, ok: 0, keep: 0, pendapatan: 0 };
    if (o.status_order === 'diambil' && o.status_bayar === 'lunas') { map[ym].ok++; map[ym].pendapatan += o.total_harga; }
    else map[ym].keep++;
  });
  return Object.values(map).sort((a, b) => b.ym.localeCompare(a.ym));
}
function ordersToCSV(list) {
  const head = ['Kode Order', 'Tanggal Dibuat', 'Pelanggan', 'Layanan', 'Berat (kg)', 'Metode', 'Total (Rp)', 'Status Bayar', 'Waktu Bayar', 'Status Cucian', 'Mesin', 'Catatan'];
  const q = v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
  const rows = list.map(o => [
    o.kode_order, fmtDT(o.created_at), (usrOf(o.user_id) || {}).nama || '-', (svcOf(o.service_id) || {}).nama_layanan || '-', o.berat_kg,
    o.metode_bayar === 'qris' ? 'QRIS' : 'Tunai', o.total_harga, o.status_bayar === 'lunas' ? 'Lunas' : 'Belum Lunas',
    o.paid_at ? fmtDT(o.paid_at) : '', o.status_order, (macOf(o.machine_id) || {}).nama_mesin || '', o.catatan || ''
  ].map(q).join(','));
  return '﻿' + [head.map(q).join(','), ...rows].join('\r\n');
}
function downloadFile(name, content, type) {
  const blob = new Blob([content], { type: type || 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = name; document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(url); a.remove(); }, 500);
}
/* Hapus pesanan selesai+lunas pada bulan ym, simpan ringkasannya ke rekap */
function archiveMonth(ym, by) {
  const target = db.orders.filter(o => ymOf(o.created_at) === ym && o.status_order === 'diambil' && o.status_bayar === 'lunas');
  if (!target.length) return 0;
  let r = db.rekap.find(x => x.ym === ym);
  if (!r) { r = { ym, jumlah_pesanan: 0, pendapatan: 0, qris: 0, tunai: 0, berat_kg: 0, harian: {}, diarsipkan_pada: Date.now(), diarsipkan_oleh: by }; db.rekap.push(r); }
  target.forEach(o => {
    r.jumlah_pesanan++; r.pendapatan += o.total_harga; r.berat_kg += Number(o.berat_kg);
    if (o.metode_bayar === 'qris') r.qris += o.total_harga; else r.tunai += o.total_harga;
    const d = ymdOf(o.paid_at || o.created_at); r.harian[d] = (r.harian[d] || 0) + o.total_harga;
  });
  r.diarsipkan_pada = Date.now(); r.diarsipkan_oleh = by;
  const ids = new Set(target.map(o => o.id));
  db.orders = db.orders.filter(o => !ids.has(o.id));
  // log mesin pada bulan itu ikut dibersihkan
  db.logs = db.logs.filter(l => ymOf(l.created_at) !== ym && !ids.has(l.order_id));
  addLog(null, null, `Riwayat ${ymLabel(ym)} diarsipkan (${target.length} pesanan dibersihkan)`, by);
  saveDB();
  return target.length;
}

/* ---------- QR (port dari qr_image.php, digambar di canvas) ---------- */
function qrDataURL(payload, scale = 9, border = 2) {
  const data = String(payload).slice(0, 17);
  const N = 21;
  const grid = Array.from({ length: N }, () => Array(N).fill(null));
  const finder = (r0, c0) => {
    for (let r = -1; r <= 7; r++) for (let c = -1; c <= 7; c++) {
      const rr = r0 + r, cc = c0 + c;
      if (rr < 0 || rr >= N || cc < 0 || cc >= N) continue;
      if (r === -1 || r === 7 || c === -1 || c === 7) grid[rr][cc] = 0;
      else if (r === 0 || r === 6 || c === 0 || c === 6) grid[rr][cc] = 1;
      else if (r >= 2 && r <= 4 && c >= 2 && c <= 4) grid[rr][cc] = 1;
      else grid[rr][cc] = 0;
    }
  };
  finder(0, 0); finder(0, N - 7); finder(N - 7, 0);
  for (let i = 8; i < N - 8; i++) {
    if (grid[6][i] === null) grid[6][i] = i % 2 === 0 ? 1 : 0;
    if (grid[i][6] === null) grid[i][6] = i % 2 === 0 ? 1 : 0;
  }
  grid[N - 8][8] = 1;
  const fmt = [1,1,1,0,1,1,1,1,1,0,0,0,1,0,0];
  for (let i = 0; i < 6; i++) grid[i][8] = fmt[i];
  grid[7][8] = fmt[6]; grid[8][8] = fmt[7]; grid[8][7] = fmt[8];
  for (let i = 9; i < 15; i++) grid[8][14 - i] = fmt[i];
  for (let i = 0; i < 8; i++) grid[N - 1 - i][8] = fmt[i];
  for (let i = 8; i < 15; i++) grid[8][N - 15 + i] = fmt[i];

  const bits = [0, 1, 0, 0];
  const bytes = Array.from(new TextEncoder().encode(data)).slice(0, 17);
  for (let b = 7; b >= 0; b--) bits.push((bytes.length >> b) & 1);
  bytes.forEach(by => { for (let b = 7; b >= 0; b--) bits.push((by >> b) & 1); });
  for (let k = 0; k < 4; k++) if (bits.length < 136) bits.push(0);
  while (bits.length % 8 !== 0) bits.push(0);
  const pad = [0xEC, 0x11]; let pi = 0;
  while (bits.length < 136) { const pb = pad[pi++ % 2]; for (let b = 7; b >= 0; b--) bits.push((pb >> b) & 1); }
  let acc = 0x5A;
  const baseLen = bits.length;
  for (let i = 0; i < baseLen; i += 8) {
    let val = 0;
    for (let j = 0; j < 8; j++) val = (val << 1) | bits[i + j];
    acc = (((acc << 1) ^ val ^ (acc >> 7)) & 0xFF);
    for (let b = 7; b >= 0; b--) bits.push((acc >> b) & 1);
  }
  let ptr = 0, col = N - 1, up = true;
  while (col > 0) {
    if (col === 6) col--;
    const rows = []; for (let i = 0; i < N; i++) rows.push(up ? N - 1 - i : i);
    rows.forEach(r => [0, -1].forEach(off => {
      const c = col + off;
      if (grid[r][c] === null) {
        let v = bits[ptr % bits.length]; ptr++;
        if ((r + c) % 2 === 0) v ^= 1;
        grid[r][c] = v;
      }
    }));
    col -= 2; up = !up;
  }
  const size = (N + border * 2) * scale;
  const cv = document.createElement('canvas'); cv.width = cv.height = size;
  const ctx = cv.getContext('2d');
  ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, size, size);
  ctx.fillStyle = '#0F172A';
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (grid[y][x] === 1) ctx.fillRect((x + border) * scale, (y + border) * scale, scale, scale);
  return cv.toDataURL('image/png');
}
