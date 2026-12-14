# UI/UX Design — Smart Laundry Digital Twin

## 1. Tujuan dan ruang lingkup

Merancang antarmuka responsif untuk tiga aktor: **Pelanggan, Petugas, dan Owner**. Sistem mengelola pesanan dan pembayaran, serta menampilkan **Digital Twin mesin cuci** (status, sisa waktu, dan tahap siklus).

Data mesin pada tahap ini berasal dari **simulasi di aplikasi** (timer per mesin), bukan sensor fisik.

**Prinsip penting:** status **pesanan**, **pembayaran**, dan **mesin** adalah tiga informasi berbeda dan ditampilkan terpisah.

## 2. Prinsip UX

- Antarmuka sederhana, ramah, dan responsif untuk HP maupun desktop.
- Halaman masuk **tidak memilih peran**. Peran ditentukan oleh akun; pemilihan peran hanya ada saat **Daftar**. Halaman milik peran lain tidak bisa dibuka (dialihkan ke dashboard sendiri).
- Warna status selalu didampingi teks pada badge.
- Aksi penting (kirim pesanan, proses mesin, konfirmasi pembayaran) memberi pesan berhasil atau gagal.
- Mesin ditampilkan dengan ilustrasi yang berubah menurut tahap siklus agar mudah dipahami sekilas.

## 3. Design System

### 3.1 Palet warna (token CSS di `css/style.css`)

| Token | Hex | Penggunaan |
|---|---|---|
| `--primary` | `#6395F8` | Tombol utama, tautan, progres |
| `--primary-dark` | `#4B7EE8` | Hover, judul aksen, garis ilustrasi mesin |
| `--primary-soft` | `#EEF4FF` | Latar menu aktif, badge biru, chip |
| `--primary-border` | `#D6E4FF` | Garis aksen |
| `--bg-page` | `#F7F9FC` | Latar aplikasi |
| `--white` | `#FFFFFF` | Kartu, sidebar, topbar, modal |
| `--text-dark` | `#1E293B` | Teks utama |
| `--text-muted` | `#64748B` | Teks penjelas, header tabel |
| `--text-light` | `#94A3B8` | Teks redup |
| `--border` | `#E2E8F0` | Garis kartu, tabel, input |
| `--amber-bg` / `--amber-text` | `#FFFBEB` / `#D97706` | Menunggu, belum bayar, peringatan |
| `--green-bg` / `--green-text` | `#ECFDF5` / `#059669` | Selesai, lunas |
| `--red-bg` / `--red-text` | `#FEF2F2` / `#DC2626` | Kesalahan, tombol Logout |

Tema yang tersedia hanya **mode terang**.

### 3.2 Tipografi dan komponen

- Font: **Plus Jakarta Sans** (Google Fonts), cadangan `-apple-system`, `BlinkMacSystemFont`, `sans-serif`.
- **Kartu:** latar putih, radius `--radius-lg` (20 px), border `--border`, bayangan tipis `--shadow-sm`, padding 22 px. Judul kartu 16 px tebal, subjudul 12,5 px.
- **Badge:** `badge-blue`, `badge-green`, `badge-amber`, `badge-red`, `badge-gray`; selalu berisi teks.
- **Tombol:** `btn-primary`, `btn-outline`, `btn-soft`, `btn-success`, ukuran `btn-sm` dan `btn-block`.
- **Stepper pesanan:** langkah selesai, aktif, dan berikutnya dibedakan warna.
- **Kartu mesin:** nama + badge status, ilustrasi mesin (SVG animasi), hitungan mundur besar, info pesanan, batang progres, label tahap siklus.
- **Navigasi:** sidebar putih lebar 250 px dengan logo, topbar dengan menu akun (avatar foto atau inisial). Di layar kecil sidebar menjadi menu geser.
- **Logo:** `logo-washwash.png` (halaman masuk) dan `logo-icon.png` (sidebar). Logo tidak boleh diubah atau diganti ikon lain.
- **Pilihan peran** (halaman Daftar dan tab Pengaturan): tombol pil (`role-pill`).
- Animasi mengikuti pengaturan *reduced motion* pengguna.

### 3.3 Aturan Status Sistem

