import type { BookId } from './books.ts';

export interface Card {
	/** Stable id, used as the key for saved progress. Never reuse or rename. */
	id: string;
	/** Arabic with harakat (vowel marks) */
	ar: string;
	/** Latin transliteration */
	tr: string;
	/** Indonesian meaning */
	en: string;
	/** Optional plural form (Jamak / الجمع) in Arabic with harakat */
	pluralAr?: string;
	/** Optional Latin transliteration of the plural form */
	pluralTr?: string;
}

/**
 * Dictionary of plural forms (Jam' Taksir & Jam' Salim) for Arabic nouns & adjectives
 * across Madinah Arabic Book 1 and topic decks.
 */
export const PLURAL_MAP: Record<string, { ar: string; tr: string }> = {
	// Lesson 1 — Objects, People, Animals
	'بَيْتٌ': { ar: 'بُيُوتٌ', tr: 'buyūtu-n' },
	'مَسْجِدٌ': { ar: 'مَسَاجِدُ', tr: 'masājidu' },
	'بَابٌ': { ar: 'أَبْوَابٌ', tr: 'abwābu-n' },
	'كِتَابٌ': { ar: 'كُتُبٌ', tr: 'kutubu-n' },
	'قَلَمٌ': { ar: 'أَقْلَامٌ', tr: 'aqlāmu-n' },
	'مِفْتَاحٌ': { ar: 'مَفَاتِيحُ', tr: 'mafātīḥu' },
	'مَكْتَبٌ': { ar: 'مَكَاتِبُ', tr: 'makātibu' },
	'سَرِيرٌ': { ar: 'سُرُرٌ', tr: 'sururu-n' },
	'كُرْسِيٌّ': { ar: 'كَرَاسِيُّ', tr: 'karāsiyyu' },
	'قَمِيصٌ': { ar: 'قُمْصَانٌ', tr: 'qumṣānu-n' },
	'نَجْمٌ': { ar: 'نُجُومٌ', tr: 'nujūmu-n' },
	'مِنْدِيلٌ': { ar: 'مَنَادِيلُ', tr: 'manādīlu' },
	'طَبِيبٌ': { ar: 'أَطِبَّاءُ', tr: 'aṭibbāʾu' },
	'وَلَدٌ': { ar: 'أَوْلَادٌ', tr: 'awlādu-n' },
	'طَالِبٌ': { ar: 'طُلَّابٌ', tr: 'ṭullābu-n' },
	'رَجُلٌ': { ar: 'رِجَالٌ', tr: 'rijālu-n' },
	'تَاجِرٌ': { ar: 'تُجَّارٌ', tr: 'tujjāru-n' },
	'مُدَرِّسٌ': { ar: 'مُدَرِّسُونَ', tr: 'mudarrisūna' },
	'كَلْبٌ': { ar: 'كِلَابٌ', tr: 'kilābu-n' },
	'قِطٌّ': { ar: 'قِطَطٌ', tr: 'qiṭaṭu-n' },
	'حِمَارٌ': { ar: 'حَمِيرٌ', tr: 'ḥamīru-n' },
	'حِصَانٌ': { ar: 'أَحْصِنَةٌ', tr: 'aḥṣinatu-n' },
	'جَمَلٌ': { ar: 'جِمَالٌ', tr: 'jimālu-n' },
	'دِيكٌ': { ar: 'دُيُوكٌ', tr: 'duyūku-n' },

	// Lesson 2
	'إِمَامٌ': { ar: 'أَئِمَّةٌ', tr: 'aʾimmatu-n' },
	'حَجَرٌ': { ar: 'أَحْجَارٌ', tr: 'aḥjāru-n' },

	// Lesson 3 — Nouns & Adjectives
	'الْوَرَقُ': { ar: 'الْأَوْرَاقُ', tr: 'al-awrāqu' },
	'وَرَقٌ': { ar: 'أَوْرَاقٌ', tr: 'awrāqu-n' },
	'الدُّكَّانُ': { ar: 'الدَّكَاكِينُ', tr: 'ad-dakākīnu' },
	'دُكَّانٌ': { ar: 'دَكَاكِينُ', tr: 'dakākīnu' },
	'جَدِيدٌ': { ar: 'جُدُدٌ', tr: 'jududu-n' },
	'قَدِيمٌ': { ar: 'قُدَمَاءُ', tr: 'qudamāʾu' },
	'صَغِيرٌ': { ar: 'صِغَارٌ', tr: 'ṣighāru-n' },
	'كَبِيرٌ': { ar: 'كِبَارٌ', tr: 'kibāru-n' },
	'نَظِيفٌ': { ar: 'نِظَافٌ', tr: 'niẓāfu-n' },
	'ثَقِيلٌ': { ar: 'ثِقَالٌ', tr: 'thiqālu-n' },
	'خَفِيفٌ': { ar: 'خِفَافٌ', tr: 'khifāfu-n' },
	'قَرِيبٌ': { ar: 'أَقْرِبَاءُ', tr: 'aqribāʾu' },
	'بَعِيدٌ': { ar: 'بِعَادٌ', tr: 'biʿādu-n' },
	'مَرِيضٌ': { ar: 'مَرْضَى', tr: 'marḍā' },
	'غَنِيٌّ': { ar: 'أَغْنِيَاءُ', tr: 'aghniyāʾu' },
	'فَقِيرٌ': { ar: 'فُقَرَاءُ', tr: 'fuqarāʾu' },
	'طَوِيلٌ': { ar: 'طِوَالٌ', tr: 'ṭiwālu-n' },
	'قَصِيرٌ': { ar: 'قِصَارٌ', tr: 'qiṣāru-n' },
	'الْقَمَرُ': { ar: 'الْأَقْمَارُ', tr: 'al-aqmāru' },
	'قَمَرٌ': { ar: 'أَقْمَارٌ', tr: 'aqmāru-n' },

	// Lesson 4
	'غُرْفَةٌ': { ar: 'غُرَفٌ', tr: 'ghurafu-n' },
	'حَمَّامٌ': { ar: 'حَمَّامَاتٌ', tr: 'ḥammāmātu-n' },
	'مَطْبَخٌ': { ar: 'مَطَابِخُ', tr: 'maṭābikhu' },
	'فَصْلٌ': { ar: 'فُصُولٌ', tr: 'fuṣūlu-n' },
	'مِرْحَاضٌ': { ar: 'مَرَاحِيضُ', tr: 'marāḥīḍu' },
	'مَدْرَسَةٌ': { ar: 'مَدَارِسُ', tr: 'madārisu' },
	'جَامِعَةٌ': { ar: 'جَامِعَاتٌ', tr: 'jāmiʿātu-n' },
	'سُوقٌ': { ar: 'أَسْوَاقٌ', tr: 'aswāqu-n' },
	'سَمَاءٌ': { ar: 'سَمَاوَاتٌ', tr: 'samāwātu-n' },
	'سَاعَةٌ': { ar: 'سَاعَاتٌ', tr: 'sāʿātu-n' },
	'مُدِيرٌ': { ar: 'مُدِيرُونَ', tr: 'mudīrūna' },

	// Lesson 5
	'رَسُولٌ': { ar: 'رُسُلٌ', tr: 'rusulu-n' },
	'عَمٌّ': { ar: 'أَعْمَامٌ', tr: 'aʿmāmu-n' },
	'خَالٌ': { ar: 'أَخْوَالٌ', tr: 'akhwālu-n' },
	'اِبْنٌ': { ar: 'أَبْنَاءٌ', tr: 'abnāʾu-n' },
	'اِبْن': { ar: 'أَبْنَاءٌ', tr: 'abnāʾu-n' },
	'بِنْتٌ': { ar: 'بَنَاتٌ', tr: 'banātu-n' },
	'بِنْت': { ar: 'بَنَاتٌ', tr: 'banātu-n' },
	'اِسْمٌ': { ar: 'أَسْمَاءٌ', tr: 'asmāʾu-n' },
	'حَقِيبَةٌ': { ar: 'حَقَائِبُ', tr: 'ḥaqāʾibu' },
	'سَيَّارَةٌ': { ar: 'سَيَّارَاتٌ', tr: 'sayyārātu-n' },
	'شَارِعٌ': { ar: 'شَوَارِعُ', tr: 'syawāriʿu' },
	'مُهَنْدِسٌ': { ar: 'مُهَنْدِسُونَ', tr: 'muhandisūna' },

	// Lesson 6
	'أُمٌّ': { ar: 'أُمَّهَاتٌ', tr: 'ummahātu-n' },
	'أُمّ': { ar: 'أُمَّهَاتٌ', tr: 'ummahātu-n' },
	'فَلَّاحٌ': { ar: 'فَلَّاحُونَ', tr: 'fallāḥūna' },
	'بَقَرَةٌ': { ar: 'بَقَرَاتٌ', tr: 'baqarātu-n' },
	'دَجَاجَةٌ': { ar: 'دَجَاجَاتٌ', tr: 'dajājātu-n' },
	'قِدْرٌ': { ar: 'قُدُورٌ', tr: 'qudūru-n' },
	'مِلْعَقَةٌ': { ar: 'مَلَاعِقُ', tr: 'malāʿiqu' },
	'دَرَّاجَةٌ': { ar: 'دَرَّاجَاتٌ', tr: 'darrājātu-n' },
	'ثَلَّاجَةٌ': { ar: 'ثَلَّاجَاتٌ', tr: 'thallājātu-n' },
	'نَافِذَةٌ': { ar: 'نَوَافِذُ', tr: 'nawāfidhu' },
	'فَمٌ': { ar: 'أَفْوَاهٌ', tr: 'afwāhu-n' },
	'أَنْفٌ': { ar: 'أُنُوفٌ', tr: 'unūfu-n' },
	'عَيْنٌ': { ar: 'عُيُونٌ', tr: 'ʿuyūnu-n' },
	'أُذُنٌ': { ar: 'آذَانٌ', tr: 'ādhānu-n' },
	'يَدٌ': { ar: 'أَيْدٍ', tr: 'aydi-n' },
	'رِجْلٌ': { ar: 'أَرْجُلٌ', tr: 'arjulu-n' },
	'أُخْتٌ': { ar: 'أَخَوَاتٌ', tr: 'akhawātu-n' },
	'أُخْت': { ar: 'أَخَوَاتٌ', tr: 'akhawātu-n' },

	// Lesson 7
	'مُمَرِّضَةٌ': { ar: 'مُمَرِّضَاتٌ', tr: 'mumarriḍātu-n' },
	'مُؤَذِّنٌ': { ar: 'مُؤَذِّنُونَ', tr: 'muʾadhdhinūna' },
	'بَطَّةٌ': { ar: 'بَطَّاتٌ', tr: 'baṭṭātu-n' },
	'نَاقَةٌ': { ar: 'نُوقٌ', tr: 'nūqu-n' },
	'بَيْضَةٌ': { ar: 'بَيْضٌ', tr: 'bayḍu-n' },
	'حَدِيقَةٌ': { ar: 'حَدَائِقُ', tr: 'ḥadāʾiqu' },
	'طَبِيبَةٌ': { ar: 'طَبِيبَاتٌ', tr: 'ṭabībātu-n' },

	// Lesson 8
	'مُسْتَشْفَى': { ar: 'مُسْتَشْفَيَاتٌ', tr: 'mustasyfayātu-n' },
	'سِكِّينٌ': { ar: 'سَكَاكِينُ', tr: 'sakākīnu' },
	'سَبُّورَةٌ': { ar: 'سَبُّورَاتٌ', tr: 'sabbūrātu-n' },

	// Lesson 9
	'فَاكِهَةٌ': { ar: 'فَوَاكِهُ', tr: 'fawākihu' },
	'عُصْفُورٌ': { ar: 'عَصَافِيرُ', tr: 'ʿaṣāfīru' },
	'طَائِرٌ': { ar: 'طُيُورٌ', tr: 'ṭuyūru-n' },
	'لُغَةٌ': { ar: 'لُغَاتٌ', tr: 'lughātu-n' },
	'مَدِينَةٌ': { ar: 'مُدُنٌ', tr: 'mudunu-n' },
	'كُوبٌ': { ar: 'أَكْوَابٌ', tr: 'akwābu-n' },
	'مَكْتَبَةٌ': { ar: 'مَكْتَبَاتٌ', tr: 'maktabātu-n' },
	'مُسْتَوْصَفٌ': { ar: 'مُسْتَوْصَفَاتٌ', tr: 'mustawṣafātu-n' },
	'مَرْوَحَةٌ': { ar: 'مَرَاوِحُ', tr: 'marāwiḥu' },
	'شَجَرَةٌ': { ar: 'أَشْجَارٌ', tr: 'asyjāru-n' },
	'مُجْتَهِدٌ': { ar: 'مُجْتَهِدُونَ', tr: 'mujtahidūna' },
	'كَسْلَانُ': { ar: 'كَسَالَى', tr: 'kasālā' },
	'جَوْعَانُ': { ar: 'جِيَاعٌ', tr: 'jiyāʿu-n' },
	'عَطْشَانُ': { ar: 'عِطَاشٌ', tr: 'ʿiṭāsyu-n' },

	// Lesson 10 & Family Topic
	'زَمِيلٌ': { ar: 'زُمَلَاءُ', tr: 'zumalāʾu' },
	'زَوْجٌ': { ar: 'أَزْوَاجٌ', tr: 'azwāju-n' },
	'زَوْج': { ar: 'أَزْوَاجٌ', tr: 'azwāju-n' },
	'زَوْجَة': { ar: 'زَوْجَاتٌ', tr: 'zawjātu-n' },
	'طِفْلٌ': { ar: 'أَطْفَالٌ', tr: 'aṭfālu-n' },
	'فَتًى': { ar: 'فِتْيَةٌ', tr: 'fityatu-n' },
	'أَبٌ': { ar: 'آبَاءٌ', tr: 'ābāʾu-n' },
	'أَب': { ar: 'آبَاءٌ', tr: 'ābāʾu-n' },
	'أَخٌ': { ar: 'إِخْوَةٌ', tr: 'ikhwatu-n' },
	'أَخ': { ar: 'إِخْوَةٌ', tr: 'ikhwatu-n' },
	'جَدّ': { ar: 'أَجْدَادٌ', tr: 'ajdādu-n' },
	'جَدَّة': { ar: 'جَدَّاتٌ', tr: 'jaddātu-n' },

	// Book 2 — Plurals
	'حَاجٌّ': { ar: 'حُجَّاجٌ', tr: 'ḥujjājun' },
	'ضَيْفٌ': { ar: 'ضُيُوفٌ', tr: 'ḍuyūfun' },
	'شَيْخٌ': { ar: 'شُيُوخٌ', tr: 'shuyūkhun' },
	'عَالِمٌ': { ar: 'عُلَمَاءُ', tr: 'ʿulamāʾu' },
	'امْرَأَةٌ': { ar: 'نِسَاءٌ', tr: 'nisāʾun' },
	'قَوِيٌّ': { ar: 'أَقْوِيَاءُ', tr: 'aqwiyāʾu' },
	'ضَعِيفٌ': { ar: 'ضِعَافٌ', tr: 'ḍiʿāfun' },
	'حَقْلٌ': { ar: 'حُقُولٌ', tr: 'ḥuqūlun' },
	'كُلِّيَّةٌ': { ar: 'كُلِّيَّاتٌ', tr: 'kulliyyātun' },
	'حَفِيدٌ': { ar: 'حَفَدَةٌ', tr: 'ḥafadatun' },
	'نَصْرَانِيٌّ': { ar: 'نَصَارَى', tr: 'naṣārā' },
	'نَهْرٌ': { ar: 'أَنْهَارٌ', tr: 'anhārun' },
	'بَحْرٌ': { ar: 'بِحَارٌ', tr: 'biḥārun' },
	'فُنْدُقٌ': { ar: 'فَنَادِقُ', tr: 'fanādiqu' },
	'طَائِرَةٌ': { ar: 'طَائِرَاتٌ', tr: 'ṭāʾirātun' },
	'دَفْتَرٌ': { ar: 'دَفَاتِرُ', tr: 'dafātiru' },
	'الشَّرِكَةُ': { ar: 'شَرِكَاتٌ', tr: 'sharikātun' },
	'الْعَجَلَةُ': { ar: 'عَجَلَاتٌ', tr: 'ʿajalātun' },
	'الْمِسْطَرَةُ': { ar: 'مَسَاطِرُ', tr: 'masāṭiru' },
	'الرِّيَالُ': { ar: 'رِيَالَاتٌ', tr: 'riyālātun' },
	'الْحَيُّ': { ar: 'أَحْيَاءٌ', tr: 'aḥyāʾun' },
	'الرَّكْعَةُ': { ar: 'رَكَعَاتٌ', tr: 'rakaʿātun' },
	'الْقِرْشُ': { ar: 'قُرُوشٌ', tr: 'qurūshun' },
	'الْحَافِلَةُ': { ar: 'حَافِلَاتٌ', tr: 'ḥāfilātun' },
	'الرَّاكِبُ': { ar: 'رُكَّابٌ', tr: 'rukkābun' },
	'السُّؤَالُ': { ar: 'أَسْئِلَةٌ', tr: 'asʾilatun' },
	'الْجَيْبُ': { ar: 'جُيُوبٌ', tr: 'juyūbun' },
	'الْبَلَدُ': { ar: 'بِلَادٌ', tr: 'bilādun' },
	'الْمَجَلَّةُ': { ar: 'مَجَلَّاتٌ', tr: 'majallātun' },
	'الْحَرْفُ': { ar: 'حُرُوفٌ', tr: 'ḥurūfun' },
	'الْكَلِمَةُ': { ar: 'كَلِمَاتٌ', tr: 'kalimātun' },
	'اللَّوْنُ': { ar: 'أَلْوَانٌ', tr: 'alwānun' },
	'فِنْجَانٌ': { ar: 'فَنَاجِينُ', tr: 'fanājīnu' },
	'دَقِيقَةٌ': { ar: 'دَقَائِقُ', tr: 'daqāʾiqu' }
};

