<script lang="ts">
	import { resolve } from '$app/paths';
	import ArrowLeft from '@lucide/svelte/icons/arrow-left';
	import Bookmark from '@lucide/svelte/icons/bookmark';
	import ChevronRight from '@lucide/svelte/icons/chevron-right';
	import BookTabs from '#lib/components/BookTabs.svelte';
	import DeckProgress from '#lib/components/DeckProgress.svelte';
	import { books, getBook, type BookId } from '#lib/data/books.ts';
	import { decks, getAllUniqueCards, type Deck } from '#lib/data/decks.ts';
	import { lessons } from '#lib/data/lessons.ts';
	import { progress, type FrontSide } from '#lib/progress.svelte.ts';

	const sides: { value: FrontSide; label: string }[] = [
		{ value: 'ar', label: 'Arab' },
		{ value: 'id', label: 'Indonesia' }
	];

	const lessonDecks = decks.filter((d) => d.group === 'lesson');
	const topicDecks = decks.filter((d) => d.group === 'topic');
	const allUniqueCards = getAllUniqueCards();

	// Smart default: open the book containing the user's next uncompleted lesson
	let selectedBook = $state<BookId>(
		(lessons.find((l) => !progress.isLessonDone(l.id)) ?? lessons[0]).bookId
	);
	const filteredLessonDecks = $derived(lessonDecks.filter((d) => d.bookId === selectedBook));
	const bookDeckCounts = Object.fromEntries(
		books.map((b) => [b.id, `${lessonDecks.filter((d) => d.bookId === b.id).length}`])
	) as Record<BookId, string>;

	const starredDeck = $derived.by<Deck>(() => {
		const starredSet = new Set(progress.starredWords);
		return {
			id: 'starred',
			group: 'topic',
			title: 'Kosakata Disimpan',
			titleAr: 'الْمُفْرَدَاتُ الْمَحْفُوظَةُ',
			description: 'Set flashcard khusus dari kata-kata sulit atau favorit yang kamu tandai',
			cards: allUniqueCards.filter((c) => starredSet.has(c.ar.trim()))
		};
	});

	const starredStats = $derived(progress.deckStats(starredDeck));
</script>

<svelte:head>
	<title>Kartu Hafalan · Arabisa</title>
	<meta
		name="description"
		content="Latih kosakata bahasa Arabmu dengan kartu hafalan. Bisa digunakan secara offline."
	/>
</svelte:head>

