# Panduan Publikasi Google Play Store: Arabisa (`com.mhk.arabisa`)

Dokumen ini berisi teks siap pakai untuk **Store Listing**, daftar **Aset Grafis**, panduan **Data Safety & Kebijakan**, serta perintah untuk membuat **Signed Android App Bundle (`.aab`)**.

---

## 1. Aset Grafis yang Sudah Disiapkan

Seluruh aset grafis di bawah ini sudah tersedia dan memenuhi syarat rasio serta resolusi Google Play Store:

| Aset                                 | Lokasi File                                   | Spesifikasi                                                       |
| :----------------------------------- | :-------------------------------------------- | :---------------------------------------------------------------- |
| **App Icon (Play Store)**            | `docs/playstore/icon-512-playstore.png`       | 512 × 512 px PNG (Full-bleed square, sesuai syarat Google Play)   |
| **Feature Graphic**                  | `docs/playstore/feature-graphic-1024x500.png` | 1024 × 500 px PNG                                                 |
| **Screenshot Ponsel (6 gambar)**     | `docs/playstore/screenshots/phone/*.png`      | 1080 × 1920 px PNG (Beranda, Materi, Flashcard, Kuis, Kamus, Pengaturan) |
| **Screenshot Tablet 7" (6 gambar)**  | `docs/playstore/screenshots/tablet-7/*.png`   | 1200 × 1920 px PNG (Rasio 10:16 untuk tablet kecil)               |
| **Screenshot Tablet 10" (6 gambar)** | `docs/playstore/screenshots/tablet-10/*.png`  | 1600 × 2560 px PNG (Rasio 10:16 untuk tablet besar)               |
| **Android Adaptive & Legacy Icons**  | `android/app/src/main/res/mipmap-*`           | `mdpi` s/d `xxxhdpi` + XML vector                                 |
| **Android Splash Screens**           | `android/app/src/main/res/drawable*`          | Portrait & Landscape `mdpi` s/d `xxxhdpi`                         |

> **Catatan pembaruan screenshot:**  
> Seluruh 18 tangkapan layar di atas dibuat otomatis dari aplikasi menggunakan skrip `scripts/generate-screenshots.js` (dapat dijalankan ulang dengan `node scripts/generate-screenshots.js`).

---

## 2. Teks Store Listing (Bahasa Indonesia: `id`)

### Nama Aplikasi (Maks. 30 karakter)

```text
Arabisa: Belajar Bahasa Arab
```

_(28 karakter)_

### Deskripsi Singkat / Short Description (Maks. 80 karakter)

```text
Belajar kaidah dasar, kosakata, flashcard & latihan bahasa Arab 100% offline.
```

_(77 karakter)_

### Deskripsi Lengkap / Full Description (Maks. 4.000 karakter)

```text
Arabisa membantu kamu mempelajari dasar-dasar bahasa Arab secara bertahap dalam bahasa Indonesia langsung dari ponsel, tanpa iklan, tanpa perlu membuat akun, dan 100% dapat digunakan secara offline.

Materi pembelajaran di dalam Arabisa disusun dan diadaptasi dari Jilid 1 dan Jilid 2 seri "Madinah Arabic Reader" (Durūs al-Lughah al-ʿArabiyyah li-Ghayr an-Nāṭiqīna bihā) karya Dr. V. Abdur Rahim, mantan Profesor Bahasa Arab di Universitas Islam Madinah.

Fitur utama Arabisa:

• Materi kaidah & percakapan bertahap (23 pelajaran: Jilid 1 & 2)
Pelajari struktur kalimat bahasa Arab dari dasar (Isim Isyarah, Ma'rifah & Nakirah, Huruf Jar, Idhafah, Mubtada' & Khabar, Na'at & Man'ut, Dhamir, Jamak Berakal & Tak Berakal, Mutsanna, Bilangan 1 sampai 10, hingga Mamnu' Minash-Sharf) dengan penjelasan bahasa Indonesia, teks Arab berharakat lengkap, dan transliterasi Latin.

• Audio pelafalan bahasa Arab offline
Dengarkan pelafalan 986 kosakata, bentuk jamak, konsep utama, dan contoh kalimat dalam suara pria bahasa Arab dengan pilihan kecepatan 0.8x (lambat untuk pemula) atau 1.0x (normal) tanpa butuh koneksi internet.

• Flashcard hafalan dengan metode Leitner
Hafalkan kosakata bahasa Arab menggunakan sistem pengulangan berjarak (Leitner Box). Kartu yang belum kamu hafal muncul lebih sering hingga tercapai status Dikuasai. Kamu juga bisa menandai kata-kata sulit ke dalam dek khusus Kosakata Disimpan.

• Latihan soal pilihan ganda, susun kata, dan tebak harakat
Uji pemahamanmu lewat 230 soal latihan yang mencakup pilihan ganda, menyusun potongan kata bahasa Arab menjadi kalimat, dan memilih harakat akhir (i'rab) yang tepat. Soal yang pernah dijawab salah tersimpan otomatis agar bisa kamu latih ulang.

• Kamus kosakata lengkap dengan bentuk jamak (Mufrad & Jamak)
Cari kosakata berdasarkan kata Arab, bentuk jamak, transliterasi Latin, atau arti bahasa Indonesia, dilengkapi filter per pelajaran dan kategori kata.

• 100% offline & privasi terjaga
Seluruh materi, kosakata, rekaman audio pelafalan, latihan soal, dan font bahasa Arab sudah tersimpan di dalam aplikasi. Tidak memerlukan koneksi internet, bebas iklan, dan tidak mengumpulkan data pribadi apa pun.

• Tema terang & gelap (Warm Paper & Dark Ink)
Tampilan menyerupai kertas manuskrip hangat di siang hari dan mode gelap yang teduh untuk belajar di malam hari.
```

---

## 3. Pengisian Formulir Kebijakan di Google Play Console

1. **Privacy Policy URL**:
   - Gunakan tautan publik GitHub berikut (siap copy-paste):
     ```text
     https://github.com/mhafidk/arabisa/blob/main/docs/PRIVACY_POLICY.md
     ```
2. **App Access**:
   - Pilih: _"All functionality in my app is available without any access restrictions"_ (tidak butuh login/kredensial).
3. **Ads**:
   - Pilih: _"No, my app does not contain ads"_.
4. **Content Rating (IARC)**:
   - Kategori: _Reference, News, or Educational_.
   - Jawab _"No"_ untuk seluruh pertanyaan kekerasan, konten dewasa, perjudian, interaksi antar-pengguna, dan berbagi lokasi.
5. **Target Audience & Content**:
   - Pilih kelompok usia **13-15, 16-17, 18+** (dan pilih _"No"_ pada pertanyaan _"Could your store listing unintentionally appeal to children?"_ agar tidak terkena persyaratan tambahan program Families).
6. **Data Safety**:
   - _Does your app collect or share any of the required user data types?_ -> **No**.

---

## 4. Cara Membuat Signed Android App Bundle (`.aab`)

Keystore penandatanganan rilis telah dibuat di `android/upload-keystore.jks` dan dikonfigurasikan pada `android/keystore.properties`.

Untuk membuat file `.aab` rilis terbaru:

```bash
npm run android:bundle
```

File `.aab` yang siap diunggah ke Google Play Console akan tersedia di:

```text
android/app/build/outputs/bundle/release/app-release.aab
```
