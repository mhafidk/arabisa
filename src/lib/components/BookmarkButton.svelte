<script lang="ts">
	import Bookmark from '@lucide/svelte/icons/bookmark';
	import { haptic } from '#lib/haptics.ts';
	import { progress } from '#lib/progress.svelte.ts';

	let {
		ar,
		wordLabel = '',
		size = 'sm',
		class: className = ''
	}: {
		ar: string;
		wordLabel?: string;
		size?: 'sm' | 'md';
		class?: string;
	} = $props();

	const starred = $derived(progress.isWordStarred(ar));

	const sizeClasses = {
		sm: 'size-10 rounded-xl',
		md: 'size-11 rounded-xl'
	};

	const iconSizes = {
		sm: 16,
		md: 18
	};

	function handleClick(e: MouseEvent) {
		e.stopPropagation();
		e.preventDefault();
		progress.toggleStarWord(ar);
		haptic('light');
	}
</script>

<button
	type="button"
	onclick={handleClick}
	aria-label={starred
		? `Hapus tanda kosakata disimpan${wordLabel ? `: ${wordLabel}` : ''}`
		: `Simpan ke kosakata favorit/sulit${wordLabel ? `: ${wordLabel}` : ''}`}
	aria-pressed={starred}
	title={starred ? 'Tersimpan di Kosakata Disimpan' : 'Tandai kata sulit / favorit'}
	class={[
		'grid shrink-0 place-items-center transition-colors active:scale-[0.92]',
		sizeClasses[size],
		starred
			? 'bg-accent-wash text-accent-ink ring-1 ring-accent/40'
			: 'bg-paper-sunk text-ink-faint hover:bg-accent-wash/60 hover:text-accent-ink',
		className
	]}
>
	<Bookmark
		size={iconSizes[size]}
		strokeWidth={2.2}
		fill={starred ? 'currentColor' : 'none'}
		aria-hidden="true"
	/>
</button>
