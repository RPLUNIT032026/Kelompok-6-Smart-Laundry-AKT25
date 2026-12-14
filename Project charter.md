
# Project Charter — Smart Laundry Digital Twin

## 1. Latar Belakang
Smart Laundry merupakan rancangan aplikasi berbasis web yang membantu pengelolaan layanan laundry melalui teknologi Digital Twin. Sistem dirancang untuk memantau status mesin, estimasi waktu pencucian, antrean, pesanan, serta pembayaran secara digital.

Pada tahap awal, Digital Twin menggunakan simulator perangkat lunak tanpa perangkat IoT fisik.

## 2. Tujuan Proyek
- Memantau status dan ketersediaan mesin laundry.
- Menampilkan estimasi waktu pencucian.
- Mengelola data pelanggan dan pesanan.
- Mengelola pembayaran dan riwayat transaksi.
- Memantau kapasitas dan antrean laundry.
- Menyediakan dashboard operasional.

## 3. Ruang Lingkup Sistem
Sistem mencakup:
1. Login dan logout pengguna.
2. Monitoring mesin menggunakan Digital Twin.
3. Pengelolaan pelanggan dan pesanan.
4. Pengelolaan pembayaran digital.
5. Monitoring kapasitas dan antrean.
6. Dashboard dan laporan operasional.

Pengembangan fitur dilakukan secara bertahap sesuai Product Backlog.

## 4. Pengguna Sistem
- Pelanggan: Membuat pesanan dan memantau layanan.
- Petugas: Mengelola pesanan, pembayaran, dan operasional.
- Owner: Memantau mesin, transaksi, dan laporan.

Mesin laundry bukan aktor pengguna, melainkan sumber data yang direpresentasikan melalui simulator.

## 5. Metodologi
- Metode: Agile Scrum.
- Durasi Sprint: 2 minggu.
- Manajemen Proyek: GitHub Projects.
- Pemodelan Sistem: UML.

## 6. Teknologi
- Platform: Aplikasi Web.
- Frontend: HTML, CSS, JavaScript.
- Backend: Node.js dan Express (rencana awal Sprint 1; pada implementasi Sprint 3 diganti aplikasi frontend-only agar bisa dijalankan tanpa server).
- Database: MySQL (rencana awal; pada implementasi Sprint 3 memakai `localStorage` browser).
- Digital Twin: Simulator mesin laundry.

## 7. Tahapan Pengembangan
### Sprint 1
Perencanaan proyek, analisis kebutuhan, rancangan UI/UX, database, dan struktur awal sistem.

### Sprint 2
Pemodelan sistem menggunakan diagram UML berdasarkan kebutuhan yang telah ditetapkan.

### Sprint Selanjutnya
Implementasi, integrasi, pengujian, dan penyempurnaan fitur.

## 8. Tim Pengembang
| Nama | NIM |
|---|---|
| Ilma Zakiyah | 250504151 |
| Rati Rifa | 250504152 |
| M. Syauqan Athaya | 250504164 |
