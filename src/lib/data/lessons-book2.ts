import type { Lesson } from './lessons.ts';

export const book2Lessons: Lesson[] = [
	{
		id: 'b2-lesson-1',
		bookId: 'book-2',
		number: 1,
		label: 'Pelajaran 1',
		titleAr: 'الدَّرْسُ الأَوَّلُ',
		title: 'Di Dalamnya (فِيهِ / فِيهَا) & Objek Langsung',
		summary:
			'Mengulang dasar Jilid 1 sambil mengenal ungkapan فِيهِ / فِيهَا ("di dalamnya"), kata kerja أُحِبُّ ("aku mencintai"), dan harakat fathah untuk objek langsung (manshub).',
		coreConcept: {
			heading: 'Di Dalamnya & Objek Langsung',
			highlightAr: 'فِيهِ / فِيهَا',
			highlightTr: 'fīhi / fīhā',
			highlightId: 'di dalamnya (mudzakkar / muannats)',
			description:
				'Pelajaran pembuka Jilid 2 mengulang kata ganti kepemilikan, keterangan tempat, dan jumlah ismiyyah, lalu memperkenalkan ungkapan فِيهِ / فِيهَا ("di dalamnya") serta kaidah harakat fathah pada objek kata kerja.'
		},
		grammarNotes: [
			{
				title: 'Ungkapan "Di Dalamnya" (فِيهِ / فِيهَا)',
				body: 'Huruf jar فِي bergabung dengan kata ganti untuk merujuk kembali pada benda yang sudah disebut sebelumnya:',
				listType: 'unordered',
				points: [
					{
						label: 'فِيهِ (fīhi)',
						text: 'artinya "di dalamnya" untuk kata benda mudzakkar, misalnya merujuk pada الْبَيْتُ (rumah).'
					},
					{
						label: 'فِيهَا (fīhā)',
						text: 'artinya "di dalamnya" untuk kata benda muannats, misalnya merujuk pada الْغُرْفَةُ (kamar) atau الْحَقِيبَةُ (tas).'
					}
				],
				examples: [
					{
						ar: 'هَذَا بَيْتِي. فِيهِ حَدِيقَةٌ صَغِيرَةٌ.',
						tr: 'hādhā baytī. fīhi ḥadīqatun ṣaghīratun.',
						id: 'Ini rumahku. Di dalamnya ada taman kecil.'
					},
					{
						ar: 'هَذِهِ غُرْفَتِي. فِيهَا نَافِذَةٌ كَبِيرَةٌ.',
						tr: 'hādhihi ghurfatī. fīhā nāfidhatun kabīratun.',
						id: 'Ini kamarku. Di dalamnya ada jendela besar.'
					}
				]
			},
			{
				title: 'Objek Langsung Berharakat Fathah (مَنْصُوبٌ)',
				body: 'Kata benda yang menjadi objek dari suatu kata kerja (maf‘ul bihi) berubah harakat akhirnya menjadi fathah (ـَ / -a), bukan dhammah:',
				listType: 'unordered',
				points: [
					{
						label: 'Pola umum',
						text: 'Akhiran kata benda dan sifatnya sama-sama berharakat fathah: أُحِبُّ اللُّغَةَ الْعَرَبِيَّةَ (Aku mencintai bahasa Arab).'
					},
					{
						label: 'Pengecualian',
						text: 'Jika objek ditempeli kata ganti "milikku" (ـِي), harakat fathah tidak tampak di akhir kata: أُحِبُّ أَبِي وَأُمِّي (Aku mencintai ayahku dan ibuku).'
					}
				],
				examples: [
					{ ar: 'أُحِبُّ اللَّهَ', tr: 'uḥibbu llāha', id: 'Aku mencintai Allah.' },
					{
						ar: 'أُحِبُّ اللُّغَةَ الْعَرَبِيَّةَ',
						tr: 'uḥibbu l-lughata l-ʿarabiyyata',
						id: 'Aku mencintai bahasa Arab.'
					}
				]
			},
			{
				title: 'Pengulangan Kata Hubung وَ & Kata Kerja أُحِبُّ',
				body: 'Berbeda dengan bahasa Indonesia yang hanya menaruh kata "dan" sebelum unsur terakhir dalam daftar, bahasa Arab mengulang وَ (wa) sebelum setiap unsur. Pelajaran ini juga memperkenalkan kata kerja أُحِبُّ (aku suka/cinta) dan تُحِبُّ (kamu laki-laki suka/cinta).',
				examples: [
					{
						ar: 'أُحِبُّ أَبِي وَأُمِّي وَأَخِي وَأُخْتِي.',
						tr: 'uḥibbu abī wa ummī wa akhī wa ukhtī.',
						id: 'Aku mencintai ayahku, ibuku, saudara laki-lakiku, dan saudara perempuanku.'
					},
					{
						ar: 'أَتُحِبُّ اللُّغَةَ الْعَرَبِيَّةَ؟',
						tr: 'a-tuḥibbu l-lughata l-ʿarabiyyata?',
						id: 'Apakah kamu menyukai bahasa Arab?'
					}
				]
			}
		],
		exampleGroups: [
			{
				title: 'Kalimat Contoh & Percakapan',
				items: [
					{
						ar: 'هَذَا بَيْتِي. فِيهِ حَدِيقَةٌ صَغِيرَةٌ.',
						tr: 'hādhā baytī. fīhi ḥadīqatun ṣaghīratun.',
						id: 'Ini rumahku. Di dalamnya ada taman kecil.'
					},
					{
						ar: 'هَذِهِ غُرْفَتِي. فِيهَا نَافِذَةٌ كَبِيرَةٌ.',
						tr: 'hādhihi ghurfatī. fīhā nāfidhatun kabīratun.',
						id: 'Ini kamarku. Di dalamnya ada jendela besar.'
					},
					{
						speaker: 'Q',
						ar: 'مَنْ فِي مَسْجِدِ الْجَامِعَةِ الْآنَ؟',
						tr: 'man fī masjidi l-jāmiʿati l-āna?',
						id: 'Siapa yang ada di masjid universitas sekarang?'
					},
					{
						speaker: 'A',
						ar: 'مَا فِيهِ أَحَدٌ.',
						tr: 'mā fīhi aḥadun.',
						id: 'Tidak ada seorang pun di dalamnya.'
					},
					{
						ar: 'أُحِبُّ أَبِي وَأُمِّي وَأَخِي وَأُخْتِي.',
						tr: 'uḥibbu abī wa ummī wa akhī wa ukhtī.',
						id: 'Aku mencintai ayahku, ibuku, saudara laki-lakiku, dan saudara perempuanku.'
					},
					{
						ar: 'أَتُحِبُّ اللُّغَةَ الْعَرَبِيَّةَ؟',
						tr: 'a-tuḥibbu l-lughata l-ʿarabiyyata?',
						id: 'Apakah kamu menyukai bahasa Arab?'
					}
				]
			}
		],
		vocabulary: [
			{ ar: 'فِيهِ', tr: 'fīhi', id: 'di dalamnya (mudzakkar)', category: 'Partikel' },
			{ ar: 'فِيهَا', tr: 'fīhā', id: 'di dalamnya (muannats)', category: 'Partikel' },
			{ ar: 'أُحِبُّ', tr: 'uḥibbu', id: 'aku mencintai / menyukai', category: 'Kata Kerja' },
			{
				ar: 'تُحِبُّ',
				tr: 'tuḥibbu',
				id: 'kamu mencintai / menyukai (lk.)',
				category: 'Kata Kerja'
			},
			{ ar: 'أَحَدٌ', tr: 'aḥadun', id: 'seseorang / siapa pun', category: 'Orang' },
			{ ar: 'النَّبِيُّ', tr: 'an-nabiyyu', id: 'Nabi', category: 'Orang' }
		]
	},
	{
		id: 'b2-lesson-2',
		bookId: 'book-2',
		number: 2,
		label: 'Pelajaran 2',
		titleAr: 'الدَّرْسُ الثَّانِي',
		title: 'Kata Ganti "Kamu" Muannats (أَنْتِ / ـكِ) & الَّتِي',
		summary:
			'Mempelajari cara menyapa perempuan tunggal (أَنْتِ / ـكِ), fi‘il madhi untuk "dia perempuan" (ـتْ), serta kata sambung muannats الَّتِي.',
		coreConcept: {
			heading: 'Kamu (Pr.), Fi‘il Madhi Muannats & الَّتِي',
			highlightAr: 'أَنْتِ · ذَهَبَتْ · الَّتِي',
			highlightTr: 'anti · dhahabat · allatī',
			highlightId: 'kamu (pr.) · dia (pr.) pergi · yang (pr.)',
			description:
				'Pelajaran ini memperkenalkan bentuk muannats untuk orang kedua tunggal (أَنْتِ dan akhiran ـكِ), bentuk lampau untuk subjek perempuan dengan akhiran تْ, serta isim maushul muannats الَّتِي.'
		},
		grammarNotes: [
			{
				title: 'Kata Ganti Orang Kedua Tunggal Muannats',
				body: 'Untuk menyapa seorang perempuan, gunakan bentuk berikut:',
				listType: 'unordered',
				points: [
					{ label: 'أَنْتِ (anti)', text: 'kata ganti terpisah berarti "kamu" (perempuan tunggal).' },
					{
						label: 'ـكِ (-ki)',
						text: 'kata ganti tersambung berarti "milikmu" (perempuan), misalnya بَيْتُكِ (rumahmu).'
					}
				]
			},
			{
				title: 'Fi‘il Madhi untuk "Dia Perempuan" (تْ)',
				body: 'Tambahkan huruf تْ (ta sukun) di akhir fi‘il madhi mudzakkar untuk membentuk subjek perempuan tunggal:',
				listType: 'unordered',
				points: [
					{
						label: 'Bentuk dasar',
						text: 'ذَهَبَ (dia lk. pergi) → ذَهَبَتْ (dia pr. pergi); خَرَجَ → خَرَجَتْ (dia pr. keluar).'
					},
					{
						label: 'Aturan baca dengan ال',
						text: 'Jika تْ diikuti kata berawalan ال, harakat sukunnya dibaca kasrah agar menyambung mulus: ذَهَبَتِ الْبِنْتُ (dhahabati l-bintu / Anak perempuan itu pergi).'
					}
				],
				examples: [
					{ ar: 'ذَهَبَتْ إِلَى الْمُسْتَشْفَى.', tr: 'dhahabat ilā l-mustashfā.', id: 'Dia (pr.) pergi ke rumah sakit.' },
					{ ar: 'ذَهَبَتِ الْبِنْتُ.', tr: 'dhahabati l-bintu.', id: 'Anak perempuan itu telah pergi.' }
				]
			},
			{
				title: 'Kata Sambung Muannats (الَّتِي) & Penegasan Kata Ganti',
				body: 'الَّتِي (allatī) adalah pasangan muannats dari الَّذِي (alladhī), artinya "yang" untuk perempuan atau benda muannats. Selain itu, kata ganti terpisah bisa ditambahkan setelah kata ganti tersambung untuk penegasan.',
				examples: [
					{
						ar: 'الطَّالِبَةُ الَّتِي جَلَسَتْ أَمَامَ الْمُدَرِّسَةِ مِنْ أَلْمَانِيَا.',
						tr: 'aṭ-ṭālibatu llatī jalasat amāma l-mudarrisati min almāniyā.',
						id: 'Siswi yang duduk di depan guru perempuan itu berasal dari Jerman.'
					},
					{
						ar: 'هَذَا قَلَمُكَ أَنْتَ.',
						tr: 'hādhā qalamuka anta.',
						id: 'Ini pena milik KAMU.'
					}
				]
			}
		],
		exampleGroups: [
			{
				title: 'Percakapan & Kalimat Contoh',
				items: [
					{
						speaker: 'Q',
						ar: 'كَيْفَ حَالُكِ يَا بِنْتُ؟',
						tr: 'kayfa ḥāluki yā bintu?',
						id: 'Bagaimana kabarmu, wahai anak perempuan?'
					},
					{
						speaker: 'A',
						ar: 'أَنَا بِخَيْرٍ وَالْحَمْدُ لِلَّهِ.',
						tr: 'anā bi-khayrin wa l-ḥamdu lillāhi.',
						id: 'Aku baik-baik saja, segala puji bagi Allah.'
					},
					{
						speaker: 'Q',
						ar: 'أَأُمُّكِ فِي الْبَيْتِ الْآنَ؟',
						tr: 'a-ummuki fī l-bayti l-āna?',
						id: 'Apakah ibumu ada di rumah sekarang?'
					},
					{
						speaker: 'A',
						ar: 'لَا، ذَهَبَتْ إِلَى الْمُسْتَشْفَى.',
						tr: 'lā, dhahabat ilā l-mustashfā.',
						id: 'Tidak, beliau pergi ke rumah sakit.'
					},
					{
						ar: 'الطَّالِبَةُ الَّتِي جَلَسَتْ أَمَامَ الْمُدَرِّسَةِ مِنْ أَلْمَانِيَا.',
						tr: 'aṭ-ṭālibatu llatī jalasat amāma l-mudarrisati min almāniyā.',
						id: 'Siswi yang duduk di depan guru perempuan itu berasal dari Jerman.'
					},
					{
						ar: 'السَّاعَةُ الَّتِي عَلَى السَّرِيرِ لِزَوْجِ أُخْتِي.',
						tr: 'as-sāʿatu llatī ʿalā s-sarīri li-zawji ukhtī.',
						id: 'Jam tangan yang ada di atas tempat tidur itu milik suami saudara perempuanku.'
					}
				]
			}
		],
		vocabulary: [
			{ ar: 'أَنْتِ', tr: 'anti', id: 'kamu (perempuan tunggal)', category: 'Kata Ganti' },
			{ ar: 'الَّتِي', tr: 'allatī', id: 'yang (muannats tunggal)', category: 'Kata Hubung' },
			{ ar: 'كَيْفَ حَالُكِ؟', tr: 'kayfa ḥāluki?', id: 'Bagaimana kabarmu? (pr.)', category: 'Ungkapan' },
			{ ar: 'أَنَا بِخَيْرٍ', tr: 'anā bi-khayrin', id: 'Aku baik-baik saja', category: 'Ungkapan' },
			{ ar: 'الْعَمَّةُ', tr: 'al-ʿammatu', id: 'bibi (saudari ayah)', category: 'Orang' },
			{ ar: 'الْخَالَةُ', tr: 'al-khālatu', id: 'bibi (saudari ibu)', category: 'Orang' },
			{ ar: 'الْفَتَاةُ', tr: 'al-fatātu', id: 'pemudi / gadis', category: 'Orang' },
			{ ar: 'الْمُفَتِّشُ', tr: 'al-mufattishu', id: 'pengawas / inspektur', category: 'Orang' },
			{ ar: 'يَا سَيِّدِي', tr: 'yā sayyidī', id: 'Wahai Tuan!', category: 'Ungkapan' },
			{ ar: 'يَا سَيِّدَتِي', tr: 'yā sayyidatī', id: 'Wahai Nyonya!', category: 'Ungkapan' },
			{ ar: 'مُسْتَشْفَى الْوِلَادَةِ', tr: 'mustashfā l-wilādati', id: 'rumah sakit bersalin', category: 'Tempat' },
			{ ar: 'الْمَدْرَسَةُ الْمُتَوَسِّطَةُ', tr: 'al-madrasatu l-mutawassiṭatu', id: 'sekolah menengah pertama (SMP)', category: 'Tempat' },
			{ ar: 'الشَّجَرَةُ', tr: 'ash-shajaratu', id: 'pohon', category: 'Benda' },
			{ ar: 'بَعْدَ', tr: 'baʿda', id: 'setelah / sesudah', category: 'Waktu' },
			{ ar: 'سُورِيَا', tr: 'sūriyā', id: 'Suriah', category: 'Tempat' },
			{ ar: 'مَالِيزِيَا', tr: 'mālīziyā', id: 'Malaysia', category: 'Tempat' }
		]
	},
	{
		id: 'b2-lesson-3',
		bookId: 'book-2',
		number: 3,
		label: 'Pelajaran 3',
		titleAr: 'الدَّرْسُ الثَّالِثُ',
		title: 'Bentuk Jamak (Salim & Taksir), هَؤُلَاءِ, dan هُمْ / هُنَّ',
		summary:
			'Mempelajari jamak mudzakkar salim, jamak muannats salim, pola jamak taksir, kata tunjuk jamak (هَؤُلَاءِ / أُولَئِكَ), serta kata ganti dan fi‘il madhi jamak orang ketiga.',
		coreConcept: {
			heading: 'Bentuk Jamak & Kata Ganti "Mereka"',
			highlightAr: 'هَؤُلَاءِ · هُمْ · هُنَّ',
			highlightTr: 'hāʾulāʾi · hum · hunna',
			highlightId: 'mereka ini · mereka (lk.) · mereka (pr.)',
			description:
				'Pelajaran tiga bagian ini membahas cara membentuk jamak untuk kata benda, kata sifat, kata tunjuk, kata ganti, dan kata kerja lampau bagi manusia (mudzakkar dan muannats).'
		},
		grammarNotes: [
			{
				title: 'Tiga Jenis Bentuk Jamak',
				body: 'Dalam bahasa Arab, bentuk jamak (3 atau lebih) terbagi menjadi:',
				listType: 'ordered',
				points: [
					{
						label: 'Jamak Mudzakkar Salim (ـُونَ)',
						text: 'Tambahkan ـُونَ di akhir kata tunggal: مُسْلِمٌ → مُسْلِمُونَ (kaum muslimin), مُدَرِّسٌ → مُدَرِّسُونَ (para guru).'
					},
					{
						label: 'Jamak Muannats Salim (ـَاتٌ)',
						text: 'Ganti ta marbuthah (ة) dengan ـَاتٌ: مُسْلِمَةٌ → مُسْلِمَاتٌ (para muslimah).'
					},
					{
						label: 'Jamak Taksir (جَمْعُ التَّكْسِيرِ)',
						text: 'Mengubah susunan huruf/vokal di dalam kata. Pola penting: فُعُولٌ (نُجُومٌ), فُعُلٌ (كُتُبٌ), فِعَالٌ (طِوَالٌ), فُعَّالٌ (طُلَّابٌ), أَفْعَالٌ (أَقْلَامٌ), فُعَلَاءُ tanpa tanwin (زُمَلَاءُ), أَفْعِلَاءُ tanpa tanwin (أَصْدِقَاءُ), dan فِعْلَةٌ (إِخْوَةٌ).'
					}
				]
			},
			{
				title: 'Kata Tunjuk & Kata Ganti Jamak (Manusia)',
				body: 'Untuk manusia dalam jumlah jamak (3 orang atau lebih), gunakan kata tunjuk dan kata ganti khusus:',
				listType: 'unordered',
				points: [
					{
						label: 'هَؤُلَاءِ (hāʾulāʾi)',
						text: '"mereka ini", dipakai bersama untuk laki-laki maupun perempuan dekat.'
					},
					{
						label: 'أُولَئِكَ (ulāʾika)',
						text: '"mereka itu", untuk laki-laki maupun perempuan jauh (huruf و tidak dibaca panjang).'
					},
					{
						label: 'هُمْ / هُنَّ (hum / hunna)',
						text: 'هُمْ = "mereka / milik mereka" (lk.), هُنَّ = "mereka / milik mereka" (pr.). Contoh: بَيْتُهُمْ (rumah mereka lk.), بَيْتُهُنَّ (rumah mereka pr.).'
					}
				]
			},
			{
				title: 'Fi‘il Madhi Jamak & Penyesuaian Kata Sifat',
				body: 'Kata kerja lampau dan kata sifat juga ikut berubah ke bentuk jamak agar serasi dengan kata bendanya:',
				listType: 'unordered',
				points: [
					{
						label: 'Fi‘il madhi jamak lk. (ـُوا)',
						text: 'Tambahkan ـُوا (alif di akhir tidak dibaca): ذَهَبُوا (mereka lk. telah pergi).'
					},
					{
						label: 'Fi‘il madhi jamak pr. (ـْنَ)',
						text: 'Tambahkan ـْنَ: ذَهَبْنَ (mereka pr. telah pergi).'
					},
					{
						label: 'Kata sifat ikut jamak',
						text: 'طُلَّابٌ جُدُدٌ (para mahasiswa baru), الْفِتْيَةُ الطِّوَالُ (para pemuda yang tinggi).'
					}
				]
			}
		],
		exampleGroups: [
			{
				title: 'Percakapan & Kalimat Contoh',
				items: [
					{
						speaker: 'Q',
						ar: 'مَنْ هَؤُلَاءِ الْفِتْيَةُ الطِّوَالُ؟',
						tr: 'man hāʾulāʾi l-fityatu ṭ-ṭiwālu?',
						id: 'Siapa para pemuda yang tinggi ini?'
					},
					{
						speaker: 'A',
						ar: 'هُمْ طُلَّابٌ جُدُدٌ.',
						tr: 'hum ṭullābun jududun.',
						id: 'Mereka adalah para mahasiswa baru.'
					},
					{
						ar: 'بَعْضُهُمْ مِنَ الصِّينِ وَبَعْضُهُمْ مِنَ الْيَابَانِ.',
						tr: 'baʿḍuhum mina ṣ-ṣīni wa baʿḍuhum mina l-yābāni.',
						id: 'Sebagian dari mereka dari Tiongkok dan sebagian lagi dari Jepang.'
					},
					{
						ar: 'أَيْنَ إِخْوَتُكَ؟ ذَهَبُوا إِلَى الْجَامِعَةِ.',
						tr: 'ayna ikhwatuka? dhahabū ilā l-jāmiʿati.',
						id: 'Di mana saudara-saudara laki-lakimu? Mereka pergi ke universitas.'
					},
					{
						ar: 'أَيْنَ أَخَوَاتُكَ؟ ذَهَبْنَ إِلَى الْمَكْتَبَةِ.',
						tr: 'ayna akhawātuka? dhahabna ilā l-maktabati.',
						id: 'Di mana saudara-saudara perempuanmu? Mereka pergi ke perpustakaan.'
					},
					{
						ar: 'مَنْ أُولَئِكَ النِّسَاءُ؟ هُنَّ أُمَّهَاتُ الطَّالِبَاتِ.',
						tr: 'man ulāʾika n-nisāʾu? hunna ummahātu ṭ-ṭālibāti.',
						id: 'Siapa para wanita itu? Mereka adalah ibu-ibu dari para siswi.'
					}
				]
			}
		],
		vocabulary: [
			{ ar: 'هَؤُلَاءِ', tr: 'hāʾulāʾi', id: 'ini (jamak manusia)', category: 'Kata Ganti' },
			{ ar: 'أُولَئِكَ', tr: 'ulāʾika', id: 'itu (jamak manusia)', category: 'Kata Ganti' },
			{ ar: 'هُمْ', tr: 'hum', id: 'mereka / milik mereka (lk.)', category: 'Kata Ganti' },
			{ ar: 'هُنَّ', tr: 'hunna', id: 'mereka / milik mereka (pr.)', category: 'Kata Ganti' },
			{ ar: 'بَعْضُ', tr: 'baʿḍu', id: 'sebagian', category: 'Benda' },
			{ ar: 'حَاجٌّ', tr: 'ḥājjun', id: 'jamaah haji', category: 'Orang' },
			{ ar: 'ضَيْفٌ', tr: 'ḍayfun', id: 'tamu', category: 'Orang' },
			{ ar: 'شَيْخٌ', tr: 'shaykhun', id: 'orang tua / syekh', category: 'Orang' },
			{ ar: 'عَالِمٌ', tr: 'ʿālimun', id: 'ulama / ilmuwan', category: 'Orang' },
			{ ar: 'امْرَأَةٌ', tr: 'imraʾatun', id: 'wanita / perempuan', category: 'Orang' },
			{ ar: 'قَوِيٌّ', tr: 'qawiyyun', id: 'kuat', category: 'Kata Sifat' },
			{ ar: 'ضَعِيفٌ', tr: 'ḍaʿīfun', id: 'lemah', category: 'Kata Sifat' },
			{ ar: 'الْمَطْعَمُ', tr: 'al-maṭʿamu', id: 'restoran / rumah makan', category: 'Tempat' },
			{ ar: 'حَقْلٌ', tr: 'ḥaqlun', id: 'ladang / sawah', category: 'Tempat' },
			{ ar: 'قَرْيَةٌ', tr: 'qaryatun', id: 'desa / kampung', category: 'Tempat' },
			{ ar: 'النَّاسُ', tr: 'an-nāsu', id: 'manusia / orang-orang', category: 'Orang' }
		]
	},
	{
		id: 'b2-lesson-4',
		bookId: 'book-2',
		number: 4,
		label: 'Pelajaran 4',
		titleAr: 'الدَّرْسُ الرَّابِعُ',
		title: 'Kalian (أَنْتُمْ), Kami (نَحْنُ), Nama Asing & أَيُّ',
		summary:
			'Mengenal kata ganti jamak أَنْتُمْ dan نَحْنُ beserta fi‘il madhinya, hukum nama non-Arab tanpa tanwin, kata sifat bagi mudhaf, serta kata tanya أَيُّ ("yang mana").',
		coreConcept: {
			heading: 'Kalian, Kami & Kata Tanya "Yang Mana"',
			highlightAr: 'أَنْتُمْ · نَحْنُ · أَيُّ',
			highlightTr: 'antum · naḥnu · ayyu',
			highlightId: 'kalian (lk.) · kami · yang mana',
			description:
				'Pelajaran ini memperkenalkan kata ganti orang kedua jamak mudzakkar (أَنْتُمْ) dan orang pertama jamak (نَحْنُ), aturan tanwin pada nama asing, serta penggunaan kata tanya أَيُّ sebagai mudhaf.'
		},
		grammarNotes: [
			{
				title: 'Kata Ganti "Kalian" (أَنْتُمْ) & "Kami" (نَحْنُ)',
				body: 'Perhatikan pasangan kata ganti terpisah, tersambung, dan fi‘il madhinya:',
				listType: 'unordered',
				points: [
					{
						label: 'Kalian (lk.): أَنْتُمْ / ـكُمْ / ذَهَبْتُمْ',
						text: 'Contoh: بَيْتُكُمْ (rumah kalian), ذَهَبْتُمْ (kalian telah pergi).'
					},
					{
						label: 'Kami (lk. & pr.): نَحْنُ / ـنَا / ذَهَبْنَا',
						text: 'Contoh: بَيْتُنَا (rumah kami), ذَهَبْنَا (kami telah pergi). Bedakan bunyi panjang "-nā" (kami) dengan pendek "-na" pada ذَهَبْنَ (mereka pr.).'
					}
				]
			},
			{
				title: 'Nama Asing (Non-Arab) Tanpa Tanwin',
				body: 'Nama orang atau tempat yang bukan berasal dari bahasa Arab (termasuk sebagian besar nama Nabi) tidak menerima tanwin: وِلْيَمُ (William), لَنْدَنُ (London), إِبْرَاهِيمُ (Ibrahim), يُوسُفُ (Yusuf). Pengecualiannya adalah nama asing mudzakkar 3 huruf, yang tetap bertanwin: نُوحٌ (Nuh), لُوطٌ (Luth).'
			},
			{
				title: 'Kata Sifat bagi Mudhaf & Penggunaan أَيُّ',
				body: 'Dua kaidah penting terkait susunan idhafah:',
				listType: 'unordered',
				points: [
					{
						label: 'Sifat bagi Mudhaf',
						text: 'Karena mudhaf sudah makrifah, kata sifatnya memakai ال dan mengikuti harakat mudhaf: بَيْتُ الْإِمَامِ الْجَدِيدُ (rumah baru milik Imam), bandingkan dengan بَيْتُ الْإِمَامِ الْجَدِيدِ (rumah milik Imam yang baru).'
					},
					{
						label: 'Kata tanya أَيُّ ("yang mana")',
						text: 'Selalu menjadi mudhaf sehingga kata sesudahnya berharakat kasrah: أَيُّ يَوْمٍ هَذَا؟ (Hari apa ini?), مِنْ أَيِّ بَلَدٍ أَنْتَ؟ (Dari negara mana kamu?), أَيَّ لُغَةٍ تُحِبُّ؟ (Bahasa apa yang kamu sukai?).'
					}
				]
			}
		],
		exampleGroups: [
			{
				title: 'Percakapan & Kalimat Contoh',
				items: [
					{
						speaker: 'Q',
						ar: 'مَنْ أَنْتُمْ؟',
						tr: 'man antum?',
						id: 'Siapa kalian?'
					},
					{
						speaker: 'A',
						ar: 'نَحْنُ أَبْنَاءُ الدُّكْتُورِ مُوسَى.',
						tr: 'naḥnu abnāʾu d-duktūri mūsā.',
						id: 'Kami adalah putra-putra Doktor Musa.'
					},
					{
						ar: 'أَيْنَ بَيْتُكُمُ الْجَدِيدُ؟ بَيْتُنَا الْجَدِيدُ قَرِيبٌ مِنَ الْمَطَارِ.',
						tr: 'ayna baytukumu l-jadīdu? baytunā l-jadīdu qarībun mina l-maṭāri.',
						id: 'Di mana rumah baru kalian? Rumah baru kami dekat dengan bandara.'
					},
					{
						ar: 'أَذَهَبْتُمْ إِلَى الْمُسْتَشْفَى الْيَوْمَ؟ نَعَمْ، ذَهَبْنَا.',
						tr: 'a-dhahabtum ilā l-mustashfā l-yawma? naʿam, dhahabnā.',
						id: 'Apakah kalian pergi ke rumah sakit hari ini? Ya, kami pergi.'
					},
					{
						ar: 'فِي أَيِّ شَارِعٍ بَيْتُكُمْ؟',
						tr: 'fī ayyi shāriʿin baytukum?',
						id: 'Di jalan mana rumah kalian?'
					}
				]
			}
		],
		vocabulary: [
			{ ar: 'أَنْتُمْ', tr: 'antum', id: 'kalian (laki-laki)', category: 'Kata Ganti' },
			{ ar: 'نَحْنُ', tr: 'naḥnu', id: 'kami / kita', category: 'Kata Ganti' },
			{ ar: 'أَيُّ', tr: 'ayyu', id: 'yang mana', category: 'Partikel' },
			{ ar: 'أَهْلاً وَسَهْلاً وَمَرْحَبًا', tr: 'ahlan wa sahlan wa marḥaban', id: 'Selamat datang!', category: 'Ungkapan' },
			{ ar: 'شَفَاهُ اللَّهُ', tr: 'shafāhu llāhu', id: 'Semoga Allah menyembuhkannya!', category: 'Ungkapan' },
			{ ar: 'الْمَطَارُ', tr: 'al-maṭāru', id: 'bandara', category: 'Tempat' },
			{ ar: 'كُلِّيَّةٌ', tr: 'kulliyyatun', id: 'fakultas', category: 'Tempat' },
			{ ar: 'كُلِّيَّةُ الطِّبِّ', tr: 'kulliyyatu ṭ-ṭibbi', id: 'Fakultas Kedokteran', category: 'Tempat' },
			{ ar: 'كُلِّيَّةُ الْهَنْدَسَةِ', tr: 'kulliyyatu l-handasati', id: 'Fakultas Teknik', category: 'Tempat' },
			{ ar: 'كُلِّيَّةُ الشَّرِيعَةِ', tr: 'kulliyyatu sh-sharīʿati', id: 'Fakultas Syariah', category: 'Tempat' },
			{ ar: 'كُلِّيَّةُ التِّجَارَةِ', tr: 'kulliyyatu t-tijārati', id: 'Fakultas Ekonomi / Perdagangan', category: 'Tempat' },
			{ ar: 'حَفِيدٌ', tr: 'ḥafīdun', id: 'cucu laki-laki', category: 'Orang' },
			{ ar: 'نَصْرَانِيٌّ', tr: 'naṣrāniyyun', id: 'orang Nasrani / Kristen', category: 'Orang' },
			{ ar: 'الدِّينُ', tr: 'ad-dīnu', id: 'agama', category: 'Benda' },
			{ ar: 'الرَّبُّ', tr: 'ar-rabbu', id: 'Tuhan / Rabb', category: 'Benda' },
			{ ar: 'الدُّسْتُورُ', tr: 'ad-dustūru', id: 'konstitusi / undang-undang dasar', category: 'Benda' },
			{ ar: 'الْقِبْلَةُ', tr: 'al-qiblatu', id: 'kiblat', category: 'Benda' },
			{ ar: 'الْمَحْكَمَةُ', tr: 'al-maḥkamatu', id: 'pengadilan', category: 'Tempat' },
			{ ar: 'يَوْمُ السَّبْتِ', tr: 'yawmu s-sabti', id: 'hari Sabtu', category: 'Waktu' },
			{ ar: 'شَهْرُ رَجَبٍ', tr: 'shahru rajabin', id: 'bulan Rajab', category: 'Waktu' }
		]
	},
	{
		id: 'b2-lesson-5',
		bookId: 'book-2',
		number: 5,
		label: 'Pelajaran 5',
		titleAr: 'الدَّرْسُ الْخَامِسُ',
		title: 'Kalian Perempuan (أَنْتُنَّ / ـكُنَّ) & قَبْلَ / بَعْدَ',
		summary:
			'Melengkapi tabel kata ganti orang dengan bentuk jamak perempuan أَنْتُنَّ / ـكُنَّ serta keterangan waktu قَبْلَ ("sebelum") dan بَعْدَ ("sesudah").',
		coreConcept: {
			heading: 'Kalian (Pr.) & Keterangan Waktu',
			highlightAr: 'أَنْتُنَّ · قَبْلَ · بَعْدَ',
			highlightTr: 'antunna · qabla · baʿda',
			highlightId: 'kalian (pr.) · sebelum · sesudah',
			description:
				'Pelajaran ini menutup rangkaian kata ganti orang dengan أَنْتُنَّ (kalian perempuan), akhiran ـكُنَّ, fi‘il madhi ذَهَبْتُنَّ, serta penggunaan قَبْلَ dan بَعْدَ sebagai mudhaf.'
		},
		grammarNotes: [
			{
				title: 'Kata Ganti Orang Kedua Jamak Muannats (أَنْتُنَّ)',
				body: 'Untuk menyapa sekelompok perempuan (3 orang atau lebih):',
				listType: 'unordered',
				points: [
					{ label: 'Terpisah: أَنْتُنَّ (antunna)', text: 'berarti "kalian" (perempuan).' },
					{ label: 'Tersambung: ـكُنَّ (-kunna)', text: 'berarti "milik kalian" (pr.), misalnya بَيْتُكُنَّ (rumah kalian).' },
					{ label: 'Fi‘il madhi: ذَهَبْتُنَّ (dhahabtunna)', text: 'berarti "kalian (pr.) telah pergi".' }
				]
			},
			{
				title: 'Keterangan Waktu قَبْلَ ("Sebelum") & بَعْدَ ("Sesudah")',
				body: 'Keduanya bertindak sebagai mudhaf, sehingga kata benda tepat sesudahnya selalu berharakat kasrah (majrur):',
				examples: [
					{ ar: 'قَبْلَ الصَّلَاةِ', tr: 'qabla ṣ-ṣalāti', id: 'sebelum shalat' },
					{ ar: 'بَعْدَ الدَّرْسِ', tr: 'baʿda d-darsi', id: 'sesudah pelajaran' },
					{ ar: 'قَبْلَ أُسْبُوعٍ', tr: 'qabla usbūʿin', id: 'sepekan yang lalu' }
				]
			}
		],
		exampleGroups: [
			{
				title: 'Percakapan & Kalimat Contoh',
				items: [
					{
						speaker: 'Q',
						ar: 'مَنْ أَنْتُنَّ يَا أَخَوَاتُ؟',
						tr: 'man antunna yā akhawātu?',
						id: 'Siapa kalian, wahai saudari-saudari?'
					},
					{
						speaker: 'A',
						ar: 'نَحْنُ بَنَاتُ الشَّيْخِ عَبَّاسٍ.',
						tr: 'naḥnu banātu sh-shaykhi ʿabbāsin.',
						id: 'Kami adalah putri-putri Syekh Abbas.'
					},
					{
						speaker: 'Q',
						ar: 'مَتَى اخْتِبَارُكُنَّ؟',
						tr: 'matā khtibārukunna?',
						id: 'Kapan ujian kalian?'
					},
					{
						speaker: 'A',
						ar: 'اخْتِبَارُنَا بَعْدَ شَهْرٍ إِنْ شَاءَ اللَّهُ.',
						tr: 'ikhtibārunā baʿda shahrin in shāʾa llāhu.',
						id: 'Ujian kami sebulan lagi, insya Allah.'
					},
					{
						speaker: 'Q',
						ar: 'أَذَهَبْتُنَّ إِلَى الْمَدْرَسَةِ الْيَوْمَ؟',
						tr: 'a-dhahabtunna ilā l-madrasati l-yawma?',
						id: 'Apakah kalian (pr.) pergi ke sekolah hari ini?'
					},
					{
						speaker: 'A',
						ar: 'نَعَمْ، ذَهَبْنَا وَرَجَعْنَا.',
						tr: 'naʿam, dhahabnā wa rajaʿnā.',
						id: 'Ya, kami pergi dan sudah kembali.'
					},
					{
						ar: 'ذَهَبْتُ إِلَى الْمَسْجِدِ قَبْلَ الْأَذَانِ وَرَجَعْتُ بَعْدَ الصَّلَاةِ.',
						tr: 'dhahabtu ilā l-masjidi qabla l-adhāni wa rajaʿtu baʿda ṣ-ṣalāti.',
						id: 'Aku pergi ke masjid sebelum adzan dan kembali setelah shalat.'
					}
				]
			}
		],
		vocabulary: [
			{ ar: 'أَنْتُنَّ', tr: 'antunna', id: 'kalian (perempuan)', category: 'Kata Ganti' },
			{ ar: 'مَتَى', tr: 'matā', id: 'kapan', category: 'Partikel' },
			{ ar: 'قَبْلَ', tr: 'qabla', id: 'sebelum', category: 'Waktu' },
			{ ar: 'رَجَعَ', tr: 'rajaʿa', id: 'dia (lk.) kembali / pulang', category: 'Kata Kerja' },
			{ ar: 'الْأُسْبُوعُ', tr: 'al-usbūʿu', id: 'pekan / minggu', category: 'Waktu' },
			{ ar: 'الشَّهْرُ', tr: 'ash-shahru', id: 'bulan', category: 'Waktu' },
			{ ar: 'الِاخْتِبَارُ', tr: 'al-ikhtibāru', id: 'ujian / tes', category: 'Benda' },
			{ ar: 'الْأَذَانُ', tr: 'al-adhānu', id: 'adzan', category: 'Benda' },
			{ ar: 'الصَّلَاةُ', tr: 'aṣ-ṣalātu', id: 'shalat', category: 'Benda' }
		]
	},
	{
		id: 'b2-lesson-6',
		bookId: 'book-2',
		number: 6,
		label: 'Pelajaran 6',
		titleAr: 'الدَّرْسُ السَّادِسُ',
		title: 'Jamak Berakal (عَاقِل) vs. Tak Berakal (غَيْرُ عَاقِل)',
		summary:
			'Memahami aturan penting jamak tak berakal (ghairu ‘aqil): bentuk jamak benda mati, hewan, dan konsep selalu diperlakukan seperti muannats tunggal (هَذِهِ، تِلْكَ، هِيَ).',
		coreConcept: {
			heading: 'Kaidah Jamak Tak Berakal (غَيْرُ عَاقِل)',
			highlightAr: 'هَذِهِ كُتُبٌ جَدِيدَةٌ',
			highlightTr: 'hādhihi kutubun jadīdatun',
			highlightId: 'Ini adalah buku-buku baru',
			description:
				'Dalam tata bahasa Arab, jamak dari selain manusia (benda, hewan, gagasan) tidak menggunakan هَؤُلَاءِ atau هُمْ, melainkan diperlakukan sebagai muannats tunggal: memakai هَذِهِ, تِلْكَ, هِيَ, serta sifat dan kata kerja muannats tunggal.'
		},
		grammarNotes: [
			{
				title: 'Perbedaan Berakal (عَاقِل) dan Tak Berakal (غَيْرُ عَاقِل)',
				body: 'Klasifikasi ini menentukan kata tunjuk, kata ganti, sifat, dan kata kerja saat bentuknya jamak:',
				listType: 'unordered',
				points: [
					{
						label: 'Berakal (عَاقِل)',
						text: 'Manusia, malaikat, dan jin. Jamaknya diperlakukan sebagai jamak (هَؤُلَاءِ، أُولَئِكَ، هُمْ، هُنَّ).'
					},
					{
						label: 'Tak Berakal (غَيْرُ عَاقِل)',
						text: 'Benda mati, hewan, tumbuhan, dan konsep. Jamaknya selalu diperlakukan sebagai muannats tunggal.'
					}
				]
			},
			{
				title: 'Penerapan Kaidah Jamak Tak Berakal',
				body: 'Untuk kata jamak tak berakal (misalnya كُتُبٌ "buku-buku" atau كِلَابٌ "anjing-anjing"):',
				listType: 'unordered',
				points: [
					{ label: 'Kata tunjuk', text: 'Gunakan هَذِهِ ("ini") dan تِلْكَ ("itu"), bukan هَؤُلَاءِ atau أُولَئِكَ.' },
					{ label: 'Kata ganti', text: 'Gunakan هِيَ ("mereka/benda-benda itu"), bukan هُمْ atau هُنَّ.' },
					{ label: 'Kata sifat & kata kerja', text: 'Gunakan bentuk muannats tunggal: جَدِيدَةٌ, خَرَجَتْ.' }
				],
				examples: [
					{
						ar: 'هَذِهِ كُتُبٌ جَدِيدَةٌ. هِيَ مِنْ أَمْرِيكَا.',
						tr: 'hādhihi kutubun jadīdatun. hiya min amrīkā.',
						id: 'Ini adalah buku-buku baru. Buku-buku itu dari Amerika.'
					},
					{
						ar: 'الْكِلَابُ خَرَجَتْ.',
						tr: 'al-kilābu kharajat.',
						id: 'Anjing-anjing itu telah keluar.'
					}
				]
			},
			{
				title: 'Pola Jamak Taksir مَفَاعِلُ (Tanpa Tanwin)',
				body: 'Kata benda jamak yang mengikuti pola مَفَاعِلُ tidak menerima tanwin: مَسْجِدٌ → مَسَاجِدُ (masjid-masjid), دَفْتَرٌ → دَفَاتِرُ (buku tulis), مَكْتَبٌ → مَكَاتِبُ (meja-meja), فُنْدُقٌ → فَنَادِقُ (hotel-hotel).'
			}
		],
		exampleGroups: [
			{
				title: 'Percakapan & Kalimat Contoh',
				items: [
					{
						speaker: 'Q',
						ar: 'لِمَنْ هَذِهِ الْأَقْلَامُ يَا مُحَمَّدُ؟',
						tr: 'li-man hādhihi l-aqlāmu yā muḥammadu?',
						id: 'Milik siapa pena-pena ini, wahai Muhammad?'
					},
					{
						speaker: 'A',
						ar: 'هِيَ لِي يَا أُسْتَاذُ.',
						tr: 'hiya lī yā ustādhu.',
						id: 'Pena-pena itu milikku, wahai Ustaz.'
					},
					{
						ar: 'هَذِهِ الْكُتُبُ الْجَدِيدَةُ أَهِيَ لَكَ؟ لَا، هِيَ لِحَامِدٍ.',
						tr: 'hādhihi l-kutubu l-jadīdatu a-hiya laka? lā, hiya li-ḥāmidin.',
						id: 'Buku-buku baru ini apakah milikmu? Tidak, itu milik Hamid.'
					},
					{
						ar: 'هَذِهِ بُيُوتٌ وَتِلْكَ سَيَّارَاتٌ.',
						tr: 'hādhihi buyūtun wa tilka sayyārātun.',
						id: 'Ini adalah rumah-rumah dan itu adalah mobil-mobil.'
					}
				]
			}
		],
		vocabulary: [
			{ ar: 'نَهْرٌ', tr: 'nahrun', id: 'sungai', category: 'Tempat' },
			{ ar: 'بَحْرٌ', tr: 'baḥrun', id: 'laut', category: 'Tempat' },
			{ ar: 'فُنْدُقٌ', tr: 'funduqun', id: 'hotel', category: 'Tempat' },
			{ ar: 'طَائِرَةٌ', tr: 'ṭāʾiratun', id: 'pesawat terbang', category: 'Benda' },
			{ ar: 'دَفْتَرٌ', tr: 'daftarun', id: 'buku tulis / catatan', category: 'Benda' }
		]
	},
	{
		id: 'b2-lesson-7',
		bookId: 'book-2',
		number: 7,
		label: 'Pelajaran 7',
		titleAr: 'الدَّرْسُ السَّابِعُ',
		title: 'Latihan Lanjutan Jamak Tak Berakal',
		summary:
			'Memperdalam penerapan kaidah jamak tak berakal pada idhafah, kata sifat, dan khabar, serta mengenal kata benda yang memiliki lebih dari satu bentuk jamak taksir.',
		coreConcept: {
			heading: 'Pemantapan Jamak Tak Berakal',
			highlightAr: 'أَبْوَابُ الْمَسْجِدِ مَفْتُوحَةٌ',
			highlightTr: 'abwābu l-masjidi maftūḥatun',
			highlightId: 'Pintu-pintu masjid itu terbuka',
			description:
				'Pelajaran ini merupakan latihan lanjutan langsung dari Pelajaran 6 agar kebiasaan memperlakukan jamak benda mati sebagai muannats tunggal semakin mantap dalam berbagai struktur kalimat.'
		},
		grammarNotes: [
			{
				title: 'Jamak Tak Berakal dalam Idhafah & Khabar',
				body: 'Ketika subjek kalimat adalah jamak tak berakal (termasuk mudhaf seperti أَبْوَابُ الْمَسْجِدِ), khabar maupun sifatnya tetap berbentuk muannats tunggal (مَفْتُوحَةٌ, جَمِيلَةٌ, سَهْلَةٌ).'
			},
			{
				title: 'Satu Kata dengan Beberapa Bentuk Jamak',
				body: 'Sebagian kata dalam bahasa Arab memiliki lebih dari satu bentuk jamak taksir yang sama-sama baku. Contohnya حِمَارٌ (keledai) memiliki dua bentuk jamak: حُمُرٌ (ḥumurun) dan حَمِيرٌ (ḥamīrun).'
			}
		],
		exampleGroups: [
			{
				title: 'Kalimat Contoh',
				items: [
					{
						ar: 'أَبْوَابُ الْمَسْجِدِ مَفْتُوحَةٌ.',
						tr: 'abwābu l-masjidi maftūḥatun.',
						id: 'Pintu-pintu masjid itu terbuka.'
					},
					{
						ar: 'النُّجُومُ جَمِيلَةٌ.',
						tr: 'an-nujūmu jamīlatun.',
						id: 'Bintang-bintang itu indah.'
					},
					{
						ar: 'هَذِهِ الدُّرُوسُ سَهْلَةٌ.',
						tr: 'hādhihi d-durūsu sahlatun.',
						id: 'Pelajaran-pelajaran ini mudah.'
					},
					{
						ar: 'فِي الْهِنْدِ لُغَاتٌ كَثِيرَةٌ.',
						tr: 'fī l-hindi lughātun kathīratun.',
						id: 'Di India terdapat banyak bahasa.'
					},
					{
						ar: 'فِي هَذَا الشَّارِعِ فَنَادِقُ كَبِيرَةٌ.',
						tr: 'fī hādhā sh-shāriʿi fanādiqu kabīratun.',
						id: 'Di jalan ini terdapat hotel-hotel besar.'
					}
				]
			}
		],
		vocabulary: [
			{ ar: 'الشَّرِكَةُ', tr: 'ash-sharikatu', id: 'perusahaan', category: 'Tempat' },
			{ ar: 'مُدِيرُ الشَّرِكَةِ', tr: 'mudīru sh-sharikati', id: 'direktur perusahaan', category: 'Orang' },
			{ ar: 'رَخِيصٌ', tr: 'rakhīṣun', id: 'murah', category: 'Kata Sifat' },
			{ ar: 'يَابَانِيَّةٌ', tr: 'yābāniyyatun', id: 'buatan Jepang / orang Jepang (pr.)', category: 'Kata Sifat' }
		]
	},
	{
		id: 'b2-lesson-8',
		bookId: 'book-2',
		number: 8,
		label: 'Pelajaran 8',
		titleAr: 'الدَّرْسُ الثَّامِنُ',
		title: 'Bentuk Ganda / Mutsanna (الْمُثَنَّى) & كَمْ ("Berapa?")',
		summary:
			'Mengenal bilangan ganda (mutsanna) berakhiran ـَانِ, kata tunjuk هَذَانِ / هَاتَانِ, kata ganti هُمَا, serta kaidah kata tanya كَمْ diikuti isim tunggal manshub.',
		coreConcept: {
			heading: 'Mutsanna (Ganda) & Kata Tanya كَمْ',
			highlightAr: 'ـَانِ · هَذَانِ · كَمْ',
			highlightTr: '-āni · hādhāni · kam',
			highlightId: 'akhiran dua · dua ini · berapa?',
			description:
				'Bahasa Arab membedakan tiga jumlah: tunggal (mufrad), ganda untuk tepat dua (mutsanna), dan jamak untuk tiga atau lebih. Pelajaran ini juga mengajarkan cara bertanya "Berapa banyak?" dengan كَمْ.'
		},
		grammarNotes: [
			{
				title: 'Membentuk Kata Ganda / Mutsanna (ـَانِ)',
				body: 'Tambahkan akhiran ـَانِ (-āni) pada akhir kata benda atau kata sifat tunggal:',
				listType: 'unordered',
				points: [
					{
						label: 'Pola umum',
						text: 'بَيْتٌ → بَيْتَانِ (dua rumah); سَيَّارَةٌ → سَيَّارَتَانِ (dua mobil, huruf ة terbuka menjadi ت).'
					},
					{
						label: 'Bentuk tak beraturan',
						text: 'أَخٌ (saudara laki-laki) → أَخَوَانِ (akhawāni / dua saudara laki-laki).'
					}
				]
			},
			{
				title: 'Kata Tunjuk & Kata Ganti Ganda',
				body: 'Bentuk mutsanna memiliki kata tunjuk dan kata ganti tersendiri:',
				listType: 'unordered',
				points: [
					{ label: 'هَذَانِ (hādhāni)', text: 'dua ini (mudzakkar dekat).' },
					{ label: 'هَاتَانِ (hātāni)', text: 'dua ini (muannats dekat).' },
					{ label: 'هُمَا (humā)', text: 'mereka berdua (dipakai untuk mudzakkar maupun muannats).' }
				]
			},
			{
				title: 'Bertanya "Berapa?" dengan كَمْ (kam)',
				body: 'Kata benda yang mengikuti كَمْ selalu berbentuk tunggal (mufrad) dan manshub dengan tanwin fathah (ـًا):',
				listType: 'unordered',
				points: [
					{
						label: 'Penulisan alif tanwin',
						text: 'Isim nakirah manshub ditambah alif di akhir: كَمْ كِتَابًا؟ (Berapa buku?).'
					},
					{
						label: 'Pengecualian akhiran ة',
						text: 'Jika berakhir dengan ta marbuthah (ة), tidak perlu menambah alif: كَمْ سَيَّارَةً؟ (Berapa mobil?).'
					}
				],
				examples: [
					{ ar: 'كَمْ أُخْتًا لَكَ؟ لِي أُخْتَانِ.', tr: 'kam ukhtan laka? lī ukhtāni.', id: 'Berapa saudara perempuan yang kamu punya? Aku punya dua saudara perempuan.' },
					{ ar: 'كَمْ كِتَابًا عِنْدَكَ؟', tr: 'kam kitāban ʿindaka?', id: 'Berapa buku yang kamu miliki?' }
				]
			}
		],
		exampleGroups: [
			{
				title: 'Percakapan & Kalimat Contoh',
				items: [
					{
						speaker: 'Q',
						ar: 'كَمْ أُخْتًا لَكَ؟',
						tr: 'kam ukhtan laka?',
						id: 'Berapa saudara perempuan yang kamu punya?'
					},
					{
						speaker: 'A',
						ar: 'لِي أُخْتَانِ.',
						tr: 'lī ukhtāni.',
						id: 'Aku punya dua saudara perempuan.'
					},
					{
						speaker: 'Q',
						ar: 'كَمْ عِيدًا فِي السَّنَةِ؟',
						tr: 'kam ʿīdan fī s-sanati?',
						id: 'Berapa hari raya dalam setahun?'
					},
					{
						speaker: 'A',
						ar: 'فِي السَّنَةِ عِيدَانِ: عِيدُ الْفِطْرِ وَعِيدُ الْأَضْحَى.',
						tr: 'fī s-sanati ʿīdāni: ʿīdu l-fiṭri wa ʿīdu l-aḍḥā.',
						id: 'Dalam setahun ada dua hari raya: Idul Fitri dan Idul Adha.'
					},
					{
						speaker: 'Q',
						ar: 'لِمَنْ هَذَانِ الدَّفْتَرَانِ؟',
						tr: 'li-man hādhāni d-daftarāni?',
						id: 'Milik siapa kedua buku tulis ini?'
					},
					{
						speaker: 'A',
						ar: 'هُمَا لِي.',
						tr: 'humā lī.',
						id: 'Keduanya milikku.'
					},
					{
						ar: 'صَلَاةُ الْفَجْرِ رَكْعَتَانِ.',
						tr: 'ṣalātu l-fajri rakʿatāni.',
						id: 'Shalat Subuh itu dua rakaat.'
					}
				]
			}
		],
		vocabulary: [
			{ ar: 'كَمْ', tr: 'kam', id: 'berapa?', category: 'Partikel' },
			{ ar: 'هَذَانِ', tr: 'hādhāni', id: 'dua ini (mudzakkar)', category: 'Kata Ganti' },
			{ ar: 'هَاتَانِ', tr: 'hātāni', id: 'dua ini (muannats)', category: 'Kata Ganti' },
			{ ar: 'هُمَا', tr: 'humā', id: 'mereka berdua (lk. & pr.)', category: 'Kata Ganti' },
			{ ar: 'الْعَجَلَةُ', tr: 'al-ʿajalatu', id: 'roda', category: 'Benda' },
			{ ar: 'الْعِيدُ', tr: 'al-ʿīdu', id: 'hari raya / Idul', category: 'Waktu' },
			{ ar: 'السَّنَةُ', tr: 'as-sanatu', id: 'tahun', category: 'Waktu' },
			{ ar: 'الْمِسْطَرَةُ', tr: 'al-misṭaratu', id: 'penggaris', category: 'Benda' },
			{ ar: 'الرِّيَالُ', tr: 'ar-riyālu', id: 'riyal (mata uang)', category: 'Benda' },
			{ ar: 'الْحَيُّ', tr: 'al-ḥayyu', id: 'distrik / kawasan kota', category: 'Tempat' },
			{ ar: 'الرَّكْعَةُ', tr: 'ar-rakʿatu', id: 'rakaat shalat', category: 'Benda' }
		]
	},
	{
		id: 'b2-lesson-9',
		bookId: 'book-2',
		number: 9,
		label: 'Pelajaran 9',
		titleAr: 'الدَّرْسُ التَّاسِعُ',
		title: 'Bilangan 3 sampai 10 untuk Benda Mudzakkar',
		summary:
			'Mempelajari kaidah berhitung 1 sampai 10 untuk benda mudzakkar: aturan lawan jenis (ta marbuthah pada angka 3 sampai 10) dan susunan idhafah dengan ma‘dud jamak kasrah.',
		coreConcept: {
			heading: 'Bilangan 3-10 + Ma‘dud Mudzakkar',
			highlightAr: 'ثَلَاثَةُ طُلَّابٍ',
			highlightTr: 'thalāthatu ṭullābin',
			highlightId: 'tiga orang mahasiswa',
			description:
				'Untuk menghitung benda mudzakkar berjumlah 3 sampai 10, bilangannya memakai ta marbuthah (ة), bertindak sebagai mudhaf tanpa tanwin, lalu diikuti benda yang dihitung (ma‘dud) dalam bentuk jamak berharakat kasrah.'
		},
		grammarNotes: [
			{
				title: 'Bilangan 1 dan 2',
				body: 'Angka 1 dan 2 diletakkan sesudah kata benda seperti kata sifat biasa: كِتَابٌ وَاحِدٌ (satu buku), كِتَابَانِ اثْنَانِ (dua buku; kata اثْنَانِ umumnya dihilangkan kecuali untuk penegasan).'
			},
			{
				title: 'Bilangan 3 sampai 10 untuk Ma‘dud Mudzakkar',
				body: 'Ada dua kaidah inti yang wajib diingat:',
				listType: 'ordered',
				points: [
					{
						label: 'Kaidah lawan jenis (berlawanan gender)',
						text: 'Karena benda yang dihitung mudzakkar (dilihat dari bentuk tunggalnya), angka 3 sampai 10 memakai ta marbuthah (ة): ثَلَاثَةُ، أَرْبَعَةُ، خَمْسَةُ، سِتَّةُ، سَبْعَةُ، ثَمَانِيَةُ، تِسْعَةُ، عَشَرَةُ.'
					},
					{
						label: 'Susunan Idhafah',
						text: 'Angka menjadi mudhaf (tanpa tanwin) dan benda yang dihitung (ma‘dud) menjadi mudhaf ilaihi dalam bentuk jamak dan berharakat kasrah (-in).'
					}
				],
				examples: [
					{ ar: 'ثَلَاثَةُ طُلَّابٍ', tr: 'thalāthatu ṭullābin', id: 'tiga orang mahasiswa' },
					{ ar: 'خَمْسَةُ أَقْلَامٍ', tr: 'khamsatu aqlāmin', id: 'lima batang pena' },
					{ ar: 'فِي أَرْبَعَةِ بُيُوتٍ', tr: 'fī arbaʿati buyūtin', id: 'di dalam empat rumah' }
				]
			},
			{
				title: 'Penggunaan كُلُّ ("Semua / Seluruh")',
				body: 'Kata كُلُّ dapat disambungkan langsung dengan kata ganti jamak: كُلُّهُمْ (mereka semua), كُلُّكُمْ (kalian semua), كُلُّنَا (kami semua).'
			}
		],
		exampleGroups: [
			{
				title: 'Percakapan & Kalimat Contoh',
				items: [
					{
						speaker: 'Q',
						ar: 'كَمْ طَالِبًا جَدِيدًا فِي فَصْلِكَ؟',
						tr: 'kam ṭāliban jadīdan fī faṣlika?',
						id: 'Berapa mahasiswa baru di kelasmu?'
					},
					{
						speaker: 'A',
						ar: 'فِيهِ عَشَرَةُ طُلَّابٍ جُدُدٍ.',
						tr: 'fīhi ʿasharatu ṭullābin jududin.',
						id: 'Di dalamnya ada sepuluh mahasiswa baru.'
					},
					{
						ar: 'عِنْدِي خَمْسَةُ كُتُبٍ وَثَلَاثَةُ أَقْلَامٍ.',
						tr: 'ʿindī khamsatu kutubin wa thalāthatu aqlāmin.',
						id: 'Aku punya lima buku dan tiga pena.'
					},
					{
						ar: 'فِي الْأُسْبُوعِ سَبْعَةُ أَيَّامٍ.',
						tr: 'fī l-usbūʿi sabʿatu ayyāmin.',
						id: 'Dalam sepekan ada tujuh hari.'
					},
					{
						ar: 'كَمْ ثَمَنُ هَذَا الْكِتَابِ؟ ثَمَنُهُ سَبْعَةُ رِيَالَاتٍ وَنِصْفٌ.',
						tr: 'kam thamanu hādhā l-kitābi? thamanuhu sabʿatu riyālātin wa niṣfun.',
						id: 'Berapa harga buku ini? Harganya tujuh setengah riyal.'
					}
				]
			}
		],
		vocabulary: [
			{ ar: 'ثَلَاثَةٌ', tr: 'thalāthatun', id: 'tiga (untuk mudzakkar)', category: 'Bilangan' },
			{ ar: 'أَرْبَعَةٌ', tr: 'arbaʿatun', id: 'empat (untuk mudzakkar)', category: 'Bilangan' },
			{ ar: 'خَمْسَةٌ', tr: 'khamsatun', id: 'lima (untuk mudzakkar)', category: 'Bilangan' },
			{ ar: 'سِتَّةٌ', tr: 'sittatun', id: 'enam (untuk mudzakkar)', category: 'Bilangan' },
			{ ar: 'سَبْعَةٌ', tr: 'sabʿatun', id: 'tujuh (untuk mudzakkar)', category: 'Bilangan' },
			{ ar: 'ثَمَانِيَةٌ', tr: 'thamāniyatun', id: 'delapan (untuk mudzakkar)', category: 'Bilangan' },
			{ ar: 'تِسْعَةٌ', tr: 'tisʿatun', id: 'sembilan (untuk mudzakkar)', category: 'Bilangan' },
			{ ar: 'عَشَرَةٌ', tr: 'ʿasharatun', id: 'sepuluh (untuk mudzakkar)', category: 'Bilangan' },
			{ ar: 'الثَّمَنُ', tr: 'ath-thamanu', id: 'harga', category: 'Benda' },
			{ ar: 'النِّصْفُ', tr: 'an-niṣfu', id: 'setengah', category: 'Bilangan' },
			{ ar: 'الْقِرْشُ', tr: 'al-qirshu', id: 'qirsy (sepersepuluh riyal)', category: 'Benda' },
			{ ar: 'الْحَافِلَةُ', tr: 'al-ḥāfilatu', id: 'bus', category: 'Benda' },
			{ ar: 'الرَّاكِبُ', tr: 'ar-rākibu', id: 'penumpang', category: 'Orang' },
			{ ar: 'السُّؤَالُ', tr: 'as-suʾālu', id: 'pertanyaan', category: 'Benda' },
			{ ar: 'الْجَيْبُ', tr: 'al-jaybu', id: 'saku / kantong', category: 'Benda' },
			{ ar: 'الْبَلَدُ', tr: 'al-baladu', id: 'negara / negeri', category: 'Tempat' },
			{ ar: 'مُخْتَلِفٌ', tr: 'mukhtalifun', id: 'berbeda-beda', category: 'Kata Sifat' },
			{ ar: 'شُكْرًا', tr: 'shukran', id: 'terima kasih', category: 'Ungkapan' }
		]
	},
	{
		id: 'b2-lesson-10',
		bookId: 'book-2',
		number: 10,
		label: 'Pelajaran 10',
		titleAr: 'الدَّرْسُ العَاشِرُ',
		title: 'Bilangan 3 sampai 10 untuk Benda Muannats',
		summary:
			'Melengkapi sistem bilangan 1 sampai 10 untuk kata benda muannats: menghilangkan ta marbuthah pada angka 3 sampai 10 dengan ma‘dud tetap berbentuk jamak kasrah.',
		coreConcept: {
			heading: 'Bilangan 3-10 + Ma‘dud Muannats',
			highlightAr: 'خَمْسُ طَالِبَاتٍ',
			highlightTr: 'khamsu ṭālibātin',
			highlightId: 'lima orang siswi',
			description:
				'Kebalikan dari Pelajaran 9: ketika benda yang dihitung (dilihat dari bentuk tunggalnya) adalah muannats, bilangan 3 sampai 10 ditulis tanpa ta marbuthah (ة), sementara bendanya tetap jamak berharakat kasrah.'
		},
		grammarNotes: [
			{
				title: 'Bilangan 1 dan 2 (Muannats)',
				body: 'Untuk benda muannats, gunakan وَاحِدَةٌ (wāḥidatun / satu) dan اثْنَتَانِ (ithnatāni / dua): لِي أُخْتٌ وَاحِدَةٌ (Aku punya satu saudara perempuan).'
			},
			{
				title: 'Daftar Bilangan 3 sampai 10 untuk Ma‘dud Muannats',
				body: 'Huruf ta marbuthah (ة) dilepaskan dari angka, dan ma‘dud tetap jamak majrur (-in):',
				listType: 'ordered',
				points: [
					{ label: 'ثَلَاثُ (thalāthu)', text: '3, contoh: ثَلَاثُ بَنَاتٍ (tiga anak perempuan).' },
					{ label: 'أَرْبَعُ (arbaʿu)', text: '4, contoh: أَرْبَعُ طَالِبَاتٍ (empat siswi).' },
					{ label: 'خَمْسُ (khamsu)', text: '5, contoh: خَمْسُ غُرَفٍ (lima kamar).' },
					{ label: 'سِتُّ (sittu)', text: '6, contoh: سِتُّ أَخَوَاتٍ (enam saudari).' },
					{ label: 'سَبْعُ (sabʿu)', text: '7, contoh: سَبْعُ سَيَّارَاتٍ (tujuh mobil).' },
					{ label: 'ثَمَانِي (thamānī)', text: '8, perhatikan ya sukun di akhir.' },
					{ label: 'تِسْعُ (tisʿu)', text: '9, contoh: تِسْعُ مَجَلَّاتٍ (sembilan majalah).' },
					{ label: 'عَشْرُ (ʿashru)', text: '10, perhatikan syin bersukun (berbeda dengan fathah pada عَشَرَةُ).' }
				]
			}
		],
		exampleGroups: [
			{
				title: 'Kalimat Contoh',
				items: [
					{
						ar: 'فِي فَصْلِنَا خَمْسُ طَالِبَاتٍ مِنَ الصِّينِ وَأَرْبَعُ طَالِبَاتٍ مِنَ الْيَابَانِ.',
						tr: 'fī faṣlinā khamsu ṭālibātin mina ṣ-ṣīni wa arbaʿu ṭālibātin mina l-yābāni.',
						id: 'Di kelas kami ada lima siswi dari Tiongkok dan empat siswi dari Jepang.'
					},
					{
						ar: 'لِي خَمْسَةُ إِخْوَةٍ وَسِتُّ أَخَوَاتٍ.',
						tr: 'lī khamsatu ikhwatin wa sittu akhawātin.',
						id: 'Aku punya lima saudara laki-laki dan enam saudara perempuan.'
					},
					{
						ar: 'فِي بَيْتِنَا ثَلَاثُ غُرَفٍ.',
						tr: 'fī baytinā thalāthu ghurafin.',
						id: 'Di rumah kami ada tiga kamar.'
					},
					{
						ar: 'فِي هَذِهِ الْكَلِمَةِ خَمْسَةُ أَحْرُفٍ.',
						tr: 'fī hādhihi l-kalimati khamsatu aḥrufin.',
						id: 'Dalam kata ini terdapat lima huruf.'
					}
				]
			}
		],
		vocabulary: [
			{ ar: 'الْمَجَلَّةُ', tr: 'al-majallatu', id: 'majalah', category: 'Benda' },
			{ ar: 'الْحَرْفُ', tr: 'al-ḥarfu', id: 'huruf abjad', category: 'Benda' },
			{ ar: 'الْكَلِمَةُ', tr: 'al-kalimatu', id: 'kata', category: 'Benda' },
			{ ar: 'غُرْفَةٌ', tr: 'ghurfatun', id: 'kamar / ruangan', category: 'Tempat' },
			{ ar: 'إِنْدُونِيسِيَا', tr: 'indūnīsiyā', id: 'Indonesia', category: 'Tempat' }
		]
	},
	{
		id: 'b2-lesson-11',
		bookId: 'book-2',
		number: 11,
		label: 'Pelajaran 11',
		titleAr: 'الدَّرْسُ الْحَادِي عَشَرَ',
		title: 'Bacaan & Evaluasi: Sekolahku (مَدْرَسَتِي)',
		summary:
			'Teks bacaan berjudul مَدْرَسَتِي ("Sekolahku") untuk menguji kaidah Jilid 2 yang sudah dipelajari, ditambah kosakata ذَاكَ dan نُحِبُّهُ.',
		coreConcept: {
			heading: 'Bacaan Pemahaman "Sekolahku"',
			highlightAr: 'مَدْرَسَتِي',
			highlightTr: 'madrasatī',
			highlightId: 'sekolahku',
			description:
				'Pelajaran ini merangkum seluruh kaidah sebelumnya (jamak, mutsanna, bilangan 1 sampai 10, dan kata ganti) dalam satu bacaan utuh tentang sekolah tanpa menambah struktur tata bahasa baru.'
		},
		grammarNotes: [
			{
				title: 'Sinonim Kata Tunjuk ذَاكَ & Kata Kerja نُحِبُّ',
				body: 'Dua catatan ringkas yang muncul dalam bacaan:',
				listType: 'unordered',
				points: [
					{
						label: 'ذَاكَ (dhāka)',
						text: 'bentuk yang lebih singkat dari ذَلِكَ ("itu", mudzakkar tunggal) dengan makna yang sama.'
					},
					{
						label: 'نُحِبُّ / نُحِبُّهُ (nuḥibbu / nuḥibbuhu)',
						text: 'نُحِبُّ berarti "kami mencintai", dan tambahan ـهُ menjadikannya "kami mencintainya (lk.)".'
					}
				]
			}
		],
		exampleGroups: [
			{
				title: 'Kutipan Bacaan مَدْرَسَتِي',
				items: [
					{
						ar: 'هَذِهِ مَدْرَسَتِي. هِيَ قَرِيبَةٌ مِنَ الْمَسْجِدِ وَلَهَا ثَلَاثَةُ أَبْوَابٍ.',
						tr: 'hādhihi madrasatī. hiya qarībatun mina l-masjidi wa lahā thalāthatu abwābin.',
						id: 'Ini sekolahku. Sekolah ini dekat dengan masjid dan memiliki tiga pintu.'
					},
					{
						ar: 'هَذَا فَصْلُنَا، وَهُوَ فَصْلٌ وَاسِعٌ فِيهِ نَافِذَتَانِ كَبِيرَتَانِ.',
						tr: 'hādhā faṣlunā, wa huwa faṣlun wāsiʿun fīhi nāfidhatāni kabīratāni.',
						id: 'Ini kelas kami, kelas yang luas dan di dalamnya ada dua jendela besar.'
					},
					{
						ar: 'هُمْ مِنْ بِلَادٍ مُخْتَلِفَةٍ، وَلُغَاتُهُمْ مُخْتَلِفَةٌ، وَأَلْوَانُهُمْ مُخْتَلِفَةٌ، وَلَكِنْ دِينُهُمْ وَاحِدٌ.',
						tr: 'hum min bilādin mukhtalifatin, wa lughātuhum mukhtalifatun, wa alwānuhum mukhtalifatun, wa lākin dīnuhum wāḥidun.',
						id: 'Mereka dari negeri-negeri yang berbeda, bahasa mereka berbeda, warna kulit mereka berbeda, tetapi agama mereka satu.'
					},
					{
						ar: 'هَذَا مُدَرِّسُنَا، نَحْنُ نُحِبُّهُ كَثِيرًا.',
						tr: 'hādhā mudarrisunā, naḥnu nuḥibbuhu kathīran.',
						id: 'Ini guru kami, kami sangat mencintainya.'
					}
				]
			}
		],
		vocabulary: [
			{ ar: 'ذَاكَ', tr: 'dhāka', id: 'itu (sama dengan ذَلِكَ)', category: 'Kata Ganti' },
			{ ar: 'وَاسِعٌ', tr: 'wāsiʿun', id: 'luas / lapang', category: 'Kata Sifat' },
			{ ar: 'اللَّوْنُ', tr: 'al-lawnu', id: 'warna', category: 'Benda' },
			{ ar: 'الْقَارَّةُ', tr: 'al-qārratu', id: 'benua', category: 'Tempat' },
			{ ar: 'آسِيَا', tr: 'āsiyā', id: 'Asia', category: 'Tempat' },
			{ ar: 'إِفْرِيقِيَا', tr: 'ifrīqiyā', id: 'Afrika', category: 'Tempat' },
			{ ar: 'أُورُبَّا', tr: 'ūrūbbā', id: 'Eropa', category: 'Tempat' },
			{ ar: 'رُوسِيَا', tr: 'rūsiyā', id: 'Rusia', category: 'Tempat' },
			{ ar: 'غَانَا', tr: 'ghānā', id: 'Ghana', category: 'Tempat' },
			{ ar: 'نَيْجِيرِيَا', tr: 'nayjīriyā', id: 'Nigeria', category: 'Tempat' },
			{ ar: 'نُحِبُّ', tr: 'nuḥibbu', id: 'kami mencintai', category: 'Kata Kerja' },
			{ ar: 'نُحِبُّهُ', tr: 'nuḥibbuhu', id: 'kami mencintainya (lk.)', category: 'Kata Kerja' }
		]
	},
	{
		id: 'b2-lesson-12',
		bookId: 'book-2',
		number: 12,
		label: 'Pelajaran 12',
		titleAr: 'الدَّرْسُ الثَّانِي عَشَرَ',
		title: 'Mamnu‘ Minash-Sharf (Tanpa Tanwin) & Warna',
		summary:
			'Mengelompokkan 8 golongan kata benda dan kata sifat yang tidak menerima tanwin (الْمَمْنُوعُ مِنَ الصَّرْفِ) sekaligus memperkenalkan nama-nama warna dasar.',
		coreConcept: {
			heading: 'Mamnu‘ Minash-Sharf (الْمَمْنُوعُ مِنَ الصَّرْفِ)',
			highlightAr: 'أَحْمَرُ · مَسَاجِدُ · إِبْرَاهِيمُ',
			highlightTr: 'aḥmaru · masājidu · ibrāhīmu',
			highlightId: 'kata tanpa tanwin (diptote)',
			description:
				'Sebagian kata benda dan kata sifat dalam bahasa Arab disebut mamnu‘ minash-sharf (diptote), yakni kata yang tidak pernah berakhiran tanwin. Pelajaran ini merangkum 8 kelompok utamanya beserta warna-warna dasar.'
		},
		grammarNotes: [
			{
				title: '8 Golongan Kata Tanpa Tanwin (Mamnu‘ Minash-Sharf)',
				body: 'Kenali delapan pola utama kata yang tidak menerima tanwin:',
				listType: 'ordered',
				points: [
					{ label: 'Nama diri muannats', text: 'آمِنَةُ، زَيْنَبُ، مَكَّةُ، جُدَّةُ.' },
					{ label: 'Nama laki-laki berakhiran ة', text: 'حَمْزَةُ، أُسَامَةُ، طَلْحَةُ، مُعَاوِيَةُ.' },
					{ label: 'Nama laki-laki berakhiran ـَان', text: 'عُثْمَانُ، سُفْيَانُ، رَمَضَانُ.' },
					{ label: 'Kata sifat berpola فَعْلَانُ', text: 'كَسْلَانُ (malas), جَوْعَانُ (lapar), مَلْآنُ (penuh).' },
					{ label: 'Nama laki-laki berpola أَفْعَلُ', text: 'أَحْمَدُ، أَنْوَرُ.' },
					{ label: 'Kata sifat (warna & perbandingan) berpola أَفْعَلُ', text: 'أَحْمَرُ (merah), أَسْوَدُ (hitam), أَكْبَرُ (lebih besar), أَحْسَنُ (lebih baik).' },
					{ label: 'Nama asing (> 3 huruf)', text: 'وِلْيَمُ، لَنْدَنُ، بَاكِسْتَانُ، إِبْرَاهِيمُ، بَغْدَادُ.' },
					{
						label: 'Pola jamak taksir tertentu',
						text: 'أَفْعِلَاءُ (أَصْدِقَاءُ، أَطِبَّاءُ), فُعَلَاءُ (فُقَرَاءُ، عُلَمَاءُ), مَفَاعِلُ (مَسَاجِدُ، دَقَائِقُ), dan مَفَاعِيلُ (مَنَادِيلُ، مَفَاتِيحُ، فَنَاجِينُ).'
					}
				]
			}
		],
		exampleGroups: [
			{
				title: 'Kalimat Contoh',
				items: [
					{
						ar: 'قَالَ يُوسُفُ: عِنْدِي خَمْسَةُ أَقْلَامٍ: هَذَا قَلَمٌ أَحْمَرُ، وَهَذَا قَلَمٌ أَزْرَقُ.',
						tr: 'qāla yūsufu: ʿindī khamsatu aqlāmin: hādhā qalamun aḥmaru, wa hādhā qalamun azraqu.',
						id: 'Yusuf berkata: Aku punya lima pena: ini pena merah, dan ini pena biru.'
					},
					{
						ar: 'قَالَتْ زَيْنَبُ: عِنْدِي مَنَادِيلُ كَثِيرَةٌ.',
						tr: 'qālat zaynabu: ʿindī manādīlu kathīratun.',
						id: 'Zainab berkata: Aku punya banyak saputangan.'
					},
					{
						ar: 'قَالَ سُفْيَانُ: فِي بَلَدِنَا مَسَاجِدُ وَمَدَارِسُ كَثِيرَةٌ، وَفَنَادِقُ قَلِيلَةٌ.',
						tr: 'qāla sufyānu: fī baladinā masājidu wa madārisu kathīratun, wa fanādiqu qalīlatun.',
						id: 'Sufyan berkata: Di negeri kami ada banyak masjid dan sekolah, serta sedikit hotel.'
					}
				]
			}
		],
		vocabulary: [
			{ ar: 'أَحْمَرُ', tr: 'aḥmaru', id: 'merah', category: 'Kata Sifat' },
			{ ar: 'أَزْرَقُ', tr: 'azraqu', id: 'biru', category: 'Kata Sifat' },
			{ ar: 'أَخْضَرُ', tr: 'akhḍaru', id: 'hijau', category: 'Kata Sifat' },
			{ ar: 'أَصْفَرُ', tr: 'aṣfaru', id: 'kuning', category: 'Kata Sifat' },
			{ ar: 'أَبْيَضُ', tr: 'abyaḍu', id: 'putih', category: 'Kata Sifat' },
			{ ar: 'أَسْوَدُ', tr: 'aswadu', id: 'hitam', category: 'Kata Sifat' },
			{ ar: 'قَالَ', tr: 'qāla', id: 'dia (lk.) berkata', category: 'Kata Kerja' },
			{ ar: 'قَالَتْ', tr: 'qālat', id: 'dia (pr.) berkata', category: 'Kata Kerja' },
			{ ar: 'فِنْجَانٌ', tr: 'finjānun', id: 'cangkir', category: 'Benda' },
			{ ar: 'دَقِيقَةٌ', tr: 'daqīqatun', id: 'menit', category: 'Waktu' },
			{ ar: 'بَغْدَادُ', tr: 'baghdādu', id: 'Baghdad', category: 'Tempat' },
			{ ar: 'جُدَّةُ', tr: 'juddatu', id: 'Jeddah', category: 'Tempat' }
		]
	},
	{
		id: 'b2-lesson-13',
		bookId: 'book-2',
		number: 13,
		label: 'Pelajaran 13',
		titleAr: 'الدَّرْسُ الثَّالِثَ عَشَرَ',
		title: 'Keadaan Majrur pada Mamnu‘ Minash-Sharf',
		summary:
			'Mempelajari kaidah kedua dari mamnu‘ minash-sharf: ketika didahului huruf jar atau menjadi mudhaf ilaihi, harakat akhirnya adalah fathah (ـَ), bukan kasrah.',
		coreConcept: {
			heading: 'Majrur dengan Fathah pada Diptote',
			highlightAr: 'إِلَى مَكَّةَ · كِتَابُ حَمْزَةَ',
			highlightTr: 'ilā makkata · kitābu ḥamzata',
			highlightId: 'ke Makkah · buku milik Hamzah',
			description:
				'Pelajaran penutup Jilid 2 ini menjelaskan ciri kedua mamnu‘ minash-sharf: selain tidak menerima tanwin, ia juga tidak menerima kasrah saat majrur, dan sebagai gantinya berharakat fathah (ـَ).'
		},
		grammarNotes: [
			{
				title: 'Harakat Akhir Majrur = Fathah (ـَ / -a)',
				body: 'Kata benda biasa berharakat kasrah (ـِ) setelah huruf jar atau saat menjadi mudhaf ilaihi (مِنْ بِلَالٍ, كِتَابُ بِلَالٍ). Sebaliknya, kata mamnu‘ minash-sharf berharakat fathah (ـَ) dalam kedua posisi tersebut (kecuali jika memakai ال atau menjadi mudhaf):',
				listType: 'unordered',
				points: [
					{
						label: 'Setelah huruf jar',
						text: 'مِنْ بَاكِسْتَانَ (dari Pakistan), إِلَى مَكَّةَ (ke Makkah), لِإِبْرَاهِيمَ (milik Ibrahim).'
					},
					{
						label: 'Sebagai Mudhaf Ilaihi',
						text: 'كِتَابُ حَمْزَةَ (buku Hamzah), أُخْتُ مَرْوَانَ (saudari Marwan), خَمْسُ دَقَائِقَ (lima menit).'
					}
				],
				examples: [
					{ ar: 'أَنَا مِنْ بَاكِسْتَانَ.', tr: 'anā min bākistāna.', id: 'Aku berasal dari Pakistan.' },
					{ ar: 'خَرَجَ قَبْلَ خَمْسِ دَقَائِقَ.', tr: 'kharaja qabla khamsi daqāʾiqa.', id: 'Dia keluar lima menit yang lalu.' }
				]
			}
		],
		exampleGroups: [
			{
				title: 'Kalimat Contoh',
				items: [
					{
						ar: 'أَنَا مِنْ بَاكِسْتَانَ.',
						tr: 'anā min bākistāna.',
						id: 'Aku berasal dari Pakistan.'
					},
					{
						ar: 'هَذَا لِمُحَمَّدٍ، وَهَذَا لِإِبْرَاهِيمَ، وَهَذَا لِعُثْمَانَ، وَهَذَا لِطَلْحَةَ.',
						tr: 'hādhā li-muḥammadin, wa hādhā li-ibrāhīma, wa hādhā li-ʿuthmāna, wa hādhā li-ṭalḥata.',
						id: 'Ini milik Muhammad, ini milik Ibrahim, ini milik Utsman, dan ini milik Thalhah.'
					},
					{
						ar: 'ذَهَبَ أَبِي إِلَى مَكَّةَ وَذَهَبَ عَمِّي إِلَى جُدَّةَ.',
						tr: 'dhahaba abī ilā makkata wa dhahaba ʿammī ilā juddata.',
						id: 'Ayahku pergi ke Makkah dan pamanku pergi ke Jeddah.'
					},
					{
						ar: 'خَرَجَ قَبْلَ خَمْسِ دَقَائِقَ.',
						tr: 'kharaja qabla khamsi daqāʾiqa.',
						id: 'Dia keluar lima menit yang lalu.'
					},
					{
						ar: 'فِي هَذَا الشَّارِعِ ثَلَاثَةُ مَسَاجِدَ.',
						tr: 'fī hādhā sh-shāriʿi thalāthatu masājida.',
						id: 'Di jalan ini terdapat tiga masjid.'
					}
				]
			}
		],
		vocabulary: [
			{ ar: 'إِصْطَنْبُولُ', tr: 'iṣṭanbūlu', id: 'Istanbul', category: 'Tempat' },
			{ ar: 'وَاشِنْطُنُ', tr: 'wāshinṭunu', id: 'Washington', category: 'Tempat' },
			{ ar: 'الطَّائِفُ', tr: 'aṭ-ṭāʾifu', id: 'Thaif (kota di Arab Saudi)', category: 'Tempat' },
			{ ar: 'هَاتِ', tr: 'hāti', id: 'berikan / serahkan (perintah)', category: 'Kata Kerja' }
		]
	}
];
