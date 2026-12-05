<script lang="ts">
	import { books, type BookId } from '#lib/data/books.ts';

	interface Props {
		selected: BookId;
		onSelect: (bookId: BookId) => void;
		counts?: Partial<Record<BookId, string>>;
		ariaLabel?: string;
	}

	let { selected, onSelect, counts, ariaLabel = 'Pilih jilid buku' }: Props = $props();

	function handleKeydown(e: KeyboardEvent, index: number) {
		let nextIndex: number | null = null;
		if (e.key === 'ArrowRight') nextIndex = (index + 1) % books.length;
		else if (e.key === 'ArrowLeft') nextIndex = (index - 1 + books.length) % books.length;
		else if (e.key === 'Home') nextIndex = 0;
		else if (e.key === 'End') nextIndex = books.length - 1;

		if (nextIndex === null) return;
		e.preventDefault();
		const nextBook = books[nextIndex];
		onSelect(nextBook.id);
		document.getElementById(`book-tab-${nextBook.id}`)?.focus();
	}
</script>

<div
	role="tablist"
	aria-label={ariaLabel}
	class="flex gap-1.5 overflow-x-auto rounded-2xl bg-paper-sunk p-1.5"
>
	{#each books as book, index (book.id)}
		{@const active = selected === book.id}
		<button
			id="book-tab-{book.id}"
			type="button"
			role="tab"
			aria-selected={active}
			tabindex={active ? 0 : -1}
			onclick={() => onSelect(book.id)}
			onkeydown={(e) => handleKeydown(e, index)}
			class={[
				'flex min-h-[44px] flex-1 shrink-0 items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-all active:scale-[0.98]',
				active
					? 'bg-paper-raised text-ink shadow-sm'
					: 'text-ink-soft hover:text-ink'
			]}
		>
			<span class="whitespace-nowrap">{book.label}</span>
			{#if counts?.[book.id]}
				<span
					class={[
						'rounded-md px-1.5 py-0.5 text-[11px] font-semibold tabular-nums',
						active ? 'bg-accent-wash text-accent-ink' : 'bg-paper/70 text-ink-soft'
					]}
				>
					{counts[book.id]}
				</span>
			{/if}
		</button>
	{/each}
</div>
