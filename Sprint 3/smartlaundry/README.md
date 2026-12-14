# Wash Wash Laundry — Smart Laundry Digital Twin

Aplikasi web laundry multi-peran (Pelanggan, Petugas, Owner) berbasis HTML, CSS, dan JavaScript. Implementasi sprint ini masih **frontend-only** dan menyimpan data di `localStorage` browser. Cocok untuk demo/deploy GitHub Pages, belum menjadi sistem produksi dengan backend/database server.

## Akun dummy (demo)

Dibuat otomatis saat aplikasi dibuka, dan tampil di halaman masuk (klik untuk isi otomatis).
Tiap peran punya sandi sendiri. Sandi akun demo bersifat tetap (tidak bisa diubah/direset).

| Peran     | Email                  | Kata sandi     |
|-----------|------------------------|----------------|
| Pelanggan | pelanggan@washwash.id  | pelanggan123   |
| Petugas   | petugas@washwash.id    | petugas#2026   |
| Owner     | owner@washwash.id      | owner#2026     |

Ubah di `js/db.js` (konstanta `DEMO_ACCOUNTS`). Kode akses daftar petugas/owner tetap seperti di bawah.

---

## Kode akses (hanya di codingan)

Kode **tidak ditampilkan** di form atau UI. Nilai ada di `js/app.js` (fungsi `register`).

| Peran   | Kode akses     |
|---------|----------------|
| Petugas | `WASHSTAFF2026` |
| Owner   | `WASHOWNER2026` |

Saat daftar:
- **Pelanggan** → tanpa kode
- **Petugas / Owner** → isi kode di atas (kolom muncul setelah pilih peran)

Ganti kodenya di `js/app.js` jika perlu (cari `STAFF_CODE` dan `OWNER_CODE`).

---

## Alur akun

1. **Daftar** → pilih peran melalui kartu Pelanggan / Petugas / Owner
2. Jika Petugas/Owner → masukkan kode akses
3. **Masuk** dengan email & kata sandi (tanpa memilih peran di halaman masuk) → diarahkan ke dashboard sesuai peran
4. **Logout** dari sidebar

---

## Deploy GitHub Pages

1. Upload seluruh isi folder (pastikan `index.html` di root)
2. Settings → Pages → Deploy from branch → `main` / root
3. Buka URL yang diberikan GitHub

File `.nojekyll` sudah disertakan.

---

## Buka lokal

- Buka `index.html` dengan **Google Chrome**
- Jangan pakai Preview File Manager yang memblokir JavaScript

---

## Fitur utama

- Login, daftar, lupa kata sandi, logout
- Dashboard Pelanggan / Petugas / Owner
- Buat pesanan, pantau status, simulasi pembayaran QRIS / tunai
- Antrean & update status (Petugas)
- Monitoring mesin Digital Twin
- Kelola layanan, laporan, pantau kinerja (Owner)


## Catatan implementasi dan batasan demo

- Digital Twin pada versi ini adalah **simulator perangkat lunak**, bukan koneksi mesin fisik, IoT, MQTT, atau sensor sungguhan. Status dan hitung mundur diperbarui oleh aplikasi.
- Ilustrasi mesin cuci memiliki animasi tahapan **merendam, mencuci, membilas, memeras**, dan pengeringan. Tahap visual mengikuti progres siklus pesanan yang sedang berjalan.
- QRIS hanya berupa **simulasi tampilan kode dan konfirmasi demo**. Belum terhubung ke payment gateway dan tidak dapat menerima pembayaran sungguhan.
- Pendaftaran, pesanan, antrean, mesin, dan laporan memakai `localStorage`, sehingga data tersimpan di browser/perangkat masing-masing dan belum tersinkronisasi antarperangkat melalui server.
- Konfigurasi/tambah unit mesin oleh Owner (PBI-01) belum tersedia pada UI. Data unit mesin demo masih disediakan dari data awal aplikasi.
- Backend Node.js/Express dan database MySQL yang tertulis pada Project Charter merupakan rencana awal, bukan teknologi yang sudah digunakan pada implementasi Sprint 3.
