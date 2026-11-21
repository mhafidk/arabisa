# Usulan Peningkatan & Roadmap Arabisa

Dokumen ini merangkum ide-ide fitur, peningkatan pengalaman pengguna (UX), dan pengembangan kurikulum untuk aplikasi **Arabisa**, tetap berpegang teguh pada prinsip utama: **100% offline, tanpa akun, tanpa iklan, dan menjaga privasi pengguna**.

---

## 1. Prioritas Utama (High Impact — Inti Pembelajaran)

### 1.1. Pelafalan Audio / TTS Bahasa Arab
* **Latar Belakang:** Pengguna belajar secara otodidak tanpa bimbingan guru langsung, sehingga sering merasa ragu terhadap makhraj huruf dan intonasi harakat yang benar.
* **Solusi Teknis:**
  * Integrasi Web Speech API (`window.speechSynthesis` dengan `lang: 'ar-SA'`) atau Capacitor Text-to-Speech plugin.
  * Berjalan 100% lokal di perangkat (memanfaatkan Arabic Voice Data bawaan Android / Google Speech Services) tanpa memerlukan server atau koneksi internet.
  * Dilengkapi tombol pengatur kecepatan bicara (misalnya: `0.8x` untuk pemula dan `1.0x` untuk kecepatan normal).
* **Penerapan pada Layar:**
  * Tombol speaker pada kartu flashcard (`/deck/[id]`).
  * Tombol dengarkan pada daftar kosakata (`/kosakata`).
  * Ikon audio pada contoh kalimat dan dialog materi (`/lesson/[id]`).

### 1.2. Model Latihan Interaktif Baru (Melampaui Pilihan Ganda)
* **Latar Belakang:** Latihan saat ini hanya berupa pilihan ganda 4 opsi. Variasi bentuk latihan sangat diperlukan untuk menguji pemahaman struktur tata bahasa.
* **Bentuk Latihan Baru:**
  * **Susun Kata (*Sentence Scramble*):** Menyusun potongan kata acak menjadi kalimat yang benar (misalnya `بَيْتٌ` + `هَذَا` $\rightarrow$ `هَذَا بَيْتٌ`). Melatih pemahaman konsep *Mubtada' - Khabar* dan *Na'at - Man'ut*.
  * **Tebak Harakat / I'rab:** Memilih harakat akhir yang tepat (misalnya: `فِي الْمَسْجِدِ` vs `فِي الْمَسْجِدُ`), krusial pada materi *Huruf Jar* dan *Idhafah*.
  * **Bank Kesalahan (*Mistake Review* / Remedial):** Menyimpan soal-soal latihan yang pernah salah dijawab ke dalam memori lokal, lalu menyediakan mode kuis khusus untuk mengulang soal yang belum dikuasai.

### 1.3. Penjadwalan Spaced Repetition (Kartu Jatuh Tempo / *Due Today*)
* **Latar Belakang:** Struktur kotak Leitner (Box 0–5) sudah tersimpan di `src/lib/progress.svelte.ts`, namun belum memiliki indikator kartu yang jatuh tempo untuk diulang hari ini.
* **Solusi Teknis:**
  * Tentukan interval pengulangan per kotak (misal: Box 1 = 1 hari, Box 2 = 3 hari, Box 3 = 7 hari, Box 4 = 14 hari, Box 5 = 30 hari).
  * Tampilkan kartu ringkasan di beranda: *"X kartu perlu diulang hari ini"*.
  * Membangun kebiasaan belajar harian (*daily habit loop*) yang terukur tanpa membuat pengguna kewalahan.

---

## 2. Peningkatan Kosakata & Kamus

### 2.1. Filter Pelajaran & Kategori pada Menu Kosakata
* **Deskripsi:** Halaman `/kosakata` saat ini melakukan pencarian teks bebas. Menambahkan filter dropdown/chip per pelajaran (Pelajaran 1–10) serta kategori kata (*Isim*, *Huruf*, *Profesi*, *Tempat*) akan mempermudah pengguna mencari kata yang relevan dengan bab yang sedang dipelajari.