{#snippet deckList(items: Deck[])}
	<ul class="divide-y divide-line overflow-hidden rounded-2xl bg-paper-raised shadow-card">
		{#each items as deck (deck.id)}
			{@const stats = progress.deckStats(deck)}
			<li>
				<a
					id="deck-{deck.id}"
					href={resolve('/deck/[id]', { id: deck.id })}
					class="group flex items-center gap-4 px-5 py-4 transition-colors hover:bg-paper-sunk/60 focus-visible:bg-paper-sunk/60 focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset focus-visible:outline-none"
				>
					<div class="min-w-0 flex-1">
						<div class="flex items-baseline justify-between gap-3">
							<h3 class="font-semibold text-ink">{deck.title}</h3>
						</div>
						<p class="mt-0.5 text-sm text-ink line-clamp-2">{deck.description}</p>
						<div class="mt-3 flex items-center gap-3">
							<DeckProgress {...stats} />
							<span class="shrink-0 text-xs font-medium text-ink tabular-nums">
								{stats.mastered}/{stats.total}
							</span>
						</div>
					</div>
					<ChevronRight
						size={20}
						class="shrink-0 text-ink transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5"
					/>
				</a>
			</li>
		{/each}
	</ul>
{/snippet}

<main class="mx-auto flex min-h-dvh w-full max-w-xl flex-col px-4 pt-5 pb-28 sm:pb-24 sm:px-5">
	<header class="flex items-center gap-3">
		<a
			id="back-to-home"
			href={resolve('/')}
			class="-ml-2 grid size-11 place-items-center rounded-xl text-ink transition-colors hover:bg-paper-sunk hover:text-ink"
			aria-label="Kembali ke beranda"
		>
			<ArrowLeft size={22} />
		</a>
		<div class="min-w-0 flex-1">
			<h1 class="truncate text-lg leading-tight font-semibold text-ink">Kartu Hafalan</h1>
			<p class="text-xs text-ink">Latihan kosakata berdasarkan pelajaran & kategori</p>
		</div>
	</header>

	<div class="mt-5 flex items-center justify-between gap-4">
		<div class="flex flex-col gap-1 text-xs text-ink">
			<span class="flex items-center gap-1.5 whitespace-nowrap">
				<span class="size-2 rounded-full bg-good"></span> Dikuasai
			</span>
			<span class="flex items-center gap-1.5 whitespace-nowrap">
				<span class="size-2 rounded-full bg-accent"></span> Sedang dipelajari
			</span>
		</div>

		<div class="flex shrink-0 items-center gap-2 text-xs text-ink">
			<span id="front-label" class="whitespace-nowrap">Sisi depan</span>
			<div
				role="radiogroup"
				aria-labelledby="front-label"
				class="flex rounded-xl bg-paper-sunk p-1"
			>
				{#each sides as side (side.value)}
					<button
						id="front-{side.value}"
						type="button"
						role="radio"
						aria-checked={progress.front === side.value}
						onclick={() => (progress.front = side.value)}
						class={[
							'min-h-[44px] rounded-lg px-3.5 py-1.5 font-medium transition-all active:scale-[0.96]',
							progress.front === side.value
								? 'bg-paper-raised text-ink shadow-sm'
								: 'text-ink/70 hover:text-ink'
						]}
					>
						{side.label}
					</button>
				{/each}
			</div>
		</div>
	</div>

	<!-- Starred / Bookmarked Custom Flashcard Deck -->
	<section class="mt-5" aria-labelledby="starred-deck-heading">
		<h2
			id="starred-deck-heading"
			class="mb-2.5 text-xs font-semibold tracking-wide text-ink-soft uppercase"
		>
			Set Khusus
		</h2>
		<a
			id="deck-starred"
			href={resolve('/deck/[id]', { id: 'starred' })}
			class="group flex items-center gap-3.5 rounded-2xl bg-paper-raised p-4 shadow-card ring-1 ring-accent/30 transition-colors hover:bg-paper-sunk/60 active:scale-[0.99]"
		>
			<div class="grid size-11 shrink-0 place-items-center rounded-xl bg-accent-wash text-accent-ink">
				<Bookmark size={20} strokeWidth={2.25} fill={starredDeck.cards.length > 0 ? 'currentColor' : 'none'} />
			</div>

			<div class="min-w-0 flex-1">
				<div class="flex items-center justify-between gap-2">
					<h3 class="font-semibold text-ink">{starredDeck.title}</h3>
					<span
						class="rounded-md bg-accent-wash px-2 py-0.5 text-xs font-semibold text-accent-ink tabular-nums"
					>
						{starredDeck.cards.length} kata
					</span>
				</div>
				<p class="mt-0.5 text-xs text-ink-soft">
					{starredDeck.cards.length > 0
						? starredDeck.description
						: 'Tandai ikon simpan pada daftar kosakata atau kartu hafalan untuk membuat dek khusus di sini.'}
				</p>
				{#if starredDeck.cards.length > 0}
					<div class="mt-2.5 flex items-center gap-3">
						<DeckProgress {...starredStats} />
						<span class="shrink-0 text-xs font-medium text-ink tabular-nums">
							{starredStats.mastered}/{starredStats.total}
						</span>
					</div>
				{/if}
			</div>

			<ChevronRight
				size={20}
				class="shrink-0 text-ink-faint transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5"
			/>
		</a>
	</section>

	<section class="mt-6" aria-labelledby="lesson-decks-heading">
		<div class="mb-2.5 flex items-center justify-between gap-2">
			<h2
				id="lesson-decks-heading"
				class="text-xs font-semibold tracking-wide text-ink-soft uppercase"
			>
				Berdasarkan Pelajaran ({getBook(selectedBook).title})
			</h2>
		</div>
		<div class="mb-3">
			<BookTabs
				selected={selectedBook}
				onSelect={(id) => (selectedBook = id)}
				counts={bookDeckCounts}
				ariaLabel="Pilih jilid dek pelajaran"
			/>
		</div>
		{@render deckList(filteredLessonDecks)}
	</section>

	<section class="mt-7" aria-labelledby="topic-decks-heading">
		<h2
			id="topic-decks-heading"
			class="mb-2.5 text-xs font-semibold tracking-wide text-ink-soft uppercase"
		>
			Berdasarkan Kategori & Topik
		</h2>
		{@render deckList(topicDecks)}
	</section>
</main>
