<script lang="ts">
	import { resolve } from '$app/paths';
	import ArrowRight from '@lucide/svelte/icons/arrow-right';
	import BookMarked from '@lucide/svelte/icons/book-marked';
	import BookOpen from '@lucide/svelte/icons/book-open';
	import Check from '@lucide/svelte/icons/check';
	import ChevronRight from '@lucide/svelte/icons/chevron-right';
	import ClipboardCheck from '@lucide/svelte/icons/clipboard-check';
	import Flame from '@lucide/svelte/icons/flame';
	import Layers from '@lucide/svelte/icons/layers';
	import StarMark from '#lib/components/StarMark.svelte';
	import { getBook } from '#lib/data/books.ts';
	import { cheatsheets } from '#lib/data/cheatsheets.ts';
	import { decks } from '#lib/data/decks.ts';
	import { lessons } from '#lib/data/lessons.ts';
	import { progress } from '#lib/progress.svelte.ts';

	const completedCount = $derived(
		lessons.filter((lesson) => progress.isLessonDone(lesson.id)).length
	);

	const nextLesson = $derived(
		lessons.find((lesson) => !progress.isLessonDone(lesson.id)) ?? lessons[0]
	);

	const activeDeck = $derived(decks.find((d) => d.id === nextLesson.id));

	const allCompleted = $derived(completedCount === lessons.length);
	const vocabStats = $derived(progress.allDecksStats(decks));

	const upcomingLessons = $derived.by(() => {
		const uncompletedIndex = lessons.findIndex((l) => !progress.isLessonDone(l.id));
		if (uncompletedIndex === -1) {
			return lessons.slice(-3);
		}
		return lessons.slice(uncompletedIndex, uncompletedIndex + 3);
	});
</script>

<svelte:head>
	<title>Arabisa · Materi, Flashcard & Latihan Bahasa Arab</title>
	<meta
		name="description"
		content="Arabisa: Pelajari kaidah dasar, percakapan, kosakata, flashcard, dan latihan bahasa Arab secara offline."
	/>
</svelte:head>

<main
	class="mx-auto flex min-h-dvh w-full max-w-xl flex-col px-4 pt-5 pb-[calc(7rem+var(--safe-area-inset-bottom,env(safe-area-inset-bottom,0px)))] sm:px-5 sm:pb-[calc(6rem+var(--safe-area-inset-bottom,env(safe-area-inset-bottom,0px)))]"
