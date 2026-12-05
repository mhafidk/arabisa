import type { QuizQuestion } from './exercises.ts';

type B2LessonId =
	| 'b2-lesson-1'
	| 'b2-lesson-2'
	| 'b2-lesson-3'
	| 'b2-lesson-4'
	| 'b2-lesson-5'
	| 'b2-lesson-6'
	| 'b2-lesson-7'
	| 'b2-lesson-8'
	| 'b2-lesson-9'
	| 'b2-lesson-10'
	| 'b2-lesson-11'
	| 'b2-lesson-12'
	| 'b2-lesson-13';

function mcq(
	lessonNum: number,
	seq: number,
	prompt: string,
	options: (string | [string, true])[],
	correctIndex: number,
	explanation: string,
	arabicPrompt?: string,
	audioAr?: string
): QuizQuestion {
	return {
		id: `q-b2-l${lessonNum}-${seq}`,
		bookId: 'book-2',
		lessonId: `b2-lesson-${lessonNum}` as B2LessonId,
		lessonLabel: `Jilid 2 · Pelajaran ${lessonNum}`,
		type: 'mcq',
		prompt,
		...(arabicPrompt ? { arabicPrompt } : {}),
		...(audioAr ? { audioAr } : {}),
		options: options.map((o) =>
			Array.isArray(o) ? { text: o[0], isArabic: true } : { text: o }
		),
		correctIndex,
		explanation
	};
}

function harakat(
	lessonNum: number,
	seq: number,
	prompt: string,
	arabicPrompt: string,
	audioAr: string,
	options: string[],
	correctIndex: number,
	explanation: string
): QuizQuestion {
	return {
		id: `q-b2-l${lessonNum}-${seq}`,
		bookId: 'book-2',
		lessonId: `b2-lesson-${lessonNum}` as B2LessonId,
		lessonLabel: `Jilid 2 · Pelajaran ${lessonNum}`,
		type: 'harakat',
		prompt,
		arabicPrompt,
		audioAr,
		options: options.map((text) => ({ text, isArabic: true })),
		correctIndex,
		explanation
	};
}

function scramble(
	lessonNum: number,
	seq: number,
	prompt: string,
	scrambleWords: string[],
	explanation: string,
	scrambleDistractors?: string[]
): QuizQuestion {
	return {
		id: `q-b2-l${lessonNum}-${seq}`,
		bookId: 'book-2',
		lessonId: `b2-lesson-${lessonNum}` as B2LessonId,
		lessonLabel: `Jilid 2 · Pelajaran ${lessonNum}`,
		type: 'scramble',
		prompt,
		audioAr: scrambleWords.join(' '),
		scrambleWords,
		...(scrambleDistractors ? { scrambleDistractors } : {}),
		options: [],
		correctIndex: 0,
		explanation
	};
}

