import type { BookId } from '#lib/data/books.ts';

export interface CheatSheetRow {
	label: string;
	ar: string;
	tr?: string;
	meaning: string;
	exampleAr?: string;
	exampleTr?: string;
	exampleId?: string;
}

export interface CheatSheet {
	id: string;
	title: string;
	subtitle: string;
	arTitle: string;
	bookIds: BookId[];
	lessonIds: string[];
	summary: string;
	keyRules: string[];
	rows: CheatSheetRow[];
	tip?: string;
}

export const cheatsheets: CheatSheet[] = [
	{
		id: 'isim-isyarah',
		title: 'Isim Isyarah (Kata Tunjuk)',
		subtitle: 'Dekat, jauh, mudzakkar, muannats, dan jamak',
		arTitle: 'أَسْمَاءُ الْإِشَارَةِ',
		bookIds: ['book-1', 'book-2'],
		lessonIds: ['lesson-1', 'lesson-2', 'lesson-6', 'lesson-7', 'b2-lesson-3', 'b2-lesson-6'],
		summary:
			'Kata tunjuk dalam bahasa Arab menyesuaikan jarak (dekat atau jauh), jenis kata (mudzakkar atau muannats), dan jumlah (tunggal atau jamak).',
		keyRules: [
			'Gunakan هَذَا / ذَلِكَ untuk tunggal mudzakkar, dan هَذِهِ / تِلْكَ untuk tunggal muannats.',
			'Gunakan هَؤُلَاءِ / أُولَئِكَ khusus untuk jamak berakal (manusia), baik laki-laki maupun perempuan.',
			'Untuk jamak tak berakal (benda, hewan, tempat), perlakukan seperti tunggal muannats: gunakan هَذِهِ atau تِلْكَ.'
		],
		rows: [
			{
				label: 'Dekat · Mudzakkar (tunggal)',
				ar: 'هَذَا',
				tr: 'hādzā',
				meaning: 'Ini (laki-laki / benda mudzakkar)',
				exampleAr: 'هَذَا بَيْتٌ',
				exampleTr: 'Hādzā baitun.',
				exampleId: 'Ini adalah sebuah rumah.'
			},
			{
				label: 'Dekat · Muannats (tunggal)',
				ar: 'هَذِهِ',
				tr: 'hādzihi',
				meaning: 'Ini (perempuan / benda muannats / jamak tak berakal)',
				exampleAr: 'هَذَا وَلَدٌ وَهَذِهِ بِنْتٌ.',
				exampleTr: 'Hādzā waladun wa hādzihi bintun.',
				exampleId: 'Ini anak laki-laki dan ini anak perempuan.'
			},
			{
				label: 'Jauh · Mudzakkar (tunggal)',
				ar: 'ذَلِكَ',
				tr: 'dzālika',
				meaning: 'Itu (laki-laki / benda mudzakkar)',
				exampleAr: 'ذَلِكَ نَجْمٌ',
				exampleTr: 'Dzālika najmun.',
				exampleId: 'Itu adalah sebuah bintang.'
			},
			{
				label: 'Jauh · Muannats (tunggal)',
				ar: 'تِلْكَ',
				tr: 'tilka',
				meaning: 'Itu (perempuan / benda muannats / jamak tak berakal)',
				exampleAr: 'تِلْكَ دَجَاجَةٌ',
				exampleTr: 'Tilka dajājatun.',
				exampleId: 'Itu adalah ayam betina.'
			},
			{
				label: 'Dekat · Jamak berakal',
				ar: 'هَؤُلَاءِ',
				tr: "hā'ulā'i",
				meaning: 'Ini semua (manusia, lk. & pr.)',
				exampleAr: 'مَنْ هَؤُلَاءِ الْفِتْيَةُ الطِّوَالُ؟',
				exampleTr: "Man hā'ulā'il-fityatuth-thiwālu?",
				exampleId: 'Siapa para pemuda yang tinggi ini?'
			},
			{
				label: 'Jauh · Jamak berakal',
				ar: 'أُولَئِكَ',
				tr: "ulā'ika",
				meaning: 'Itu semua (manusia, lk. & pr.)',
				exampleAr: 'أُولَئِكَ طُلَّابٌ',
				exampleTr: "Ulā'ika thullābun.",
				exampleId: 'Mereka itu para mahasiswa.'
			}
		],
		tip: 'Jika kata setelah Isim Isyarah diawali ال (misal هَذَا الرَّجُلُ), artinya menjadi frasa "pria ini" dan masih butuh predikat (khabar) agar menjadi kalimat lengkap.'
	},
	{
		id: 'marifah-nakirah',
		title: "Ma'rifah & Nakirah (ال dan Tanwin)",
		subtitle: 'Kata umum vs. kata tertentu, plus Syamsiyah & Qamariyah',
		arTitle: 'الْمَعْرِفَةُ وَالنَّكِرَةُ',
		bookIds: ['book-1'],
		lessonIds: ['lesson-3'],
		summary:
			"Kata benda (isim) tanpa ال disebut Nakirah (umum, bertanwin). Jika ditambah awalan ال, kata menjadi Ma'rifah (tertentu) dan tanwinnya gugur.",
		keyRules: [
			'ال dan tanwin (ٌ / ً / ٍ) tidak pernah berkumpul dalam satu kata benda.',
			'Huruf Qamariyah: lam pada ال dibaca jelas dengan sukun (contoh: الْقَمَرُ).',
			'Huruf Syamsiyah: lam pada ال melebur ke huruf berikutnya yang bertasydid (contoh: الشَّمْسُ).'
		],
		rows: [
			{
				label: 'Nakirah (umum)',
				ar: 'بَيْتٌ',
				tr: 'baitun',
				meaning: 'Sebuah rumah (bertanwin, tanpa ال)'
			},
			{
				label: "Ma'rifah (tertentu)",
				ar: 'الْبَيْتُ',
				tr: 'al-baitu',
				meaning: 'Rumah itu (diawali ال, satu dhammah tanpa tanwin)'
			},
			{
				label: 'Alif Lam Qamariyah',
				ar: 'الْقَمَرُ',
				tr: 'al-qamaru',
				meaning: 'Bulan itu (huruf ل dibaca jelas)'
			},
			{
				label: 'Alif Lam Syamsiyah',
				ar: 'الشَّمْسُ',
				tr: 'asy-syamsu',
				meaning: 'Matahari itu (huruf ل melebur, ش bertasydid)'
			}
		],
		tip: "Dalam kalimat sederhana (Mubtada + Khabar), biasanya subjeknya Ma'rifah dan predikatnya Nakirah. Contoh: الْبَيْتُ كَبِيرٌ (Rumah itu besar)."
	},
	{
		id: 'huruf-jar-zharaf',
		title: 'Huruf Jar & Zharaf',
		subtitle: 'Kata depan dan keterangan tempat/waktu yang membuat isim majrur',
		arTitle: 'حُرُوفُ الْجَرِّ وَالظَّرْفُ',
		bookIds: ['book-1', 'book-2'],
		lessonIds: ['lesson-4', 'lesson-8', 'lesson-10', 'b2-lesson-5'],
		summary:
			'Isim yang datang tepat setelah Huruf Jar atau Zharaf (keterangan tempat/waktu) berubah menjadi Majrur, ditandai harakat akhir kasrah (ِ) atau kasratain (ٍ).',
		keyRules: [
			'Harakat akhir isim setelah Huruf Jar berubah dari dhammah (ُ) menjadi kasrah (ِ).',
			'Keterangan tempat/waktu seperti أَمَامَ, خَلْفَ, تَحْتَ, قَبْلَ, بَعْدَ juga membuat isim sesudahnya majrur (sebagai mudhaf ilaih).',
			'Isim yang berakhiran alif (seperti أَمْرِيكَا dan الْمُسْتَشْفَى) tidak berubah harakat akhirnya saat majrur.'
		],
		rows: [
			{
				label: 'Di dalam',
				ar: 'فِي',
				tr: 'fī',
				meaning: 'Menunjukkan berada di dalam sesuatu',
				exampleAr: 'فِي الْمُسْتَشْفَى',
				exampleTr: 'fil-mustasyfā',
				exampleId: 'di dalam rumah sakit'
			},
			{
				label: 'Di atas',
				ar: 'عَلَى',
				tr: "'alā",
				meaning: 'Menunjukkan posisi di atas permukaan',
				exampleAr: 'عَلَى الْمَكْتَبِ',
				exampleTr: "'alal-maktabi",
				exampleId: 'di atas meja'
			},
			{
				label: 'Dari',
				ar: 'مِنْ',
				tr: 'min',
				meaning: 'Menunjukkan asal (menjadi مِنَ jika bertemu ال)',
				exampleAr: 'مِنْ أَمْرِيكَا',
				exampleTr: 'min Amrīkā',
				exampleId: 'dari Amerika'
			},
			{
				label: 'Ke',
				ar: 'إِلَى',
				tr: 'ilā',
				meaning: 'Menunjukkan arah tujuan',
				exampleAr: 'ذَهَبَتْ إِلَى الْمُسْتَشْفَى.',
				exampleTr: 'Dzahabat ilal-mustasyfā.',
				exampleId: 'Dia (pr.) pergi ke rumah sakit.'
			},
			{
				label: 'Di depan / Di belakang',
				ar: 'أَمَامَ / خَلْفَ',
				tr: 'amāma / khalfa',
				meaning: 'Keterangan tempat (zharaf makan)',
				exampleAr: 'أَمَامَ الْمَسْجِدِ',
				exampleTr: 'amāmal-masjidi',
				exampleId: 'di depan masjid'
			},
			{
				label: 'Sebelum / Sesudah',
				ar: 'قَبْلَ / بَعْدَ',
				tr: 'qabla / ba‘da',
				meaning: 'Keterangan waktu (zharaf zaman)',
				exampleAr: 'قَبْلَ الصَّلَاةِ',
				exampleTr: 'qablash-shalāti',
				exampleId: 'sebelum shalat'
			},
			{
				label: 'Bersama / Milik',
				ar: 'مَعَ / عِنْدَ / لِـ',
				tr: "ma'a / 'inda / li-",
				meaning: 'Kebersamaan atau kepemilikan',
				exampleAr: 'لِمَنْ هَذَا الْكِتَابُ؟',
				exampleTr: 'Liman hādzal-kitābu?',
				exampleId: 'Milik siapakah buku ini?'
			}
		]
	},
	{
		id: 'idhafah',
		title: 'Al-Idhafah (Mudhaf & Mudhaf Ilaih)',
		subtitle: 'Menyusun frasa kepemilikan "milik" tanpa kata tambahan',
		arTitle: 'الْإِضَافَةُ',
		bookIds: ['book-1'],
		lessonIds: ['lesson-5'],
		summary:
			'Idhafah adalah gabungan dua kata benda untuk menyatakan kepemilikan atau hubungan bagian. Kata pertama disebut Mudhaf, dan kata kedua disebut Mudhaf Ilaih.',
		keyRules: [
			'Mudhaf (kata pertama): dilarang memakai ال dan dilarang bertanwin.',
			'Mudhaf Ilaih (kata kedua): selalu Majrur (berharakat akhir kasrah atau kasratain).',
			'Harakat akhir Mudhaf tetap mengikuti posisinya di kalimat (bisa dhammah, fathah, atau kasrah jika didahului huruf jar).'
		],
		rows: [
			{
				label: 'Mudhaf + Nama Orang',
				ar: 'كِتَابُ بِلَالٍ',
				tr: 'kitābu Bilālin',
				meaning: 'Buku Bilal (كِتَابُ tanpa tanwin, بِلَالٍ kasratain)'
			},
			{
				label: 'Mudhaf + Isim dengan ال',
				ar: 'بَيْتُ الْمُدَرِّسِ',
				tr: 'baitul-mudarrisi',
				meaning: 'Rumah guru (بَيْتُ tanpa ال, الْمُدَرِّسِ kasrah)'
			},
			{
				label: 'Hubungan Bagian',
				ar: 'بَابُ الْمَسْجِدِ',
				tr: 'bābul-masjidi',
				meaning: 'Pintu masjid'
			},
			{
				label: 'Didahului Huruf Jar',
				ar: 'فِي بَيْتِ الْمُدَرِّسِ',
				tr: 'fī baitil-mudarrisi',
				meaning: 'Di dalam rumah guru (Mudhaf ikut kasrah karena فِي)'
			}
		],
		tip: 'Jika Mudhaf bersambung dengan kata ganti (misal كِتَابُكَ atau بَيْتِي), kata ganti tersebut otomatis berkedudukan sebagai Mudhaf Ilaih.'
	},
	{
		id: 'naat-maushul',
		title: "Na'at & Man'ut + Isim Maushul",
		subtitle: 'Kata sifat yang mengikuti bendanya, serta kata sambung "yang"',
		arTitle: 'النَّعْتُ وَالِاسْمُ الْمَوْصُولُ',
		bookIds: ['book-1', 'book-2'],
		lessonIds: ['lesson-9', 'b2-lesson-2'],
		summary:
			"Kata sifat (Na'at) selalu diletakkan setelah kata benda yang disifatinya (Man'ut) dan harus serasi dalam 4 hal. Untuk menghubungkan dengan kalimat penjelas, gunakan Isim Maushul (الَّذِي / الَّتِي).",
		keyRules: [
			"Na'at harus sama dengan Man'ut dalam: (1) jenis (mudzakkar/muannats), (2) ma'rifah/nakirah, (3) harakat akhir, dan (4) bilangan.",
			'الَّذِي artinya "yang" untuk tunggal mudzakkar (orang maupun benda).',
			'الَّتِي artinya "yang" untuk tunggal muannats (serta jamak tak berakal).'
		],
		rows: [
			{
				label: "Na'at Nakirah Mudzakkar",
				ar: 'عَبَّاسٌ تَاجِرٌ غَنِيٌّ',
				tr: "'Abbāsun tājirun ghaniyyun.",
				meaning: 'Abbas adalah pedagang yang kaya.'
			},
			{
				label: "Na'at Nakirah Muannats",
				ar: 'الْعَرَبِيَّةُ لُغَةٌ سَهْلَةٌ',
				tr: "Al-'arabiyyatu lughatun sahlatun.",
				meaning: 'Bahasa Arab adalah bahasa yang mudah.'
			},
			{
				label: 'Isim Maushul Mudzakkar',
				ar: 'الَّذِي',
				tr: 'alladzī',
				meaning: 'Yang (tunggal mudzakkar)',
				exampleAr: 'الْقَلَمُ الَّذِي عَلَى الْمَكْتَبِ لِلْمُدَرِّسِ.',
				exampleTr: "Al-qalamul-ladzī 'alal-maktabi lil-mudarrisi.",
				exampleId: 'Pena yang ada di atas meja itu milik guru.'
			},
			{
				label: 'Isim Maushul Muannats',
				ar: 'الَّتِي',
				tr: 'allatī',
				meaning: 'Yang (tunggal muannats)',
				exampleAr: 'الطَّالِبَةُ الَّتِي جَلَسَتْ أَمَامَ الْمُدَرِّسَةِ مِنْ أَلْمَانِيَا.',
				exampleTr: 'Ath-thālibatullatī jalasat amāmal-mudarrisati min Almāniyā.',
				exampleId: 'Siswi yang duduk di depan guru perempuan itu berasal dari Jerman.'
			}
		]
	},
	{
		id: 'dhomir',
		title: 'Tabel Dhomir (Kata Ganti Orang)',
		subtitle: 'Perbandingan Dhomir Munfashil (terpisah) dan Muttashil (bersambung)',
		arTitle: 'الضَّمَائِرُ',
		bookIds: ['book-1', 'book-2'],
		lessonIds: [
			'lesson-4',
			'lesson-10',
			'b2-lesson-1',
			'b2-lesson-2',
			'b2-lesson-3',
			'b2-lesson-4',
			'b2-lesson-5'
		],
		summary:
			'Dhomir Munfashil berdiri sendiri sebagai subjek (misal هُوَ = dia), sedangkan Dhomir Muttashil menempel di akhir kata benda untuk menyatakan kepemilikan (misal كِتَابُهُ = bukunya).',
		keyRules: [
			'Dhomir Muttashil yang menempel pada isim menghilangkan tanwin dan ال dari isim tersebut.',
			'Khusus akhiran ـي (milikku), huruf sebelum ي diberi harakat kasrah (contoh: اسْمِي, بَيْتِي).',
			'Akhiran ـهُ dan ـهُمْ berubah bunyi menjadi ـهِ / ـهِمْ jika didahului kasrah atau huruf ي sukun (contoh: فِيهِ).'
		],
		rows: [
			{
				label: 'Dia (lk. tunggal)',
				ar: 'هُوَ  ·  ـهُ',
				tr: 'huwa · -hu',
				meaning: 'Dia / miliknya (lk.)',
				exampleAr: 'أَخُوهُ فِي الْفَصْلِ.',
				exampleTr: 'Akhūhu fil-fashli.',
				exampleId: 'Saudara laki-lakinya ada di dalam kelas.'
			},
			{
				label: 'Dia (pr. tunggal)',
				ar: 'هِيَ  ·  ـهَا',
				tr: 'hiya · -hā',
				meaning: 'Dia / miliknya (pr.)',
				exampleAr: 'كِتَابُهَا جَدِيدٌ.',
				exampleTr: 'Kitābuhā jadīdun.',
				exampleId: 'Bukunya (wanita itu) baru.'
			},
			{
				label: 'Mereka (lk. jamak)',
				ar: 'هُمْ  ·  ـهُمْ',
				tr: 'hum · -hum',
				meaning: 'Mereka / milik mereka (lk.)',
				exampleAr: 'بَيْتُهُمْ قَرِيبٌ',
				exampleTr: 'Baituhum qarībun.',
				exampleId: 'Rumah mereka dekat.'
			},
			{
				label: 'Mereka (pr. jamak)',
				ar: 'هُنَّ  ·  ـهُنَّ',
				tr: 'hunna · -hunna',
				meaning: 'Mereka / milik mereka (pr.)',
				exampleAr: 'مَدْرَسَتُهُنَّ كَبِيرَةٌ',
				exampleTr: 'Madrasatuhunna kabīratun.',
				exampleId: 'Sekolah mereka (pr.) besar.'
			},
			{
				label: 'Kamu (lk. tunggal)',
				ar: 'أَنْتَ  ·  ـكَ',
				tr: 'anta · -ka',
				meaning: 'Kamu / milikmu (lk.)',
				exampleAr: 'مَا اسْمُكَ؟ اسْمِي مُحَمَّدٌ.',
				exampleTr: 'Masmuka? Ismī Muhammadun.',
				exampleId: 'Siapa namamu? Namaku Muhammad.'
			},
			{
				label: 'Kamu (pr. tunggal)',
				ar: 'أَنْتِ  ·  ـكِ',
				tr: 'anti · -ki',
				meaning: 'Kamu / milikmu (pr.)',
				exampleAr: 'أَأُمُّكِ فِي الْبَيْتِ الْآنَ؟',
				exampleTr: 'A-ummuki fil-baitil-āna?',
				exampleId: 'Apakah ibumu di rumah sekarang?'
			},
			{
				label: 'Kalian (lk. jamak)',
				ar: 'أَنْتُمْ  ·  ـكُمْ',
				tr: 'antum · -kum',
				meaning: 'Kalian / milik kalian (lk.)',
				exampleAr: 'أَيْنَ بَيْتُكُمُ الْجَدِيدُ؟',
				exampleTr: 'Aina baitukumul-jadīdu?',
				exampleId: 'Di mana rumah baru kalian?'
			},
			{
				label: 'Kalian (pr. jamak)',
				ar: 'أَنْتُنَّ  ·  ـكُنَّ',
				tr: 'antunna · -kunna',
				meaning: 'Kalian / milik kalian (pr.)',
				exampleAr: 'أَيْنَ بَيْتُكُنَّ؟',
				exampleTr: 'Aina baitukunna?',
				exampleId: 'Di mana rumah kalian (pr.)?'
			},
			{
				label: 'Saya (lk. & pr.)',
				ar: 'أَنَا  ·  ـي',
				tr: 'anā · -ī',
				meaning: 'Saya / milikku',
				exampleAr: 'أَيْنَ أَبُوكَ؟ أَبِي فِي الْبَيْتِ.',
				exampleTr: 'Aina abūka? Abī fil-baiti.',
				exampleId: 'Di mana ayahmu? Ayahku ada di rumah.'
			},
			{
				label: 'Kami (lk. & pr.)',
				ar: 'نَحْنُ  ·  ـنَا',
				tr: 'nahnu · -nā',
				meaning: 'Kami / milik kami',
				exampleAr: 'أَيْنَ بَيْتُكُمُ الْجَدِيدُ؟ بَيْتُنَا الْجَدِيدُ قَرِيبٌ مِنَ الْمَطَارِ.',
				exampleTr: 'Aina baitukumul-jadīdu? Baitunal-jadīdu qarībun minal-mathāri.',
				exampleId: 'Di mana rumah baru kalian? Rumah baru kami dekat dari bandara.'
			}
		]
	},
	{
		id: 'mufrad-mutsanna-jamak',
		title: 'Mufrad, Mutsanna & Jamak',
		subtitle: 'Tunggal, ganda (dua), jamak beraturan/taksir, dan kaidah Ghairu Aqil',
		arTitle: 'الْمُفْرَدُ وَالْمُثَنَّى وَالْجَمْعُ',
		bookIds: ['book-2'],
		lessonIds: ['b2-lesson-3', 'b2-lesson-6', 'b2-lesson-7', 'b2-lesson-8'],
		summary:
			'Bahasa Arab membedakan tiga jumlah: tunggal (Mufrad), ganda/dua (Mutsanna), dan tiga atau lebih (Jamak). Khusus jamak benda/hewan (Ghairu Aqil) punya aturan tersendiri.',
		keyRules: [
			'Mutsanna (dua) dibentuk dengan menambahkan akhiran ـَانِ pada bentuk tunggal (contoh: أُخْتٌ menjadi أُخْتَانِ).',
			'Jamak Mudzakkar Salim berakhiran ـُونَ (untuk manusia lk.); Jamak Muannats Salim berakhiran ـَاتٌ.',
			'Jamak Taksir berubah polanya dari bentuk tunggal dan perlu dihafalkan (contoh: كِتَابٌ menjadi كُتُبٌ, طَالِبٌ menjadi طُلَّابٌ).',
			'Kaidah Ghairu Aqil: semua jamak tak berakal (benda/hewan) dianggap tunggal muannats untuk kata tunjuk, dhomir, kata sifat, dan kata kerja.'
		],
		rows: [
			{
				label: 'Mutsanna (ganda / 2)',
				ar: 'أُخْتَانِ',
				tr: 'ukhtāni',
				meaning: 'Dua saudara perempuan (akhiran ـَانِ)',
				exampleAr: 'كَمْ أُخْتًا لَكَ؟ لِي أُخْتَانِ.',
				exampleTr: 'Kam ukhtan laka? Lī ukhtāni.',
				exampleId: 'Berapa saudara perempuan yang kamu punya? Aku punya dua saudara perempuan.'
			},
			{
				label: 'Jamak Mudzakkar Salim',
				ar: 'مُدَرِّسُونَ',
				tr: 'mudarrisūna',
				meaning: 'Para guru laki-laki (akhiran ـُونَ)'
			},
			{
				label: 'Jamak Muannats Salim',
				ar: 'طَالِبَاتٌ',
				tr: 'thālibātun',
				meaning: 'Para mahasiswi (akhiran ـَاتٌ)'
			},
			{
				label: 'Jamak Taksir (tak beraturan)',
				ar: 'كُتُبٌ · طُلَّابٌ',
				tr: 'kutubun · thullābun',
				meaning: 'Buku-buku · Para mahasiswa'
			},
			{
				label: 'Kaidah Ghairu Aqil',
				ar: 'هَذِهِ كُتُبٌ جَدِيدَةٌ. هِيَ مِنْ أَمْرِيكَا.',
				tr: 'Hādzihi kutubun jadīdatun. Hiya min Amrīkā.',
				meaning: 'Ini buku-buku baru. Semuanya dari Amerika (pakai هَذِهِ, جَدِيدَةٌ, dan هِيَ).'
			}
		],
		tip: 'Setelah kata tanya كَمْ ("berapa?"), benda yang ditanyakan selalu tunggal manshub (berakhiran fathatain), contoh: كَمْ كِتَابًا عِنْدَكَ؟'
	},
	{
		id: 'bilangan-mamnu',
		title: "Bilangan 3 sampai 10 & Mamnu' Minash-Sharf",
		subtitle: 'Aturan angka berlawanan jenis dan kata benda tanpa tanwin',
		arTitle: 'الْعَدَدُ وَالْمَمْنُوعُ مِنَ الصَّرْفِ',
		bookIds: ['book-2'],
		lessonIds: ['b2-lesson-9', 'b2-lesson-10', 'b2-lesson-12', 'b2-lesson-13'],
		summary:
			"Dua kaidah penting di bagian akhir Jilid 2: menyusun bilangan 3 sampai 10 dengan benda yang dihitung (Ma'dud), dan mengenali kata benda yang tidak menerima tanwin (Mamnu' Minash-Sharf).",
		keyRules: [
			"Bilangan 3 sampai 10: jenis angka selalu berlawanan dengan bentuk tunggal Ma'dud (benda mudzakkar memakai angka berta marbuthah; benda muannats memakai angka tanpa ta marbuthah).",
			"Ma'dud setelah bilangan 3 sampai 10 selalu berbentuk jamak majrur (kasrah/kasratain).",
			"Mamnu' Minash-Sharf tidak pernah bertanwin, dan ketika majrur (setelah huruf jar atau zharaf) harakat akhirnya adalah fathah (َ), bukan kasrah.",
			"Pengecualian: Mamnu' Minash-Sharf kembali menerima kasrah saat majrur jika diawali ال atau menjadi mudhaf."
		],
		rows: [
			{
				label: "Bilangan 3-10 · Ma'dud Mudzakkar",
				ar: 'ثَلَاثَةُ طُلَّابٍ',
				tr: 'tsalātsatu thullābin',
				meaning: 'Tiga mahasiswa (tunggalnya طَالِبٌ mudzakkar, maka angkanya ثَلَاثَةُ)'
			},
			{
				label: "Bilangan 3-10 · Ma'dud Muannats",
				ar: 'خَمْسُ طَالِبَاتٍ',
				tr: 'khamsu thālibātin',
				meaning: 'Lima mahasiswi (tunggalnya طَالِبَةٌ muannats, maka angkanya خَمْسُ)'
			},
			{
				label: 'Bilangan didahului Huruf Jar',
				ar: 'فِي أَرْبَعَةِ بُيُوتٍ',
				tr: "fī arba'ati buyūtin",
				meaning: 'Di dalam empat rumah (angka ikut kasrah karena فِي)'
			},
			{
				label: "Mamnu' Minash-Sharf (warna / pola أَفْعَلُ)",
				ar: 'أَحْمَرُ · جَوْعَانُ',
				tr: "ahmaru · jaw'ānu",
				meaning: 'Merah · Lapar (satu dhammah, tanpa tanwin)'
			},
			{
				label: "Mamnu' Minash-Sharf saat Majrur",
				ar: 'أَنَا مِنْ بَاكِسْتَانَ.',
				tr: 'Anā min Bākistāna.',
				meaning: 'Aku berasal dari Pakistan (majrur ditandai fathah setelah مِنْ).'
			},
			{
				label: "Jamak Mamnu' Minash-Sharf saat Majrur",
				ar: 'خَرَجَ قَبْلَ خَمْسِ دَقَائِقَ.',
				tr: 'Kharaja qabla khamsi daqā-iqa.',
				meaning: 'Dia keluar lima menit yang lalu (دَقَائِقَ majrur dengan fathah).'
			}
		]
	}
];