| Kategori | Status (nilai di kode) | Tampilan | Badge |
|---|---|---|---|
| Pesanan | `menunggu` | Menunggu Antrean (pelanggan) / Menunggu Mesin (petugas) | Kuning |
| Pesanan | `dicuci` | Sedang Dicuci (pelanggan) / Proses Cuci (petugas) | Biru |
| Pesanan | `pengeringan` | Pengeringan | Biru |
| Pesanan | `selesai` | Selesai (pelanggan) / Siap Diambil (petugas) | Hijau |
| Pesanan | `diambil` | Sudah Diambil | Abu |
| Mesin | `idle` | Siap Pakai | Abu |
| Mesin | `running` | Berjalan (sisa waktu, pesanan, tahap siklus) | Biru |
| Pembayaran | `belum_bayar` | Menunggu QRIS atau Bayar di Tempat | Kuning |
| Pembayaran | `lunas` | Lunas (QRIS atau TUNAI) | Hijau |

Aturan lintas status (sesuai aplikasi):

- Status pesanan, pembayaran, dan mesin ditampilkan terpisah (badge terpisah).
- Pesanan harus **Lunas** sebelum diproses ke mesin dan sebelum diserahkan ke pelanggan; jika belum, tombol aksi diganti pesan "Konfirmasi pembayaran dulu".
- Petugas memproses pesanan **Menunggu** ke mesin yang **Siap Pakai**; mesin menjadi **Berjalan** dan pesanan menjadi **Dicuci**.
- Petugas dapat menekan **Tahap Pengeringan**; pesanan menjadi **Pengeringan**.
- Saat timer habis, mesin otomatis kembali **Siap Pakai** dan pesanan otomatis **Selesai (Siap Diambil)**. Petugas juga bisa menekan **Selesaikan Siklus** lebih awal.
- Petugas menekan **Serahkan ke Pelanggan**; pesanan menjadi **Sudah Diambil**.
- QRIS berlaku 15 menit; jika kedaluwarsa tampil tombol **Terbitkan Ulang Kode QRIS**.
- Pembayaran tunai dikonfirmasi petugas dengan mengisi uang diterima; kembalian dihitung otomatis.
- Status "Gagal" untuk pembayaran belum ada (kasus gagal diwakili QRIS kedaluwarsa).

## 4. Sitemap

<img width="1417" height="616" alt="sitemap2 drawio" src="https://github.com/user-attachments/assets/d2421057-15d7-4e87-8e4a-726c81dbe973" />

**Sitemap sesuai aplikasi (nama menu persis seperti di sidebar):**

| Area | Menu / halaman |
|---|---|
| Publik | Masuk · Daftar Akun · Reset Kata Sandi (Lupa kata sandi) |
| Pelanggan | **Dashboard** · **Buat Pesanan** (modal) · **Pantau / Lacak Status** (Daftar Pesanan) · Detail Pesanan (modal) · **Detail Pembayaran / Invoice QRIS / Instruksi Bayar di Tempat** (halaman pembayaran) |
| Petugas | **Dashboard** · **Lihat Antrean** · **Monitoring Mesin Digital Twin** |
| Owner | **Dashboard** · **Monitoring Mesin** · **Lihat Laporan** · **Kelola Layanan** · **Pantau Kinerja** |
| Semua peran | Menu akun (klik nama/avatar kanan atas): **Profil Akun** (dengan foto profil) · **Pengaturan** (tab Preferensi dan Ubah Kata Sandi) · Pusat Bantuan · Kebijakan Privasi · Syarat & Ketentuan Layanan · Logout |

Pengaturan memakai satu modal untuk semua peran; isi tab Preferensi menyesuaikan peran.

## 5. User Flow

### 5.1 Login

<img width="862" height="652" alt="use flow drawio" src="https://github.com/user-attachments/assets/8240fe60-e893-4a59-8f3a-ddd1679348a2" />

Alur teks sesuai aplikasi:

1. Isi **email** dan **kata sandi** (opsional centang "Ingat saya"). Akun demo bisa diisi otomatis dari kotak akun demo.
2. Sistem mencocokkan kata sandi (disimpan sebagai hash). Jika email belum terdaftar, tampil pesan agar mendaftar; jika kata sandi salah, tampil pesan salah kata sandi dan saran memakai **Lupa kata sandi?**.
3. Berhasil: diarahkan ke dashboard sesuai peran akun.
4. **Daftar:** isi nama, email, kata sandi (minimal 6 karakter), konfirmasi kata sandi, dan pilih peran (Pelanggan, Petugas, Owner). **Petugas dan Owner memerlukan kode akses.**
5. **Lupa kata sandi:** masukkan email terdaftar lalu atur kata sandi baru. Akun demo bersifat tetap.

