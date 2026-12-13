# Wash Wash Laundry — Smart Laundry Digital Twin

Aplikasi web laundry multi-peran (Pelanggan, Petugas, Owner) yang **100% frontend** (HTML + CSS + JavaScript).  
Data disimpan di `localStorage` browser. Cocok di-deploy ke **GitHub Pages**.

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


---

## Alur akun

1. **Daftar** → pilih peran melalui kartu Pelanggan / Petugas / Owner
2. **Masuk** dengan email & kata sandi→ diarahkan ke dashboard sesuai peran
3. **Logout** dari sidebar

---

---

## Buka lokal

- Buka `index.html` dengan **Google Chrome**
- Jangan pakai Preview File Manager yang memblokir JavaScript

---

## Fitur utama

- Login, daftar, lupa kata sandi, logout
- Dashboard Pelanggan / Petugas / Owner
- Buat pesanan, pantau status, pembayaran QRIS / tunai
- Antrean & update status (Petugas)
- Monitoring mesin Digital Twin
- Kelola layanan, laporan, pantau kinerja (Owner)
