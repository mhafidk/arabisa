<script lang="ts">
	import { resolve } from '$app/paths';
	import ArrowLeft from '@lucide/svelte/icons/arrow-left';
	import ArrowRight from '@lucide/svelte/icons/arrow-right';
	import BookOpen from '@lucide/svelte/icons/book-open';
	import Check from '@lucide/svelte/icons/check';
	import ClipboardCheck from '@lucide/svelte/icons/clipboard-check';
	import Layers from '@lucide/svelte/icons/layers';
	import MessageSquareText from '@lucide/svelte/icons/message-square-text';
	import BookmarkButton from '#lib/components/BookmarkButton.svelte';
	import SpeakerButton from '#lib/components/SpeakerButton.svelte';
	import SpeechSpeedToggle from '#lib/components/SpeechSpeedToggle.svelte';
	import { ltr } from '#lib/bidi.ts';
	import { getBook } from '#lib/data/books.ts';
	import { PLURAL_MAP } from '#lib/data/decks.ts';
	import type { VocabCategory } from '#lib/data/lessons.ts';
	import { haptic } from '#lib/haptics.ts';
	import { progress } from '#lib/progress.svelte.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const lesson = $derived(data.lesson);
	const book = $derived(getBook(lesson.bookId));
	const prevLesson = $derived(data.prevLesson);
	const nextLesson = $derived(data.nextLesson);
	const isDone = $derived(progress.isLessonDone(lesson.id));

	let selectedCategory = $state<'Semua' | VocabCategory>('Semua');
	let showTransliteration = $state(true);

	const categories = $derived<('Semua' | VocabCategory)[]>([
		'Semua',
		...Array.from(new Set(lesson.vocabulary.map((v) => v.category)))
	]);

	const filteredVocab = $derived(
		selectedCategory === 'Semua'
			? lesson.vocabulary
			: lesson.vocabulary.filter((v) => v.category === selectedCategory)
	);

	$effect(() => {
		// Reset category filter when switching between lessons
		lesson.id;
		selectedCategory = 'Semua';
	});
</script>

<svelte:head>
	<title>{book.label} · {lesson.label}: {lesson.title} · Arabisa</title>
	<meta name="description" content={lesson.summary} />
</svelte:head>