### 5.2 Pelanggan

<img width="415" height="872" alt="pelanggan drawio" src="https://github.com/user-attachments/assets/7d750514-e89b-400d-ad45-473119fbff34" />

Masuk -> Dashboard -> **Buat Pesanan Baru** (layanan, berat, mesin opsional, catatan, metode bayar) -> **Kirim Pesanan** -> bila QRIS: halaman Invoice QRIS (15 menit, tombol konfirmasi simulasi) -> pantau di Dashboard atau **Pantau / Lacak Status** (stepper dan animasi mesin saat diproses) -> ambil cucian -> lihat Detail Pembayaran.

### 5.3 Petugas dan Owner

- **Petugas:** Dashboard (monitoring mesin dan antrean) -> **Lihat Antrean** -> konfirmasi pembayaran tunai (isi uang diterima) -> **Proses di mesin** (pilih mesin Siap Pakai) -> **Tahap Pengeringan** -> mesin selesai -> **Serahkan ke Pelanggan**. Di **Monitoring Mesin Digital Twin** petugas melihat kartu mesin dan log aktivitas.
- **Owner:** Dashboard (pendapatan 7 hari, transaksi terbaru, log mesin) -> **Monitoring Mesin** (status, utilisasi, log) -> **Lihat Laporan** (buku kas, arsip bulanan dengan ekspor CSV, cadangan data) -> **Kelola Layanan** (tambah layanan, ubah tarif) -> **Pantau Kinerja** (aktivitas petugas, siklus per mesin).

## 6. Wireframe halaman

> Wireframe berupa teks agar mudah dibuat ulang di Figma atau Draw.io. Warna dan tipografi mengikuti Bagian 3.

### 6.1 Login dan Daftar

```text
+-----------------------------------+--------------------------------------+
| smart laundry digital twin        |  Selamat datang kembali              |
| WASH WASH LAUNDRY                 |  Email        [____________________] |
| (teks sambutan)                   |  Kata sandi   [__________] [Lihat]   |
| [ logo Wash Wash Laundry ]        |  [ ] Ingat saya    Lupa kata sandi?  |
| (latar gradasi biru muda)         |  [          Masuk          ]         |
|                                   |  Akun demo (klik untuk isi otomatis) |
|                                   |  Belum punya akun? Daftar sekarang   |
+-----------------------------------+--------------------------------------+
Mobile: panel kiri disembunyikan.
Daftar: Nama, Email, Kata sandi, Konfirmasi kata sandi, pilihan peran
        [Pelanggan] [Petugas] [Owner], Kode akses (hanya Petugas/Owner).
```

### 6.2 Pelanggan — Dashboard dan Pantau / Lacak Status

```text
+-----------+---------------------------------------------------------------+
| [logo]    | Dashboard Pelanggan                    (P) Halo, Budi v        |
| WASH WASH | Buat Harimu Lebih Santai        [ + Buat Pesanan Baru ]        |
| Dashboard | Estimasi Ruang Tunggu (SIMULASI)                               |
| Buat      | Pelacakan Pesanan Aktif                                        |
|  Pesanan  |  [ilustrasi mesin + label tahap]  Kode - Layanan - Total - Bayar|
| Pantau /  |  [Rendam][Cuci][Bilas][Peras][Kering]  (penanda tahap)         |
|  Lacak    |  stepper status pesanan                                        |
| Status    | Riwayat Pesanan Terbaru (tabel + tombol Detail)                |
+-----------+---------------------------------------------------------------+
Pantau / Lacak Status: Daftar Pesanan (semua pesanan pelanggan) dan detail.
```

### 6.3 Pelanggan — Buat Pesanan (modal)