export type DeckGroup = 'lesson' | 'topic';

export interface Deck {
	id: string;
	group: DeckGroup;
	bookId?: BookId;
	title: string;
	titleAr: string;
	description: string;
	cards: Card[];
}

const deck = (
	id: string,
	group: DeckGroup,
	title: string,
	titleAr: string,
	description: string,
	cards: [ar: string, tr: string, en: string][],
	bookId?: BookId
): Deck => ({
	id,
	group,
	bookId: bookId ?? (group === 'lesson' ? (id.startsWith('b2-') ? 'book-2' : 'book-1') : undefined),
	title,
	titleAr,
	description,
	cards: cards.map(([ar, tr, en], i) => {
		const plural = PLURAL_MAP[ar.trim()];
		return {
			id: `${id}-${i + 1}`,
			ar,
			tr,
			en,
			...(plural ? { pluralAr: plural.ar, pluralTr: plural.tr } : {})
		};
	})
});

export const decks: Deck[] = [
	// --- Dek per Pelajaran (Madinah Arabic Book 1) ---
	deck(
		'lesson-1',
		'lesson',
		'Pelajaran 1: هَذَا (Ini)',
		'الدَّرْسُ ١',
		'Semua kosakata Pelajaran 1: kata tunjuk, kata tanya, benda, orang, dan hewan',
		[
			['بَيْتٌ', 'baitu-n', 'rumah'],
			['مَسْجِدٌ', 'masjidu-n', 'masjid'],
			['بَابٌ', 'bābu-n', 'pintu'],
			['كِتَابٌ', 'kitābu-n', 'buku'],
			['قَلَمٌ', 'qalamu-n', 'pena'],
			['مِفْتَاحٌ', 'miftāḥu-n', 'kunci'],
			['مَكْتَبٌ', 'maktabu-n', 'meja tulis'],
			['سَرِيرٌ', 'sarīru-n', 'tempat tidur / ranjang'],
			['كُرْسِيٌّ', 'kursiyyu-n', 'kursi'],
			['قَمِيصٌ', 'qamīṣu-n', 'kemeja'],
			['نَجْمٌ', 'najmu-n', 'bintang'],
			['مِنْدِيلٌ', 'mindīlu-n', 'saputangan'],
			['طَبِيبٌ', 'ṭabību-n', 'dokter'],
			['وَلَدٌ', 'waladu-n', 'anak laki-laki'],
			['طَالِبٌ', 'ṭālibu-n', 'pelajar / mahasiswa'],
			['رَجُلٌ', 'rajulu-n', 'pria dewasa'],
			['تَاجِرٌ', 'tājiru-n', 'pedagang'],
			['مُدَرِّسٌ', 'mudarrisu-n', 'guru / pengajar'],
			['كَلْبٌ', 'kalbu-n', 'anjing'],
			['قِطٌّ', 'qiṭṭu-n', 'kucing'],
			['حِمَارٌ', 'ḥimāru-n', 'keledai'],
			['حِصَانٌ', 'ḥiṣānu-n', 'kuda'],
			['جَمَلٌ', 'jamalu-n', 'unta'],
			['دِيكٌ', 'dīku-n', 'ayam jantan'],
			['هَذَا', 'hādhā', 'ini (tunggal mudzakkar)'],
			['مَا', 'mā', 'apa (untuk benda/hewan)'],
			['مَنْ', 'man', 'siapa (untuk orang)'],
			['أَ', 'a', 'apakah (kata tanya ya/tidak)'],
			['نَعَمْ', 'naʿam', 'ya'],
			['لَا', 'lā', 'tidak / bukan']
		]
	),
	deck(
		'lesson-2',
		'lesson',
		'Pelajaran 2: ذَلِكَ & وَ',
		'الدَّرْسُ ٢',
		'Kata tunjuk jarak jauh (itu), kata hubung (dan), serta kosakata baru Pelajaran 2',
		[
			['ذَلِكَ', 'dhālika', 'itu (tunggal mudzakkar)'],
			['وَ', 'wa', 'dan'],
			['إِمَامٌ', 'imāmu-n', 'imam / pemimpin salat'],
			['حَجَرٌ', 'ḥajaru-n', 'batu'],
			['سُكَّرٌ', 'sukkaru-n', 'gula'],
			['لَبَنٌ', 'labanu-n', 'susu']
		]
	),
	deck(
		'lesson-3',
		'lesson',
		'Pelajaran 3: ال & Kata Sifat',
		'الدَّرْسُ ٣',
		'Kata benda berawalan ال (Qamariyyah & Syamsiyyah) dan 25 kata sifat dari Pelajaran 3',
		[
			['الْمَاءُ', 'al-māʾu', 'air itu'],
			['الْوَرَقُ', 'al-waraqu', 'kertas itu'],
			['التُّفَّاحُ', 'at-tuffāḥu', 'apel itu'],
			['الدُّكَّانُ', 'ad-dukkānu', 'toko itu'],
			['مَكْسُورٌ', 'maksūru-n', 'patah / rusak'],
			['مَفْتُوحٌ', 'maftūḥu-n', 'terbuka'],
			['مُغْلَقٌ', 'mughlaqu-n', 'tertutup / terkunci'],
			['جَدِيدٌ', 'jadīdu-n', 'baru'],
			['قَدِيمٌ', 'qadīmu-n', 'lama / tua (benda)'],
			['صَغِيرٌ', 'ṣaghīru-n', 'kecil'],
			['كَبِيرٌ', 'kabīru-n', 'besar'],
			['بَارِدٌ', 'bāridu-n', 'dingin'],
			['حَارٌّ', 'ḥārru-n', 'panas'],
			['جَالِسٌ', 'jālisu-n', 'duduk'],
			['وَاقِفٌ', 'wāqifu-n', 'berdiri'],
			['وَسِخٌ', 'wasikhu-n', 'kotor'],
			['نَظِيفٌ', 'naẓīfu-n', 'bersih'],
			['ثَقِيلٌ', 'thaqīlu-n', 'berat'],
			['خَفِيفٌ', 'khafīfu-n', 'ringan'],
			['قَرِيبٌ', 'qarību-n', 'dekat'],
			['بَعِيدٌ', 'baʿīdu-n', 'jauh'],
			['جَمِيلٌ', 'jamīlu-n', 'indah / bagus'],
			['حُلْوٌ', 'ḥulwu-n', 'manis'],
			['مَرِيضٌ', 'marīḍu-n', 'sakit'],
			['غَنِيٌّ', 'ghaniyyu-n', 'kaya'],
			['فَقِيرٌ', 'faqīru-n', 'miskin'],
			['طَوِيلٌ', 'ṭawīlu-n', 'tinggi / panjang'],
			['قَصِيرٌ', 'qaṣīru-n', 'pendek'],
			['لَذِيذٌ', 'ladhīdhu-n', 'lezat / enak'],
			['الْقَمَرُ', 'al-qamaru', 'bulan itu'],
			['الشَّمْسُ', 'asy-syamsu', 'matahari itu']
		]
	),
	deck(
		'lesson-4',
		'lesson',
		'Pelajaran 4: Huruf Jar & Kata Ganti',
		'الدَّرْسُ ٤',
		'Huruf jar (فِي, عَلَى, مِنْ, إِلَى), kata ganti (هُوَ, هِيَ, أَنَا, أَنْتَ), ruangan dan tempat',
		[
			['فِي', 'fī', 'di dalam'],
			['عَلَى', '\'alā', 'di atas'],
			['مِنْ', 'min', 'dari'],
			['إِلَى', 'ilā', 'ke / kepada'],
			['أَيْنَ', 'ayna', 'di mana / ke mana'],
			['هُوَ', 'huwa', 'dia (laki-laki / mudzakkar)'],
			['هِيَ', 'hiya', 'dia (perempuan / muannats)'],
			['أَنَا', 'anā', 'saya / aku'],
			['أَنْتَ', 'anta', 'kamu (laki-laki)'],
			['غُرْفَةٌ', 'ghurfatu-n', 'kamar / ruangan'],
			['حَمَّامٌ', 'ḥammāmu-n', 'kamar mandi'],
			['مَطْبَخٌ', 'maṭbakhu-n', 'dapur'],
			['فَصْلٌ', 'faṣlu-n', 'kelas / ruang kelas'],
			['مِرْحَاضٌ', 'mirḥāḍu-n', 'toilet / jamban'],
			['مَدْرَسَةٌ', 'madrasatu-n', 'sekolah / madrasah'],
			['جَامِعَةٌ', 'jāmi\'atu-n', 'universitas / perguruan tinggi'],
			['سُوقٌ', 'sūqu-n', 'pasar'],
			['سَمَاءٌ', 'samā\'u-n', 'langit'],
			['سَاعَةٌ', 'sā\'atu-n', 'jam / jam tangan'],
			['الْيَابَانُ', 'al-yābānu', 'Jepang'],
			['الصِّينُ', 'aṣ-ṣīnu', 'Cina'],
			['الْهِنْدُ', 'al-hindu', 'India'],
			['الْفِلِبِّينُ', 'al-filibbīnu', 'Filipina'],
			['مُدِيرٌ', 'mudīru-n', 'kepala sekolah / direktur'],
			['ذَهَبَ', 'dhahaba', 'dia telah pergi'],
			['خَرَجَ', 'kharaja', 'dia telah keluar']
		]
	),
	deck(
		'lesson-5',
		'lesson',
		'Pelajaran 5: الإِضَافَةُ (Kepemilikan)',
		'الدَّرْسُ ٥',
		'Frasa kepemilikan (Mudhāf & Mudhāf Ilaih), hubungan keluarga, benda, dan letak',
		[
			['رَسُولٌ', 'rasūlu-n', 'utusan / rasul'],
			['عَمٌّ', '\'ammu-n', 'paman (pihak ayah)'],
			['خَالٌ', 'khālu-n', 'paman (pihak ibu)'],
			['اِبْنٌ', 'ibnu-n', 'anak laki-laki'],
			['بِنْتٌ', 'bintu-n', 'anak perempuan'],
			['اِسْمٌ', 'ismu-n', 'nama'],
			['حَقِيبَةٌ', 'ḥaqībatu-n', 'tas / koper'],
			['سَيَّارَةٌ', 'sayyāratu-n', 'mobil'],
			['شَارِعٌ', 'syāri\'u-n', 'jalan raya'],
			['الْكَعْبَةُ', 'al-ka\'batu', 'Ka\'bah'],
			['تَحْتَ', 'taḥta', 'di bawah'],
			['هُنَا', 'hunā', 'di sini'],
			['هُنَاكَ', 'hunāka', 'di sana'],
			['لِمَنْ', 'liman', 'milik siapa'],
			['يَا', 'yā', 'wahai (kata seru)']
		]
	),
	deck(
		'lesson-6',
		'lesson',
		'Pelajaran 6: هَذِهِ & Muannats',
		'الدَّرْسُ ٦',
		'Kata tunjuk perempuan (هَذِهِ), anggota tubuh berpasangan, perabotan, dan huruf jar لِـ',
		[
			['هَذِهِ', 'hādhihi', 'ini (tunggal muannats)'],
			['أُمٌّ', 'ummu-n', 'ibu'],
			['فَلَّاحٌ', 'fallāḥu-n', 'petani'],
			['بَقَرَةٌ', 'baqaratu-n', 'sapi betina'],
			['دَجَاجَةٌ', 'dajājatu-n', 'ayam betina'],
			['قِدْرٌ', 'qidru-n', 'panci / kuali'],
			['مِلْعَقَةٌ', 'mil\'aqatu-n', 'sendok'],
			['دَرَّاجَةٌ', 'darrājatu-n', 'sepeda'],
			['مِكْوَاةٌ', 'mikwātu-n', 'setrika'],
			['ثَلَّاجَةٌ', 'thallājatu-n', 'kulkas / lemari es'],
			['نَافِذَةٌ', 'nāfidhatu-n', 'jendela'],
			['شَايٌ', 'syāyu-n', 'teh'],
			['قَهْوَةٌ', 'qahwatu-n', 'kopi'],
			['فَمٌ', 'famu-n', 'mulut'],
			['أَنْفٌ', 'anfu-n', 'hidung'],
			['عَيْنٌ', '\'aynu-n', 'mata'],
			['أُذُنٌ', 'udhunu-n', 'telinga'],
			['يَدٌ', 'yadu-n', 'tangan'],
			['رِجْلٌ', 'rijlu-n', 'kaki'],
			['سَرِيعٌ', 'sarī\'u-n', 'cepat'],
			['جَمِيلَةٌ', 'jamīlatu-n', 'cantik / indah (muannats)'],
			['أَيْضًا', 'ayḍan', 'juga'],
			['جِدًّا', 'jiddan', 'sangat / sekali'],
			['لِـ', 'li-', 'milik / untuk']
		]
	),
	deck(
		'lesson-7',
		'lesson',
		'Pelajaran 7: تِلْكَ (Itu - Perempuan)',
		'الدَّرْسُ ٧',
		'Kata tunjuk jauh perempuan (تِلْكَ), profesi wanita, hewan, dan benda muannats',
		[
			['تِلْكَ', 'tilka', 'itu (tunggal muannats)'],
			['مُمَرِّضَةٌ', 'mumarriḍatu-n', 'perawat perempuan'],
			['مُؤَذِّنٌ', 'muʾadhdhinu-n', 'muazin / pengumandang azan'],
			['بَطَّةٌ', 'baṭṭatu-n', 'bebek / itik'],
			['نَاقَةٌ', 'nāqatu-n', 'unta betina'],
			['بَيْضَةٌ', 'bayḍatu-n', 'telur'],
			['حَدِيقَةٌ', 'ḥadīqatu-n', 'kebun / taman']
		]
	),
	deck(
		'lesson-8',
		'lesson',
		'Pelajaran 8: Frasa Isyarah & Letak',
		'الدَّرْسُ ٨',
		'Frasa badal kata tunjuk, nama negara (mabni), أَمَامَ (depan), dan خَلْفَ (belakang)',
		[
			['أَمْرِيكَا', 'amrīkā', 'Amerika'],
			['أَلْمَانِيَا', 'almāniyā', 'Jerman'],
			['إِنْكَلْتَرَا', 'inkaltarā', 'Inggris'],
			['سُوِيسْرَا', 'suwīsrā', 'Swiss'],
			['الْعِرَاقُ', 'al-ʿirāqu', 'Irak'],
			['مُسْتَشْفَى', 'mustasyfā', 'rumah sakit'],
			['سِكِّينٌ', 'sikkīnu-n', 'pisau'],
			['أَمَامَ', 'amāma', 'di depan'],
			['خَلْفَ', 'khalfa', 'di belakang'],
			['جَلَسَ', 'jalasa', 'dia telah duduk']
		]
	),
	deck(
		'lesson-9',
		'lesson',
		'Pelajaran 9: Na\'at Sifat & الَّذِي',
		'الدَّرْسُ ٩',
		'Kata sifat bersesuaian (Na\'at/Man\'ut), sifat berakhiran -an, kata sambung الَّذِي, dan preposisi عِنْدَ',
		[
			['الَّذِي', 'alladhī', 'yang (kata sambung mudzakkar)'],
			['فَاكِهَةٌ', 'fākihatu-n', 'buah-buahan'],
			['عُصْفُورٌ', 'ʿuṣfūru-n', 'burung pipit'],
			['طَائِرٌ', 'ṭāʾiru-n', 'burung'],
			['لُغَةٌ', 'lughatu-n', 'bahasa'],
			['الْعَرَبِيَّةُ', 'al-ʿarabiyyatu', 'bahasa Arab'],
			['الْإِنْكِلِيزِيَّةُ', 'al-inkilīziyyatu', 'bahasa Inggris'],
			['مَدِينَةٌ', 'madīnatu-n', 'kota'],
			['الْقَاهِرَةُ', 'al-qāhiratu', 'Kairo'],
			['كُوبٌ', 'kūbu-n', 'cangkir / gelas'],
			['مَكْتَبَةٌ', 'maktabatu-n', 'perpustakaan'],
			['مُسْتَوْصَفٌ', 'mustawṣafu-n', 'poliklinik / klinik'],
			['مَرْوَحَةٌ', 'marwaḥatu-n', 'kipas angin'],
			['الْيَوْمَ', 'al-yawma', 'hari ini'],
			['لِمَاذَا', 'limādhā', 'mengapa / kenapa'],
			['عِنْدَ', 'ʿinda', 'di sisi / pada'],
			['سَهْلٌ', 'sahlu-n', 'mudah'],
			['صَعْبٌ', 'ṣaʿbu-n', 'sulit / sukar'],
			['مُجْتَهِدٌ', 'mujtahidu-n', 'rajin / bersungguh-sungguh'],
			['شَهِيرٌ', 'syahīru-n', 'terkenal / masyhur'],
			['حَادٌّ', 'ḥāddu-n', 'tajam'],
			['كَسْلَانُ', 'kaslānu', 'malas'],
			['جَوْعَانُ', 'jawʿānu', 'lapar'],
			['عَطْشَانُ', 'ʿaṭsyānu', 'haus'],
			['غَضْبَانُ', 'ghaḍbānu', 'marah'],
			['مَلْآنُ', 'malʾānu', 'penuh']
		]
	),
	deck(
		'lesson-10',
		'lesson',
		'Pelajaran 10: Dhomir Muttashil & مَعَ',
		'الدَّرْسُ ١٠',
		'Kata ganti akhiran (-ku, -mu, -nya), أَبٌ dan أَخٌ, kepemilikan hubungan vs barang, dan kata bersama (مَعَ)',
		[
			['زَمِيلٌ', 'zamīlu-n', 'teman sekelas / kolega'],
			['زَوْجٌ', 'zawju-n', 'suami / pasangan'],
			['طِفْلٌ', 'ṭiflu-n', 'anak kecil / balita'],
			['فَتًى', 'fatan', 'pemuda / anak muda'],
			['وَاحِدٌ', 'wāḥidu-n', 'satu (1)'],
			['مَعَ', 'maʿa', 'bersama / beserta'],
			['ذَهَبْتَ', 'dhahabta', 'kamu (lk) telah pergi'],
			['ذَهَبْتُ', 'dhahabtu', 'aku telah pergi'],
			['مَا', 'mā', 'tidak / bukan (partikel negasi)']
		]
	),

	// --- Dek per Pelajaran (Madinah Arabic Book 2) ---
	deck(
		'b2-lesson-1',
		'lesson',
		'Pelajaran 1: فِيهِ / فِيهَا & Objek Langsung',
		'الدَّرْسُ ١',
		'Ungkapan "di dalamnya" (فِيهِ / فِيهَا) dan kata kerja أُحِبُّ / تُحِبُّ',
		[
			['فِيهِ', 'fīhi', 'di dalamnya (mudzakkar)'],
			['فِيهَا', 'fīhā', 'di dalamnya (muannats)'],
			['أُحِبُّ', 'uḥibbu', 'aku mencintai / menyukai'],
			['تُحِبُّ', 'tuḥibbu', 'kamu mencintai / menyukai (lk.)'],
			['أَحَدٌ', 'aḥadun', 'seseorang / siapa pun'],
			['النَّبِيُّ', 'an-nabiyyu', 'Nabi']
		]
	),
	deck(
		'b2-lesson-2',
		'lesson',
		'Pelajaran 2: أَنْتِ / ـكِ & الَّتِي',
		'الدَّرْسُ ٢',
		'Kata ganti kamu (pr.), kata sambung الَّتِي, sapaan, dan keluarga',
		[
			['أَنْتِ', 'anti', 'kamu (perempuan tunggal)'],
			['الَّتِي', 'allatī', 'yang (muannats tunggal)'],
			['كَيْفَ حَالُكِ؟', 'kayfa ḥāluki?', 'Bagaimana kabarmu? (pr.)'],
			['أَنَا بِخَيْرٍ', 'anā bi-khayrin', 'Aku baik-baik saja'],
			['الْعَمَّةُ', 'al-ʿammatu', 'bibi (saudari ayah)'],
			['الْخَالَةُ', 'al-khālatu', 'bibi (saudari ibu)'],
			['الْفَتَاةُ', 'al-fatātu', 'pemudi / gadis'],
			['الْمُفَتِّشُ', 'al-mufattishu', 'pengawas / inspektur'],
			['يَا سَيِّدِي', 'yā sayyidī', 'Wahai Tuan!'],
			['يَا سَيِّدَتِي', 'yā sayyidatī', 'Wahai Nyonya!'],
			['مُسْتَشْفَى الْوِلَادَةِ', 'mustashfā l-wilādati', 'rumah sakit bersalin'],
			['الْمَدْرَسَةُ الْمُتَوَسِّطَةُ', 'al-madrasatu l-mutawassiṭatu', 'sekolah menengah pertama (SMP)'],
			['الشَّجَرَةُ', 'ash-shajaratu', 'pohon'],
			['بَعْدَ', 'baʿda', 'setelah / sesudah'],
			['سُورِيَا', 'sūriyā', 'Suriah'],
			['مَالِيزِيَا', 'mālīziyā', 'Malaysia']
		]
	),
	deck(
		'b2-lesson-3',
		'lesson',
		'Pelajaran 3: Jamak, هَؤُلَاءِ & هُمْ / هُنَّ',
		'الدَّرْسُ ٣',
		'Kata tunjuk & kata ganti jamak manusia serta kosakata berjamak salim & taksir',
		[
			['هَؤُلَاءِ', 'hāʾulāʾi', 'ini (jamak manusia)'],
			['أُولَئِكَ', 'ulāʾika', 'itu (jamak manusia)'],
			['هُمْ', 'hum', 'mereka / milik mereka (lk.)'],
			['هُنَّ', 'hunna', 'mereka / milik mereka (pr.)'],
			['بَعْضُ', 'baʿḍu', 'sebagian'],
			['حَاجٌّ', 'ḥājjun', 'jamaah haji'],
			['ضَيْفٌ', 'ḍayfun', 'tamu'],
			['شَيْخٌ', 'shaykhun', 'orang tua / syekh'],
			['عَالِمٌ', 'ʿālimun', 'ulama / ilmuwan'],
			['امْرَأَةٌ', 'imraʾatun', 'wanita / perempuan'],
			['قَوِيٌّ', 'qawiyyun', 'kuat'],
			['ضَعِيفٌ', 'ḍaʿīfun', 'lemah'],
			['الْمَطْعَمُ', 'al-maṭʿamu', 'restoran / rumah makan'],
			['حَقْلٌ', 'ḥaqlun', 'ladang / sawah'],
			['قَرْيَةٌ', 'qaryatun', 'desa / kampung'],
			['النَّاسُ', 'an-nāsu', 'manusia / orang-orang']
		]
	),
	deck(
		'b2-lesson-4',
		'lesson',
		'Pelajaran 4: أَنْتُمْ, نَحْنُ & أَيُّ',
		'الدَّرْسُ ٤',
		'Kata ganti kalian (lk.), kami, kata tanya أَيُّ, fakultas, dan ungkapan sapaan',
		[
			['أَنْتُمْ', 'antum', 'kalian (laki-laki)'],
			['نَحْنُ', 'naḥnu', 'kami / kita'],
			['أَيُّ', 'ayyu', 'yang mana'],
			['أَهْلاً وَسَهْلاً وَمَرْحَبًا', 'ahlan wa sahlan wa marḥaban', 'Selamat datang!'],
			['شَفَاهُ اللَّهُ', 'shafāhu llāhu', 'Semoga Allah menyembuhkannya!'],
			['الْمَطَارُ', 'al-maṭāru', 'bandara'],
			['كُلِّيَّةٌ', 'kulliyyatun', 'fakultas'],
			['كُلِّيَّةُ الطِّبِّ', 'kulliyyatu ṭ-ṭibbi', 'Fakultas Kedokteran'],
			['كُلِّيَّةُ الْهَنْدَسَةِ', 'kulliyyatu l-handasati', 'Fakultas Teknik'],
			['كُلِّيَّةُ الشَّرِيعَةِ', 'kulliyyatu sh-sharīʿati', 'Fakultas Syariah'],
			['كُلِّيَّةُ التِّجَارَةِ', 'kulliyyatu t-tijārati', 'Fakultas Ekonomi / Perdagangan'],
			['حَفِيدٌ', 'ḥafīdun', 'cucu laki-laki'],
			['نَصْرَانِيٌّ', 'naṣrāniyyun', 'orang Nasrani / Kristen'],
			['الدِّينُ', 'ad-dīnu', 'agama'],
			['الرَّبُّ', 'ar-rabbu', 'Tuhan / Rabb'],
			['الدُّسْتُورُ', 'ad-dustūru', 'konstitusi / undang-undang dasar'],
			['الْقِبْلَةُ', 'al-qiblatu', 'kiblat'],
			['الْمَحْكَمَةُ', 'al-maḥkamatu', 'pengadilan'],
			['يَوْمُ السَّبْتِ', 'yawmu s-sabti', 'hari Sabtu'],
			['شَهْرُ رَجَبٍ', 'shahru rajabin', 'bulan Rajab']
		]
	),
	deck(
		'b2-lesson-5',
		'lesson',
		'Pelajaran 5: أَنْتُنَّ & قَبْلَ / بَعْدَ',
		'الدَّرْسُ ٥',
		'Kata ganti kalian (pr.), keterangan waktu sebelum/sesudah, dan kosakata ibadah',
		[
			['أَنْتُنَّ', 'antunna', 'kalian (perempuan)'],
			['مَتَى', 'matā', 'kapan'],
			['قَبْلَ', 'qabla', 'sebelum'],
			['رَجَعَ', 'rajaʿa', 'dia (lk.) kembali / pulang'],
			['الْأُسْبُوعُ', 'al-usbūʿu', 'pekan / minggu'],
			['الشَّهْرُ', 'ash-shahru', 'bulan'],
			['الِاخْتِبَارُ', 'al-ikhtibāru', 'ujian / tes'],
			['الْأَذَانُ', 'al-adhānu', 'adzan'],
			['الصَّلَاةُ', 'aṣ-ṣalātu', 'shalat']
		]
	),
	deck(
		'b2-lesson-6',
		'lesson',
		'Pelajaran 6: Jamak Tak Berakal',
		'الدَّرْسُ ٦',
		'Kosakata alam, perjalanan, dan benda dengan bentuk jamak tak berakal',
		[
			['نَهْرٌ', 'nahrun', 'sungai'],
			['بَحْرٌ', 'baḥrun', 'laut'],
			['فُنْدُقٌ', 'funduqun', 'hotel'],
			['طَائِرَةٌ', 'ṭāʾiratun', 'pesawat terbang'],
			['دَفْتَرٌ', 'daftarun', 'buku tulis / catatan']
		]
	),
	deck(
		'b2-lesson-7',
		'lesson',
		'Pelajaran 7: Latihan Jamak Tak Berakal',
		'الدَّرْسُ ٧',
		'Kosakata perusahaan, harga, dan sifat untuk memantapkan jamak tak berakal',
		[
			['الشَّرِكَةُ', 'ash-sharikatu', 'perusahaan'],
			['مُدِيرُ الشَّرِكَةِ', 'mudīru sh-sharikati', 'direktur perusahaan'],
			['رَخِيصٌ', 'rakhīṣun', 'murah'],
			['يَابَانِيَّةٌ', 'yābāniyyatun', 'buatan Jepang / orang Jepang (pr.)']
		]
	),
	deck(
		'b2-lesson-8',
		'lesson',
		'Pelajaran 8: Mutsanna & كَمْ',
		'الدَّرْسُ ٨',
		'Kata tunjuk & kata ganti ganda (mutsanna), kata tanya كَمْ, dan benda sehari-hari',
		[
			['كَمْ', 'kam', 'berapa?'],
			['هَذَانِ', 'hādhāni', 'dua ini (mudzakkar)'],
			['هَاتَانِ', 'hātāni', 'dua ini (muannats)'],
			['هُمَا', 'humā', 'mereka berdua (lk. & pr.)'],
			['الْعَجَلَةُ', 'al-ʿajalatu', 'roda'],
			['الْعِيدُ', 'al-ʿīdu', 'hari raya / Idul'],
			['السَّنَةُ', 'as-sanatu', 'tahun'],
			['الْمِسْطَرَةُ', 'al-misṭaratu', 'penggaris'],
			['الرِّيَالُ', 'ar-riyālu', 'riyal (mata uang)'],
			['الْحَيُّ', 'al-ḥayyu', 'distrik / kawasan kota'],
			['الرَّكْعَةُ', 'ar-rakʿatu', 'rakaat shalat']
		]
	),
	deck(
		'b2-lesson-9',
		'lesson',
		'Pelajaran 9: Bilangan 3-10 (Mudzakkar)',
		'الدَّرْسُ ٩',
		'Bilangan 3 sampai 10 untuk benda mudzakkar serta kosakata transportasi dan belanja',
		[
			['ثَلَاثَةٌ', 'thalāthatun', 'tiga (untuk mudzakkar)'],
			['أَرْبَعَةٌ', 'arbaʿatun', 'empat (untuk mudzakkar)'],
			['خَمْسَةٌ', 'khamsatun', 'lima (untuk mudzakkar)'],
			['سِتَّةٌ', 'sittatun', 'enam (untuk mudzakkar)'],
			['سَبْعَةٌ', 'sabʿatun', 'tujuh (untuk mudzakkar)'],
			['ثَمَانِيَةٌ', 'thamāniyatun', 'delapan (untuk mudzakkar)'],
			['تِسْعَةٌ', 'tisʿatun', 'sembilan (untuk mudzakkar)'],
			['عَشَرَةٌ', 'ʿasharatun', 'sepuluh (untuk mudzakkar)'],
			['الثَّمَنُ', 'ath-thamanu', 'harga'],
			['النِّصْفُ', 'an-niṣfu', 'setengah'],
			['الْقِرْشُ', 'al-qirshu', 'qirsy (sepersepuluh riyal)'],
			['الْحَافِلَةُ', 'al-ḥāfilatu', 'bus'],
			['الرَّاكِبُ', 'ar-rākibu', 'penumpang'],
			['السُّؤَالُ', 'as-suʾālu', 'pertanyaan'],
			['الْجَيْبُ', 'al-jaybu', 'saku / kantong'],
			['الْبَلَدُ', 'al-baladu', 'negara / negeri'],
			['مُخْتَلِفٌ', 'mukhtalifun', 'berbeda-beda'],
			['شُكْرًا', 'shukran', 'terima kasih']
		]
	),
	deck(
		'b2-lesson-10',
		'lesson',
		'Pelajaran 10: Bilangan 3-10 (Muannats)',
		'الدَّرْسُ ١٠',
		'Kosakata bahasa, ruangan, dan nama negara untuk latihan bilangan muannats',
		[
			['الْمَجَلَّةُ', 'al-majallatu', 'majalah'],
			['الْحَرْفُ', 'al-ḥarfu', 'huruf abjad'],
			['الْكَلِمَةُ', 'al-kalimatu', 'kata'],
			['غُرْفَةٌ', 'ghurfatun', 'kamar / ruangan'],
			['إِنْدُونِيسِيَا', 'indūnīsiyā', 'Indonesia']
		]
	),
	deck(
		'b2-lesson-11',
		'lesson',
		'Pelajaran 11: Sekolahku (مَدْرَسَتِي)',
		'الدَّرْسُ ١١',
		'Kosakata benua, negara, warna, dan ungkapan dari bacaan مَدْرَسَتِي',
		[
			['ذَاكَ', 'dhāka', 'itu (sama dengan ذَلِكَ)'],
			['وَاسِعٌ', 'wāsiʿun', 'luas / lapang'],
			['اللَّوْنُ', 'al-lawnu', 'warna'],
			['الْقَارَّةُ', 'al-qārratu', 'benua'],
			['آسِيَا', 'āsiyā', 'Asia'],
			['إِفْرِيقِيَا', 'ifrīqiyā', 'Afrika'],
			['أُورُبَّا', 'ūrūbbā', 'Eropa'],
			['رُوسِيَا', 'rūsiyā', 'Rusia'],
			['غَانَا', 'ghānā', 'Ghana'],
			['نَيْجِيرِيَا', 'nayjīriyā', 'Nigeria'],
			['نُحِبُّ', 'nuḥibbu', 'kami mencintai'],
			['نُحِبُّهُ', 'nuḥibbuhu', 'kami mencintainya (lk.)']
		]
	),
	deck(
		'b2-lesson-12',
		'lesson',
		'Pelajaran 12: Mamnu‘ Minash-Sharf & Warna',
		'الدَّرْسُ ١٢',
		'Warna-warna dasar, kata kerja قَالَ / قَالَتْ, dan kata tanpa tanwin',
		[
			['أَحْمَرُ', 'aḥmaru', 'merah'],
			['أَزْرَقُ', 'azraqu', 'biru'],
			['أَخْضَرُ', 'akhḍaru', 'hijau'],
			['أَصْفَرُ', 'aṣfaru', 'kuning'],
			['أَبْيَضُ', 'abyaḍu', 'putih'],
			['أَسْوَدُ', 'aswadu', 'hitam'],
			['قَالَ', 'qāla', 'dia (lk.) berkata'],
			['قَالَتْ', 'qālat', 'dia (pr.) berkata'],
			['فِنْجَانٌ', 'finjānun', 'cangkir'],
			['دَقِيقَةٌ', 'daqīqatun', 'menit'],
			['بَغْدَادُ', 'baghdādu', 'Baghdad'],
			['جُدَّةُ', 'juddatu', 'Jeddah']
		]
	),
	deck(
		'b2-lesson-13',
		'lesson',
		'Pelajaran 13: Majrur Mamnu‘ Minash-Sharf',
		'الدَّرْسُ ١٣',
		'Nama kota mamnu‘ minash-sharf dan kata perintah هَاتِ',
		[
			['إِصْطَنْبُولُ', 'iṣṭanbūlu', 'Istanbul'],
			['وَاشِنْطُنُ', 'wāshinṭunu', 'Washington'],
			['الطَّائِفُ', 'aṭ-ṭāʾifu', 'Thaif (kota di Arab Saudi)'],
			['هَاتِ', 'hāti', 'berikan / serahkan (perintah)']
		]
	),

	// --- Dek Berdasarkan Topik & Kategori ---
	deck(
		'objects',
		'topic',
		'Benda Sehari-hari',
		'الأَشْيَاء',
		'Kata benda di sekitar rumah, masjid, dan sekolah dari Pelajaran 1 sampai 3',
		[
			['بَيْتٌ', 'baitu-n', 'rumah'],
			['مَسْجِدٌ', 'masjidu-n', 'masjid'],
			['بَابٌ', 'bābu-n', 'pintu'],
			['كِتَابٌ', 'kitābu-n', 'buku'],
			['قَلَمٌ', 'qalamu-n', 'pena'],
			['مِفْتَاحٌ', 'miftāḥu-n', 'kunci'],
			['مَكْتَبٌ', 'maktabu-n', 'meja tulis'],
			['سَرِيرٌ', 'sarīru-n', 'tempat tidur / ranjang'],
			['كُرْسِيٌّ', 'kursiyyu-n', 'kursi'],
			['قَمِيصٌ', 'qamīṣu-n', 'kemeja'],
			['مِنْدِيلٌ', 'mindīlu-n', 'saputangan'],
			['وَرَقٌ', 'waraqu-n', 'kertas'],
			['دُكَّانٌ', 'dukkānu-n', 'toko'],
			['حَجَرٌ', 'ḥajaru-n', 'batu'],
			['نَجْمٌ', 'najmu-n', 'bintang'],
			['قَمَرٌ', 'qamaru-n', 'bulan'],
			['شَمْسٌ', 'syamsu-n', 'matahari']
		]
	),
	deck(
		'people',
		'topic',
		'Orang & Profesi',
		'النَّاسُ وَالْمِهَنُ',
		'Kosakata manusia dan pekerjaan dari Pelajaran 1 dan 2',
		[
			['طَبِيبٌ', 'ṭabību-n', 'dokter'],
			['مُدَرِّسٌ', 'mudarrisu-n', 'guru / pengajar'],
			['طَالِبٌ', 'ṭālibu-n', 'pelajar / mahasiswa'],
			['تَاجِرٌ', 'tājiru-n', 'pedagang'],
			['إِمَامٌ', 'imāmu-n', 'imam / pemimpin salat'],
			['رَجُلٌ', 'rajulu-n', 'pria dewasa'],
			['وَلَدٌ', 'waladu-n', 'anak laki-laki']
		]
	),
	deck(
		'animals',
		'topic',
		'Hewan',
		'الْحَيَوَانَات',
		'Nama-nama hewan dalam bahasa Arab dari Pelajaran 1',
		[
			['قِطٌّ', 'qiṭṭu-n', 'kucing'],
			['كَلْبٌ', 'kalbu-n', 'anjing'],
			['حِصَانٌ', 'ḥiṣānu-n', 'kuda'],
			['حِمَارٌ', 'ḥimāru-n', 'keledai'],
			['جَمَلٌ', 'jamalu-n', 'unta'],
			['دِيكٌ', 'dīku-n', 'ayam jantan']
		]
	),
	deck(
		'adjectives',
		'topic',
		'Kata Sifat (Lawan Kata)',
		'الصِّفَات',
		'Pasangan kata sifat untuk mendeskripsikan benda dan orang',
		[
			['جَدِيدٌ', 'jadīdu-n', 'baru'],
			['قَدِيمٌ', 'qadīmu-n', 'lama / tua'],
			['كَبِيرٌ', 'kabīru-n', 'besar'],
			['صَغِيرٌ', 'ṣaghīru-n', 'kecil'],
			['مَفْتُوحٌ', 'maftūḥu-n', 'terbuka'],
			['مُغْلَقٌ', 'mughlaqu-n', 'tertutup'],
			['مَكْسُورٌ', 'maksūru-n', 'patah / rusak'],
			['بَارِدٌ', 'bāridu-n', 'dingin'],
			['حَارٌّ', 'ḥārru-n', 'panas'],
			['نَظِيفٌ', 'naẓīfu-n', 'bersih'],
			['وَسِخٌ', 'wasikhu-n', 'kotor'],
			['ثَقِيلٌ', 'thaqīlu-n', 'berat'],
			['خَفِيفٌ', 'khafīfu-n', 'ringan'],
			['قَرِيبٌ', 'qarību-n', 'dekat'],
			['بَعِيدٌ', 'baʿīdu-n', 'jauh'],
			['وَاقِفٌ', 'wāqifu-n', 'berdiri'],
			['جَالِسٌ', 'jālisu-n', 'duduk'],
			['طَوِيلٌ', 'ṭawīlu-n', 'tinggi / panjang'],
			['قَصِيرٌ', 'qaṣīru-n', 'pendek'],
			['غَنِيٌّ', 'ghaniyyu-n', 'kaya'],
			['فَقِيرٌ', 'faqīru-n', 'miskin'],
			['جَمِيلٌ', 'jamīlu-n', 'indah / bagus'],
			['حُلْوٌ', 'ḥulwu-n', 'manis'],
			['لَذِيذٌ', 'ladhīdhu-n', 'lezat / enak'],
			['مَرِيضٌ', 'marīḍu-n', 'sakit']
		]
	),
	deck(
		'particles',
		'topic',
		'Kata Tunjuk & Kata Tanya',
		'الأَدَوَات',
		'Kata tunjuk, kata tanya, dan kata hubung dasar',
		[
			['هَذَا', 'hādhā', 'ini (tunggal mudzakkar)'],
			['ذَلِكَ', 'dhālika', 'itu (tunggal mudzakkar)'],
			['مَا', 'mā', 'apa (untuk benda/hewan)'],
			['مَنْ', 'man', 'siapa (untuk orang)'],
			['أَ', 'a', 'apakah (partikel tanya)'],
			['وَ', 'wa', 'dan'],
			['نَعَمْ', 'naʿam', 'ya'],
			['لَا', 'lā', 'tidak / bukan']
		]
	),
	deck(
		'greetings',
		'topic',
		'Sapaan',
		'تَحِيَّات',
		'Sapaan, ucapan terima kasih, dan perpisahan sehari-hari',
		[
			['مَرْحَبًا', 'marḥaban', 'halo'],
			['السَّلَامُ عَلَيْكُمْ', 'as-salāmu ʿalaykum', 'semoga keselamatan tercurah atasmu'],
			['صَبَاحُ الْخَيْرِ', 'ṣabāḥ al-khayr', 'selamat pagi'],
			['مَسَاءُ الْخَيْرِ', 'masāʾ al-khayr', 'selamat sore / malam'],
			['شُكْرًا', 'shukran', 'terima kasih'],
			['عَفْوًا', 'ʿafwan', 'sama-sama / maaf'],
			['مِنْ فَضْلِكَ', 'min faḍlik', 'tolong / silakan'],
			['نَعَمْ', 'naʿam', 'ya'],
			['لَا', 'lā', 'tidak'],
			['مَعَ السَّلَامَةِ', 'maʿa as-salāmah', 'sampai jumpa']
		]
	),
	deck('numbers', 'topic', 'Angka', 'الأَعْدَاد', 'Berhitung dari satu sampai sepuluh', [
		['وَاحِد', 'wāḥid', 'satu'],
		['اِثْنَان', 'ithnān', 'dua'],
		['ثَلَاثَة', 'thalāthah', 'tiga'],
		['أَرْبَعَة', 'arbaʿah', 'empat'],
		['خَمْسَة', 'khamsah', 'lima'],
		['سِتَّة', 'sittah', 'enam'],
		['سَبْعَة', 'sabʿah', 'tujuh'],
		['ثَمَانِيَة', 'thamāniyah', 'delapan'],
		['تِسْعَة', 'tisʿah', 'sembilan'],
		['عَشَرَة', 'ʿasharah', 'sepuluh']
	]),
	deck('family', 'topic', 'Keluarga', 'العَائِلَة', 'Orang-orang terdekat di sekitarmu', [
		['أَب', 'ab', 'ayah'],
		['أُمّ', 'umm', 'ibu'],
		['أَخ', 'akh', 'saudara laki-laki'],
		['أُخْت', 'ukht', 'saudara perempuan'],
		['اِبْن', 'ibn', 'anak laki-laki'],
		['بِنْت', 'bint', 'anak perempuan'],
		['جَدّ', 'jadd', 'kakek'],
		['جَدَّة', 'jaddah', 'nenek'],
		['زَوْج', 'zawj', 'suami'],
		['زَوْجَة', 'zawjah', 'istri']
	]),
	deck('food', 'topic', 'Makanan & Minuman', 'الطَّعَام', 'Hidangan yang ada di meja makan', [
		['خُبْز', 'khubz', 'roti'],
		['مَاء', 'māʾ', 'air'],
		['حَلِيب', 'ḥalīb', 'susu segar'],
		['قَهْوَة', 'qahwah', 'kopi'],
		['شَاي', 'shāy', 'teh'],
		['تُفَّاح', 'tuffāḥ', 'apel'],
		['لَحْم', 'laḥm', 'daging'],
		['أَرُزّ', 'aruzz', 'nasi'],
		['سُكَّر', 'sukkar', 'gula'],
		['بَيْض', 'bayḍ', 'telur'],
		['لَبَنٌ', 'labanu-n', 'susu']
	]),
	deck('colors', 'topic', 'Warna', 'الأَلْوَان', 'Menggambarkan warna di dunia sekitarmu', [
		['أَحْمَر', 'aḥmar', 'merah'],
		['أَزْرَق', 'azraq', 'biru'],
		['أَخْضَر', 'akhḍar', 'hijau'],
		['أَصْفَر', 'aṣfar', 'kuning'],
		['أَبْيَض', 'abyaḍ', 'putih'],
		['أَسْوَد', 'aswad', 'hitam'],
		['بُنِّيّ', 'bunnī', 'cokelat'],
		['بُرْتُقَالِيّ', 'burtuqālī', 'oranye']
	])
];

export const getDeck = (id: string) => decks.find((d) => d.id === id);

/** All unique flashcard items across all decks, deduplicated by Arabic text. */
export function getAllUniqueCards(): Card[] {
	const seen = new Set<string>();
	const list: Card[] = [];
	for (const d of decks) {
		for (const c of d.cards) {
			const key = c.ar.trim();
			if (seen.has(key)) continue;
			seen.add(key);
			list.push(c);
		}
	}
	return list;
}