### 2.2. Tampilan Pasangan Tunggal & Jamak (*Mufrad - Jamak*)
* **Deskripsi:** Bahasa Arab memiliki pola *jam' taksir* (jamak tak beraturan) yang perlu dihafal berdampingan dengan bentuk tunggalnya. Menampilkan kedua bentuk secara jelas pada detail kartu kosakata.

### 2.3. Fitur Tandai Kosakata Favorit / Sulit (Bookmark/Star)
* **Deskripsi:** Memberikan tombol bintang pada kartu kata agar pengguna dapat menandai kata-kata yang sulit diingat dan membuat set flashcard khusus dari kata-kata yang ditandai.

---

## 3. Keamanan Data & Personalisasi Pengguna

### 3.1. Ekspor & Impor Kemajuan (*Backup & Restore JSON*)
* **Latar Belakang:** Karena Arabisa beroperasi offline tanpa server akun, pengguna berisiko kehilangan *streak* dan riwayat hafalan jika berganti perangkat atau membersihkan penyimpanan aplikasi.
* **Solusi Teknis:**
  * Tombol "Cadangkan Data" pada halaman pengaturan/tentang yang mengunduh file `arabisa-backup-YYYY-MM-DD.json`.
  * Tombol "Pulihkan Data" untuk membaca kembali file JSON ke `localStorage`.
  * 100% berpihak pada privasi data pengguna tanpa backend.

### 3.2. Target Belajar Harian (*Daily Study Goal*)
* **Deskripsi:** Pengguna dapat menentukan target harian (misal: 5, 10, atau 20 kartu per hari). Saat target tercapai, berikan animasi konfirmasi penyelesaian harian.

---

## 4. Pelengkap Konten Kurikulum

### 4.1. Kelanjutan Bab Madinah Book 1 (Pelajaran 11–23)
* **Deskripsi:** Saat ini aplikasi mencakup Pelajaran 1–10. Melengkapi sisa materi Madinah Book 1:
  * Pelajaran 11–13: Isim Dhomir Munfashil & Muttashil (Kata Ganti Orang).
  * Pelajaran 14–16: Jamak Mudzakkar/Muannats Salim & Jamak Taksir.
  * Pelajaran 17–19: Bentuk Angka 1–10 dan penggunaannya dengan Ma'dud.
  * Pelajaran 20–23: Pengantar Fi'il Madhi (Kata Kerja Lampau) dan Isim Maushul.

### 4.2. Tabel Ringkasan Kaidah (Grammar Cheat Sheet)
* **Deskripsi:** Halaman rujukan cepat satu tampilan berisi intisari kaidah:
  * Isim Isyarah (`هَذَا` / `هَذِهِ` / `ذَلِكَ` / `تِلْكَ`)
  * Daftar Huruf Jar dan hukum kasrah pada isim setelahnya
  * Kaidah Mudhaf & Mudhaf Ilaih (tanpa tanwin & tanpa alif lam)
  * Tabel Dhomir (kata ganti orang)

---

## 5. Sentuhan Rasa (Micro-interactions & Aksesibilitas)

### 5.1. Umpan Balik Haptik (*Haptic Feedback*)
* Getaran halus pada ponsel saat kartu flashcard dibalik, saat kartu ditandai benar/salah, atau saat kuis selesai.
* Menggunakan `navigator.vibrate` untuk web/PWA dan Capacitor Haptics untuk Android native.

### 5.2. Ukuran Font Arab Dinamis
* Opsi slider atau pengatur ukuran teks Arab pada menu pengaturan bagi pengguna lanjut usia atau mereka yang membutuhkan ukuran harakat yang lebih besar dan renggang agar nyaman dibaca.
