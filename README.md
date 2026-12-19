# Arabisa (عَرَبِيْسَا)

Aplikasi belajar kaidah tata bahasa Arab, kosakata, flashcard hafalan (metode Leitner), dan latihan soal interaktif secara **100% offline**, berbasis kurikulum _Madinah Arabic Reader_ Jilid 1 dan 2 (_Durūs al-Lughah al-ʿArabiyyah_) karya Dr. V. Abdur Rahim.

Arabisa membantu pembelajar mandiri di Indonesia memahami bahasa Arab dasar langkah demi langkah tanpa perlu guru pendamping, tanpa iklan, dan tanpa perlu membuat akun.

---

## Fitur Utama

- **Materi kurikulum bertahap (23 pelajaran: Jilid 1 & Jilid 2)**
  - Pembahasan kaidah tata bahasa Arab dasar yang dijelaskan dalam bahasa Indonesia, tersusun rapi dalam tab `Jilid 1` (10 pelajaran) dan `Jilid 2` (13 pelajaran).
  - Teks Arab berharakat lengkap dengan transliterasi Latin dan terjemahan langsung.
  - Contoh kalimat kontekstual dan dialog tanya-jawab pada setiap pelajaran.

- **Pelafalan audio bahasa Arab offline**
  - Dilengkapi 986 rekaman suara pria bahasa Arab (_ar-SA-HamedNeural_) untuk setiap kosakata, bentuk jamak, konsep utama, dan contoh kalimat.
  - Pilihan kecepatan bicara `0.8x` (lambat untuk pemula) dan `1.0x` (normal), berjalan 100% offline dengan fallback ke engine TTS bawaan perangkat.

- **Flashcard hafalan (sistem Leitner) & kosakata disimpan**
  - Dek hafalan kosakata per pelajaran (dikelompokkan per jilid) dan per kategori tematik.
  - Menggunakan pengulangan berjarak berbasis kotak Leitner (Box 1 sampai 5). Kosakata dinyatakan **Dikuasai** setelah berhasil diingat berulang kali.
  - Fitur markah (_bookmark_) untuk menyimpan kata-kata sulit ke dalam dek khusus **Kosakata Disimpan**.

- **Latihan soal interaktif (pilihan ganda, susun kata, & tebak harakat)**
  - 230 soal latihan (10 soal per pelajaran) yang mencakup pilihan ganda, menyusun potongan kata bahasa Arab menjadi kalimat (_Susun Kata_), dan memilih harakat akhir (_Tebak Harakat_).
  - Pilihan jawaban dan susunan kata diacak otomatis pada setiap sesi, lengkap dengan filter per jilid atau per pelajaran.
  - Fitur **Ulangi Kesalahan** yang menyimpan soal-soal yang pernah dijawab salah agar dapat dilatih kembali.

- **Kamus kosakata dengan pasangan tunggal & jamak (_Mufrad & Jamak_)**
  - Pencarian kosakata berdasarkan kata Arab tunggal, bentuk jamak, transliterasi Latin, maupun arti bahasa Indonesia.
  - Filter berdasarkan pelajaran, kategori kata (_Benda_, _Orang_, _Hewan_, _Kata Sifat_, dll.), serta kata yang disimpan.

- **Privasi penuh & 100% offline**
  - Tidak memerlukan koneksi internet, tidak ada iklan, dan tidak memerlukan pendaftaran akun.
  - Seluruh data progres belajar, audio, font, dan konten tersimpan secara lokal di perangkatmu.

- **Desain "Warm Paper & Dark Ink"**
  - Tampilan bergaya buku catatan manuskrip dengan dukungan tema terang (_Warm Paper_) dan tema gelap (_Dark Ink_).
  - Tipografi Arab diatur dengan tinggi baris (`line-height: 1.7`) yang memberi ruang bagi harakat agar tidak terpotong.

---

## Teknologi & Arsitektur

