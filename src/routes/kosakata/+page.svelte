<script lang="ts">
	import { resolve } from '$app/paths';
	import ArrowLeft from '@lucide/svelte/icons/arrow-left';
	import Bookmark from '@lucide/svelte/icons/bookmark';
	import ChevronDown from '@lucide/svelte/icons/chevron-down';
	import ChevronLeft from '@lucide/svelte/icons/chevron-left';
	import ChevronRight from '@lucide/svelte/icons/chevron-right';
	import Layers from '@lucide/svelte/icons/layers';
	import Search from '@lucide/svelte/icons/search';
	import X from '@lucide/svelte/icons/x';
	import BookmarkButton from '#lib/components/BookmarkButton.svelte';
	import SpeakerButton from '#lib/components/SpeakerButton.svelte';
	import SpeechSpeedToggle from '#lib/components/SpeechSpeedToggle.svelte';
	import { decks, type Card } from '#lib/data/decks.ts';
	import { lessons, type VocabCategory } from '#lib/data/lessons.ts';
	import { MASTERED_BOX, progress } from '#lib/progress.svelte.ts';

	interface WordEntry {
		card: Card;
		deckId: string;
		deckTitle: string;
		shortDeckLabel: string;
		lessonId: string | null;
		category: VocabCategory;
	}

	// Build lookup map of Arabic text -> category & lessonId from lessons data
	const lessonVocabMeta = new Map<string, { lessonId: string; category: VocabCategory }>();
	for (const l of lessons) {
		for (const v of l.vocabulary) {
			const key = v.ar.trim();
			if (!lessonVocabMeta.has(key)) {
				lessonVocabMeta.set(key, { lessonId: l.id, category: v.category });
			}
		}
	}

	function inferTopicCategory(deckId: string): VocabCategory {
		switch (deckId) {
			case 'people':
			case 'family':
				return 'Orang';
			case 'animals':
				return 'Hewan';
			case 'food':
				return 'Makanan';
			case 'adjectives':
			case 'colors':
				return 'Kata Sifat';
			case 'particles':
			case 'greetings':
				return 'Partikel';
			default:
				return 'Benda';
		}
	}

	// Collect all unique words across all flashcard decks (deduplicated by Arabic text)
	const allWords: WordEntry[] = (() => {
		const seen = new Set<string>();
		const list: WordEntry[] = [];
		for (const d of decks) {
			for (const c of d.cards) {
				const key = c.ar.trim();
				if (seen.has(key)) continue;
				seen.add(key);
				const meta = lessonVocabMeta.get(key);
				list.push({
					card: c,
					deckId: d.id,
					deckTitle: d.title,
					shortDeckLabel: d.title.split(':')[0].trim(),
					lessonId: d.group === 'lesson' ? d.id : (meta?.lessonId ?? null),
					category: meta?.category ?? inferTopicCategory(d.id)
				});
			}
		}
		return list;
	})();

	const allCategories: ('Semua' | VocabCategory)[] = [
		'Semua',
		...Array.from(new Set(allWords.map((w) => w.category)))
	];

	const lessonOptions: { id: string; label: string }[] = [
		{ id: 'all', label: 'Semua Pelajaran & Topik' },
		...lessons.map((l) => ({ id: l.id, label: `${l.label}: ${l.title}` }))
	];

	const PAGE_SIZE = 12;

	let query = $state('');
	let selectedLesson = $state<string>('all');
	let selectedCategory = $state<'Semua' | VocabCategory>('Semua');
	let onlyStarred = $state(false);
	let currentPage = $state(1);

	const normalizedQuery = $derived(query.trim().toLowerCase());
	const starredCount = $derived(progress.starredWords.length);

	const filteredWords = $derived(
		allWords.filter(({ card, deckTitle, lessonId, category }) => {
			if (onlyStarred && !progress.isWordStarred(card.ar)) return false;
			if (selectedLesson !== 'all' && lessonId !== selectedLesson) return false;
			if (selectedCategory !== 'Semua' && category !== selectedCategory) return false;

			if (!normalizedQuery) return true;

			return (
				card.en.toLowerCase().includes(normalizedQuery) ||
				card.tr.toLowerCase().includes(normalizedQuery) ||
				card.ar.includes(normalizedQuery) ||
				(card.pluralAr && card.pluralAr.includes(normalizedQuery)) ||
				(card.pluralTr && card.pluralTr.toLowerCase().includes(normalizedQuery)) ||
				deckTitle.toLowerCase().includes(normalizedQuery) ||
				category.toLowerCase().includes(normalizedQuery)
			);
		})
	);

	const totalPages = $derived(Math.max(1, Math.ceil(filteredWords.length / PAGE_SIZE)));
	const safePage = $derived(Math.min(currentPage, totalPages));

	const paginatedWords = $derived(
		filteredWords.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE)
	);

	const startItem = $derived(filteredWords.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1);
	const endItem = $derived(Math.min(safePage * PAGE_SIZE, filteredWords.length));

	const visiblePages = $derived.by(() => {
		const maxVisible = 5;
		let start = Math.max(1, safePage - Math.floor(maxVisible / 2));
		let end = Math.min(totalPages, start + maxVisible - 1);
		start = Math.max(1, end - maxVisible + 1);
		const pages: number[] = [];
		for (let p = start; p <= end; p++) pages.push(p);
		return pages;
	});

	const hasActiveFilters = $derived(
		query.trim() !== '' ||
			selectedLesson !== 'all' ||
			selectedCategory !== 'Semua' ||
			onlyStarred
	);

	function onSearchInput(value: string) {
		query = value;
		currentPage = 1;
	}

	function setLessonFilter(id: string) {
		selectedLesson = id;
		currentPage = 1;
	}

	function setCategoryFilter(cat: 'Semua' | VocabCategory) {
		selectedCategory = cat;
		currentPage = 1;
	}

	function toggleStarredFilter() {
		onlyStarred = !onlyStarred;
		currentPage = 1;
	}

	function resetAllFilters() {
		query = '';
		selectedLesson = 'all';
		selectedCategory = 'Semua';
		onlyStarred = false;
		currentPage = 1;
	}

	function goToPage(page: number) {
		if (page < 1 || page > totalPages) return;
		currentPage = page;
		const reduceMotion =
			typeof window !== 'undefined' &&
			window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
		window.scrollTo({ top: 0, behavior: reduceMotion ? 'instant' : 'smooth' });
	}