export const book2Exercises: QuizQuestion[] = [
	// =========================================================================
	// JILID 2 · PELAJARAN 1 — فِيهِ / فِيهَا & Objek Langsung
	// =========================================================================
	mcq(
		1,
		1,
		'Apa arti kalimat berikut?',
		['Ini kamarku. Di dalamnya ada jendela besar.', 'Ini rumahku. Di dalamnya ada taman kecil.', 'Ini sekolahku. Di dalamnya ada kelas besar.', 'Ini tasku. Di dalamnya ada buku kecil.'],
		1,
		'بَيْتِي berarti "rumahku", فِيهِ "di dalamnya (mudzakkar)", dan حَدِيقَةٌ صَغِيرَةٌ "taman kecil".',
		'هَذَا بَيْتِي. فِيهِ حَدِيقَةٌ صَغِيرَةٌ.'
	),
	mcq(
		1,
		2,
		'Kata mana yang tepat untuk merujuk kembali pada الْغُرْفَةُ (kamar, muannats) dalam arti "di dalamnya"?',
		[['فِيهِ', true], ['فِيهَا', true], ['فِيهُمْ', true], ['عَلَيْهِ', true]],
		1,
		'الْغُرْفَةُ adalah kata benda muannats sehingga "di dalamnya" menggunakan فِيهَا (fīhā).'
	),
	mcq(
		1,
		3,
		'Apa arti dari jawaban berikut?',
		['Di dalamnya ada seorang guru.', 'Tidak ada seorang pun di dalamnya.', 'Di dalamnya ada banyak buku.', 'Siapa yang ada di dalamnya?'],
		1,
		'مَا فِيهِ أَحَدٌ berarti "Tidak ada seorang pun di dalamnya".',
		'مَا فِيهِ أَحَدٌ.'
	),
	mcq(
		1,
		4,
		'Bagaimana aturan penggunaan kata hubung وَ ("dan") saat menyebutkan daftar beberapa hal dalam bahasa Arab?',
		[
			'Hanya diletakkan sebelum kata terakhir saja',
			'Diulang sebelum setiap unsur dalam daftar',
			'Tidak perlu memakai وَ sama sekali',
			'Hanya dipakai pada awal kalimat'
		],
		1,
		'Berbeda dengan bahasa Indonesia, bahasa Arab mengulang وَ sebelum setiap item: أَبِي وَأُمِّي وَأَخِي وَأُخْتِي.'
	),
	mcq(
		1,
		5,
		'Mengapa kata أَبِي pada kalimat "أُحِبُّ أَبِي" tidak menampilkan harakat fathah di akhir?',
		[
			'Karena أَبِي bukan objek',
			'Karena ditempeli kata ganti ـِي ("milikku")',
			'Karena didahului huruf jar',
			'Karena kata kerja أُحِبُّ tidak butuh objek'
		],
		1,
		'Jika objek ditempeli dhamir mutakallim ـِي (milikku), harakat fathah tidak tampak di akhir kata.'
	),
	harakat(
		1,
		6,
		'Pilih bentuk objek langsung (manshub) yang tepat: "Aku mencintai Allah."',
		'أُحِبُّ ___.',
		'أُحِبُّ اللَّهَ.',
		['اللَّهَ', 'اللَّهُ', 'اللَّهِ', 'اللَّهٌ'],
		0,
		'Objek langsung (maf‘ul bihi) berharakat fathah (manshub): أُحِبُّ اللَّهَ.'
	),
	harakat(
		1,
		7,
		'Pilih harakat akhir yang tepat untuk objek dan sifatnya: "Aku mencintai bahasa Arab."',
		'أُحِبُّ ___.',
		'أُحِبُّ اللُّغَةَ الْعَرَبِيَّةَ.',
		['اللُّغَةَ الْعَرَبِيَّةَ', 'اللُّغَةُ الْعَرَبِيَّةُ', 'اللُّغَةِ الْعَرَبِيَّةِ', 'اللُّغَةَ الْعَرَبِيَّةُ'],
		0,
		'Baik objek (اللُّغَةَ) maupun kata sifatnya (الْعَرَبِيَّةَ) sama-sama berharakat fathah.'
	),
	scramble(
		1,
		8,
		'Susun kalimat: "Ini kamarku. Di dalamnya ada jendela besar."',
		['هَذِهِ', 'غُرْفَتِي.', 'فِيهَا', 'نَافِذَةٌ', 'كَبِيرَةٌ.'],
		'غُرْفَتِي muannats, sehingga memakai هَذِهِ dan فِيهَا.',
		['فِيهِ']
	),
	scramble(
		1,
		9,
		'Susun kalimat tanya: "Apakah kamu menyukai bahasa Arab?"',
		['أَتُحِبُّ', 'اللُّغَةَ', 'الْعَرَبِيَّةَ؟'],
		'Partikel أَ digabung dengan تُحِبُّ diikuti objek manshub اللُّغَةَ الْعَرَبِيَّةَ.'
	),
	scramble(
		1,
		10,
		'Susun kalimat: "Aku mencintai ayahku dan ibuku."',
		['أُحِبُّ', 'أَبِي', 'وَأُمِّي.'],
		'أُحِبُّ artinya "aku mencintai", diikuti أَبِي وَأُمِّي.'
	),

	// =========================================================================
	// JILID 2 · PELAJARAN 2 — أَنْتِ / ـكِ, Fi‘il Madhi Muannats & الَّتِي
	// =========================================================================
	mcq(
		2,
		1,
		'Bagaimana cara bertanya "Bagaimana kabarmu?" kepada seorang perempuan?',
		[['كَيْفَ حَالُكَ؟', true], ['كَيْفَ حَالُكِ؟', true], ['كَيْفَ حَالُهُ؟', true], ['كَيْفَ حَالُكُمْ؟', true]],
		1,
		'Kata ganti kepemilikan "milikmu" untuk perempuan tunggal adalah ـكِ (-ki): كَيْفَ حَالُكِ؟'
	),
	mcq(
		2,
		2,
		'Bagaimana bentuk fi‘il madhi "dia (perempuan) telah keluar" dari خَرَجَ?',
		[['خَرَجَ', true], ['خَرَجَتْ', true], ['خَرَجْتَ', true], ['خَرَجْتُ', true]],
		1,
		'Tambahkan تْ (ta sukun) di akhir fi‘il madhi mudzakkar untuk subjek perempuan tunggal: خَرَجَتْ.'
	),
	mcq(
		2,
		3,
		'Apa arti dari kalimat berikut?',
		[
			'Siswi yang duduk di depan guru perempuan itu berasal dari Jerman.',
			'Siswa yang duduk di belakang guru itu berasal dari Suriah.',
			'Guru perempuan itu pergi ke sekolah menengah.',
			'Anak perempuan itu duduk di depan rumah sakit.'
		],
		0,
		'الطَّالِبَةُ الَّتِي جَلَسَتْ أَمَامَ الْمُدَرِّسَةِ berarti "Siswi yang duduk di depan guru perempuan itu".',
		'الطَّالِبَةُ الَّتِي جَلَسَتْ أَمَامَ الْمُدَرِّسَةِ مِنْ أَلْمَانِيَا.'
	),
	mcq(
		2,
		4,
		'Apa fungsi kata أَنْتَ pada kalimat "هَذَا قَلَمُكَ أَنْتَ"?',
		[
			'Mengubah kalimat menjadi kalimat tanya',
			'Memberikan penegasan ("Ini pena milik KAMU")',
			'Menunjukkan bentuk jamak',
			'Menunjukkan kepemilikan orang ketiga'
		],
		1,
		'Menambahkan kata ganti terpisah setelah kata ganti tersambung berfungsi untuk penegasan.'
	),
	mcq(
		2,
		5,
		'Apa arti dari الْمَدْرَسَةُ الْمُتَوَسِّطَةُ?',
		['Sekolah dasar', 'Sekolah menengah pertama (SMP)', 'Universitas', 'Rumah sakit bersalin'],
		1,
		'الْمَدْرَسَةُ الْمُتَوَسِّطَةُ artinya sekolah menengah pertama (SMP).'
	),
	harakat(
		2,
		6,
		'Pilih cara baca yang tepat saat تْ bertemu ال: "Anak perempuan itu telah pergi."',
		'___ الْبِنْتُ.',
		'ذَهَبَتِ الْبِنْتُ.',
		['ذَهَبَتِ', 'ذَهَبَتْ', 'ذَهَبَتُ', 'ذَهَبَتَ'],
		0,
		'Ketika تْ bersukun diikuti ال, sukunnya berubah menjadi kasrah agar bersambung lancar: ذَهَبَتِ الْبِنْتُ.'
	),
	harakat(
		2,
		7,
		'Pilih kata sambung yang tepat untuk السَّاعَةُ (muannats): "Jam tangan yang di atas ranjang itu..."',
		'السَّاعَةُ ___ عَلَى السَّرِيرِ لِزَوْجِ أُخْتِي.',
		'السَّاعَةُ الَّتِي عَلَى السَّرِيرِ لِزَوْجِ أُخْتِي.',
		['الَّتِي', 'الَّذِي', 'هَذَا', 'مَنْ'],
		0,
		'السَّاعَةُ adalah benda muannats tunggal, sehingga kata sambungnya adalah الَّتِي.'
	),
	scramble(
		2,
		8,
		'Susun kalimat: "Tidak, dia (pr.) pergi ke rumah sakit."',
		['لَا،', 'ذَهَبَتْ', 'إِلَى', 'الْمُسْتَشْفَى.'],
		'Subjek perempuan memakai ذَهَبَتْ diikuti إِلَى الْمُسْتَشْفَى.',
		['ذَهَبَ']
	),
	scramble(
		2,
		9,
		'Susun kalimat tanya: "Apakah ibumu ada di rumah sekarang?" (kepada perempuan)',
		['أَأُمُّكِ', 'فِي', 'الْبَيْتِ', 'الْآنَ؟'],
		'أَ (apakah) + أُمُّكِ (ibumu, pr.) + فِي الْبَيْتِ الْآنَ.'
	),
	scramble(
		2,
		10,
		'Susun ungkapan: "Aku baik-baik saja, segala puji bagi Allah."',
		['أَنَا', 'بِخَيْرٍ', 'وَالْحَمْدُ', 'لِلَّهِ.'],
		'Ungkapan baku menjawab kabar: أَنَا بِخَيْرٍ وَالْحَمْدُ لِلَّهِ.'
	),

	// =========================================================================
	// JILID 2 · PELAJARAN 3 — Jamak Salim/Taksir, هَؤُلَاءِ, هُمْ / هُنَّ
	// =========================================================================
	mcq(
		3,
		1,
		'Kata tunjuk mana yang berarti "mereka ini" untuk manusia jamak (lk. maupun pr.)?',
		[['هَذَا', true], ['هَذِهِ', true], ['هَؤُلَاءِ', true], ['أُولَئِكَ', true]],
		2,
		'هَؤُلَاءِ (hāʾulāʾi) berarti "ini" untuk jamak manusia yang dekat, sedangkan أُولَئِكَ untuk yang jauh.'
	),
	mcq(
		3,
		2,
		'Apa bentuk jamak taksir dari kata عَالِمٌ (ulama / ilmuwan)?',
		[['عَالِمُونَ', true], ['عُلَمَاءُ', true], ['أَعْلَامٌ', true], ['عُلُومٌ', true]],
		1,
		'عَالِمٌ berjamak taksir عُلَمَاءُ (pola فُعَلَاءُ tanpa tanwin).'
	),
	mcq(
		3,
		3,
		'Apa bentuk jamak dari امْرَأَةٌ (seorang wanita)?',
		[['امْرَآتٌ', true], ['نِسَاءٌ', true], ['بَنَاتٌ', true], ['أَخَوَاتٌ', true]],
		1,
		'امْرَأَةٌ memiliki bentuk jamak tidak beraturan yaitu نِسَاءٌ (para wanita).'
	),
	mcq(
		3,
		4,
		'Bagaimana bentuk fi‘il madhi untuk "mereka (perempuan) telah pergi"?',
		[['ذَهَبُوا', true], ['ذَهَبَتْ', true], ['ذَهَبْنَ', true], ['ذَهَبْنَا', true]],
		2,
		'Fi‘il madhi jamak muannats orang ketiga berakhiran ـْنَ: ذَهَبْنَ (pendek, berbeda dengan ذَهَبْنَا "kami pergi").'
	),
	mcq(
		3,
		5,
		'Apa arti kalimat berikut?',
		[
			'Siapa para wanita itu? Mereka adalah ibu-ibu para siswi.',
			'Siapa para pemuda itu? Mereka adalah ayah-ayah para siswa.',
			'Di mana para wanita ini? Mereka di perpustakaan.',
			'Para wanita itu adalah para guru baru.'
		],
		0,
		'أُولَئِكَ النِّسَاءُ = para wanita itu; هُنَّ أُمَّهَاتُ الطَّالِبَاتِ = mereka adalah ibu-ibu para siswi.',
		'مَنْ أُولَئِكَ النِّسَاءُ؟ هُنَّ أُمَّهَاتُ الطَّالِبَاتِ.'
	),
	harakat(
		3,
		6,
		'Pilih bentuk kata sifat yang tepat untuk طُلَّابٌ (jamak): "Mereka adalah para mahasiswa baru."',
		'هُمْ طُلَّابٌ ___.',
		'هُمْ طُلَّابٌ جُدُدٌ.',
		['جُدُدٌ', 'جَدِيدٌ', 'جَدِيدَةٌ', 'جُدُدًا'],
		0,
		'Kata sifat untuk manusia jamak ikut dijamakkan: جَدِيدٌ → جُدُدٌ.'
	),
	harakat(
		3,
		7,
		'Pilih kata kerja yang tepat untuk إِخْوَتُكَ (saudara-saudara laki-lakimu): "Mereka pergi ke universitas."',
		'أَيْنَ إِخْوَتُكَ؟ ___ إِلَى الْجَامِعَةِ.',
		'أَيْنَ إِخْوَتُكَ؟ ذَهَبُوا إِلَى الْجَامِعَةِ.',
		['ذَهَبُوا', 'ذَهَبْنَ', 'ذَهَبَ', 'ذَهَبَتْ'],
		0,
		'إِخْوَتُكَ adalah jamak mudzakkar sehingga fi‘il madhinya adalah ذَهَبُوا.'
	),
	scramble(
		3,
		8,
		'Susun kalimat tanya: "Siapa para pemuda yang tinggi ini?"',
		['مَنْ', 'هَؤُلَاءِ', 'الْفِتْيَةُ', 'الطِّوَالُ؟'],
		'هَؤُلَاءِ (jamak manusia dekat) + الْفِتْيَةُ (para pemuda) + الطِّوَالُ (yang tinggi).',
		['هَذَا']
	),
	scramble(
		3,
		9,
		'Susun kalimat: "Mereka (pr.) pergi ke perpustakaan."',
		['ذَهَبْنَ', 'إِلَى', 'الْمَكْتَبَةِ.'],
		'ذَهَبْنَ dipakai untuk subjek jamak perempuan (mereka pr.).',
		['ذَهَبُوا']
	),
	scramble(
		3,
		10,
		'Susun kalimat: "Sebagian mereka dari Tiongkok dan sebagian mereka dari Jepang."',
		['بَعْضُهُمْ', 'مِنَ', 'الصِّينِ', 'وَبَعْضُهُمْ', 'مِنَ', 'الْيَابَانِ.'],
		'بَعْضُهُمْ berarti "sebagian dari mereka".'
	),

	// =========================================================================
	// JILID 2 · PELAJARAN 4 — أَنْتُمْ, نَحْنُ, Nama Asing & أَيُّ
	// =========================================================================
	mcq(
		4,
		1,
		'Pasangan kata ganti terpisah, tersambung, dan fi‘il madhi untuk "kalian (laki-laki)" adalah...',
		[
			['أَنْتُمْ / ـكُمْ / ذَهَبْتُمْ', true],
			['أَنْتُنَّ / ـكُنَّ / ذَهَبْتُنَّ', true],
			['نَحْنُ / ـنَا / ذَهَبْنَا', true],
			['هُمْ / ـهُمْ / ذَهَبُوا', true]
		],
		0,
		'Orang kedua jamak mudzakkar: أَنْتُمْ (terpisah), ـكُمْ (tersambung), dan ذَهَبْتُمْ (fi‘il madhi).'
	),
	mcq(
		4,
		2,
		'Manakah nama asing berikut yang tetap memakai tanwin karena hanya terdiri dari 3 huruf?',
		[['إِبْرَاهِيمُ', true], ['يُوسُفُ', true], ['نُوحٌ', true], ['لَنْدَنُ', true]],
		2,
		'Nama asing mudzakkar 3 huruf (seperti نُوحٌ dan لُوطٌ) merupakan pengecualian dan tetap menerima tanwin.'
	),
	mcq(
		4,
		3,
		'Apa perbedaan makna antara بَيْتُ الْإِمَامِ الْجَدِيدُ dan بَيْتُ الْإِمَامِ الْجَدِيدِ?',
		[
			'Yang pertama "rumah baru milik Imam", yang kedua "rumah milik Imam yang baru"',
			'Keduanya berarti "rumah baru milik Imam"',
			'Yang pertama salah secara tata bahasa',
			'Yang kedua berarti "rumah-rumah baru"'
		],
		0,
		'الْجَدِيدُ (dhammah) menyifati mudhaf بَيْتُ ("rumah baru"), sedangkan الْجَدِيدِ (kasrah) menyifati الْإِمَامِ ("Imam yang baru").'
	),
	mcq(
		4,
		4,
		'Apa arti dari كُلِّيَّةُ الْهَنْدَسَةِ?',
		['Fakultas Kedokteran', 'Fakultas Teknik', 'Fakultas Syariah', 'Fakultas Perdagangan'],
		1,
		'الْهَنْدَسَةُ berarti teknik, sehingga كُلِّيَّةُ الْهَنْدَسَةِ adalah Fakultas Teknik.'
	),
	mcq(
		4,
		5,
		'Apa arti ungkapan شَفَاهُ اللَّهُ?',
		['Selamat datang!', 'Semoga Allah menyembuhkannya!', 'Terima kasih banyak!', 'Sampai jumpa!'],
		1,
		'شَفَاهُ اللَّهُ adalah doa untuk orang sakit yang artinya "Semoga Allah menyembuhkannya".'
	),
	harakat(
		4,
		6,
		'Pilih harakat yang tepat untuk أَيُّ setelah huruf jar فِي: "Di jalan mana rumah kalian?"',
		'فِي ___ شَارِعٍ بَيْتُكُمْ؟',
		'فِي أَيِّ شَارِعٍ بَيْتُكُمْ؟',
		['أَيِّ', 'أَيُّ', 'أَيَّ', 'أَيٍّ'],
		0,
		'أَيُّ berubah harakat sesuai posisinya: setelah فِي menjadi kasrah tanpa tanwin (mudhaf): فِي أَيِّ شَارِعٍ.'
	),
	harakat(
		4,
		7,
		'Pilih harakat kata benda sesudah أَيُّ: "Hari apakah ini?"',
		'أَيُّ ___ هَذَا؟',
		'أَيُّ يَوْمٍ هَذَا؟',
		['يَوْمٍ', 'يَوْمٌ', 'يَوْمًا', 'الْيَوْمُ'],
		0,
		'أَيُّ selalu menjadi mudhaf sehingga isim sesudahnya wajib majrur (kasrah): أَيُّ يَوْمٍ هَذَا؟'
	),
	scramble(
		4,
		8,
		'Susun kalimat: "Kami adalah putra-putra Doktor Musa."',
		['نَحْنُ', 'أَبْنَاءُ', 'الدُّكْتُورِ', 'مُوسَى.'],
		'نَحْنُ (kami) + susunan idhafah أَبْنَاءُ الدُّكْتُورِ مُوسَى.'
	),
	scramble(
		4,
		9,
		'Susun kalimat: "Rumah baru kami dekat dengan bandara."',
		['بَيْتُنَا', 'الْجَدِيدُ', 'قَرِيبٌ', 'مِنَ', 'الْمَطَارِ.'],
		'بَيْتُنَا الْجَدِيدُ (rumah baru kami) + قَرِيبٌ مِنَ الْمَطَارِ (dekat dari bandara).'
	),
	scramble(
		4,
		10,
		'Susun kalimat tanya: "Apakah kalian pergi ke rumah sakit hari ini?"',
		['أَذَهَبْتُمْ', 'إِلَى', 'الْمُسْتَشْفَى', 'الْيَوْمَ؟'],
		'أَ + ذَهَبْتُمْ (kalian lk. pergi) + إِلَى الْمُسْتَشْفَى الْيَوْمَ.'
	),

	// =========================================================================
	// JILID 2 · PELAJARAN 5 — أَنْتُنَّ / ـكُنَّ & قَبْلَ / بَعْدَ
	// =========================================================================
	mcq(
		5,
		1,
		'Kata ganti mana yang digunakan untuk menyapa sekelompok perempuan ("kalian perempuan")?',
		[['أَنْتُمْ', true], ['أَنْتُنَّ', true], ['هُنَّ', true], ['أَنْتِ', true]],
		1,
		'أَنْتُنَّ (antunna) adalah kata ganti orang kedua jamak muannats ("kalian perempuan").'
	),
	mcq(
		5,
		2,
		'Bagaimana cara mengatakan "ujian kalian" kepada sekelompok siswi?',
		[['اخْتِبَارُكُمْ', true], ['اخْتِبَارُكُنَّ', true], ['اخْتِبَارُهُنَّ', true], ['اخْتِبَارُكِ', true]],
		1,
		'Akhiran kepemilikan untuk kalian (perempuan) adalah ـكُنَّ: اخْتِبَارُكُنَّ.'
	),
	mcq(
		5,
		3,
		'Apa arti kata tanya مَتَى?',
		['Di mana', 'Mengapa', 'Kapan', 'Berapa'],
		2,
		'مَتَى (matā) berarti "kapan".'
	),
	mcq(
		5,
		4,
		'Apa arti kata kerja رَجَعَ?',
		['Dia pergi', 'Dia duduk', 'Dia keluar', 'Dia kembali / pulang'],
		3,
		'رَجَعَ (rajaʿa) berarti "dia (lk.) kembali / pulang".'
	),
	mcq(
		5,
		5,
		'Bagaimana hukum kata benda yang terletak tepat setelah قَبْلَ ("sebelum") atau بَعْدَ ("sesudah")?',
		[
			'Berharakat dhammah (marfu‘)',
			'Berharakat fathah (manshub)',
			'Berharakat kasrah (majrur) karena keduanya bertindak sebagai mudhaf',
			'Tidak berubah harakat'
		],
		2,
		'قَبْلَ dan بَعْدَ bertindak sebagai mudhaf sehingga isim sesudahnya wajib majrur (kasrah).'
	),
	harakat(
		5,
		6,
		'Pilih harakat yang tepat setelah قَبْلَ: "Aku pergi ke masjid sebelum adzan."',
		'ذَهَبْتُ إِلَى الْمَسْجِدِ قَبْلَ ___.',
		'ذَهَبْتُ إِلَى الْمَسْجِدِ قَبْلَ الْأَذَانِ.',
		['الْأَذَانِ', 'الْأَذَانُ', 'الْأَذَانَ', 'أَذَانٌ'],
		0,
		'Setelah قَبْلَ, isim menjadi mudhaf ilaihi dan berharakat kasrah: قَبْلَ الْأَذَانِ.'
	),
	harakat(
		5,
		7,
		'Pilih harakat yang tepat setelah بَعْدَ: "Ujian kami sebulan lagi."',
		'اخْتِبَارُنَا بَعْدَ ___.',
		'اخْتِبَارُنَا بَعْدَ شَهْرٍ.',
		['شَهْرٍ', 'شَهْرٌ', 'شَهْرًا', 'شَهْرُ'],
		0,
		'Kata benda nakirah setelah بَعْدَ berharakat kasratain: بَعْدَ شَهْرٍ.'
	),
	scramble(
		5,
		8,
		'Susun pertanyaan: "Siapa kalian, wahai saudari-saudari?"',
		['مَنْ', 'أَنْتُنَّ', 'يَا', 'أَخَوَاتُ؟'],
		'مَنْ أَنْتُنَّ يَا أَخَوَاتُ؟ menyapa sekelompok perempuan dengan أَنْتُنَّ.'
	),
	scramble(
		5,
		9,
		'Susun jawaban: "Ya, kami pergi dan sudah kembali."',
		['نَعَمْ،', 'ذَهَبْنَا', 'وَرَجَعْنَا.'],
		'ذَهَبْنَا (kami pergi) + وَرَجَعْنَا (dan kami kembali).'
	),
	scramble(
		5,
		10,
		'Susun kalimat: "Aku kembali setelah shalat."',
		['رَجَعْتُ', 'بَعْدَ', 'الصَّلَاةِ.'],
		'رَجَعْتُ (aku kembali) + بَعْدَ الصَّلَاةِ (setelah shalat).'
	),

	// =========================================================================
	// JILID 2 · PELAJARAN 6 — Jamak Berakal vs. Tak Berakal
	// =========================================================================
	mcq(
		6,
		1,
		'Dalam tata bahasa Arab, bagaimana bentuk jamak dari benda mati atau hewan (غَيْرُ عَاقِل) diperlakukan?',
		[
			'Seperti mudzakkar jamak (هَؤُلَاءِ / هُمْ)',
			'Seperti muannats tunggal (هَذِهِ / تِلْكَ / هِيَ)',
			'Seperti mudzakkar tunggal (هَذَا / هُوَ)',
			'Seperti muannats jamak (هُنَّ)'
		],
		1,
		'Jamak tak berakal (ghairu ‘aqil) selalu diperlakukan sebagai muannats tunggal.'
	),
	mcq(
		6,
		2,
		'Manakah kalimat yang benar untuk "Ini adalah buku-buku baru"?',
		[
			['هَؤُلَاءِ كُتُبٌ جُدُدٌ.', true],
			['هَذَا كُتُبٌ جَدِيدٌ.', true],
			['هَذِهِ كُتُبٌ جَدِيدَةٌ.', true],
			['تِلْكَ كُتُبٌ جُدُدٌ.', true]
		],
		2,
		'كُتُبٌ adalah jamak tak berakal, sehingga kata tunjuknya هَذِهِ dan sifatnya muannats tunggal جَدِيدَةٌ.'
	),
	mcq(
		6,
		3,
		'Mengapa kata فَنَادِقُ (hotel-hotel) dan مَسَاجِدُ (masjid-masjid) tidak memakai tanwin?',
		[
			'Karena termasuk nama orang',
			'Karena mengikuti pola jamak taksir مَفَاعِلُ',
			'Karena berbentuk muannats',
			'Karena selalu didahului huruf jar'
		],
		1,
		'Jamak taksir berpola مَفَاعِلُ (seperti مَسَاجِدُ، دَفَاتِرُ، مَكَاتِبُ، فَنَادِقُ) tidak menerima tanwin.'
	),
	mcq(
		6,
		4,
		'Apa bentuk jamak dari kata نَهْرٌ (sungai)?',
		[['نُهُورٌ', true], ['أَنْهَارٌ', true], ['نَهَرَاتٌ', true], ['نِهَارٌ', true]],
		1,
		'Jamak taksir dari نَهْرٌ adalah أَنْهَارٌ (sungai-sungai).'
	),
	mcq(
		6,
		5,
		'Apa arti kalimat "الْكِلَابُ خَرَجَتْ"?',
		[
			'Anjing itu keluar.',
			'Anjing-anjing itu telah keluar.',
			'Kucing-kucing itu keluar.',
			'Para pemuda itu telah keluar.'
		],
		1,
		'الْكِلَابُ (anjing-anjing) adalah jamak tak berakal, sehingga kata kerjanya muannats tunggal خَرَجَتْ.'
	),
	harakat(
		6,
		6,
		'Pilih kata tunjuk yang tepat untuk الْأَقْلَامُ (pena-pena): "Milik siapa pena-pena ini?"',
		'لِمَنْ ___ الْأَقْلَامُ يَا مُحَمَّدُ؟',
		'لِمَنْ هَذِهِ الْأَقْلَامُ يَا مُحَمَّدُ؟',
		['هَذِهِ', 'هَؤُلَاءِ', 'هَذَا', 'أُولَئِكَ'],
		0,
		'الْأَقْلَامُ adalah jamak benda tak berakal, jadi kata tunjuk dekatnya adalah هَذِهِ.'
	),
	harakat(
		6,
		7,
		'Pilih kata ganti yang tepat untuk merujuk pada الْأَقْلَامُ: "Pena-pena itu milikku."',
		'___ لِي يَا أُسْتَاذُ.',
		'هِيَ لِي يَا أُسْتَاذُ.',
		['هِيَ', 'هُمْ', 'هُنَّ', 'هُوَ'],
		0,
		'Kata ganti untuk jamak tak berakal adalah هِيَ (muannats tunggal).'
	),
	scramble(
		6,
		8,
		'Susun kalimat: "Ini adalah rumah-rumah dan itu adalah mobil-mobil."',
		['هَذِهِ', 'بُيُوتٌ', 'وَتِلْكَ', 'سَيَّارَاتٌ.'],
		'Baik بُيُوتٌ maupun سَيَّارَاتٌ adalah jamak tak berakal, memakai هَذِهِ dan تِلْكَ.',
		['هَؤُلَاءِ']
	),
	scramble(
		6,
		9,
		'Susun kalimat: "Ini adalah buku-buku baru. Buku-buku itu dari Amerika."',
		['هَذِهِ', 'كُتُبٌ', 'جَدِيدَةٌ.', 'هِيَ', 'مِنْ', 'أَمْرِيكَا.'],
		'كُتُبٌ memakai هَذِهِ, sifat جَدِيدَةٌ, dan kata ganti هِيَ.'
	),
	scramble(
		6,
		10,
		'Susun kalimat: "Anjing-anjing itu telah keluar."',
		['الْكِلَابُ', 'خَرَجَتْ.'],
		'Subjek jamak hewan (الْكِلَابُ) diikuti fi‘il madhi muannats tunggal خَرَجَتْ.',
		['خَرَجُوا']
	),

	// =========================================================================
	// JILID 2 · PELAJARAN 7 — Latihan Lanjutan Jamak Tak Berakal
	// =========================================================================
	mcq(
		7,
		1,
		'Manakah dua bentuk jamak taksir yang sama-sama sah untuk kata حِمَارٌ (keledai)?',
		[
			['حُمُرٌ dan حَمِيرٌ', true],
			['حِمَارَاتٌ dan حِمَارُونَ', true],
			['أَحْمَارٌ dan حُمُورٌ', true],
			['حَمَائِرُ dan حُمْرٌ', true]
		],
		0,
		'حِمَارٌ memiliki dua bentuk jamak taksir baku: حُمُرٌ dan حَمِيرٌ.'
	),
	mcq(
		7,
		2,
		'Apa arti kalimat "أَبْوَابُ الْمَسْجِدِ مَفْتُوحَةٌ"?',
		[
			'Pintu masjid itu tertutup.',
			'Pintu-pintu masjid itu terbuka.',
			'Masjid-masjid itu terbuka.',
			'Jendela-jendela masjid itu terbuka.'
		],
		1,
		'أَبْوَابُ adalah jamak dari بَابٌ (pintu), sehingga khabarnya berbentuk muannats tunggal مَفْتُوحَةٌ.'
	),
	mcq(
		7,
		3,
		'Apa bentuk jamak dari قَمِيصٌ (kemeja)?',
		[['قَمِيصَاتٌ', true], ['قُمْصَانٌ', true], ['أَقْمِصُ', true], ['قُمُوصٌ', true]],
		1,
		'Bentuk jamak taksir dari قَمِيصٌ adalah قُمْصَانٌ.'
	),
	mcq(
		7,
		4,
		'Apa arti kata رَخِيصٌ?',
		['Mahal', 'Murah', 'Baru', 'Mudah'],
		1,
		'رَخِيصٌ (rakhīṣun) berarti "murah".'
	),
	mcq(
		7,
		5,
		'Apa arti مُدِيرُ الشَّرِكَةِ?',
		['Kepala sekolah', 'Direktur perusahaan', 'Pegawai kantor', 'Pemilik hotel'],
		1,
		'الشَّرِكَةُ artinya perusahaan, sehingga مُدِيرُ الشَّرِكَةِ berarti direktur perusahaan.'
	),
	harakat(
		7,
		6,
		'Pilih khabar yang tepat untuk النُّجُومُ (bintang-bintang): "Bintang-bintang itu indah."',
		'النُّجُومُ ___.',
		'النُّجُومُ جَمِيلَةٌ.',
		['جَمِيلَةٌ', 'جَمِيلٌ', 'جَمِيلُونَ', 'جَمِيلَةً'],
		0,
		'النُّجُومُ adalah jamak tak berakal sehingga khabarnya muannats tunggal marfu‘: جَمِيلَةٌ.'
	),
	harakat(
		7,
		7,
		'Pilih kata sifat yang tepat untuk فَنَادِقُ (hotel-hotel): "Di jalan ini ada hotel-hotel besar."',
		'فِي هَذَا الشَّارِعِ فَنَادِقُ ___.',
		'فِي هَذَا الشَّارِعِ فَنَادِقُ كَبِيرَةٌ.',
		['كَبِيرَةٌ', 'كَبِيرٌ', 'كِبَارٌ', 'كَبِيرَةٍ'],
		0,
		'فَنَادِقُ (jamak tak berakal, marfu‘ tanpa tanwin) disifati dengan muannats tunggal marfu‘: كَبِيرَةٌ.'
	),
	scramble(
		7,
		8,
		'Susun kalimat: "Pelajaran-pelajaran ini mudah."',
		['هَذِهِ', 'الدُّرُوسُ', 'سَهْلَةٌ.'],
		'الدُّرُوسُ (jamak tak berakal) memakai هَذِهِ dan khabar سَهْلَةٌ.',
		['هَؤُلَاءِ']
	),
	scramble(
		7,
		9,
		'Susun kalimat: "Di India terdapat banyak bahasa."',
		['فِي', 'الْهِنْدِ', 'لُغَاتٌ', 'كَثِيرَةٌ.'],
		'فِي الْهِنْدِ (di India) + لُغَاتٌ كَثِيرَةٌ (banyak bahasa).'
	),
	scramble(
		7,
		10,
		'Susun kalimat: "Pintu-pintu masjid itu terbuka."',
		['أَبْوَابُ', 'الْمَسْجِدِ', 'مَفْتُوحَةٌ.'],
		'Susunan idhafah أَبْوَابُ الْمَسْجِدِ sebagai mubtada dan مَفْتُوحَةٌ sebagai khabar.'
	),

	// =========================================================================
	// JILID 2 · PELAJARAN 8 — Mutsanna (الْمُثَنَّى) & كَمْ
	// =========================================================================
	mcq(
		8,
		1,
		'Akhiran apa yang ditambahkan pada isim tunggal untuk membentuk mutsanna (ganda / tepat dua)?',
		[['ـُونَ', true], ['ـَاتٌ', true], ['ـَانِ', true], ['ـِينَ', true]],
		2,
		'Bentuk mutsanna (marfu‘) dibentuk dengan menambahkan akhiran ـَانِ (-āni): بَيْتٌ → بَيْتَانِ.'
	),
	mcq(
		8,
		2,
		'Bagaimana bentuk mutsanna dari أَخٌ ("dua saudara laki-laki")?',
		[['أَخَانِ', true], ['أَخَوَانِ', true], ['إِخْوَةٌ', true], ['أَخَتَانِ', true]],
		1,
		'أَخٌ memiliki bentuk mutsanna tidak beraturan dengan tambahan huruf wau: أَخَوَانِ.'
	),
	mcq(
		8,
		3,
		'Kata tunjuk mana yang tepat untuk "dua buku tulis ini" (دَفْتَرٌ = mudzakkar)?',
		[['هَذَانِ', true], ['هَاتَانِ', true], ['هَؤُلَاءِ', true], ['هَذَا', true]],
		0,
		'هَذَانِ (hādhāni) untuk mutsanna mudzakkar dekat, sedangkan هَاتَانِ untuk mutsanna muannats.'
	),
	mcq(
		8,
		4,
		'Bagaimana syarat kata benda yang datang tepat setelah kata tanya كَمْ ("berapa?")?',
		[
			'Jamak dan marfu‘ (dhammah)',
			'Tunggal (mufrad) dan manshub dengan tanwin fathah (ـًا)',
			'Mutsanna dan majrur',
			'Memakai ال dan kasrah'
		],
		1,
		'Isim setelah كَمْ wajib tunggal, nakirah, dan manshub (tanwin fathah): كَمْ كِتَابًا؟'
	),
	mcq(
		8,
		5,
		'Apa arti kalimat "صَلَاةُ الْفَجْرِ رَكْعَتَانِ"?',
		[
			'Shalat Subuh itu dua rakaat.',
			'Shalat Zuhur itu empat rakaat.',
			'Shalat Subuh sebelum fajar.',
			'Dua rakaat setelah Subuh.'
		],
		0,
		'رَكْعَةٌ (rakaat) → رَكْعَتَانِ (dua rakaat).'
	),
	harakat(
		8,
		6,
		'Pilih bentuk kata benda yang tepat setelah كَمْ: "Berapa mobil yang kamu punya?"',
		'كَمْ ___ عِنْدَكَ؟',
		'كَمْ سَيَّارَةً عِنْدَكَ؟',
		['سَيَّارَةً', 'سَيَّارَاتٍ', 'سَيَّارَةٌ', 'سَيَّارَتَانِ'],
		0,
		'Setelah كَمْ wajib tunggal manshub; karena berakhiran ة, tidak ditambah alif: سَيَّارَةً.'
	),
	harakat(
		8,
		7,
		'Pilih kata ganti ganda yang tepat untuk merujuk pada هَذَانِ الدَّفْتَرَانِ: "Keduanya milikku."',
		'___ لِي.',
		'هُمَا لِي.',
		['هُمَا', 'هُمْ', 'هِيَ', 'هُوَ'],
		0,
		'Kata ganti orang ketiga untuk dua orang/benda (lk. maupun pr.) adalah هُمَا.'
	),
	scramble(
		8,
		8,
		'Susun pertanyaan: "Berapa saudara perempuan yang kamu punya?"',
		['كَمْ', 'أُخْتًا', 'لَكَ؟'],
		'كَمْ diikuti isim tunggal manshub أُخْتًا, lalu لَكَ (kepemilikan keluarga).'
	),
	scramble(
		8,
		9,
		'Susun pertanyaan: "Milik siapa kedua buku tulis ini?"',
		['لِمَنْ', 'هَذَانِ', 'الدَّفْتَرَانِ؟'],
		'لِمَنْ (milik siapa) + هَذَانِ الدَّفْتَرَانِ (kedua buku tulis ini).',
		['هَاتَانِ']
	),
	scramble(
		8,
		10,
		'Susun kalimat: "Dalam setahun ada dua hari raya."',
		['فِي', 'السَّنَةِ', 'عِيدَانِ.'],
		'فِي السَّنَةِ (dalam setahun) + عِيدَانِ (dua hari raya).'
	),

	// =========================================================================
	// JILID 2 · PELAJARAN 9 — Bilangan 3–10 (Mudzakkar)
	// =========================================================================
	mcq(
		9,
		1,
		'Jika benda yang dihitung (ma‘dud) berjenis mudzakkar (misal طَالِبٌ), bagaimana bentuk bilangan 3 sampai 10?',
		[
			'Tanpa ta marbuthah (ثَلَاثُ)',
			'Memakai ta marbuthah (ثَلَاثَةُ)',
			'Sama-sama bertanwin',
			'Diletakkan setelah benda'
		],
		1,
		'Bilangan 3 sampai 10 berlawanan gender dengan bentuk tunggal ma‘dudnya: untuk mudzakkar, angka memakai ة (ثَلَاثَةُ طُلَّابٍ).'
	),
	mcq(
		9,
		2,
		'Bagaimana bentuk dan harakat ma‘dud (benda yang dihitung) setelah bilangan 3 sampai 10?',
		[
			'Tunggal dan manshub',
			'Jamak dan majrur (kasrah)',
			'Tunggal dan marfu‘',
			'Jamak dan marfu‘'
		],
		1,
		'Bilangan 3 sampai 10 membentuk idhafah dengan ma‘dud: ma‘dud wajib jamak dan majrur (-in), seperti خَمْسَةُ كُتُبٍ.'
	),
	mcq(
		9,
		3,
		'Apa arti dari "كُلُّهُمْ"?',
		['Sebagian mereka', 'Mereka semua', 'Kalian semua', 'Kami semua'],
		1,
		'كُلُّ + هُمْ = كُلُّهُمْ (mereka semua).'
	),
	mcq(
		9,
		4,
		'Apa arti kalimat "فِي الْأُسْبُوعِ سَبْعَةُ أَيَّامٍ"?',
		[
			'Dalam sebulan ada tujuh pekan.',
			'Dalam sepekan ada tujuh hari.',
			'Tujuh hari yang lalu.',
			'Dalam setahun ada tujuh bulan.'
		],
		1,
		'الْأُسْبُوعُ = pekan, سَبْعَةُ أَيَّامٍ = tujuh hari (يَوْمٌ mudzakkar sehingga angkanya سَبْعَةُ).'
	),
	mcq(
		9,
		5,
		'Apa arti kata الثَّمَنُ?',
		['Pertanyaan', 'Penumpang', 'Harga', 'Saku'],
		2,
		'الثَّمَنُ (ath-thamanu) berarti "harga".'
	),
	harakat(
		9,
		6,
		'Pilih frasa bilangan yang benar untuk "lima buah buku" (كِتَابٌ = mudzakkar):',
		'عِنْدِي ___.',
		'عِنْدِي خَمْسَةُ كُتُبٍ.',
		['خَمْسَةُ كُتُبٍ', 'خَمْسُ كُتُبٍ', 'خَمْسَةٌ كِتَابٌ', 'خَمْسَةُ كُتُبٌ'],
		0,
		'كِتَابٌ mudzakkar → angka memakai ة tanpa tanwin (خَمْسَةُ) diikuti jamak kasrah (كُتُبٍ).'
	),
	harakat(
		9,
		7,
		'Pilih bentuk yang tepat setelah huruf jar فِي: "di dalam empat rumah".',
		'فِي ___ بُيُوتٍ.',
		'فِي أَرْبَعَةِ بُيُوتٍ.',
		['أَرْبَعَةِ', 'أَرْبَعَةُ', 'أَرْبَعِ', 'أَرْبَعَةٍ'],
		0,
		'أَرْبَعَةُ menjadi kasrah karena فِي, dan tanpa tanwin karena menjadi mudhaf: فِي أَرْبَعَةِ بُيُوتٍ.'
	),
	scramble(
		9,
		8,
		'Susun kalimat: "Di dalamnya ada sepuluh mahasiswa baru."',
		['فِيهِ', 'عَشَرَةُ', 'طُلَّابٍ', 'جُدُدٍ.'],
		'عَشَرَةُ طُلَّابٍ (sepuluh mahasiswa) + sifat majrur جُدُدٍ.'
	),
	scramble(
		9,
		9,
		'Susun kalimat: "Aku punya lima buku dan tiga pena."',
		['عِنْدِي', 'خَمْسَةُ', 'كُتُبٍ', 'وَثَلَاثَةُ', 'أَقْلَامٍ.'],
		'Baik كِتَابٌ maupun قَلَمٌ mudzakkar sehingga memakai خَمْسَةُ dan ثَلَاثَةُ.'
	),
	scramble(
		9,
		10,
		'Susun pertanyaan: "Berapa harga buku ini?"',
		['كَمْ', 'ثَمَنُ', 'هَذَا', 'الْكِتَابِ؟'],
		'كَمْ ثَمَنُ هَذَا الْكِتَابِ؟ adalah ungkapan umum untuk menanyakan harga.'
	),

	// =========================================================================
	// JILID 2 · PELAJARAN 10 — Bilangan 3–10 (Muannats)
	// =========================================================================
	mcq(
		10,
		1,
		'Jika benda yang dihitung (ma‘dud) berjenis muannats (misal طَالِبَةٌ), bagaimana bentuk bilangan 3 sampai 10?',
		[
			'Memakai ta marbuthah (خَمْسَةُ)',
			'Tanpa ta marbuthah (خَمْسُ)',
			'Diletakkan setelah benda',
			'Berbentuk tunggal'
		],
		1,
		'Karena lawan jenis, bilangan 3 sampai 10 untuk benda muannats melepaskan ta marbuthah: خَمْسُ طَالِبَاتٍ.'
	),
	mcq(
		10,
		2,
		'Perhatikan perbedaan harakat huruf syin (ش) pada angka 10: untuk benda muannats dibaca...',
		[['عَشَرَةُ', true], ['عَشْرُ', true], ['عَشَرُ', true], ['عِشْرُ', true]],
		1,
		'Untuk muannats, huruf ش bersukun: عَشْرُ (ʿashru), misalnya عَشْرُ نِسَاءٍ (sepuluh wanita).'
	),
	mcq(
		10,
		3,
		'Manakah frasa yang benar untuk "tiga kamar" (غُرْفَةٌ = muannats)?',
		[['ثَلَاثَةُ غُرَفٍ', true], ['ثَلَاثُ غُرَفٍ', true], ['ثَلَاثُ غُرْفَةٍ', true], ['ثَلَاثٌ غُرَفٍ', true]],
		1,
		'غُرْفَةٌ adalah muannats, sehingga angkanya tanpa ة (ثَلَاثُ) diikuti jamak majrur غُرَفٍ.'
	),
	mcq(
		10,
		4,
		'Bagaimana cara mengatakan "Aku punya satu saudara perempuan"?',
		[
			['لِي أُخْتٌ وَاحِدٌ.', true],
			['لِي أُخْتٌ وَاحِدَةٌ.', true],
			['عِنْدِي وَاحِدَةٌ أُخْتٌ.', true],
			['لِي وَاحِدٌ أُخْتٌ.', true]
		],
		1,
		'Bilangan 1 mengikuti jenis kelamin bendanya dan diletakkan sesudahnya: أُخْتٌ وَاحِدَةٌ.'
	),
	mcq(
		10,
		5,
		'Mengapa pada "خَمْسَةُ أَحْرُفٍ" (lima huruf) angka 5 memakai ة (خَمْسَةُ)?',
		[
			'Karena أَحْرُفٍ berakhiran kasrah',
			'Karena bentuk tunggalnya الْحَرْفُ adalah mudzakkar',
			'Karena semua kata jamak taksir memakai ة',
			'Karena خَمْسَةُ selalu memakai ة'
		],
		1,
		'Jenis kelamin ma‘dud selalu ditentukan dari bentuk tunggalnya (حَرْفٌ = mudzakkar), jadi angkanya خَمْسَةُ.'
	),
	harakat(
		10,
		6,
		'Pilih bilangan yang tepat untuk أَخَوَاتٍ (saudara-saudara perempuan): "Aku punya enam saudari."',
		'لِي ___ أَخَوَاتٍ.',
		'لِي سِتُّ أَخَوَاتٍ.',
		['سِتُّ', 'سِتَّةُ', 'سِتٌّ', 'سِتَّةٌ'],
		0,
		'أُخْتٌ muannats → angka 6 tanpa ة dan tanpa tanwin (mudhaf): سِتُّ أَخَوَاتٍ.'
	),
	harakat(
		10,
		7,
		'Pilih bilangan yang tepat untuk طَالِبَاتٍ (siswi-siswi): "Di kelas kami ada lima siswi."',
		'فِي فَصْلِنَا ___ طَالِبَاتٍ.',
		'فِي فَصْلِنَا خَمْسُ طَالِبَاتٍ.',
		['خَمْسُ', 'خَمْسَةُ', 'خَمْسٌ', 'خَمْسَ'],
		0,
		'طَالِبَةٌ muannats → angka 5 tanpa ة dan marfu‘ sebagai mubtada muakhkhar: خَمْسُ طَالِبَاتٍ.'
	),
	scramble(
		10,
		8,
		'Susun kalimat: "Di rumah kami ada tiga kamar."',
		['فِي', 'بَيْتِنَا', 'ثَلَاثُ', 'غُرَفٍ.'],
		'غُرْفَةٌ muannats → memakai ثَلَاثُ غُرَفٍ.',
		['ثَلَاثَةُ']
	),
	scramble(
		10,
		9,
		'Susun kalimat: "Aku punya lima saudara laki-laki dan enam saudara perempuan."',
		['لِي', 'خَمْسَةُ', 'إِخْوَةٍ', 'وَسِتُّ', 'أَخَوَاتٍ.'],
		'إِخْوَةٍ (mudzakkar) memakai خَمْسَةُ, sedangkan أَخَوَاتٍ (muannats) memakai سِتُّ.'
	),
	scramble(
		10,
		10,
		'Susun kalimat: "Dalam kata ini terdapat lima huruf."',
		['فِي', 'هَذِهِ', 'الْكَلِمَةِ', 'خَمْسَةُ', 'أَحْرُفٍ.'],
		'حَرْفٌ mudzakkar → memakai خَمْسَةُ أَحْرُفٍ.'
	),

	// =========================================================================
	// JILID 2 · PELAJARAN 11 — Bacaan مَدْرَسَتِي
	// =========================================================================
	mcq(
		11,
		1,
		'Kata ذَاكَ memiliki arti yang sama dengan...',
		[['هَذَا', true], ['ذَلِكَ', true], ['تِلْكَ', true], ['هَؤُلَاءِ', true]],
		1,
		'ذَاكَ (dhāka) adalah bentuk singkat dari ذَلِكَ ("itu", mudzakkar tunggal).'
	),
	mcq(
		11,
		2,
		'Apa arti kata نُحِبُّهُ?',
		['Aku mencintainya', 'Kamu mencintainya', 'Kami mencintainya (lk.)', 'Mereka mencintainya'],
		2,
		'نُحِبُّ berarti "kami mencintai", ditambah ـهُ menjadi "kami mencintainya (lk.)".'
	),
	mcq(
		11,
		3,
		'Apa arti kata sifat وَاسِعٌ?',
		['Sempit', 'Luas / lapang', 'Tinggi', 'Jauh'],
		1,
		'وَاسِعٌ (wāsiʿun) berarti "luas / lapang".'
	),
	mcq(
		11,
		4,
		'Apa bentuk jamak dari اللَّوْنُ (warna)?',
		[['لَوْنَاتٌ', true], ['أَلْوَانٌ', true], ['لُيُونٌ', true], ['مَلَاوِنُ', true]],
		1,
		'Jamak taksir dari اللَّوْنُ adalah أَلْوَانٌ (warna-warna).'
	),
	mcq(
		11,
		5,
		'Apa arti kalimat "وَلَكِنْ دِينُهُمْ وَاحِدٌ"?',
		[
			'Dan bahasa mereka sama.',
			'Tetapi agama mereka satu.',
			'Dan negara mereka satu.',
			'Tetapi warna kulit mereka berbeda.'
		],
		1,
		'وَلَكِنْ = tetapi, دِينُهُمْ = agama mereka, وَاحِدٌ = satu.'
	),
	harakat(
		11,
		6,
		'Pilih bentuk mutsanna yang tepat untuk نَافِذَةٌ كَبِيرَةٌ: "di dalamnya ada dua jendela besar."',
		'فِيهِ ___ كَبِيرَتَانِ.',
		'فِيهِ نَافِذَتَانِ كَبِيرَتَانِ.',
		['نَافِذَتَانِ', 'نَافِذَتَيْنِ', 'نَوَافِذُ', 'نَافِذَةٌ'],
		0,
		'Sebagai mubtada muakhkhar dalam bentuk ganda (mutsanna), digunakan akhiran ـَانِ: نَافِذَتَانِ كَبِيرَتَانِ.'
	),
	harakat(
		11,
		7,
		'Pilih kata sifat yang tepat untuk بِلَادٍ (negeri-negeri, jamak tak berakal): "dari negeri-negeri yang berbeda."',
		'هُمْ مِنْ بِلَادٍ ___.',
		'هُمْ مِنْ بِلَادٍ مُخْتَلِفَةٍ.',
		['مُخْتَلِفَةٍ', 'مُخْتَلِفٍ', 'مُخْتَلِفَةٌ', 'مُخْتَلِفُونَ'],
		0,
		'بِلَادٍ adalah jamak tak berakal majrur, sehingga sifatnya muannats tunggal majrur: مُخْتَلِفَةٍ.'
	),
	scramble(
		11,
		8,
		'Susun kalimat: "Ini guru kami, kami sangat mencintainya."',
		['هَذَا', 'مُدَرِّسُنَا،', 'نَحْنُ', 'نُحِبُّهُ', 'كَثِيرًا.'],
		'مُدَرِّسُنَا (guru kami) + نَحْنُ نُحِبُّهُ كَثِيرًا (kami sangat mencintainya).'
	),
	scramble(
		11,
		9,
		'Susun kalimat: "Sekolah ini dekat dengan masjid dan memiliki tiga pintu."',
		['هِيَ', 'قَرِيبَةٌ', 'مِنَ', 'الْمَسْجِدِ', 'وَلَهَا', 'ثَلَاثَةُ', 'أَبْوَابٍ.'],
		'هِيَ merujuk ke مَدْرَسَتِي; بَابٌ mudzakkar sehingga "tiga pintu" = ثَلَاثَةُ أَبْوَابٍ.'
	),
	scramble(
		11,
		10,
		'Susun kalimat: "Ini kelas kami, dan ia kelas yang luas."',
		['هَذَا', 'فَصْلُنَا،', 'وَهُوَ', 'فَصْلٌ', 'وَاسِعٌ.'],
		'فَصْلٌ mudzakkar sehingga memakai هَذَا, هُوَ, dan وَاسِعٌ.'
	),

	// =========================================================================
	// JILID 2 · PELAJARAN 12 — Mamnu‘ Minash-Sharf & Warna
	// =========================================================================
	mcq(
		12,
		1,
		'Apa ciri utama kata yang termasuk الْمَمْنُوعُ مِنَ الصَّرْفِ (mamnu‘ minash-sharf / diptote)?',
		[
			'Selalu memakai ال',
			'Tidak pernah menerima tanwin',
			'Selalu berbentuk jamak',
			'Tidak bisa menjadi subjek'
		],
		1,
		'Kata mamnu‘ minash-sharf tidak pernah berakhiran tanwin (dhammah tunggal, bukan dhammatain).'
	),
	mcq(
		12,
		2,
		'Manakah kata berikut yang tidak termasuk mamnu‘ minash-sharf?',
		[['زَيْنَبُ', true], ['عُثْمَانُ', true], ['أَحْمَرُ', true], ['مُحَمَّدٌ', true]],
		3,
		'مُحَمَّدٌ adalah nama Arab mudzakkar biasa sehingga menerima tanwin, berbeda dengan زَيْنَبُ, عُثْمَانُ, dan أَحْمَرُ.'
	),
	mcq(
		12,
		3,
		'Apa arti warna أَخْضَرُ dan أَصْفَرُ berturut-turut?',
		['Merah dan biru', 'Hijau dan kuning', 'Putih dan hitam', 'Biru dan hijau'],
		1,
		'أَخْضَرُ = hijau, أَصْفَرُ = kuning. Keduanya berpola أَفْعَلُ sehingga tanpa tanwin.'
	),
	mcq(
		12,
		4,
		'Apa bentuk jamak dari فِنْجَانٌ (cangkir) yang mengikuti pola مَفَاعِيلُ?',
		[['فِنْجَانَاتٌ', true], ['فَنَاجِينُ', true], ['فَنَاجِنُ', true], ['أَفْنِجَةٌ', true]],
		1,
		'فِنْجَانٌ → فَنَاجِينُ (pola مَفَاعِيلُ tanpa tanwin).'
	),
	mcq(
		12,
		5,
		'Mengapa nama حَمْزَةُ dan طَلْحَةُ tidak menerima tanwin meskipun nama laki-laki?',
		[
			'Karena berasal dari bahasa asing',
			'Karena berakhiran huruf ta marbuthah (ة)',
			'Karena berpola أَفْعَلُ',
			'Karena terdiri dari tiga huruf'
		],
		1,
		'Nama laki-laki yang berakhiran ta marbuthah (حَمْزَةُ، أُسَامَةُ، طَلْحَةُ) termasuk mamnu‘ minash-sharf.'
	),
	harakat(
		12,
		6,
		'Pilih penulisan yang benar untuk warna "merah" (pola أَفْعَلُ): "Ini pena merah."',
		'هَذَا قَلَمٌ ___.',
		'هَذَا قَلَمٌ أَحْمَرُ.',
		['أَحْمَرُ', 'أَحْمَرٌ', 'أَحْمَرٍ', 'أَحْمَرًا'],
		0,
		'Kata warna berpola أَفْعَلُ tidak menerima tanwin: هَذَا قَلَمٌ أَحْمَرُ.'
	),
	harakat(
		12,
		7,
		'Pilih bentuk jamak yang benar tanpa tanwin untuk "saputangan": "Aku punya banyak saputangan."',
		'عِنْدِي ___ كَثِيرَةٌ.',
		'عِنْدِي مَنَادِيلُ كَثِيرَةٌ.',
		['مَنَادِيلُ', 'مَنَادِيلٌ', 'مَنَادِيلٍ', 'مِنْدِيلٌ'],
		0,
		'مَنَادِيلُ mengikuti pola مَفَاعِيلُ sehingga tidak bertanwin.'
	),
	scramble(
		12,
		8,
		'Susun kalimat: "Zainab berkata: Aku punya banyak saputangan."',
		['قَالَتْ', 'زَيْنَبُ:', 'عِنْدِي', 'مَنَادِيلُ', 'كَثِيرَةٌ.'],
		'Subjek perempuan memakai قَالَتْ; زَيْنَبُ dan مَنَادِيلُ tanpa tanwin.',
		['قَالَ']
	),
	scramble(
		12,
		9,
		'Susun kalimat: "Ini pena merah, dan ini pena biru."',
		['هَذَا', 'قَلَمٌ', 'أَحْمَرُ،', 'وَهَذَا', 'قَلَمٌ', 'أَزْرَقُ.'],
		'أَحْمَرُ (merah) dan أَزْرَقُ (biru) menyifati قَلَمٌ tanpa tanwin.'
	),
	scramble(
		12,
		10,
		'Susun kalimat: "Di negeri kami ada banyak masjid dan sekolah."',
		['فِي', 'بَلَدِنَا', 'مَسَاجِدُ', 'وَمَدَارِسُ', 'كَثِيرَةٌ.'],
		'مَسَاجِدُ dan مَدَارِسُ berpola مَفَاعِلُ (tanpa tanwin) dan jamak tak berakal (كَثِيرَةٌ).'
	),

	// =========================================================================
	// JILID 2 · PELAJARAN 13 — Majrur pada Mamnu‘ Minash-Sharf
	// =========================================================================
	mcq(
		13,
		1,
		'Apa tanda harakat akhir kata mamnu‘ minash-sharf saat berada dalam keadaan majrur (setelah huruf jar atau sebagai mudhaf ilaihi)?',
		['Kasrah (ـِ)', 'Kasratain (ـٍ)', 'Fathah (ـَ)', 'Dhammah (ـُ)'],
		2,
		'Saat majrur (tanpa ال dan tidak menjadi mudhaf), kata mamnu‘ minash-sharf berharakat fathah (ـَ), bukan kasrah.'
	),
	mcq(
		13,
		2,
		'Manakah ungkapan yang benar untuk "ke Makkah"?',
		[['إِلَى مَكَّةِ', true], ['إِلَى مَكَّةٍ', true], ['إِلَى مَكَّةَ', true], ['إِلَى مَكَّةُ', true]],
		2,
		'مَكَّةُ adalah nama muannats (mamnu‘ minash-sharf), sehingga setelah إِلَى berharakat fathah: إِلَى مَكَّةَ.'
	),
	mcq(
		13,
		3,
		'Manakah susunan idhafah yang benar untuk "buku milik Hamzah"?',
		[['كِتَابُ حَمْزَةِ', true], ['كِتَابُ حَمْزَةَ', true], ['كِتَابُ حَمْزَةٍ', true], ['كِتَابُ حَمْزَةُ', true]],
		1,
		'حَمْزَةُ adalah mamnu‘ minash-sharf; sebagai mudhaf ilaihi ia berharakat fathah: كِتَابُ حَمْزَةَ.'
	),
	mcq(
		13,
		4,
		'Apa arti kata perintah هَاتِ?',
		['Pergilah!', 'Duduklah!', 'Berikan / serahkan!', 'Bacalah!'],
		2,
		'هَاتِ (hāti) adalah kata perintah yang berarti "berikan / serahkan".'
	),
	mcq(
		13,
		5,
		'Kapan kata mamnu‘ minash-sharf boleh kembali berharakat kasrah saat majrur?',
		[
			'Tidak pernah boleh dalam kondisi apa pun',
			'Jika memakai awalan ال atau menjadi mudhaf',
			'Jika berada di akhir kalimat',
			'Jika didahului huruf مِنْ saja'
		],
		1,
		'Jika memakai ال (misal فِي الْمَسَاجِدِ) atau menjadi mudhaf, kata mamnu‘ minash-sharf kembali menerima kasrah.'
	),
	harakat(
		13,
		6,
		'Pilih harakat akhir yang benar setelah مِنْ: "Aku berasal dari Pakistan."',
		'أَنَا مِنْ ___.',
		'أَنَا مِنْ بَاكِسْتَانَ.',
		['بَاكِسْتَانَ', 'بَاكِسْتَانِ', 'بَاكِسْتَانٍ', 'بَاكِسْتَانُ'],
		0,
		'بَاكِسْتَانُ adalah nama asing (>3 huruf, mamnu‘ minash-sharf), sehingga setelah مِنْ menjadi fathah: مِنْ بَاكِسْتَانَ.'
	),
	harakat(
		13,
		7,
		'Pilih harakat yang tepat untuk مَسَاجِدَ sebagai mudhaf ilaihi setelah ثَلَاثَةُ: "Di jalan ini ada tiga masjid."',
		'فِي هَذَا الشَّارِعِ ثَلَاثَةُ ___.',
		'فِي هَذَا الشَّارِعِ ثَلَاثَةُ مَسَاجِدَ.',
		['مَسَاجِدَ', 'مَسَاجِدِ', 'مَسَاجِدٍ', 'مَسَاجِدُ'],
		0,
		'مَسَاجِدُ berpola مَفَاعِلُ (mamnu‘ minash-sharf), sehingga saat majrur sebagai ma‘dud berharakat fathah: ثَلَاثَةُ مَسَاجِدَ.'
	),
	scramble(
		13,
		8,
		'Susun kalimat: "Ayahku pergi ke Makkah dan pamanku pergi ke Jeddah."',
		['ذَهَبَ', 'أَبِي', 'إِلَى', 'مَكَّةَ', 'وَذَهَبَ', 'عَمِّي', 'إِلَى', 'جُدَّةَ.'],
		'مَكَّةَ dan جُدَّةَ keduanya mamnu‘ minash-sharf sehingga berharakat fathah setelah إِلَى.'
	),
	scramble(
		13,
		9,
		'Susun kalimat: "Dia keluar lima menit yang lalu."',
		['خَرَجَ', 'قَبْلَ', 'خَمْسِ', 'دَقَائِقَ.'],
		'دَقِيقَةٌ muannats → خَمْسِ (kasrah setelah قَبْلَ) + دَقَائِقَ (pola مَفَاعِلُ majrur dengan fathah).'
	),
	scramble(
		13,
		10,
		'Susun kalimat: "Ini milik Muhammad dan ini milik Ibrahim."',
		['هَذَا', 'لِمُحَمَّدٍ،', 'وَهَذَا', 'لِإِبْرَاهِيمَ.'],
		'مُحَمَّدٌ bertanwin kasrah (لِمُحَمَّدٍ), sedangkan إِبْرَاهِيمُ mamnu‘ minash-sharf sehingga berfathah (لِإِبْرَاهِيمَ).'
	)
];
