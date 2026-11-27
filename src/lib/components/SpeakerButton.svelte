<script lang="ts">
	import Volume2 from '@lucide/svelte/icons/volume-2';
	import { tts } from '#lib/tts.svelte.ts';

	let {
		text,
		label = 'Dengarkan pelafalan bahasa Arab',
		size = 'md',
		class: className = ''
	}: {
		text: string;
		label?: string;
		size?: 'xs' | 'sm' | 'md' | 'lg';
		class?: string;
	} = $props();

	const active = $derived(tts.isSpeaking(text));

	const sizeClasses = {
		xs: 'size-9 rounded-lg',
		sm: 'size-10 rounded-xl',
		md: 'size-11 rounded-xl',
		lg: 'size-11 rounded-xl'
	};

	const iconSizes = {
		xs: 15,
		sm: 16,
		md: 18,
		lg: 20
	};

	function handleClick(e: MouseEvent) {
		e.stopPropagation();
		e.preventDefault();
		tts.speak(text);
	}
</script>

<button
	type="button"
	onclick={handleClick}
	aria-label={active ? `Hentikan pelafalan: ${text}` : `${label}: ${text}`}
	aria-pressed={active}
	title={active ? 'Hentikan audio' : 'Dengarkan pelafalan'}
	class={[
		'grid shrink-0 place-items-center transition-colors active:scale-[0.94]',
		sizeClasses[size],
		active
			? 'bg-accent-wash text-accent-ink ring-1 ring-accent/40'
			: 'bg-paper-sunk text-ink-soft hover:bg-accent-wash/70 hover:text-accent-ink',
		className
	]}
>
	<Volume2
		size={iconSizes[size]}
		strokeWidth={active ? 2.4 : 2}
		aria-hidden="true"
		class={active ? 'motion-safe:animate-pulse' : ''}
	/>
</button>
