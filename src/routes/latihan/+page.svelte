<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import ArrowLeft from '@lucide/svelte/icons/arrow-left';
	import Check from '@lucide/svelte/icons/check';
	import ChevronDown from '@lucide/svelte/icons/chevron-down';
	import RotateCcw from '@lucide/svelte/icons/rotate-ccw';
	import X from '@lucide/svelte/icons/x';
	import SpeakerButton from '#lib/components/SpeakerButton.svelte';
	import SpeechSpeedToggle from '#lib/components/SpeechSpeedToggle.svelte';
	import { books, getBook, type BookId } from '#lib/data/books.ts';
	import { exercises, type QuizQuestion } from '#lib/data/exercises.ts';
	import { lessons } from '#lib/data/lessons.ts';
	import { progress } from '#lib/progress.svelte.ts';
	import { haptic } from '#lib/haptics.ts';

	type FilterTopic = 'all' | 'mistakes' | BookId | QuizQuestion['lessonId'];

	interface ScrambleToken {
		id: string;
		word: string;
	}

	function isBookTopic(topic: string): topic is BookId {
		return books.some((b) => b.id === topic);
	}

	function getTopicFromUrl(): FilterTopic {
		const param =
			page.url.searchParams.get('topic') ??
			page.url.searchParams.get('lesson') ??
			page.url.searchParams.get('materi');
		if (param === 'mistakes') {
			return 'mistakes';
		}
		if (param && (isBookTopic(param) || lessons.some((l) => l.id === param))) {
			return param as FilterTopic;
		}
		return 'all';
	}

	function shuffleArray<T>(arr: T[]): T[] {
		const copy = [...arr];
		for (let i = copy.length - 1; i > 0; i--) {
			const j = Math.floor(Math.random() * (i + 1));
			[copy[i], copy[j]] = [copy[j], copy[i]];
		}
		return copy;
	}

	function randomizeQuestionOptions(q: QuizQuestion): QuizQuestion {
		if (q.type === 'scramble' || q.options.length === 0) {
			return q;
		}
		const correctOption = q.options[q.correctIndex];
		const shuffledOptions = shuffleArray(q.options);
		const newCorrectIndex = shuffledOptions.indexOf(correctOption);
		return {
			...q,
			options: shuffledOptions,
			correctIndex: newCorrectIndex
		};
	}

	function buildScrambleBank(q: QuizQuestion | undefined): ScrambleToken[] {
		if (!q || q.type !== 'scramble' || !q.scrambleWords) return [];
		const allWords = [...q.scrambleWords, ...(q.scrambleDistractors ?? [])];
		const tokens = allWords.map((word, idx) => ({ id: `${q.id}-w-${idx}`, word }));
		let shuffled = shuffleArray(tokens);
		// Ensure the bank isn't already in the exact winning order
		if (
			shuffled.length > 1 &&
			shuffled.slice(0, q.scrambleWords.length).every((t, i) => t.word === q.scrambleWords![i])
		) {
			shuffled = [shuffled[1], shuffled[0], ...shuffled.slice(2)];
		}
		return shuffled;
	}

	function prepareQuestions(topic: FilterTopic): QuizQuestion[] {
		let base: QuizQuestion[];
		if (topic === 'all') {
			base = exercises;
		} else if (topic === 'mistakes') {
			const ids = new Set(progress.mistakeIds);
			base = exercises.filter((q) => ids.has(q.id));
		} else if (isBookTopic(topic)) {
			base = exercises.filter((q) => q.bookId === topic);
		} else {
			base = exercises.filter((q) => q.lessonId === topic);
		}
		return base.map(randomizeQuestionOptions);
	}

	const initialTopic = getTopicFromUrl();
	let topicFilter = $state<FilterTopic>(initialTopic);
	let previousTopic = $state<Exclude<FilterTopic, 'mistakes'>>(
		initialTopic !== 'mistakes' ? initialTopic : 'all'
	);
	let dropdownOpen = $state(false);
	let currentIndex = $state(0);
	let selectedOption = $state<number | null>(null);
	let scrambleBank = $state<ScrambleToken[]>([]);
	let scramblePickedIds = $state<string[]>([]);
	let scrambleSubmitted = $state(false);
	let scrambleIsCorrect = $state(false);
	let score = $state(0);
	let finished = $state(false);
	let quizQuestions = $state<QuizQuestion[]>(prepareQuestions(initialTopic));
	let lastUrlTopic: string | null = initialTopic;

	const previousTopicLabel = $derived.by(() => {
		if (previousTopic === 'all') return 'Semua Topik';
		if (isBookTopic(previousTopic)) return `Semua ${getBook(previousTopic).label}`;
		const found = lessons.find((l) => l.id === previousTopic);
		return found ? `${getBook(found.bookId).label} · ${found.label}` : 'Latihan';
	});

	interface FilterOption {
		value: FilterTopic;
		label: string;
		subtitle?: string;
		count: number;
		isRemedial?: boolean;
		sectionHeader?: string;
	}

	const filters = $derived.by<FilterOption[]>(() => {
		const list: FilterOption[] = [
			{
				value: 'all',
				label: 'Semua Topik',
				subtitle: 'Gabungan seluruh jilid & pelajaran',
				count: exercises.length
			}
		];

		if (progress.mistakeIds.length > 0 || topicFilter === 'mistakes') {
			list.push({
				value: 'mistakes',
				label: 'Ulangi Kesalahan',
				subtitle: 'Soal-soal yang pernah dijawab kurang tepat',
				count: progress.mistakeIds.length,
				isRemedial: true
			});
		}

		for (const book of books) {
			const bookLessons = lessons.filter((l) => l.bookId === book.id);
			const bookCount = exercises.filter((q) => q.bookId === book.id).length;
			list.push({
				value: book.id,
				label: `Semua ${book.label}`,
				subtitle: `${book.title} (${bookLessons.length} pelajaran)`,
				count: bookCount,
				sectionHeader: `${book.label} · ${book.title}`
			});
			for (const l of bookLessons) {
				list.push({
					value: l.id,
					label: `${book.label} · ${l.label}`,
					subtitle: l.title,
					count: exercises.filter((q) => q.lessonId === l.id).length
				});
			}
		}

		return list;
	});

	// Initialize scramble bank if the first question is a scramble
	$effect(() => {
		const q = quizQuestions[currentIndex];
		if (q?.type === 'scramble') {
			scrambleBank = buildScrambleBank(q);
			scramblePickedIds = [];
			scrambleSubmitted = false;
			scrambleIsCorrect = false;
		}
	});

	const activeFilter = $derived(filters.find((f) => f.value === topicFilter) ?? filters[0]);
	const currentQuestion = $derived(quizQuestions[currentIndex]);
	const total = $derived(quizQuestions.length);
	const isScramble = $derived(currentQuestion?.type === 'scramble');
	const answered = $derived(isScramble ? scrambleSubmitted : selectedOption !== null);
	const isCurrentCorrect = $derived(
		isScramble
			? scrambleIsCorrect
			: selectedOption !== null && selectedOption === currentQuestion?.correctIndex
	);
	const accuracy = $derived(total ? Math.round((score / total) * 100) : 0);

	const pickedTokens = $derived(
		scramblePickedIds
			.map((id) => scrambleBank.find((t) => t.id === id))
			.filter((t): t is ScrambleToken => t !== undefined)
	);

	const playableArabic = $derived.by(() => {
		const q = currentQuestion;
		if (!q) return null;
		if (q.audioAr) return q.audioAr;
		if (q.arabicPrompt && !q.arabicPrompt.includes('___')) return q.arabicPrompt;
		return null;
	});

	function resetQuiz(newFilter: FilterTopic = topicFilter, syncUrl = true) {
		if (newFilter === 'mistakes' && topicFilter !== 'mistakes') {
			previousTopic = topicFilter;
		} else if (newFilter !== 'mistakes') {
			previousTopic = newFilter;
		}
		topicFilter = newFilter;
		dropdownOpen = false;
		currentIndex = 0;
		selectedOption = null;
		scramblePickedIds = [];
		scrambleSubmitted = false;
		scrambleIsCorrect = false;
		score = 0;
		finished = false;
		quizQuestions = prepareQuestions(newFilter);

		if (syncUrl && typeof window !== 'undefined') {
			const url = new URL(page.url.href);
			if (newFilter === 'all') {
				url.searchParams.delete('topic');
				url.searchParams.delete('lesson');
				url.searchParams.delete('materi');
			} else {
				url.searchParams.set('topic', newFilter);
			}
			if (url.search !== page.url.search) {
				lastUrlTopic = newFilter;
				goto(url, { replace: true, reset: false });
			}
		}
	}

	$effect(() => {
		const currentUrlTopic = getTopicFromUrl();
		if (lastUrlTopic !== null && lastUrlTopic !== currentUrlTopic) {
			lastUrlTopic = currentUrlTopic;
			resetQuiz(currentUrlTopic, false);
		} else {
			lastUrlTopic = currentUrlTopic;
		}
	});

	function chooseOption(idx: number) {
		if (selectedOption !== null || !currentQuestion) return;
		selectedOption = idx;
		const correct = idx === currentQuestion.correctIndex;
		if (correct) {
			score++;
		}
		progress.recordQuizAnswer(currentQuestion.id, correct);
		haptic(correct ? 'success' : 'error');
	}

	function toggleScrambleToken(tokenId: string) {
		if (scrambleSubmitted) return;
		if (scramblePickedIds.includes(tokenId)) {
			scramblePickedIds = scramblePickedIds.filter((id) => id !== tokenId);
		} else {
			scramblePickedIds = [...scramblePickedIds, tokenId];
		}
		haptic('light');
	}

	function clearScrambleSelection() {
		if (scrambleSubmitted) return;
		scramblePickedIds = [];
	}

	function checkScrambleAnswer() {
		if (scrambleSubmitted || !currentQuestion?.scrambleWords || pickedTokens.length === 0) return;
		const userSentence = pickedTokens.map((t) => t.word).join(' ');
		const targetSentence = currentQuestion.scrambleWords.join(' ');
		const correct = userSentence === targetSentence;
		scrambleIsCorrect = correct;
		scrambleSubmitted = true;
		if (correct) {
			score++;
		}
		progress.recordQuizAnswer(currentQuestion.id, correct);
		haptic(correct ? 'success' : 'error');
	}

	function nextQuestion() {
		if (currentIndex + 1 < total) {
			currentIndex++;
			selectedOption = null;
			scramblePickedIds = [];
			scrambleSubmitted = false;
			scrambleIsCorrect = false;
		} else {
			finished = true;
			haptic('complete');
		}
	}

	function typeBadgeLabel(q: QuizQuestion): string | null {
		if (q.type === 'scramble') return 'Susun Kata';
		if (q.type === 'harakat') return 'Tebak Harakat';
		return null;
	}

	function onkeydown(e: KeyboardEvent) {
		if (e.key === 'Escape' && dropdownOpen) {
			e.preventDefault();
			dropdownOpen = false;
			const trigger = document.getElementById('topic-dropdown-button');
			trigger?.focus();
		}
	}

	function handleTriggerKeydown(e: KeyboardEvent) {
		if (e.key === 'ArrowDown' && !dropdownOpen) {
			e.preventDefault();
			dropdownOpen = true;
			requestAnimationFrame(() => {
				const listbox = document.getElementById('topic-dropdown-listbox');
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
		else if (e.key === 'ArrowUp') nextIdx = currentIdx <= 0 ? options.length - 1 : currentIdx - 1;
		else if (e.key === 'Home') nextIdx = 0;
		else if (e.key === 'End') nextIdx = options.length - 1;

		options[nextIdx]?.focus();
	}
</script>

<svelte:window {onkeydown} />

<svelte:head>
	<title>Latihan Soal · Arabisa</title>
	<meta
		name="description"
		content="Uji pemahaman kaidah, susun kalimat, dan tebak harakat bahasa Arab dari 23 pelajaran Madinah Arabic Book Jilid 1 dan 2."
	/>
</svelte:head>

<main class="mx-auto flex min-h-dvh w-full max-w-xl flex-col px-4 pt-5 pb-28 sm:px-5 sm:pb-24">
	<header class="flex items-center gap-3">
		<a
			id="back-to-home"
			href={topicFilter !== 'all' && topicFilter !== 'mistakes' && !isBookTopic(topicFilter)
				? resolve('/lesson/[id]', { id: topicFilter })
				: resolve('/')}
			class="-ml-2 grid size-11 shrink-0 place-items-center rounded-xl text-ink-soft transition-colors hover:bg-paper-sunk hover:text-ink"
			aria-label={topicFilter !== 'all' && topicFilter !== 'mistakes' && !isBookTopic(topicFilter)
				? `Kembali ke ${activeFilter.label}`
				: 'Kembali ke beranda'}
		>
			<ArrowLeft size={22} />
		</a>
		<div class="min-w-0 flex-1">
			<h1 class="truncate text-lg leading-tight font-semibold text-ink">Latihan Soal</h1>
			<p class="text-xs text-ink-faint tabular-nums">
				{#if finished || total === 0}Selesai{:else}Soal {currentIndex + 1} dari {total}{/if}
			</p>
		</div>
		<SpeechSpeedToggle />
	</header>

	<!-- Mistake Review Banner (when user has pending mistakes and isn't already in mistakes mode) -->
	{#if progress.mistakeIds.length > 0 && topicFilter !== 'mistakes'}
		<div
			class="mt-3.5 flex items-center justify-between gap-3 rounded-xl bg-again-wash px-3.5 py-2.5 text-xs"
		>
			<span class="font-medium text-ink">
				Ada <strong class="font-semibold text-again tabular-nums"
					>{progress.mistakeIds.length} soal</strong
				>
				yang pernah kamu jawab kurang tepat.
			</span>
			<button
				type="button"
				onclick={() => resetQuiz('mistakes')}
				class="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-lg bg-again px-3.5 py-2 font-semibold text-paper transition-transform active:scale-[0.96]"
			>
				Latih ulang
			</button>
		</div>
	{/if}

	<!-- Topic Dropdown Selector -->
	<div class="relative mt-4">
		<button
			id="topic-dropdown-button"
			type="button"
			aria-haspopup="listbox"
			aria-expanded={dropdownOpen}
			aria-controls="topic-dropdown-listbox"
			onclick={() => (dropdownOpen = !dropdownOpen)}
			onkeydown={handleTriggerKeydown}
			class="flex w-full items-center justify-between gap-3 rounded-xl border border-line bg-paper-raised px-4 py-3 text-left shadow-card transition-colors hover:bg-paper-sunk/60 active:bg-paper-sunk"
		>
			<div class="min-w-0">
				<p class="text-[11px] font-semibold tracking-wide text-ink-faint uppercase">
					Pilih Materi Latihan
				</p>
				<p class="mt-0.5 truncate text-sm font-semibold text-ink">
					{activeFilter.label}{activeFilter.subtitle &&
					activeFilter.value !== 'all' &&
					activeFilter.value !== 'mistakes'
						? `: ${activeFilter.subtitle}`
						: ''}
				</p>
			</div>
			<div class="flex shrink-0 items-center gap-2">
				<span
					class={[
						'rounded-md px-2 py-0.5 text-xs font-medium tabular-nums',
						activeFilter.isRemedial
							? 'bg-again-wash font-semibold text-again'
							: 'bg-paper-sunk text-ink-soft'
					]}
				>
					{activeFilter.count} soal
				</span>
				<ChevronDown
					size={18}
					class={['text-ink-soft transition-transform duration-200', dropdownOpen && 'rotate-180']}
				/>
			</div>
		</button>

		{#if dropdownOpen}
			<button
				type="button"
				tabindex="-1"
				aria-label="Tutup menu"
				onclick={() => (dropdownOpen = false)}
				class="fixed inset-0 z-40 cursor-default"
			></button>

			<ul
				id="topic-dropdown-listbox"
				role="listbox"
				aria-label="Pilih topik latihan"
				onkeydown={handleListboxKeydown}
				class="absolute right-0 left-0 z-50 mt-1.5 max-h-[min(22rem,55dvh)] divide-y divide-line overflow-y-auto rounded-xl border border-line bg-paper-raised shadow-lift"
			>
				{#each filters as f (f.value)}
					{@const selected = topicFilter === f.value}
					{#if f.sectionHeader}
						<li
							role="presentation"
							class="sticky top-0 z-10 border-b border-line bg-paper-sunk px-4 py-2 text-[11px] font-bold tracking-wide text-ink-soft uppercase"
						>
							{f.sectionHeader}
						</li>
					{/if}
					<li>
						<button
							type="button"
							role="option"
							aria-selected={selected}
							onclick={() => resetQuiz(f.value)}
							class={[
								'flex min-h-[44px] w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors active:bg-paper-sunk',
								selected ? 'bg-accent-wash/60' : 'hover:bg-paper-sunk/60'
							]}
						>
							<div class="min-w-0">
								<p
									class={[
										'text-sm font-semibold',
										f.isRemedial ? 'text-again' : selected ? 'text-accent-ink' : 'text-ink'
									]}
								>
									{f.label}
								</p>
								{#if f.subtitle}
									<p class="truncate text-xs text-ink-faint">{f.subtitle}</p>
								{/if}
							</div>
							<div class="flex shrink-0 items-center gap-2">
								<span
									class={[
										'text-xs font-medium tabular-nums',
										f.isRemedial ? 'font-semibold text-again' : 'text-ink-faint'
									]}
								>
									{f.count} soal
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
	</div>

	<!-- Progress Bar -->
	{#if total > 0}
		<div
			class="mt-4 h-1.5 overflow-hidden rounded-full bg-paper-sunk"
			role="progressbar"
			aria-label="Progres latihan soal"
			aria-valuemin={0}
			aria-valuemax={total}
			aria-valuenow={finished ? total : currentIndex + (answered ? 1 : 0)}
		>
			<div
				class="h-full rounded-full bg-accent transition-[width] duration-500 ease-out-expo"
				style:width="{((finished ? total : currentIndex + (answered ? 1 : 0)) / total) * 100}%"
			></div>
		</div>
	{/if}

	{#if total === 0}
		<section class="flex flex-1 flex-col items-center justify-center py-8 text-center">
			<p lang="ar" dir="rtl" class="text-5xl font-bold text-good">أَحْسَنْتَ</p>
			<h2 class="mt-3 text-xl font-semibold text-ink">Tidak ada soal kesalahan!</h2>
			<p class="mt-1.5 text-sm text-ink-soft">
				Semua soal yang pernah salah sudah berhasil kamu perbaiki.
			</p>
			<button
				type="button"
				onclick={() => resetQuiz('all')}
				class="mt-6 flex h-12 items-center justify-center rounded-xl bg-ink px-6 text-sm font-semibold text-paper transition-transform active:scale-[0.98]"
			>
				Latihan semua topik
			</button>
		</section>
	{:else if finished}
		<section
			class="flex flex-1 flex-col items-center justify-center py-8 text-center"
			aria-live="polite"
		>
			<p lang="ar" dir="rtl" class="text-6xl font-bold text-accent-ink">مُمْتَازٌ</p>
			<h2 class="mt-3 text-3xl font-semibold tracking-tight text-ink">Latihan selesai!</h2>
			<p class="mt-2 text-ink-soft">
				Kamu menjawab benar <strong class="font-semibold text-ink tabular-nums"
					>{score} dari {total}</strong
				>
				soal (<strong class="font-semibold text-ink tabular-nums">{accuracy}%</strong>).
			</p>

			<div class="mt-8 flex w-full max-w-xs flex-col gap-3">
				{#if progress.mistakeIds.length > 0}
					<button
						type="button"
						onclick={() => resetQuiz('mistakes')}
						class="flex h-12 items-center justify-center gap-2 rounded-xl bg-again-wash font-semibold text-again ring-1 ring-again/30 transition-transform active:scale-[0.98]"
					>
						<RotateCcw size={18} /> Ulangi {progress.mistakeIds.length} soal yang salah
					</button>
				{/if}

				{#if topicFilter !== 'mistakes'}
					<button
						type="button"
						onclick={() => resetQuiz(topicFilter)}
						class="flex h-12 items-center justify-center gap-2 rounded-xl bg-ink font-semibold text-paper transition-transform active:scale-[0.98]"
					>
						<RotateCcw size={18} /> Coba lagi
					</button>
				{:else if previousTopic !== 'all'}
					<a
						href={resolve('/lesson/[id]', { id: previousTopic })}
						class="flex h-12 items-center justify-center rounded-xl bg-ink font-semibold text-paper transition-transform active:scale-[0.98]"
					>
						Kembali ke {previousTopicLabel}
					</a>
				{/if}

				{#if topicFilter !== 'all' && topicFilter !== 'mistakes'}
					<a
						href={resolve('/lesson/[id]', { id: topicFilter })}
						class="flex h-12 items-center justify-center rounded-xl border border-line bg-paper-raised font-semibold text-ink transition-colors hover:bg-paper-sunk"
					>
						Kembali ke {activeFilter.label}
					</a>
				{/if}
				<a
					href={resolve('/')}
					class={[
						'flex h-12 items-center justify-center rounded-xl font-semibold transition-colors',
						topicFilter === 'mistakes' &&
						previousTopic === 'all' &&
						progress.mistakeIds.length === 0
							? 'bg-ink text-paper hover:bg-ink/90'
							: 'text-ink-soft hover:bg-paper-sunk hover:text-ink'
					]}
				>
					Kembali ke beranda
				</a>
			</div>
		</section>
	{:else if currentQuestion}
		{@const badge = typeBadgeLabel(currentQuestion)}
		<section class="mt-5 flex flex-1 flex-col justify-between gap-6">
			<div>
				<!-- Question Prompt Card -->
				<div class="rounded-2xl bg-paper-raised p-5 shadow-card sm:p-6">
					<div class="flex flex-wrap items-center justify-between gap-2">
						<div class="flex flex-wrap items-center gap-1.5">
							<span
								class="inline-block rounded-md bg-accent-wash px-2.5 py-0.5 text-xs font-semibold text-accent-ink"
							>
								{currentQuestion.lessonLabel}
							</span>
							{#if badge}
								<span
									class="inline-block rounded-md bg-paper-sunk px-2.5 py-0.5 text-xs font-semibold text-ink-soft"
								>
									{badge}
								</span>
							{/if}
						</div>

						{#if playableArabic && (answered || (currentQuestion.arabicPrompt && !currentQuestion.arabicPrompt.includes('___')))}
							<SpeakerButton
								text={playableArabic}
								size="sm"
								label="Dengarkan kalimat bahasa Arab"
							/>
						{/if}
					</div>

					<p class="mt-3 text-base leading-snug font-semibold text-ink">
						{currentQuestion.prompt}
					</p>

					{#if currentQuestion.arabicPrompt}
						<div class="mt-4 rounded-xl bg-paper-sunk px-4 py-4 text-center">
							<p lang="ar" dir="rtl" class="text-3xl font-semibold text-ink">
								{currentQuestion.arabicPrompt}
							</p>
						</div>
					{/if}
				</div>

				<!-- Interactive Mode A: Susun Kata (Sentence Scramble) -->
				{#if isScramble}
					<div class="mt-4 space-y-3.5">
						<!-- Assembled Sentence Well (RTL) -->
						<div
							class={[
								'min-h-20 rounded-2xl border p-4 transition-colors',
								!answered && 'border-line bg-paper-sunk/75',
								answered && scrambleIsCorrect && 'border-good bg-good-wash/70 ring-1 ring-good',
								answered && !scrambleIsCorrect && 'border-again bg-again-wash/70 ring-1 ring-again'
							]}
						>
							<div class="mb-2 flex items-center justify-between text-xs text-ink-faint">
								<span>Susunan kalimatmu (dari kanan ke kiri):</span>
								{#if !answered && pickedTokens.length > 0}
									<button
										type="button"
										onclick={clearScrambleSelection}
										class="font-semibold text-accent-ink hover:underline"
									>
										Ulangi susunan
									</button>
								{/if}
							</div>

							{#if pickedTokens.length === 0}
								<p class="py-3 text-center text-xs text-ink-faint">
									Ketuk kata-kata bahasa Arab di bawah untuk menyusun kalimat
								</p>
							{:else}
								<div dir="rtl" class="flex flex-wrap items-center gap-2">
									{#each pickedTokens as token (token.id)}
										<button
											type="button"
											disabled={answered}
											onclick={() => toggleScrambleToken(token.id)}
											lang="ar"
											dir="rtl"
											class={[
												'rounded-xl px-3.5 py-2 text-2xl font-medium transition-all active:scale-[0.96]',
												!answered && 'bg-paper-raised text-ink shadow-card hover:bg-accent-wash',
												answered && scrambleIsCorrect && 'bg-paper-raised font-semibold text-good',
												answered && !scrambleIsCorrect && 'bg-paper-raised font-semibold text-again'
											]}
										>
											{token.word}
										</button>
									{/each}
								</div>
							{/if}
						</div>

						<!-- Word Bank -->
						{#if !answered}
							<div dir="rtl" class="flex flex-wrap items-center justify-center gap-2.5 pt-1">
								{#each scrambleBank as token (token.id)}
									{@const isUsed = scramblePickedIds.includes(token.id)}
									<button
										type="button"
										disabled={isUsed}
										onclick={() => toggleScrambleToken(token.id)}
										lang="ar"
										dir="rtl"
										class={[
											'min-h-13 rounded-xl px-4 py-2.5 text-2xl font-medium transition-all active:scale-[0.96]',
											isUsed
												? 'pointer-events-none bg-paper-sunk text-transparent opacity-40 select-none'
												: 'bg-paper-raised text-ink shadow-card hover:bg-paper-sunk/80'
										]}
									>
										{token.word}
									</button>
								{/each}
							</div>
						{:else if !scrambleIsCorrect && currentQuestion.scrambleWords}
							<div class="rounded-xl bg-good-wash px-4 py-3 text-center">
								<p class="text-xs font-semibold text-good">Susunan yang benar:</p>
								<p lang="ar" dir="rtl" class="mt-1 text-2xl font-semibold text-good">
									{currentQuestion.scrambleWords.join(' ')}
								</p>
							</div>
						{/if}
					</div>
				{:else}
					<!-- Interactive Mode B: Multiple-Choice & Tebak Harakat -->
					<div class="mt-4 space-y-2.5">
						{#each currentQuestion.options as opt, idx (opt.text)}
							{@const isSelected = selectedOption === idx}
							{@const isCorrect = idx === currentQuestion.correctIndex}
							<button
								type="button"
								disabled={answered}
								onclick={() => chooseOption(idx)}
								class={[
									'flex min-h-14 w-full items-center justify-between gap-3 rounded-xl px-4 py-3 text-left transition-all active:scale-[0.99]',
									!answered && 'bg-paper-raised text-ink shadow-card hover:bg-paper-sunk/70',
									answered && isCorrect && 'bg-good-wash font-semibold text-good ring-2 ring-good',
									answered &&
										isSelected &&
										!isCorrect &&
										'bg-again-wash font-semibold text-again ring-2 ring-again',
									answered &&
										!isSelected &&
										!isCorrect &&
										'bg-paper-raised/60 text-ink-faint opacity-70'
								]}
							>
								{#if opt.isArabic}
									<span lang="ar" dir="rtl" class="w-full text-right text-2xl font-medium">
										{opt.text}
									</span>
								{:else}
									<span class="text-sm font-medium">{opt.text}</span>
								{/if}

								{#if answered && isCorrect}
									<Check size={20} strokeWidth={2.5} class="shrink-0 text-good" />
								{:else if answered && isSelected && !isCorrect}
									<X size={20} strokeWidth={2.5} class="shrink-0 text-again" />
								{/if}
							</button>
						{/each}
					</div>
				{/if}

				{#if answered}
					<div class="mt-4 rounded-2xl bg-paper-sunk p-4 text-sm text-ink-soft">
						<div class="flex items-center justify-between gap-3">
							<p class="font-semibold text-ink">
								{isCurrentCorrect ? 'Benar!' : 'Kurang tepat.'}
							</p>
							{#if playableArabic}
								<SpeakerButton
									text={playableArabic}
									size="sm"
									label="Dengarkan pelafalan jawaban"
									class="bg-paper-raised"
								/>
							{/if}
						</div>
						<p class="mt-1 leading-relaxed">{currentQuestion.explanation}</p>
					</div>
				{/if}
			</div>

			{#if isScramble && !answered}
				<button
					type="button"
					disabled={pickedTokens.length === 0}
					onclick={checkScrambleAnswer}
					class="flex h-12 w-full items-center justify-center rounded-xl bg-ink font-semibold text-paper transition-all hover:bg-ink/90 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-40"
				>
					Periksa jawaban
				</button>
			{:else if answered}
				<button
					type="button"
					onclick={nextQuestion}
					class="flex h-12 w-full items-center justify-center rounded-xl bg-ink font-semibold text-paper transition-transform active:scale-[0.98]"
				>
					{currentIndex + 1 < total ? 'Soal berikutnya' : 'Lihat hasil'}
				</button>
			{/if}
		</section>
	{/if}
</main>