</script>

<svelte:head>
	<title>Daftar Kosakata · Arabisa</title>
	<meta
		name="description"
		content="Cari dan pelajari seluruh kosakata bahasa Arab beserta bentuk jamak dan artinya dalam bahasa Indonesia."
	/>
</svelte:head>

<main class="mx-auto flex min-h-dvh w-full max-w-xl flex-col px-4 pt-5 pb-28 sm:pb-24 sm:px-5">
	<header class="flex items-center gap-3">
		<a
			id="back-to-home"
			href={resolve('/')}
			class="-ml-2 grid size-11 shrink-0 place-items-center rounded-xl text-ink-soft transition-colors hover:bg-paper-sunk hover:text-ink"
			aria-label="Kembali ke beranda"
		>
			<ArrowLeft size={22} />
		</a>
		<div class="min-w-0 flex-1">
			<h1 class="truncate text-lg leading-tight font-semibold text-ink">Daftar Kosakata</h1>
			<p class="text-xs text-ink-faint tabular-nums">{allWords.length} kosakata dalam flashcard</p>
		</div>
		<SpeechSpeedToggle />
	</header>

	<!-- Search Input -->
	<div class="relative mt-5">
		<label for="vocab-search" class="sr-only">Cari kata dalam bahasa Indonesia atau Arab</label>
		<Search
			size={18}
			aria-hidden="true"
			class="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-ink-faint"
		/>
		<input
			id="vocab-search"
			type="search"
			value={query}
			oninput={(e) => onSearchInput(e.currentTarget.value)}
			placeholder="Cari kata Arab, jamak, atau arti Indonesia..."
			aria-label="Cari kata dalam bahasa Indonesia atau Arab"
			class="h-11 w-full rounded-xl border border-line bg-paper-raised pr-11 pl-10 text-sm text-ink placeholder:text-ink-faint transition-colors focus:border-accent focus:ring-1 focus:ring-accent focus:outline-none"
		/>
		{#if query}
			<button
				type="button"
				onclick={() => onSearchInput('')}
				aria-label="Hapus pencarian"
				class="absolute top-1/2 right-1 grid size-11 -translate-y-1/2 place-items-center rounded-lg text-ink-faint transition-colors hover:bg-paper-sunk hover:text-ink active:scale-[0.92]"
			>
				<X size={16} aria-hidden="true" />
			</button>
		{/if}
	</div>

	<!-- Lesson Filter & Starred Bookmark Filter Row -->
	<div class="mt-3 flex items-center gap-2">
		<div class="relative min-w-0 flex-1">
			<label for="vocab-lesson-filter" class="sr-only">Filter berdasarkan pelajaran</label>
			<select
				id="vocab-lesson-filter"
				aria-label="Filter berdasarkan pelajaran"
				value={selectedLesson}
				onchange={(e) => setLessonFilter(e.currentTarget.value)}
				class="h-11 w-full appearance-none rounded-xl border border-line bg-paper-raised pr-9 pl-3.5 text-xs font-semibold text-ink transition-colors focus:border-accent focus:ring-1 focus:ring-accent focus:outline-none"
			>
				{#each lessonOptions as opt (opt.id)}
					<option value={opt.id}>{opt.label}</option>
				{/each}
			</select>
			<ChevronDown
				size={16}
				aria-hidden="true"
				class="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-ink-soft"
			/>
		</div>

		<button
			type="button"
			onclick={toggleStarredFilter}
			aria-pressed={onlyStarred}
			class={[
				'inline-flex h-11 shrink-0 items-center gap-1.5 rounded-xl px-3.5 text-xs font-semibold tabular-nums transition-all active:scale-[0.97]',
				onlyStarred
					? 'bg-accent-wash text-accent-ink ring-1 ring-accent/40'
					: 'border border-line bg-paper-raised text-ink-soft hover:bg-paper-sunk hover:text-ink'
			]}
		>
			<Bookmark size={15} strokeWidth={2.2} fill={onlyStarred ? 'currentColor' : 'none'} aria-hidden="true" />
			<span>Disimpan ({starredCount})</span>
		</button>
	</div>

	<!-- Category Filter Chips -->
	<div
		class="mt-2.5 flex items-center gap-2 overflow-x-auto pb-1"
		role="group"
		aria-label="Filter kategori kata"
	>
		{#each allCategories as cat (cat)}
			{@const active = selectedCategory === cat}
			<button
				type="button"
				aria-pressed={active}
				onclick={() => setCategoryFilter(cat)}
				class={[
					'min-h-[42px] shrink-0 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all active:scale-[0.96]',
					active
						? 'bg-ink text-paper'
						: 'bg-paper-sunk text-ink-soft hover:text-ink'
				]}
			>
				{cat}
			</button>
		{/each}
	</div>

	<!-- Practice Starred Deck Banner (when user has bookmarked words) -->
	{#if starredCount > 0}
		<div
			class="mt-3 flex items-center justify-between gap-3 rounded-xl bg-accent-wash/80 px-3.5 py-2.5 text-xs"
		>
			<span class="font-medium text-ink">
				Kamu menyimpan <strong class="font-semibold text-accent-ink tabular-nums">{starredCount} kosakata</strong>
				untuk dihafal.
			</span>
			<a
				href={resolve('/deck/[id]', { id: 'starred' })}
				class="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-lg bg-ink px-3 py-1.5 font-semibold text-paper transition-transform active:scale-[0.96]"
			>
				<Layers size={13} />
				<span>Latih flashcard</span>
			</a>
		</div>
	{/if}

	<!-- Result Count & Page Status -->
	<div class="mt-4 flex items-center justify-between text-xs text-ink-faint tabular-nums">
		<span>
			{#if filteredWords.length === 0}
				Tidak ada kosakata ditemukan
			{:else}
				Menampilkan {startItem}-{endItem} dari {filteredWords.length} kata
			{/if}
		</span>
		{#if filteredWords.length > 0}
			<span>Halaman {safePage}/{totalPages}</span>
		{/if}
	</div>

	<!-- Word List -->
	{#if paginatedWords.length === 0}
		<div class="mt-6 rounded-2xl bg-paper-raised p-8 text-center shadow-card">
			<p class="font-semibold text-ink">Tidak ada kosakata yang cocok</p>
			<p class="mt-1 text-xs text-ink-faint">
				{#if onlyStarred && starredCount === 0}
					Kamu belum menandai kosakata favorit/sulit. Ketuk ikon markah pada daftar kata untuk menyimpannya.
				{:else}
					Coba gunakan kata kunci atau kombinasi filter pelajaran & kategori lainnya.
				{/if}
			</p>
			{#if hasActiveFilters}
				<button
					type="button"
					onclick={resetAllFilters}
					class="mt-4 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-ink px-4 py-2 text-xs font-semibold text-paper transition-all hover:bg-ink/90 active:scale-[0.97]"
				>
					Atur ulang filter
				</button>
			{/if}
		</div>
	{:else}
		<ul class="mt-2.5 divide-y divide-line overflow-hidden rounded-2xl bg-paper-raised shadow-card">
			{#each paginatedWords as { card, shortDeckLabel, category } (card.id)}
				{@const box = progress.box(card)}
				{@const isMastered = box >= MASTERED_BOX}
				{@const isLearning = !progress.isNew(card) && box < MASTERED_BOX}
				<li class="px-4 py-3.5">
					<!-- Row 1: Meta Tags (Left) + Action Buttons (Right) -->
					<div class="flex items-center justify-between gap-2">
						<div class="flex flex-wrap items-center gap-1.5">
							<span
								class="rounded-md bg-paper-sunk px-2 py-0.5 text-[10px] font-semibold text-ink-faint"
							>
								{shortDeckLabel}
							</span>
							<span
								class="rounded-md bg-paper-sunk/70 px-1.5 py-0.5 text-[10px] font-medium text-ink-soft"
							>
								{category}
							</span>
							{#if isMastered}
								<span
									class="rounded-md bg-good-wash px-1.5 py-0.5 text-[10px] font-semibold text-good"
								>
									Dikuasai
								</span>
							{:else if isLearning}
								<span
									class="rounded-md bg-accent-wash px-1.5 py-0.5 text-[10px] font-semibold text-accent-ink"
								>
									Dipelajari
								</span>
							{/if}
						</div>

						<div class="flex shrink-0 items-center gap-1.5">
							<SpeakerButton text={card.ar} size="sm" label="Dengarkan {card.en}" />
							<BookmarkButton ar={card.ar} wordLabel={card.en} size="sm" />
						</div>
					</div>

					<!-- Row 2: Indonesian Meaning & Transliteration (Left) + Large Arabic Word (Right) -->
					<div class="mt-1.5 flex items-center justify-between gap-4 h-20">
						<div class="min-w-0 flex-1">
							<p class="text-base leading-snug font-semibold text-ink">{card.en}</p>
							<p class="mt-0.5 text-xs text-latin italic">{card.tr}</p>
						</div>

						<span lang="ar" dir="rtl" class="shrink-0 text-3xl font-medium text-ink">
							{card.ar}
						</span>
					</div>

					<!-- Row 3: Optional Plural (Jamak) Strip -->
					{#if card.pluralAr}
						<div class="mt-2.5 flex items-center justify-between gap-3 rounded-xl bg-paper-sunk/75 px-3 py-3">
							<div class="flex items-center gap-2">
								<span class="text-[10px] font-semibold tracking-wide text-ink-faint uppercase">
									Bentuk Jamak
								</span>
								{#if card.pluralTr}
									<span class="text-xs text-latin italic">{card.pluralTr}</span>
								{/if}
							</div>

							<div class="flex items-center gap-2">
								<span lang="ar" dir="rtl" class="text-xl font-medium text-ink">
									{card.pluralAr}
								</span>
								<SpeakerButton
									text={card.pluralAr}
									size="xs"
									label="Dengarkan bentuk jamak {card.pluralAr}"
									class="bg-paper-raised"
								/>
							</div>
						</div>
					{/if}
				</li>
			{/each}
		</ul>
	{/if}

	<!-- Pagination Controls -->
	{#if totalPages > 1}
		<nav
			aria-label="Navigasi halaman kosakata"
			class="mt-5 flex items-center justify-between gap-1.5"
		>
			<button
				type="button"
				disabled={safePage <= 1}
				onclick={() => goToPage(safePage - 1)}
				aria-label="Halaman sebelumnya"
				class="flex h-11 min-w-11 items-center justify-center gap-1 rounded-xl bg-paper-raised px-3 text-xs font-semibold text-ink shadow-card transition-all hover:bg-paper-sunk active:scale-[0.96] disabled:pointer-events-none disabled:opacity-40"
			>
				<ChevronLeft size={16} />
				<span class="hidden sm:inline">Sebelumnya</span>
			</button>

			<div class="flex items-center gap-1.5">
				{#each visiblePages as page (page)}
					<button
						type="button"
						onclick={() => goToPage(page)}
						aria-current={page === safePage ? 'page' : undefined}
						class={[
							'grid size-11 place-items-center rounded-xl text-xs font-semibold tabular-nums transition-all active:scale-[0.94]',
							page === safePage
								? 'bg-ink text-paper'
								: 'bg-paper-raised text-ink-soft shadow-card hover:bg-paper-sunk hover:text-ink'
						]}
					>
						{page}
					</button>
				{/each}
			</div>

			<button
				type="button"
				disabled={safePage >= totalPages}
				onclick={() => goToPage(safePage + 1)}
				aria-label="Halaman selanjutnya"
				class="flex h-11 min-w-11 items-center justify-center gap-1 rounded-xl bg-paper-raised px-3 text-xs font-semibold text-ink shadow-card transition-all hover:bg-paper-sunk active:scale-[0.96] disabled:pointer-events-none disabled:opacity-40"
			>
				<span class="hidden sm:inline">Selanjutnya</span>
				<ChevronRight size={16} />
			</button>
		</nav>
	{/if}
</main>
