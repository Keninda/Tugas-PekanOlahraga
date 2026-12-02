# Skenario Pengujian (Testing) - Pekan Olahraga Mahasiswa

Dokumen ini berisi daftar skenario pengujian manual untuk memastikan seluruh fitur aplikasi berjalan dengan baik.

**Penguji:** Linda Arumsari (NIM 260040085)
**Tanggal Pengujian:** 02 Desember 2026
**Browser:** Chrome / Firefox / Edge.

## 1. Pengujian Navigasi (Single Page Application)
| ID | Skenario | Langkah | Hasil Diharapkan | Status |
|:---|:---|:---|:---|:---|
| N<br>01 | Pindah ke Halaman Cabang | Klik menu "Cabang" | Gambar piala hilang, daftar kartu cabang muncul. | ✅ Lulus |
| N<br>02 | Kembali ke Beranda | Klik menu "Beranda" | Halaman kembali menampilkan gambar piala dan teks sambutan. | ✅ Lulus |
| N<br>03 | Tombol Daftar Hero | Klik tombol "Daftar Sekarang" di Beranda | Langsung diarahkan ke halaman Form Pendaftaran. | ✅ Lulus 

## 2. Pengujian Form Pendaftaran & Validasi
| ID | Skenario | Langkah | Hasil Diharapkan | Status |
|:---|:---|:---|:---|:---|
| F-01 | Kolom Kosong | Klik "Kirim Pendaftaran" tanpa mengisi form | Muncul pesan error merah di bawah kolom yang wajib diisi. | ✅ Lulus |
| F-02 | Format NIM Salah | Isi NIM dengan huruf atau kurang dari 9 digit | Muncul pesan "NIM harus 9 digit angka". | ✅ Lulus |
| F-03 | Format Email Salah | Isi email tanpa tanda @ (contoh: "email.com") | Muncul pesan "Format email tidak valid". | ✅ Lulus |
| F-04 | Cabang belum dipilih | Biarkan "-- Pilih Cabang --" | Error "Pilih cabang olahraga" | Sesuai | ✅ Lulus |
| F-05 | Kategori belum dipilih | Biarkan default | Error "Pilih kategori peserta" | Sesuai | ✅ Lulus |
| F-06 | Checkbox tidak dicentang | Isi semua, biarkan checkbox | Error "Anda harus menyetujui ketentuan" | Sesuai | ✅ Lulus |
| F-07 | Pendaftaran Sukses | Isi semua data dengan benar, centang setuju, lalu klik Kirim | Muncul notifikasi sukses, data tersimpan, dan otomatis pindah ke tabel peserta. | ✅ Lulus |
| F-08 | Duplikat NIM+cabang | Daftar NIM sama di cabang sama 2x | Error "NIM ini sudah terdaftar pada cabang tersebut" | Sesuai | ✅ Lulus |


## 3. Pengujian Filter Tabel Peserta
| ID | Skenario | Langkah | Hasil Diharapkan | Status |
|:---|:---|:---|:---|:---|
| T-01 | Filter Otomatis | Daftar peserta di cabang "Futsal", lalu lihat tabel | Tabel hanya menampilkan peserta Futsal. | ✅ Lulus |
| T-02 | Filter dari Kartu Cabang | Di halaman Cabang, klik salah satu kartu (misal: Basket) | Halaman pindah ke tabel yang hanya menampilkan peserta Basket. | ✅ Lulus |
| T-03 | Data Kosong | Klik cabang yang belum ada pendaftarnya | Tabel menampilkan pesan "Belum ada peserta untuk kategori ini". | ✅ Lulus |
| T-04 | Persistensi | Refresh halaman | Data tetap ada (localStorage) | Sesuai | ✅ Lulus |

## 4. Pengujian Login Simulasi & Animasi
| ID | Skenario | Langkah | Hasil Diharapkan | Status |
|:---|:---|:---|:---|:---|
| L-01 | Login Gagal | Masukkan username/password asal | Muncul pesan error "Username atau password salah". | ✅ Lulus |
| L-02 | Login Sukses & Animasi | Masukkan `peserta` / `olahraga2026` | Animasi panah (archery) berjalan, lalu masuk ke Dashboard. | ✅ Lulus |
| L-03 | Logout | Di Dashboard, klik tombol "Logout" | Sesi dihapus, halaman kembali ke Beranda. | ✅ Lulus |


## Kesimpulan
Seluruh skenario pengujian di atas berstatus **Lulus**. Aplikasi berjalan sesuai dengan fungsionalitas yang diharapkan, baik dari sisi antarmuka (UI) maupun logika (JavaScript)