- **Framework:** [SvelteKit](https://kit.svelte.dev/) dengan mode statis (`@sveltejs/adapter-static`)
- **Reaktivitas:** [Svelte 5](https://svelte.dev/) menggunakan _Runes_ (`$state`, `$derived`, `$props`)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Mobile Engine:** [Capacitor 8](https://capacitorjs.com/) (target platform Android, ditambah plugin native `ArabicTtsPlugin`)
- **Offline PWA:** Service Worker kustom untuk caching aset aplikasi
- **Tipografi:** Noto Sans Arabic (teks Arab berharakat) & Figtree (antarmuka Latin)
- **Ikon:** [Lucide Svelte](https://lucide.dev/)

---

## Struktur Direktori Proyek

```text
learn-arabic-app/
├── android/               # Proyek native Android (Capacitor & ArabicTtsPlugin)
├── docs/                  # Dokumentasi Play Store listing dan kebijakan privasi
│   └── PRIVACY_POLICY.md
├── scripts/
│   └── generate-audio.ts  # Generator audio pelafalan bahasa Arab (ar-SA-HamedNeural)
├── src/
│   ├── lib/
│   │   ├── components/    # Komponen Svelte (BottomNav, Flashcard, SpeakerButton, dll.)
│   │   ├── data/          # Data statis kurikulum (lessons.ts, decks.ts, exercises.ts, audio-manifest.ts)
│   │   ├── progress.svelte.ts # State progres, Leitner box, bookmark, & riwayat salah
│   │   ├── tts.svelte.ts  # Pemutar audio offline & fallback TTS
│   │   └── storage.ts     # Adapter localStorage
│   ├── routes/
│   │   ├── +page.svelte           # Halaman Beranda
│   │   ├── materi/                # Indeks silabus & kurikulum lengkap
│   │   ├── kaidah/                # Ringkasan kaidah (8 tabel rujukan cepat Jilid 1 & 2)
│   │   ├── lesson/[id]/           # Detail pelajaran, kaidah, & contoh kalimat
│   │   ├── decks/                 # Indeks dek flashcard & dek Kosakata Disimpan
│   │   ├── deck/[id]/             # Latihan flashcard interaktif
│   │   ├── latihan/               # Latihan soal pilihan ganda, susun kata, & tebak harakat
│   │   ├── kosakata/              # Kamus kosakata, bentuk jamak, & filter
│   │   ├── pengaturan/            # Pengaturan tema, cadangan data, tentang & FAQ
│   │   ├── tentang/               # Redirect ke /pengaturan
│   │   └── privasi/               # Kebijakan Privasi
│   ├── service-worker/    # Service worker offline cache
│   └── app.html           # Template root HTML
├── static/
│   └── audio/ar/          # 986 file MP3 pelafalan bahasa Arab terkompresi
└── capacitor.config.ts    # Konfigurasi Capacitor Android
```

---

## Memulai Pengembangan (Local Development)

### Prasyarat

- [Node.js](https://nodejs.org/) versi 18 atau lebih baru (atau [Bun](https://bun.sh/)).

### 1. Instalasi Dependensi

```bash
bun install
```

### 2. Menjalankan Server Pengembangan

```bash
bun run dev
```

Buka peramban di `http://localhost:5173`.

### 3. Pemeriksaan Tipe, Linter, & Generator Audio

```bash
# Validasi TypeScript & Svelte diagnostics
bun run check

# Pemeriksaan format kode dengan Prettier
bun run lint

# Generate file audio MP3 untuk teks Arab baru
bun run audio:generate
```

### 4. Membangun Aplikasi Web (Static Build)

```bash
bun run build
```

Hasil build statis tersimpan di direktori `build/` dan siap diuji dengan `bun run preview`.

---

## Build Android (Capacitor)

Proyek ini dikonfigurasi dengan Capacitor untuk menghasilkan aplikasi native Android (`com.mhk.arabisa`).

### Sinkronisasi Aset Web ke Native

```bash
bun run cap:sync
```

### Membuka Proyek di Android Studio

```bash
bun run android:open
```

### Membangun File Release (APK / AAB)

```bash
# Membangun file APK rilis
bun run android:apk

# Membangun file Android App Bundle (.aab) untuk Google Play Store
bun run android:bundle
```

File output berada di `android/app/build/outputs/apk/release/` atau `android/app/build/outputs/bundle/release/`.

---

## Lisensi & Rujukan Kurikulum

Proyek ini dikembangkan secara independen sebagai sarana belajar bahasa Arab. Materi tata bahasa dan kosakata disusun berdasarkan buku _Durūs al-Lughah al-ʿArabiyyah li-Ghayr an-Nāṭiqīna bihā_ (_Madinah Arabic Reader_ Jilid 1 dan 2) karya Dr. V. Abdur Rahim.
