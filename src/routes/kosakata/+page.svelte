<script lang="ts">
	import { resolve } from '$app/paths';
	import ArrowLeft from '@lucide/svelte/icons/arrow-left';
	import Bookmark from '@lucide/svelte/icons/bookmark';
	import Check from '@lucide/svelte/icons/check';
	import ChevronDown from '@lucide/svelte/icons/chevron-down';
	import ChevronLeft from '@lucide/svelte/icons/chevron-left';
	import ChevronRight from '@lucide/svelte/icons/chevron-right';
	import Layers from '@lucide/svelte/icons/layers';
	import Search from '@lucide/svelte/icons/search';
	import X from '@lucide/svelte/icons/x';
	import BookmarkButton from '#lib/components/BookmarkButton.svelte';
	import SpeakerButton from '#lib/components/SpeakerButton.svelte';
	import SpeechSpeedToggle from '#lib/components/SpeechSpeedToggle.svelte';
	import { books, type BookId } from '#lib/data/books.ts';
	import { decks, type Card } from '#lib/data/decks.ts';
	import { lessons, type VocabCategory } from '#lib/data/lessons.ts';
	import { MASTERED_BOX, progress } from '#lib/progress.svelte.ts';

	interface WordEntry {
		card: Card;
		deckId: string;
		deckTitle: string;
		shortDeckLabel: string;
		bookId: BookId | null;
		lessonId: string | null;
		category: VocabCategory;
	}

	// Build lookup map of Arabic text -> category, lessonId & bookId from lessons data
	const lessonVocabMeta = new Map<
		string,
		{ lessonId: string; bookId: BookId; category: VocabCategory }
	>();
	for (const l of lessons) {
		for (const v of l.vocabulary) {
			const key = v.ar.trim();
			if (!lessonVocabMeta.has(key)) {
				lessonVocabMeta.set(key, { lessonId: l.id, bookId: l.bookId, category: v.category });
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
					shortDeckLabel:
						d.group === 'lesson' && d.bookId
							? `${d.bookId === 'book-2' ? 'J2' : 'J1'} · ${d.title.split(':')[0].trim()}`
							: d.title.split(':')[0].trim(),
					bookId: d.bookId ?? meta?.bookId ?? null,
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

	interface LessonFilterOption {
		value: string;
		label: string;
		triggerLabel: string;
		subtitle?: string;
		count: number;
		sectionHeader?: string;
	}

	const lessonFilterOptions: LessonFilterOption[] = (() => {
		const opts: LessonFilterOption[] = [
			{
				value: 'all',
				label: 'Semua Pelajaran & Topik',
				triggerLabel: 'Semua Pelajaran & Topik',
				subtitle: 'Gabungan seluruh jilid & kategori',
				count: allWords.length
			}
		];

		for (const book of books) {
			const bookLessons = lessons.filter((l) => l.bookId === book.id);
			const bookCount = allWords.filter((w) => w.bookId === book.id).length;
			opts.push({
				value: book.id,
				label: `Semua ${book.label}`,
				triggerLabel: `Semua ${book.label}`,
				subtitle: `${book.title} (${bookLessons.length} pelajaran)`,
				count: bookCount,
				sectionHeader: `${book.label} · ${book.title}`
			});
			for (const l of bookLessons) {
				opts.push({
					value: l.id,
					label: l.label,
					triggerLabel: `${book.label} · ${l.label}`,
					subtitle: l.title,
					count: allWords.filter((w) => w.lessonId === l.id).length
				});
			}
		}

		return opts;
	})();

	const PAGE_SIZE = 12;

	let query = $state('');
	let selectedLesson = $state<string>('all');
	let dropdownOpen = $state(false);
	let selectedCategory = $state<'Semua' | VocabCategory>('Semua');
	let onlyStarred = $state(false);
	let currentPage = $state(1);

	const activeLessonOption = $derived(
		lessonFilterOptions.find((o) => o.value === selectedLesson) ?? lessonFilterOptions[0]
	);

	const normalizedQuery = $derived(query.trim().toLowerCase());
	const starredCount = $derived(progress.starredWords.length);

	const filteredWords = $derived(
		allWords.filter(({ card, deckTitle, bookId, lessonId, category }) => {
			if (onlyStarred && !progress.isWordStarred(card.ar)) return false;
			if (selectedLesson !== 'all') {
				if (books.some((b) => b.id === selectedLesson)) {
					if (bookId !== selectedLesson) return false;
				} else if (lessonId !== selectedLesson) {
					return false;
				}
			}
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
		dropdownOpen = false;
		currentPage = 1;
	}

	function onkeydown(e: KeyboardEvent) {
		if (e.key === 'Escape' && dropdownOpen) {
			e.preventDefault();
			dropdownOpen = false;
			document.getElementById('vocab-lesson-filter')?.focus();
		}
	}

	function handleTriggerKeydown(e: KeyboardEvent) {
		if (e.key === 'ArrowDown' && !dropdownOpen) {
			e.preventDefault();
			dropdownOpen = true;
			requestAnimationFrame(() => {
				const listbox = document.getElementById('vocab-lesson-listbox');
				const target =
					listbox?.querySelector<HTMLButtonElement>('[role="option"][aria-selected="true"]') ??
					listbox?.querySelector<HTMLButtonElement>('[role="option"]');
				target?.focus();
			});
		}
	}

	function handleListboxKeydown(e: KeyboardEvent) {
		if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) return;
		const listbox = e.currentTarget as HTMLElement;
		const options = Array.from(listbox.querySelectorAll<HTMLButtonElement>('[role="option"]'));
		if (options.length === 0) return;

		e.preventDefault();
		const currentIdx = options.indexOf(document.activeElement as HTMLButtonElement);
		let nextIdx = 0;
		if (e.key === 'ArrowDown') nextIdx = currentIdx < 0 ? 0 : (currentIdx + 1) % options.length;
		else if (e.key === 'ArrowUp')
			nextIdx = currentIdx <= 0 ? options.length - 1 : currentIdx - 1;
		else if (e.key === 'Home') nextIdx = 0;
		else if (e.key === 'End') nextIdx = options.length - 1;

		options[nextIdx]?.focus();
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

<svelte:window {onkeydown} />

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
			class="h-11 w-full rounded-xl border border-line bg-paper-raised pr-11 pl-10 text-sm text-ink placeholder:text-ink-faint transition-colors focus:border-accent focus:ring-2 focus:ring-accent focus:outline-none"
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
	<div class="relative mt-3 flex items-center gap-2">
		<div class="min-w-0 flex-1">
			<button
				id="vocab-lesson-filter"
				type="button"
				aria-haspopup="listbox"
				aria-expanded={dropdownOpen}
				aria-controls="vocab-lesson-listbox"
				aria-label="Filter berdasarkan pelajaran: {activeLessonOption.triggerLabel}"
				onclick={() => (dropdownOpen = !dropdownOpen)}
				onkeydown={handleTriggerKeydown}
				class={[
					'flex h-11 w-full items-center justify-between gap-2 rounded-xl border bg-paper-raised px-3.5 text-left text-xs font-semibold text-ink transition-colors hover:bg-paper-sunk/60 active:bg-paper-sunk focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none',
					dropdownOpen
						? 'border-accent ring-2 ring-accent'
						: selectedLesson !== 'all'
							? 'border-accent/40 bg-accent-wash/30 text-accent-ink'
							: 'border-line'
				]}
			>
				<span class="truncate">{activeLessonOption.triggerLabel}</span>
				<ChevronDown
					size={16}
					aria-hidden="true"
					class={[
						'shrink-0 text-ink-soft transition-transform duration-200',
						dropdownOpen && 'rotate-180'
					]}
				/>
			</button>
		</div>

		{#if dropdownOpen}
			<button
				type="button"
				tabindex="-1"
				aria-label="Tutup daftar pelajaran"
				onclick={() => (dropdownOpen = false)}
				class="fixed inset-0 z-40 cursor-default"
			></button>

			<ul
				id="vocab-lesson-listbox"
				role="listbox"
				aria-label="Filter berdasarkan pelajaran"
				onkeydown={handleListboxKeydown}
				class="absolute top-full right-0 left-0 z-50 mt-1.5 max-h-[min(22rem,55dvh)] divide-y divide-line overflow-y-auto rounded-xl border border-line bg-paper-raised shadow-lift"
			>
				{#each lessonFilterOptions as opt (opt.value)}
					{@const selected = selectedLesson === opt.value}
					{#if opt.sectionHeader}
						<li
							role="presentation"
							class="sticky top-0 z-10 border-b border-line bg-paper-sunk px-4 py-2 text-[11px] font-bold tracking-wide text-ink-soft uppercase"
						>
							{opt.sectionHeader}
						</li>
					{/if}
					<li>
						<button
							type="button"
							role="option"
							aria-selected={selected}
							onclick={() => setLessonFilter(opt.value)}
							class={[
								'flex min-h-[44px] w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors active:bg-paper-sunk',
								selected ? 'bg-accent-wash/60' : 'hover:bg-paper-sunk/60'
							]}
						>
							<div class="min-w-0">
								<p
									class={[
										'text-sm font-semibold',
										selected ? 'text-accent-ink' : 'text-ink'
									]}
								>
									{opt.label}
								</p>
								{#if opt.subtitle}
									<p class="truncate text-xs text-ink-faint">{opt.subtitle}</p>
								{/if}
							</div>
							<div class="flex shrink-0 items-center gap-2">
								<span class="text-xs font-medium text-ink-faint tabular-nums">
									{opt.count} kata
								</span>
								{#if selected}
									<Check size={16} strokeWidth={2.5} class="text-accent-ink" />
								{/if}
							</div>
						</button>
					</li>
				{/each}
			</ul>
		{/if}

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
	<div class="relative mt-2.5">
		<div
			class="no-scrollbar flex items-center gap-2 overflow-x-auto pr-6"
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
						'min-h-[44px] shrink-0 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all active:scale-[0.96]',
						active
							? 'bg-ink text-paper'
							: 'bg-paper-sunk text-ink-soft hover:text-ink'
					]}
				>
					{cat}
				</button>
			{/each}
		</div>
		<div
			aria-hidden="true"
			class="pointer-events-none absolute top-0 right-0 bottom-0 w-8 bg-gradient-to-l from-paper to-transparent"
		></div>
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
				class="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-lg bg-ink px-3.5 py-2 font-semibold text-paper transition-transform active:scale-[0.96]"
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
