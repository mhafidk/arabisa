<script lang="ts">
	import { resolve } from '$app/paths';
	import ArrowLeft from '@lucide/svelte/icons/arrow-left';
	import ChevronRight from '@lucide/svelte/icons/chevron-right';
	import DeckProgress from '#lib/components/DeckProgress.svelte';
	import { decks, type Deck } from '#lib/data/decks.ts';
	import { progress, type FrontSide } from '#lib/progress.svelte.ts';

	const sides: { value: FrontSide; label: string }[] = [
		{ value: 'ar', label: 'Arab' },
		{ value: 'id', label: 'Indonesia' }
	];

	const lessonDecks = decks.filter((d) => d.group === 'lesson');
	const topicDecks = decks.filter((d) => d.group === 'topic');
</script>

<svelte:head>
	<title>Kartu Hafalan · Arabisa</title>
	<meta
		name="description"
		content="Latih kosakata bahasa Arab Anda dengan kartu hafalan. Bisa digunakan secara offline."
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

<div class="mx-auto flex min-h-dvh w-full max-w-xl flex-col px-4 pt-5 pb-28 sm:pb-24 sm:px-5">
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
				class="flex rounded-lg bg-paper-sunk p-0.5"
			>
				{#each sides as side (side.value)}
					<button
						id="front-{side.value}"
						type="button"
						role="radio"
						aria-checked={progress.front === side.value}
						onclick={() => (progress.front = side.value)}
						class={[
							'min-h-[36px] rounded-md px-3 py-1.5 font-medium transition-all active:scale-[0.96]',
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

	<section class="mt-5" aria-labelledby="lesson-decks-heading">
		<h2
			id="lesson-decks-heading"
			class="mb-2.5 text-xs font-semibold tracking-wide text-ink-soft uppercase"
		>
			Berdasarkan Pelajaran (Madina Arabic Reader)
		</h2>
		{@render deckList(lessonDecks)}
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
</div>
