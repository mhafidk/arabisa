<script lang="ts">
	import BookmarkButton from '#lib/components/BookmarkButton.svelte';
	import SpeakerButton from '#lib/components/SpeakerButton.svelte';
	import type { Card } from '#lib/data/decks.ts';
	import type { FrontSide } from '#lib/progress.svelte.ts';

	let {
		card,
		front,
		flipped,
		isNew = false,
		onflip
	}: {
		card: Card;
		front: FrontSide;
		flipped: boolean;
		isNew?: boolean;
		onflip: () => void;
	} = $props();
</script>

{#snippet arabic(size: 'lg' | 'md')}
	<p
		lang="ar"
		dir="rtl"
		class={[
			'font-bold text-ink',
			size === 'lg' ? 'text-5xl sm:text-6xl md:text-7xl' : 'text-3xl sm:text-4xl text-ink-soft'
		]}
	>
		{card.ar}
	</p>
{/snippet}

{#snippet flipTrigger(label: string)}
	<button
		type="button"
		aria-label={label}
		aria-pressed={flipped}
		onclick={onflip}
		class="absolute inset-0 z-0 cursor-pointer rounded-3xl focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
	></button>
{/snippet}

<div
	id="flashcard"
	class="card-scene group flex h-full w-full max-h-[min(26rem,58dvh)] flex-col items-center justify-center text-center"
>
	<div class="card-inner relative h-full w-full min-h-[11rem] sm:min-h-[13rem]" class:flipped>
		<!-- Front -->
		<div
			class="card-face face-front absolute inset-0 flex flex-col items-center justify-center rounded-3xl bg-paper-raised p-6 sm:p-8 shadow-card"
			aria-hidden={flipped}
			inert={flipped}
		>
			{@render flipTrigger('Tampilkan jawaban')}

			<div class="absolute top-3.5 left-3.5 z-10 flex items-center gap-2 sm:top-4 sm:left-4">
				<BookmarkButton ar={card.ar} wordLabel={card.en} size="md" />
				{#if isNew}
					<span
						class="pointer-events-none rounded-md bg-accent-wash px-2.5 py-0.5 text-xs font-semibold text-accent-ink"
					>
						Baru
					</span>
				{/if}
			</div>

			{#if front === 'ar'}
				<div class="absolute top-3.5 right-3.5 z-10 sm:top-4 sm:right-4">
					<SpeakerButton text={card.ar} size="md" label="Dengarkan pelafalan kartu" />
				</div>
				<div class="pointer-events-none relative z-10">
					{@render arabic('lg')}
				</div>
			{:else}
				<p class="pointer-events-none relative z-10 text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-ink">
					{card.en}
				</p>
			{/if}

			<span
				class="pointer-events-none absolute bottom-4 z-10 sm:bottom-6 text-xs sm:text-sm text-ink-faint transition-colors group-hover:text-ink-soft"
			>
				Ketuk untuk membuka
			</span>
		</div>

		<!-- Back -->
		<div
			class="card-face face-back absolute inset-0 flex flex-col rounded-3xl bg-paper-raised shadow-card"
			aria-hidden={!flipped}
			inert={!flipped}
			aria-live="polite"
		>
			{@render flipTrigger('Sembunyikan jawaban')}

			<div class="absolute top-3.5 left-3.5 z-10 sm:top-4 sm:left-4">
				<BookmarkButton ar={card.ar} wordLabel={card.en} size="md" />
			</div>

			<div class="absolute top-3.5 right-3.5 z-10 sm:top-4 sm:right-4">
				<SpeakerButton text={card.ar} size="md" label="Dengarkan pelafalan kartu" />
			</div>

			<div
				class="pointer-events-none relative z-10 flex min-h-0 flex-1 flex-col items-center justify-center gap-1.5 overflow-y-auto px-5 pt-14 pb-5 sm:gap-2 sm:p-8 sm:pt-16"
			>
				{#if front === 'ar'}
					<p class="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-ink">
						{card.en}
					</p>
					<p class="text-sm sm:text-base text-latin italic">{card.tr}</p>
					<div class="mt-1.5 sm:mt-3 w-12 border-t border-line"></div>
					<div class="mt-1 sm:mt-2">{@render arabic('md')}</div>
				{:else}
					<div>{@render arabic('lg')}</div>
					<p class="mt-1 text-sm sm:text-base text-latin italic">{card.tr}</p>
					<div class="mt-1.5 sm:mt-3 w-12 border-t border-line"></div>
					<p class="mt-1 sm:mt-1.5 text-lg sm:text-xl text-ink">{card.en}</p>
				{/if}

				{#if card.pluralAr}
					<div
						class="pointer-events-auto mt-1.5 inline-flex items-center gap-2 rounded-xl bg-paper-sunk px-3 py-1 sm:mt-2 sm:py-1.5"
					>
						<span class="text-[11px] font-semibold text-ink-faint uppercase">Jamak:</span>
						<span lang="ar" dir="rtl" class="text-xl font-semibold text-ink">{card.pluralAr}</span>
						{#if card.pluralTr}
							<span class="text-xs text-latin italic">({card.pluralTr})</span>
						{/if}
						<SpeakerButton
							text={card.pluralAr}
							size="xs"
							label="Dengarkan bentuk jamak {card.pluralAr}"
							class="bg-paper-raised"
						/>
					</div>
				{/if}
			</div>
		</div>
	</div>
</div>

<style>
	/* Avoid transform/opacity animations on buttons inside 3D-rotated faces so
	   Chromium/WebView doesn't re-rasterize the card text on click. */
	.card-face :global(button:active) {
		scale: 1 !important;
		transform: none !important;
	}
	.card-face :global(svg) {
		animation: none !important;
	}

	/* Default (incl. reduced motion): faces cross-fade in place. */
	.card-face {
		transition: opacity 220ms ease-out;
	}
	.face-back {
		opacity: 0;
	}
	.flipped .face-front {
		opacity: 0;
	}
	.flipped .face-back {
		opacity: 1;
	}

	/* Full motion: a real 3D flip. */
	@media (prefers-reduced-motion: no-preference) {
		.card-scene {
			perspective: 1400px;
		}
		.card-inner {
			transform-style: preserve-3d;
			transition: transform 650ms var(--ease-out-expo);
		}
		.card-inner.flipped {
			transform: rotateY(180deg);
		}
		.card-face {
			-webkit-backface-visibility: hidden;
			backface-visibility: hidden;
			opacity: 1 !important;
		}
		.face-front {
			transform: rotateY(0deg) translateZ(1px);
			visibility: visible;
			transition:
				visibility 0s linear 0s,
				box-shadow 300ms ease-out;
		}
		.face-back {
			transform: rotateY(180deg) translateZ(1px);
			visibility: hidden;
			transition:
				visibility 0s linear 200ms,
				box-shadow 300ms ease-out;
		}
		.flipped .face-front {
			visibility: hidden;
			transition:
				visibility 0s linear 200ms,
				box-shadow 300ms ease-out;
		}
		.flipped .face-back {
			visibility: visible;
			transition:
				visibility 0s linear 0s,
				box-shadow 300ms ease-out;
		}
		.card-scene:hover .card-face {
			box-shadow: var(--shadow-lift);
		}
	}
</style>