```text
+---------------------------------------------------+
| Buat Pesanan Baru                              [x] |
| Pilih Jenis Layanan Mesin                          |
| (o) Cuci Kering Reguler   Rp7.000/kg               |
| ( ) Cuci Kering Ekspres   Rp12.000/kg              |
| ( ) Cuci Basah Saja       Rp5.000/kg               |
| Perkiraan Berat Cucian (Kg)   [ - ]  4 kg  [ + ]   |
| Pilih Unit Mesin Tersedia [Otomatis oleh Petugas v]|
| Catatan Tambahan (opsional)                        |
| Metode Pembayaran (o) QRIS ( ) Bayar di Tempat     |
| Total Estimasi Biaya                    Rp28.000    |
| [ Batal ]                     [ Kirim Pesanan ]    |
+---------------------------------------------------+
```

Pelanggan mengisi perkiraan berat **1 sampai 30 kg**; total = harga per kg x berat. Daftar mesin hanya memuat mesin yang **Siap Pakai**.

### 6.4 Pelanggan — Pembayaran

```text
Invoice QRIS (halaman)                    Bayar di Tempat / Detail Pembayaran
+--------------------------------+        +-------------------------------+
| Invoice Pembayaran QRIS        |        | Instruksi Bayar di Tempat     |
| Kode order - Layanan - Berat   |        | (serahkan cucian ke kasir)    |
| [ kode QR ]  Total Rp48.000    |        | Detail Pembayaran bila Lunas  |
| Selesaikan dalam 14:32         |        | [ Cetak ]                     |
| [Konfirmasi Pembayaran QRIS    |        +-------------------------------+
|  Selesai] (simulasi)           |
| Kedaluwarsa: [Terbitkan Ulang] |
+--------------------------------+
```

### 6.5 Petugas — Dashboard, Antrean, dan Monitoring Mesin

```text
+-----------+---------------------------------------------------------------+
| [logo]    | Dashboard Petugas                [Simulasi aktif] (P) Petugas v |
| Dashboard | KPI: Antrean Masuk | Diproses Mesin | Siap Diambil | ...       |
| Lihat     | Monitoring mesin IoT                                          |
|  Antrean  |  [kartu mesin + ilustrasi + sisa waktu + label tahap]          |
| Monitoring| Antrean pesanan                                               |
|  Mesin IoT|  Kode | Pelanggan | Layanan | Berat | Status | Bayar | Aksi    |
+-----------+---------------------------------------------------------------+
Aksi: Proses di mesin · Tahap Pengeringan · Serahkan ke Pelanggan
      · konfirmasi pembayaran tunai (uang diterima).
Monitoring Mesin Digital Twin: Status unit mesin cuci simulasi (kartu mesin, tombol
      Selesaikan Siklus) dan Log aktivitas mesin terkini.
```

### 6.6 Owner — Dashboard, Mesin, Laporan, Layanan, Kinerja

```text
Dashboard:          Pendapatan 7 Hari Terakhir · Transaksi Terbaru · Log Machine History
Monitoring Mesin:   Status & Utilisasi Unit Mesin (kartu mesin) · Log Machine History
Lihat Laporan:      Buku Kas & Rincian Transaksi · Arsip & Bersihkan Riwayat Bulanan
                    (ekspor CSV per bulan) · Cadangan Data
Kelola Layanan:     kartu layanan (Reguler / Ekspres / Cuci Basah), ubah tarif · Tambah Layanan Laundry
Pantau Kinerja:     Aktivitas Petugas · Siklus per Mesin
```

### 6.7 Kartu mesin — animasi tahap siklus

```text
+------------------------------+
| Mesin 01            [Berjalan]|
| [ilustrasi]   32:10          |
|  (berganti   Sisa waktu siklus|
|   per tahap) Mencuci dengan   |
|              sabun            |
| WW-1001 - Budi (4 kg)        |
| [=====-------] progres       |
+------------------------------+
```

Ilustrasi dan labelnya berubah mengikuti tahap (lihat Bagian 9.2).

## 7. Contoh alur halaman

> Gambar berikut adalah **sketsa alur halaman**, bukan screenshot aplikasi.

<img width="923" height="541" alt="alur halaman drawio" src="https://github.com/user-attachments/assets/eda54089-4d2f-487a-a21a-e0b405beb8cf" />

## 8. Kondisi antarmuka (UI States)