>
	<!-- App Header -->
	<header class="flex items-center justify-between">
		<div class="flex items-center gap-2.5 text-ink">
			<StarMark class="text-accent" />
			<span class="text-lg font-semibold tracking-tight">Arabisa</span>
		</div>

		<div
			class={[
				'flex h-11 items-center gap-1.5 rounded-xl px-3 text-sm font-medium tabular-nums',
				progress.studiedToday ? 'bg-accent-wash text-accent-ink' : 'bg-paper-sunk text-ink-soft'
			]}
			role="status"
			aria-label="{progress.streak} hari belajar beruntun. {progress.studiedToday
				? 'Kamu sudah belajar hari ini'
				: 'Belajar hari ini untuk menjaga runtutan harimu'}"
			title={progress.studiedToday
				? 'Kamu sudah belajar hari ini'
				: 'Belajar hari ini untuk menjaga runtutan harimu'}
		>
			<Flame size={16} strokeWidth={2.25} aria-hidden="true" />
			{progress.streak}
			<span class="sr-only">hari beruntun</span>
		</div>
	</header>

	<!-- 1. Lanjutkan Belajar (Hero Study Desk) -->
	<section class="mt-5" aria-labelledby="cta-heading">
		<div class="rounded-2xl bg-paper-raised p-5 shadow-card sm:p-6">
			<div class="flex items-start justify-between gap-3">
				<span
					class="inline-flex items-center gap-1.5 rounded-md bg-accent-wash px-2.5 py-1 text-xs font-semibold text-accent-ink"
				>
					{allCompleted
						? 'Semua topik selesai'
						: completedCount === 0
							? 'Mulai belajar'
							: 'Lanjutkan belajar'}
				</span>
				<span class="text-xs font-semibold tracking-wide text-ink-faint uppercase">
					{getBook(nextLesson.bookId).label} · {nextLesson.label}
				</span>
			</div>

			<h1 id="cta-heading" class="mt-3.5 text-xl font-semibold tracking-tight text-ink sm:text-2xl">
				{nextLesson.title}
			</h1>

			<p class="mt-1.5 text-sm leading-relaxed text-ink">
				{nextLesson.summary}
			</p>

			<!-- Study Desk Quick Actions -->
			<div class="mt-4 flex flex-col gap-2.5">
				<a
					id="continue-learning-cta"
					href={resolve('/lesson/[id]', { id: nextLesson.id })}
					class="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-ink px-4 text-sm font-semibold text-paper transition-all hover:bg-ink/90 active:scale-[0.98]"
				>
					<BookOpen size={16} />
					<span>
						{allCompleted
							? `Ulangi ${nextLesson.label}`
							: completedCount === 0
								? `Mulai ${nextLesson.label}`
								: `Lanjutkan ${nextLesson.label}`}
					</span>
					<ArrowRight size={16} />
				</a>

				{#if activeDeck}
					<a
						id="study-desk-deck"
						href={resolve('/deck/[id]', { id: activeDeck.id })}
						class="flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-line bg-paper px-4 text-sm font-medium text-ink transition-all hover:bg-paper-sunk active:scale-[0.98]"
					>
						<Layers size={16} class="text-accent-ink" />
						<span>Kosakata</span>
					</a>
				{/if}

				<a
					id="study-desk-quiz"
					href="{resolve('/latihan')}?topic={nextLesson.id}"
					class="flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-line bg-paper px-4 text-sm font-medium text-ink transition-all hover:bg-paper-sunk active:scale-[0.98]"
				>
					<ClipboardCheck size={16} class="text-good" />
					<span>Latihan</span>
				</a>
			</div>
		</div>
	</section>

	<!-- 2. Ringkasan Progres Belajar -->
	<section class="mt-5" aria-labelledby="guide-heading">
		<div class="mb-2.5 flex items-center justify-between gap-4">
			<h2 id="guide-heading" class="text-xs font-semibold tracking-wide text-ink-soft uppercase">
				Ringkasan Progres Belajar
			</h2>
		</div>

		<div class="grid grid-cols-3 gap-2 sm:gap-2.5">
			<div class="rounded-2xl bg-paper-raised p-3 shadow-card sm:p-3.5">
				<p class="text-xl font-bold whitespace-nowrap text-ink tabular-nums sm:text-2xl">
					{completedCount}<span class="text-xs font-medium text-ink-faint sm:text-sm"
						>/{lessons.length}</span
					>
				</p>
				<p class="mt-1 text-xs font-medium text-ink-soft">Topik Selesai</p>
			</div>

			<div class="rounded-2xl bg-paper-raised p-3 shadow-card sm:p-3.5">
				<p class="text-xl font-bold whitespace-nowrap text-good tabular-nums sm:text-2xl">
					{vocabStats.mastered}<span class="text-xs font-medium text-ink-faint sm:text-sm"
						>/{vocabStats.total}</span
					>
				</p>
				<p class="mt-1 text-xs font-medium text-ink-soft">Kata Dikuasai</p>
			</div>

			<div class="rounded-2xl bg-paper-raised p-3 shadow-card sm:p-3.5">
				<p class="text-xl font-bold whitespace-nowrap text-accent-ink tabular-nums sm:text-2xl">
					{vocabStats.studied}
				</p>
				<p class="mt-1 text-xs font-medium text-ink-soft">Kata Dipelajari</p>
			</div>
		</div>
	</section>

	<!-- 3. Materi Pembelajaran (Materi Selanjutnya) -->
	<section class="mt-6" aria-labelledby="topics-heading">
		<div class="mb-1 flex items-center justify-between gap-4">
			<h2 id="topics-heading" class="text-xs font-semibold tracking-wide text-ink-soft uppercase">
				Materi Selanjutnya
			</h2>
			<a
				href={resolve('/materi')}
				class="-mr-2 inline-flex min-h-[44px] items-center gap-1 rounded-lg px-2 text-xs font-semibold text-accent-ink transition-colors hover:underline active:bg-paper-sunk"
			>
				<span>Lihat semua ({lessons.length})</span>
				<ArrowRight size={14} aria-hidden="true" />
			</a>
		</div>

		<ol class="space-y-3">
			{#each upcomingLessons as lesson (lesson.id)}
				{@const done = progress.isLessonDone(lesson.id)}
				{@const lessonDeck = decks.find((d) => d.id === lesson.id)}
				{@const deckStats = lessonDeck ? progress.deckStats(lessonDeck) : null}
				<li>
					<a
						id="topic-{lesson.id}"
						href={resolve('/lesson/[id]', { id: lesson.id })}
						class="group flex items-start gap-3.5 rounded-2xl bg-paper-raised p-4 shadow-card transition-all hover:bg-paper-sunk/60 active:scale-[0.99]"
					>
						<div
							class={[
								'relative mt-0.5 grid size-9 shrink-0 place-items-center rounded-lg text-sm font-semibold tabular-nums transition-colors',
								done ? 'bg-good-wash text-good' : 'bg-accent-wash text-accent-ink'
							]}
						>
							{lesson.number}
							{#if done}
								<span
									class="absolute -top-1 -right-1 grid size-4 place-items-center rounded-full bg-good text-paper ring-2 ring-paper-raised"
									aria-hidden="true"
								>
									<Check size={10} strokeWidth={3} />
								</span>
							{/if}
						</div>

						<div class="min-w-0 flex-1">
							<div>
								<p class="text-xs font-semibold tracking-wide text-ink-faint uppercase">
									{getBook(lesson.bookId).label} · {lesson.label}
								</p>
								<h3 class="mt-0.5 font-semibold text-ink">{lesson.title}</h3>
							</div>

							<p class="mt-1.5 text-sm leading-relaxed text-ink">
								{lesson.summary}
							</p>

							<div class="mt-3 flex flex-wrap items-center gap-2 text-xs text-ink-faint">
								<span
									class="inline-flex items-center gap-1.5 rounded-md bg-paper-sunk px-2.5 py-1 font-medium text-ink-soft"
								>
									<BookOpen size={13} />
									{lesson.grammarNotes.length} kaidah
								</span>
								{#if deckStats}
									<span
										class={[
											'inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-medium',
											deckStats.mastered > 0
												? 'bg-accent-wash text-accent-ink'
												: 'bg-paper-sunk text-ink-soft'
										]}
									>
										<Layers size={13} />
										{deckStats.mastered}/{deckStats.total} kata dihafal
									</span>
								{:else}
									<span
										class="inline-flex items-center gap-1.5 rounded-md bg-paper-sunk px-2.5 py-1 font-medium text-ink-soft"
									>
										<Layers size={13} />
										{lesson.vocabulary.length} kosakata
									</span>
								{/if}
								{#if done}
									<span
										class="inline-flex items-center gap-1 rounded-md bg-good-wash px-2.5 py-1 font-semibold text-good"
									>
										<Check size={12} strokeWidth={2.5} /> Selesai
									</span>
								{/if}
							</div>
						</div>

						<ChevronRight
							size={20}
							class="mt-2 shrink-0 text-ink-faint transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5"
						/>
					</a>
				</li>
			{/each}
		</ol>

		<div class="mt-4 flex flex-col gap-2.5">
			<a
				id="view-all-lessons"
				href={resolve('/materi')}
				class="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-paper-raised px-4 font-semibold text-ink shadow-card transition-colors hover:bg-paper-sunk/60 active:scale-[0.99]"
			>
				<span>Buka seluruh materi ({lessons.length} pelajaran)</span>
				<ArrowRight size={16} aria-hidden="true" />
			</a>

			<a
				id="open-kaidah-home"
				href={resolve('/kaidah')}
				class="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-ink-soft/60 bg-paper px-4 text-sm font-semibold text-ink transition-colors hover:bg-paper-sunk active:scale-[0.99]"
			>
				<BookMarked size={16} class="text-accent-ink" aria-hidden="true" />
				<span>Ringkasan kaidah ({cheatsheets.length} tabel rujukan)</span>
			</a>
		</div>
	</section>
</main>
