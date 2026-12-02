# Pekan Olahraga Mahasiswa 2026

## Identitas Mahasiswa
- **Nama:** Linda Arumsari
- **NIM:** 260040085
- **Kelas:** CA254
- **Mata Kuliah:** Pengembangan Web Sisi Klien 
- **Dosen:** Bapak Gede Sastrawangsa, S.T., M.T.

## Deskripsi Proyek
Proyek ini adalah aplikasi web front-end statis untuk portal informasi dan pendaftaran kegiatan **Pekan Olahraga Mahasiswa 2026**. Pengunjung dapat melihat daftar cabang olahraga, mendaftar sebagai peserta, dan melihat tabel peserta. Peserta yang telah mendaftar dapat melakukan login (simulasi) untuk melihat dashboard statistik jumlah peserta per cabang olahraga.

Variasi khusus NIM 260040085: Form mencatat **cabang olahraga** dan **kategori peserta**;
dashboard menampilkan **jumlah peserta per cabang**.

## Fitur Aplikasi
1. **Informasi Kegiatan:** Menampilkan daftar cabang olahraga beserta jadwal, lokasi, dan kuota.
2. **Pendaftaran Peserta:** Form dengan validasi sisi klien (wajib isi, NIM 9 digit, format email, nomor telepon, dan persetujuan).
3. **Tabel Peserta:** Menampilkan data pendaftar yang disimpan di `localStorage` dan dapat difilter berdasarkan cabang olahraga.
4. **Login Simulasi & Animasi Archery:** Proses login menggunakan `async/await` untuk mensimulasikan request server. Jika kredensial benar, animasi panah melesat ke target (archery) akan dimainkan sebelum diarahkan ke dashboard.
5. **Dashboard Peserta:** Menampilkan jumlah peserta per cabang olahraga dan data pendaftaran pengguna.
6. **CSS:** Variabel, Box Model, Flexbox, Grid, Responsif.
7. **Navigasi SPA (Single Page Application):** Berpindah antar halaman (Beranda, Cabang, Pendaftaran, Login) tanpa memuat ulang halaman.

## Petunjuk Menjalankan Aplikasi
1. Clone repository ini atau unduh file ZIP-nya.
2. Buka folder proyek di Visual Studio Code.
3. Buka file `index.html` menggunakan ekstensi **Live Server**, atau klik dua kali file `index.html` untuk membukanya langsung di browser.
4. Pastikan Anda sudah memiliki gambar `hero-trophy.jpg` di dalam folder `assets/`.

## Kredensial Demo
Gunakan data berikut untuk mencoba fitur login:
- **Username:** `peserta`
- **Password:** `olahraga2026`

## URL GitHub Pages
`https://keninda.github.io/Tugas-PekanOlahraga/`

## URL GitHub Repository
`https://github.com/Keninda/Tugas-PekanOlahraga/`

## Penjelasan Konsep Web
- **HTML Semantik:** Menggunakan tag `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, dan `<footer>` untuk struktur yang jelas.
- **CSS (Box Model, Flexbox, Grid):** 
  - *Box model* diterapkan pada form, tabel, dan kartu. 
  - *Flexbox* digunakan untuk menyusun navigasi, layout hero, dan mendorong footer ke bawah.
  - *CSS Grid* digunakan untuk layout kartu cabang olahraga dan statistik di dashboard.
- **JavaScript (ES6 & DOM):** Menggunakan `const`/`let`, *arrow function*, *template literals*, dan manipulasi DOM (seperti `getElementById` dan `addEventListener`).
- **Async/Await:** Digunakan pada `auth.js` (fungsi `fakeAuthRequest`) untuk mensimulasikan jeda jaringan saat login.
- **Web Storage:** Menggunakan `localStorage` untuk menyimpan data pendaftaran (`pom_registrations`) dan sesi login (`pom_session`). Jika data belum ada, aplikasi menanganinya dengan menampilkan pesan "Belum ada peserta".

## Catatan Keamanan
Aplikasi ini menggunakan token dummy yang disimpan di `localStorage` untuk keperluan simulasi pembelajaran. Metode ini **tidak aman untuk aplikasi produksi** karena `localStorage` rentan terhadap serangan XSS dan tidak memiliki validasi dari server. Pada aplikasi nyata, autentikasi harus divalidasi oleh backend dan token disimpan menggunakan HttpOnly Cookie.

**Proyek ini dibuat untuk memenuhi Tugas-1**