| Kondisi | Perilaku UI |
|---|---|
| Loading | Data dari penyimpanan lokal sehingga tampil seketika. Jika nanti memakai backend: skeleton/spinner "Memuat data…" |
| Data kosong | Judul tebal + penjelasan satu baris, mis. "Belum ada cucian aktif", "Belum ada riwayat pesanan tercatat" |
| Login gagal | Kotak merah di atas form: pesan email belum terdaftar, atau kata sandi salah dengan saran Lupa kata sandi |
| Validasi form | Kotak merah, mis. "Format email tidak valid.", "Kata sandi minimal 6 karakter." |
| Gagal menyimpan | Pesan merah bila penyimpanan browser penuh atau diblokir |
| Kesalahan aplikasi | Layar "belum bisa dibuka" + tombol reset/muat ulang |
| Pembayaran belum terverifikasi | Badge kuning **Menunggu QRIS** atau **Bayar di Tempat**; Lunas hanya tampil setelah dikonfirmasi |
| QRIS kedaluwarsa | Pesan kedaluwarsa + tombol **Terbitkan Ulang Kode QRIS (15 Menit)** |
| Mesin tidak berjalan | Kartu mesin Siap Pakai: hitungan 00:00, drum kosong, tanpa animasi |
| Akses ditolak | Membuka halaman milik peran lain dialihkan ke dashboard peran sendiri |

## 9. Catatan kesesuaian dan pekerjaan lanjutan

### 9.1 Yang sudah diselaraskan dengan aplikasi Sprint 3

Dokumen ini sudah mengikuti aplikasi untuk hal berikut: warna dan font (Bagian 3.1, 3.2), tanpa mode gelap, login tanpa tab jenis akun dan pesan login gagal, label status pesanan, status mesin, aturan lintas status, nama menu dan halaman (Bagian 4), serta fitur akun (Profil Akun, Pengaturan dengan tab Preferensi dan Ubah Kata Sandi).

### 9.2 Animasi tahap siklus mesin

Kartu mesin (petugas dan owner) dan dashboard pelanggan menampilkan ilustrasi mesin yang berganti animasi menurut tahap, dengan label tahap dan penanda tahap untuk pelanggan. Tahap mengikuti jenis layanan dan sisa waktu siklus:

| Layanan | Tahap (persen waktu) |
|---|---|
| Cuci Kering Reguler | Rendam 0-12 · Cuci 12-50 · Bilas 50-68 · Peras 68-80 · Kering 80-100 |
| Cuci Kering Ekspres | Cuci 0-50 · Bilas 50-68 · Peras 68-80 · Kering 80-100 (tanpa rendam) |
| Cuci Basah Saja | Rendam 0-25 · Cuci 25-70 · Bilas 70-100 (tanpa pengeringan panas) |

Bila petugas menekan **Tahap Pengeringan**, ilustrasi langsung berpindah ke tahap Kering (untuk layanan yang punya pengeringan).

### 9.3 Belum ada di aplikasi (rencana lanjutan)

| Hal | Kondisi sekarang | Tindak lanjut |
|---|---|---|
| Status mesin Perbaikan dan Nonaktif; konfigurasi unit mesin (PBI-01); panel ubah status (PBI-04); rekap penggunaan per mesin (PBI-05) | Mesin hanya Siap Pakai dan Berjalan; data awal 4 unit; baru ada total siklus dan log | Dikerjakan di sprint lanjutan |
| Pesanan QRIS belum dibayar tidak boleh diproses; pesanan harus Lunas sebelum diserahkan | Sudah ada: `startMachine` dan `handover` menolak pesanan yang belum Lunas | Selesai |
| Pembatalan pesanan oleh pelanggan, Manajemen Karyawan, Info Usaha, lonceng notifikasi | Belum ada | Rencana sprint lanjutan |
| Penguncian login setelah 5 kali gagal; pesan login yang tidak membedakan penyebab | Belum ada | Tambah di aplikasi |
| Label simulasi | Badge "MQTT terhubung" sudah dihapus; label SIMULASI ada di kartu Estimasi Ruang Tunggu dan QRIS | Selesai |
| Kode akses daftar Petugas/Owner | Tertulis di `js/app.js` dan README | Pindahkan dari repositori publik (ke backend) |
| Penyimpanan data | `localStorage` per browser; tidak tersinkron antar perangkat | Backend + database pada pengembangan lanjutan |
| Status pembayaran Gagal | Belum ada | Tambah bila memakai payment gateway |
| Diagram gambar (Bagian 4, 5.1, 5.2, 7) dan UML Sprint 2 | Gambar draw.io belum diperiksa terhadap aplikasi | Periksa dan ekspor ulang bila berbeda |
