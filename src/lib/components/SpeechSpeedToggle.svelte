<script lang="ts">
	import Gauge from '@lucide/svelte/icons/gauge';
	import { progress, type SpeechSpeed } from '#lib/progress.svelte.ts';

	const speeds: { value: SpeechSpeed; label: string; title: string }[] = [
		{ value: 0.8, label: '0.8x', title: 'Pelafalan lambat untuk pemula (0.8x)' },
		{ value: 1.0, label: '1.0x', title: 'Pelafalan kecepatan normal (1.0x)' }
	];
</script>

<div class="inline-flex items-center gap-1.5 text-xs text-ink-soft">
	<Gauge size={14} class="shrink-0 text-accent-ink" aria-hidden="true" />
	<span id="speech-speed-label" class="sr-only">Kecepatan pelafalan audio</span>
	<div
		role="radiogroup"
		aria-labelledby="speech-speed-label"
		class="inline-flex rounded-xl bg-paper-sunk p-1 tabular-nums"
	>
		{#each speeds as s (s.value)}
			{@const active = progress.speechSpeed === s.value}
			<button
				type="button"
				role="radio"
				aria-checked={active}
				title={s.title}
				onclick={() => (progress.speechSpeed = s.value)}
				class={[
					'min-h-[36px] min-w-[44px] rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all active:scale-[0.95]',
					active
						? 'bg-paper-raised text-accent-ink shadow-sm'
						: 'text-ink-soft hover:text-ink'
				]}
			>
				{s.label}
			</button>
		{/each}
	</div>
</div>
