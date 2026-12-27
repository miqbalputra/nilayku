# Referensi UI/UX CBT Universitas Terbuka (UT)

Dokumen ini merangkum referensi publik untuk pola UI/UX **Web SUO/CBT (UO-UT)** dan
**Mobile (UOBM)** Universitas Terbuka. Dipakai sebagai inspirasi alur dan tata letak,
bukan untuk menyalin aset/identitas visual UT.

## Sumber publik

1. **Panduan UOMK & TAP Semi Online Proctoring (PDF)**
   https://majene.ut.ac.id/wp-content/uploads/2025/09/Panduan-UOMK-dan-TAP-Mahasiswa.pdf
   - Screenshot portal UO-UT, modal login NIM, halaman verifikasi + tata tertib,
     halaman soal web, konfirmasi selesai, dan halaman hasil.
2. **Aplikasi resmi "Sistem Ujian Online" UT (Google Play)**
   https://play.google.com/store/apps/details?id=com.suo_mobile
   - Tiga screenshot mobile: login peserta, layar ujian dengan timer, dan
     Riwayat Jawaban.
3. **Video panduan UOBM UT**
   https://www.youtube.com/watch?v=xB6JjPLHP24
   - Alur izin perangkat, NIM, tata tertib, sandi peserta/petugas, layar ujian,
     status jawaban hijau/oranye, dan hasil (jumlah benar + pelanggaran).
4. **Panduan Automated Online Proctoring (AOP)**
   https://manado.ut.ac.id/wp-content/uploads/2026/06/PANDUAN_PENGGUNAAN_AOP.pdf
   - Safe Exam Browser, webcam/mikrofon, dan pairing kamera kedua via QR.
5. **Portal UO-UT** https://suo.ut.ac.id/ dan panduan simulasi UORP UT Aceh
   https://aceh.ut.ac.id/uorp/
6. **Buku Saku Layanan UT Online**
   https://www.ut.ac.id/wp-content/uploads/2024/12/Buku_Saku_3_Mengakses_Layanan_UT_Online_ed2_compressed.pdf

## Pola UI/UX yang tercatat

### Web (SUO/UO-UT)
- Portal awal: logo UT, judul "UJIAN ONLINE", tiga tile menu besar
  (**UO Mahasiswa UT**, **Simulasi Ujian**, **Unduh/Unggah BJU**).
- Login: modal putih di atas latar blur, field **Nomor Identitas**, tombol kirim
  dan **BATAL**.
- Verifikasi: header biru muda berisi identitas ujian (masa, UPBJJ, ruang, sesi,
  NIM, nama, jenis kelamin), input **Sandi Peserta** dan **Sandi Petugas**,
  tombol oranye **VERIFIKASI**, tata tertib dua kolom.
- Halaman soal: header institusional dengan identitas, info ujian, dan kotak
  **Sisa Waktu**; pilihan jawaban A–E di bar atas; tombol kuning **PETUNJUK
  MENJAWAB SOAL UJIAN**; sidebar nomor soal; counter "No. X dari Y".
- Konfirmasi selesai: pertanyaan tegas dengan dua tombol (lanjut mengerjakan /
  sudah selesai).
- Hasil: layar ringkas berisi jumlah jawaban benar dari total soal.

### Mobile (UOBM / aplikasi Sistem Ujian Online)
- Login peserta: header **UO-UT Mobile**, kartu login, field nomor identitas,
  tombol **BATAL** dan **MASUK**.
- Layar ujian: identitas + NIM di atas, kartu **Sisa Waktu** menonjol, indikator
  soal/halaman, tombol jawaban A–E berbentuk kartu, panel petunjuk menjawab.
- **Riwayat Jawaban**: ringkasan **Sudah Dijawab** (hijau) dan **Belum Dijawab**
  (oranye), grid nomor soal, tombol **Kembali ke Soal** dan **Selesai Ujian**.
- Hasil: jumlah jawaban benar dan jumlah pelanggaran.

## Penerapan di Nilayku

Nilayku mempertahankan brand Slate + Precision Blue dan alur yang sudah ada
(login username/password → konfirmasi data peserta → daftar ujian → Kode Pengawas →
identitas & tata tertib → ujian). Pola UT yang diadopsi di seluruh layar siswa:

- **Halaman awal (`/`)**: pemilihan **Portal Siswa** dan **Portal Guru & Admin**,
  mengikuti semangat halaman awal UO-UT dengan tile menu dan tautan cepat
  **Simulasi Ujian**, **Panduan & Tata Tertib**, serta **Aplikasi Android**.
- **Simulasi Ujian (`/simulasi`)**: latihan publik client-side tanpa login/backend
  dan tanpa pencatatan — intro, timer, soal contoh, navigasi, Riwayat Jawaban,
  konfirmasi selesai, hasil + pembahasan, dan ulangi simulasi.
- **Login / AuthPortal**: badge "Portal Ujian Siswa", judul dan petunjuk login,
  serta tile cepat **Simulasi Ujian**, **Panduan Ujian**, dan **Aplikasi Android**.
- **Konfirmasi Data Peserta (`/s/identity`)**: data diri lengkap otomatis dari
  respons login + `GET /student/me/profile` (foto, nama, username, NIS, kode siswa,
  jenis kelamin, tempat/tanggal lahir, kelas, asal sekolah).
- **Daftar Ujian (`/s/exams`)**: strip identitas peserta + kelas/username/NIS dan
  tautan ke data peserta; ringkasan status dan daftar ujian tetap seperti semula.
- **Mulai Ujian (`/s/exams/:id/start`)**: stepper dua langkah (Kode Pengawas →
  Data Peserta & Tata Tertib), identitas peserta lengkap termasuk jenis kelamin,
  serta kode ujian pada panel ringkasan.
- **Layar Ujian (`/s/attempt/:id`)**: kartu timer menonjol di strip mobile dan panel
  desktop; identitas peserta + kelas pada panel desktop; modal mobile
  **Riwayat Jawaban** dengan kartu ringkasan hijau/oranye, grid 5 kolom, serta
  tombol **Kembali ke Soal** dan **Selesai Ujian**.
- **Ringkasan Jawaban (`/s/attempt/:id/review`)**: strip identitas peserta dan
  istilah status **Sudah Dijawab / Belum Dijawab**.
- **Hasil (`/s/attempt/:id/done`)**: kartu hasil menampilkan **Informasi Perolehan
  Jumlah Jawaban Benar** (X DARI Y SOAL) saat nilai dirilis, identitas peserta,
  dan pesan terima kasih institusional.
- **Riwayat (`/s/history`)**: strip identitas peserta dan tautan data peserta;
  ringkasan total/rata-rata serta tabel riwayat tetap dipertahankan.
- Semantik warna tetap konsisten: hijau = sudah dijawab, oranye/kuning = ragu-ragu,
  netral = belum dijawab (warna oranye UT tidak dipakai untuk "belum dijawab"
  agar tidak bertabrakan dengan status ragu-ragu Nilayku).
