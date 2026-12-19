<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import BookOpen from '@lucide/svelte/icons/book-open';
	import ClipboardCheck from '@lucide/svelte/icons/clipboard-check';
	import Layers from '@lucide/svelte/icons/layers';
	import Search from '@lucide/svelte/icons/search';
	import Settings from '@lucide/svelte/icons/settings';

	const pathname = $derived(page.url.pathname);
	const hidden = $derived(pathname.startsWith('/deck/'));

	const items = [
		{
			id: 'nav-tab-home',
			label: 'Beranda',
			href: resolve('/'),
			icon: BookOpen,
			match: (p: string) =>
				p === '/' || p.startsWith('/lesson/') || p.startsWith('/materi') || p.startsWith('/kaidah')
		},
		{
			id: 'nav-tab-decks',
			label: 'Flashcard',
			href: resolve('/decks'),
			icon: Layers,
			match: (p: string) => p === '/decks' || p.startsWith('/deck/')
		},
		{
			id: 'nav-tab-latihan',
			label: 'Latihan',
			href: resolve('/latihan'),
			icon: ClipboardCheck,
			match: (p: string) => p.startsWith('/latihan')
		},
		{
			id: 'nav-tab-kosakata',
			label: 'Kosakata',
			href: resolve('/kosakata'),
			icon: Search,
			match: (p: string) => p.startsWith('/kosakata')
		},
		{
			id: 'nav-tab-pengaturan',
			label: 'Pengaturan',
			href: resolve('/pengaturan'),
			icon: Settings,
			match: (p: string) =>
				p.startsWith('/pengaturan') || p.startsWith('/tentang') || p.startsWith('/privasi')
		}
	];
</script>

{#if !hidden}
	<nav
		aria-label="Navigasi utama"
		class="fixed right-0 bottom-0 left-0 z-30 border-t border-line bg-paper-raised"
	>
		<div
			class="mx-auto grid max-w-xl grid-cols-5 px-1.5 pt-1.5 pb-[calc(0.375rem+var(--safe-area-inset-bottom,env(safe-area-inset-bottom,0px)))]"
		>
			{#each items as item (item.id)}
				{@const active = item.match(pathname)}
				{@const Icon = item.icon}
				<a
					id={item.id}
					href={item.href}
					aria-current={active ? 'page' : undefined}
					class={[
						'group flex flex-col items-center justify-center gap-1 rounded-lg py-1.5 text-[11px] font-semibold transition-colors active:scale-[0.94]',
						active ? 'text-accent-ink' : 'text-ink-soft hover:text-ink'
					]}
				>
					<div
						class={[
							'grid h-7 w-11 place-items-center rounded-md transition-all duration-200',
							active ? 'scale-100 bg-accent-wash text-accent-ink' : 'group-hover:bg-paper-sunk/60'
						]}
					>
						<Icon size={18} strokeWidth={active ? 2.4 : 2} aria-hidden="true" />
					</div>
					<span class="truncate">{item.label}</span>
				</a>
			{/each}
		</div>
	</nav>
{/if}