<main class="mx-auto flex min-h-dvh w-full max-w-xl flex-col px-4 pt-5 pb-28 sm:px-5 sm:pb-24">
	<!-- Top Navigation Header -->
	<header class="flex items-center gap-3">
		<a
			id="back-to-home"
			href={resolve('/materi')}
			class="-ml-2 grid size-11 shrink-0 place-items-center rounded-xl text-ink-soft transition-colors hover:bg-paper-sunk hover:text-ink"
			aria-label="Kembali ke daftar materi"
		>
			<ArrowLeft size={22} />
		</a>
		<div class="min-w-0 flex-1">
			<p class="text-xs font-semibold tracking-wide text-ink uppercase">
				{book.label} · {lesson.label}
			</p>
			<h1 class="line-clamp-2 text-base leading-snug font-semibold text-ink sm:text-lg">
				{ltr(lesson.title)}
			</h1>
		</div>
		<SpeechSpeedToggle />
	</header>

	<!-- Core Concept Hero Card -->
	<section class="mt-5 rounded-2xl bg-paper-raised p-5 shadow-card sm:p-6">
		<div class="border-b border-line pb-5">
			<div class="flex items-center justify-between gap-3">
				<h2 class="text-xl font-semibold text-ink">{ltr(lesson.coreConcept.heading)}</h2>
				<SpeakerButton
					text={lesson.coreConcept.highlightAr}
					size="sm"
					label="Dengarkan konsep utama"
				/>
			</div>

			<div class="mt-4 w-full rounded-xl bg-paper-sunk px-4 py-3.5 text-center">
				<p lang="ar" dir="rtl" class="text-4xl font-medium text-ink">
					{lesson.coreConcept.highlightAr}
				</p>
				<p class="mt-1 text-xs text-ink">
					<span class="text-latin italic">{lesson.coreConcept.highlightTr}</span>: {lesson
						.coreConcept.highlightId}
				</p>
			</div>
		</div>
		<p class="mt-4 leading-relaxed text-ink">
			{ltr(lesson.coreConcept.description)}
		</p>
	</section>

	<!-- Section 1: Grammar Notes -->
	<section class="mt-8 sm:mt-10" aria-labelledby="grammar-heading">
		<div class="mb-3.5 flex items-center gap-2">
			<BookOpen size={18} class="text-accent-ink" />
			<h2
				id="grammar-heading"
				class="text-sm font-semibold tracking-wide text-ink uppercase sm:text-base"
			>
				Kaidah & Catatan Tata Bahasa
			</h2>
		</div>

		<div class="space-y-3.5">
			{#each lesson.grammarNotes as note (note.title)}
				<div class="rounded-2xl bg-paper-raised p-5 shadow-card">
					<h3 class="font-semibold text-ink">{ltr(note.title)}</h3>
					<p class="mt-1.5 text-sm leading-relaxed text-ink">{ltr(note.body)}</p>

					{#if note.points?.length}
						{@const ordered = note.listType === 'ordered'}
						<svelte:element
							this={ordered ? 'ol' : 'ul'}
							class="mt-3 space-y-2.5 text-sm leading-relaxed text-ink"
						>
							{#each note.points as pt, i (i)}
								<li class="flex gap-2.5">
									{#if ordered}
										<span
											aria-hidden="true"
											class="mt-0.5 grid size-5 shrink-0 place-items-center rounded-md bg-accent-wash text-xs font-semibold text-accent-ink tabular-nums"
										>
											{i + 1}
										</span>
									{:else}
										<span
											aria-hidden="true"
											class="mt-2 size-1.5 shrink-0 rounded-full bg-accent-ink"
										></span>
									{/if}
									<p class="min-w-0 flex-1">
										{#if pt.label}<strong class="font-semibold">{ltr(pt.label)}</strong>:
										{/if}{ltr(pt.text)}
									</p>
								</li>
							{/each}
						</svelte:element>
					{/if}

					{#if note.examples?.length}
						<div class="mt-3.5 divide-y divide-line/60 rounded-xl bg-paper-sunk/75 px-3.5 py-1">
							{#each note.examples as ex (ex.ar)}
								<div class="flex items-center justify-between gap-3 py-3.5">
									<div class="min-w-0 flex-1 text-center">
										<p lang="ar" dir="rtl" class="text-2xl font-medium text-ink">
											{ex.ar}
										</p>
										<div class="mt-1 flex flex-col items-center gap-0.5">
											<p class="text-sm text-ink">{ex.id}</p>
											{#if ex.tr}
												<p class="text-xs text-latin italic">{ex.tr}</p>
											{/if}
										</div>
									</div>
									<SpeakerButton
										text={ex.ar}
										size="sm"
										label="Dengarkan contoh"
										class="bg-paper-raised/90"
									/>
								</div>
							{/each}
						</div>
					{/if}
				</div>
			{/each}
		</div>
	</section>

	<!-- Section 2: Example Sentences & Dialogues -->
	<section class="mt-8 sm:mt-10" aria-labelledby="examples-heading">
		<div class="mb-3.5 flex flex-wrap items-center justify-between gap-2">
			<div class="flex items-center gap-2">
				<MessageSquareText size={18} class="text-accent-ink" />
				<h2
					id="examples-heading"
					class="text-sm font-semibold tracking-wide text-ink uppercase sm:text-base"
				>
					Contoh Kalimat & Percakapan
				</h2>
			</div>

			<button
				type="button"
				onclick={() => (showTransliteration = !showTransliteration)}
				aria-pressed={showTransliteration}
				class={[
					'min-h-[44px] rounded-xl px-3.5 py-2 text-xs font-medium transition-colors active:scale-[0.97]',
					showTransliteration
						? 'bg-accent-wash text-accent-ink'
						: 'bg-paper-sunk text-ink-faint hover:text-ink-soft'
				]}
			>
				{showTransliteration ? 'Sembunyikan cara baca' : 'Tampilkan cara baca'}
			</button>
		</div>

		<div class="space-y-4">
			{#each lesson.exampleGroups as group (group.title)}
				<div class="overflow-hidden rounded-2xl bg-paper-raised shadow-card">
					<div
						class="flex items-baseline justify-between border-b border-line bg-paper-sunk/40 px-5 py-3"
					>
						<h3 class="text-sm font-semibold text-ink">{ltr(group.title)}</h3>
						{#if group.subtitleAr}
							<span lang="ar" dir="rtl" class="text-lg font-medium text-ink">
								{group.subtitleAr}
							</span>
						{/if}
					</div>

					<ul class="divide-y divide-line">
						{#each group.items as item, idx (idx)}
							<li class="flex items-center justify-between gap-3 px-4 py-4 sm:px-5">
								<div class="min-w-0 flex-1 text-center">
									<p lang="ar" dir="rtl" class="text-2xl font-medium text-ink sm:text-3xl">
										{item.ar}
									</p>

									<div class="mt-2 flex flex-col items-center">
										<div class="flex items-center justify-center gap-2">
											{#if item.speaker === 'Q'}
												<span
													class="rounded-md bg-accent-wash px-1.5 py-0.5 text-[11px] font-semibold text-accent-ink"
												>
													Tanya
												</span>
											{:else if item.speaker === 'A'}
												<span
													class="rounded-md bg-good-wash px-1.5 py-0.5 text-[11px] font-semibold text-good"
												>
													Jawab
												</span>
											{/if}
											<p class="text-sm font-medium text-ink">{item.id}</p>
										</div>
										{#if showTransliteration}
											<p class="mt-1 text-xs text-latin italic">{item.tr}</p>
										{/if}
									</div>
								</div>

								<SpeakerButton text={item.ar} size="sm" label="Dengarkan kalimat" />
							</li>
						{/each}
					</ul>
				</div>
			{/each}
		</div>
	</section>

	<!-- Section 3: Vocabulary List -->
	<section class="mt-8 sm:mt-10" aria-labelledby="vocab-heading">
		<div class="mb-3 flex flex-wrap items-end justify-between gap-3">
			<div>
				<h2
					id="vocab-heading"
					class="text-sm font-semibold tracking-wide text-ink uppercase sm:text-base"
				>
					Daftar Kosakata
				</h2>
				{#if lesson.vocabNote}
					<p class="mt-0.5 text-xs text-ink-faint">{lesson.vocabNote}</p>
				{/if}
			</div>

			{#if categories.length > 2}
				<div class="flex flex-wrap gap-2" role="group" aria-label="Filter kategori kosakata">
					{#each categories as cat (cat)}
						<button
							type="button"
							aria-pressed={selectedCategory === cat}
							onclick={() => (selectedCategory = cat)}
							class={[
								'min-h-[44px] rounded-xl px-3.5 py-2 text-xs font-medium transition-colors active:scale-[0.97]',
								selectedCategory === cat
									? 'bg-ink text-paper'
									: 'bg-paper-sunk text-ink-soft hover:text-ink'
							]}
						>
							{cat}
						</button>
					{/each}
				</div>
			{/if}
		</div>

		<ul class="grid grid-cols-1 gap-2.5">
			{#each filteredVocab as item (item.ar)}
				{@const plural = PLURAL_MAP[item.ar.trim()]}
				<li
					class="flex flex-col justify-between rounded-2xl bg-paper-raised px-4 py-3.5 shadow-card"
				>
					<div>
						<!-- Top bar: Category badge + Action buttons -->
						<div class="flex items-center justify-between gap-2">
							<span
								class="inline-block rounded-md bg-paper-sunk px-2 py-0.5 text-[10px] font-semibold text-ink-faint"
							>
								{item.category}
							</span>
							<div class="flex shrink-0 items-center gap-1.5">
								<SpeakerButton text={item.ar} size="sm" label="Dengarkan {item.id}" />
								<BookmarkButton ar={item.ar} wordLabel={item.id} size="sm" />
							</div>
						</div>

						<!-- Main word row: Indonesian meaning (Left) + Arabic word (Right) -->
						<div class="mt-1.5 flex h-20 items-center justify-between gap-3">
							<div class="min-w-0 flex-1">
								<p class="leading-snug font-semibold text-ink">{item.id}</p>
								<p class="mt-0.5 text-xs text-latin italic">{item.tr}</p>
							</div>
							<span lang="ar" dir="rtl" class="shrink-0 text-3xl font-medium text-ink">
								{item.ar}
							</span>
						</div>
					</div>

					<!-- Optional Plural (Jamak) footer strip -->
					{#if plural}
						<div
							class="mt-2.5 flex items-center justify-between gap-2 rounded-xl bg-paper-sunk/75 px-3 py-1.5"
						>
							<div class="flex min-w-0 items-center gap-1.5">
								<span class="text-[10px] font-semibold tracking-wide text-ink-faint uppercase">
									Jamak
								</span>
								<span class="truncate text-xs text-latin italic">{plural.tr}</span>
							</div>
							<div class="flex shrink-0 items-center gap-2">
								<span lang="ar" dir="rtl" class="text-lg font-medium text-ink">
									{plural.ar}
								</span>
								<SpeakerButton
									text={plural.ar}
									size="xs"
									label="Dengarkan bentuk jamak {plural.ar}"
									class="bg-paper-raised"
								/>
							</div>
						</div>
					{/if}
				</li>
			{/each}
		</ul>
	</section>

	<!-- Mark Complete & Next/Prev Topic Navigation -->
	<footer class="mt-10 space-y-4 border-t border-line pt-6">
		<div class="grid grid-cols-2 gap-2.5">
			<a
				href={resolve('/deck/[id]', { id: lesson.id })}
				class="flex items-center gap-2.5 rounded-2xl bg-paper-raised p-3.5 shadow-card transition-colors hover:bg-paper-sunk/60 active:scale-[0.98]"
			>
				<div
					class="grid size-9 shrink-0 place-items-center rounded-xl bg-accent-wash text-accent-ink"
				>
					<Layers size={18} />
				</div>
				<div class="min-w-0">
					<p class="truncate text-xs font-semibold text-ink">Flashcard</p>
					<p class="truncate text-[11px] text-ink-faint">Hafalkan kosakata</p>
				</div>
			</a>

			<a
				href="{resolve('/latihan')}?topic={lesson.id}"
				class="flex items-center gap-2.5 rounded-2xl bg-paper-raised p-3.5 shadow-card transition-colors hover:bg-paper-sunk/60 active:scale-[0.98]"
			>
				<div class="grid size-9 shrink-0 place-items-center rounded-xl bg-good-wash text-good">
					<ClipboardCheck size={18} />
				</div>
				<div class="min-w-0">
					<p class="truncate text-xs font-semibold text-ink">Latihan Soal</p>
					<p class="truncate text-[11px] text-ink-faint">Uji pemahaman</p>
				</div>
			</a>
		</div>

		<button
			id="toggle-lesson-complete"
			type="button"
			onclick={() => {
				const markingDone = !isDone;
				progress.toggleLesson(lesson.id);
				haptic(markingDone ? 'success' : 'light');
			}}
			class={[
				'flex h-12 w-full items-center justify-center gap-2 rounded-xl font-semibold transition-all active:scale-[0.98]',
				isDone
					? 'bg-good-wash font-semibold text-good ring-1 ring-good/40'
					: 'bg-ink text-paper hover:bg-ink/90'
			]}
		>
			<Check size={18} strokeWidth={2.5} />
			{isDone ? 'Selesai dipelajari' : 'Tandai materi selesai'}
		</button>

		<div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
			{#if prevLesson}
				{@const prevCrossesBook = prevLesson.bookId !== lesson.bookId}
				<a
					href={resolve('/lesson/[id]', { id: prevLesson.id })}
					class="flex items-center gap-3 rounded-2xl bg-paper-raised px-4 py-3.5 text-left shadow-card transition-colors hover:bg-paper-sunk/60"
				>
					<ArrowLeft size={18} class="shrink-0 text-ink-faint" />
					<div class="min-w-0">
						<p class="text-xs text-ink-faint">
							{prevCrossesBook
								? `Kembali ke ${getBook(prevLesson.bookId).label}`
								: 'Materi sebelumnya'}
						</p>
						<p class="truncate text-sm font-semibold text-ink">
							{prevLesson.label}: {ltr(prevLesson.title)}
						</p>
					</div>
				</a>
			{:else}
				<div></div>
			{/if}

			{#if nextLesson}
				{@const nextCrossesBook = nextLesson.bookId !== lesson.bookId}
				<a
					href={resolve('/lesson/[id]', { id: nextLesson.id })}
					class="flex items-center justify-between gap-3 rounded-2xl bg-paper-raised px-4 py-3.5 text-right shadow-card transition-colors hover:bg-paper-sunk/60"
				>
					<div class="min-w-0 flex-1">
						<p class="text-xs text-ink-faint">
							{nextCrossesBook
								? `Lanjut ke ${getBook(nextLesson.bookId).label}`
								: 'Materi selanjutnya'}
						</p>
						<p class="truncate text-sm font-semibold text-ink">
							{nextLesson.label}: {ltr(nextLesson.title)}
						</p>
					</div>
					<ArrowRight size={18} class="shrink-0 text-ink-faint" />
				</a>
			{/if}
		</div>
	</footer>
</main>
