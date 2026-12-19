<script lang="ts">
	import { resolve } from '$app/paths';
	import { SvelteSet } from 'svelte/reactivity';
	import ArrowLeft from '@lucide/svelte/icons/arrow-left';
	import BookOpen from '@lucide/svelte/icons/book-open';
	import ChevronDown from '@lucide/svelte/icons/chevron-down';
	import Search from '@lucide/svelte/icons/search';
	import X from '@lucide/svelte/icons/x';
	import SpeakerButton from '#lib/components/SpeakerButton.svelte';
	import SpeechSpeedToggle from '#lib/components/SpeechSpeedToggle.svelte';
	import { ltr } from '#lib/bidi.ts';
	import { books, getBook, type BookId } from '#lib/data/books.ts';
	import { cheatsheets, type CheatSheet } from '#lib/data/cheatsheets.ts';
	import { lessons } from '#lib/data/lessons.ts';
	import { haptic } from '#lib/haptics.ts';

	type BookFilter = 'all' | BookId;

	let selectedBook = $state<BookFilter>('all');
	let searchQuery = $state('');
	const openIds = new SvelteSet<string>([cheatsheets[0]?.id ?? '']);

	const lessonMap = new Map(lessons.map((l) => [l.id, l]));

	const isSearching = $derived(searchQuery.trim().length > 0);

	const filteredSheets = $derived.by(() => {
		const q = searchQuery.toLowerCase().trim();
		return cheatsheets.filter((sheet) => {
			if (selectedBook !== 'all' && !sheet.bookIds.includes(selectedBook)) {
				return false;
			}
			if (!q) return true;
			const haystack = [
				sheet.title,
				sheet.subtitle,
				sheet.arTitle,
				sheet.summary,
				sheet.tip ?? '',
				...sheet.keyRules,
				...sheet.rows.flatMap((r) => [
					r.label,
					r.ar,
					r.tr ?? '',
					r.meaning,
					r.exampleAr ?? '',
					r.exampleTr ?? '',
					r.exampleId ?? ''
				])
			]
				.join(' ')
				.toLowerCase();
			return haystack.includes(q);
		});
	});

	const allVisibleOpen = $derived(
		filteredSheets.length > 0 && filteredSheets.every((s) => openIds.has(s.id))
	);

	function isExpanded(sheet: CheatSheet): boolean {
		return isSearching || openIds.has(sheet.id);
	}

	function toggleSheet(id: string) {
		if (openIds.has(id)) {
			openIds.delete(id);
		} else {
			openIds.add(id);
		}
		haptic('light');
	}

	function toggleAllVisible() {
		if (allVisibleOpen) {
			for (const s of filteredSheets) openIds.delete(s.id);
		} else {
			for (const s of filteredSheets) openIds.add(s.id);
		}
		haptic('light');
	}

	function resetFilters() {
		searchQuery = '';
		selectedBook = 'all';
	}

	function formatBookScope(bookIds: BookId[]): string {
		return bookIds.map((id) => getBook(id).label).join(' · ');
	}
</script>

<svelte:head>
	<title>Ringkasan Kaidah · Arabisa</title>
	<meta
		name="description"
		content="Tabel ringkasan kaidah bahasa Arab Madinah Book Jilid 1 dan 2: Isim Isyarah, Huruf Jar, Idhafah, Dhomir, Mutsanna, Jamak, Bilangan, dan Mamnu' Minash-Sharf."
	/>
</svelte:head>

<main
	class="mx-auto flex min-h-dvh w-full max-w-xl flex-col px-4 pt-5 pb-[calc(7rem+var(--safe-area-inset-bottom,env(safe-area-inset-bottom,0px)))] sm:px-5 sm:pb-[calc(6rem+var(--safe-area-inset-bottom,env(safe-area-inset-bottom,0px)))]"
>
	<!-- Header -->
	<header class="flex items-center gap-3">
		<a
			id="back-to-materi"
			href={resolve('/materi')}
			class="-ml-2 grid size-11 shrink-0 place-items-center rounded-xl text-ink-soft transition-colors hover:bg-paper-sunk hover:text-ink active:scale-95"
			aria-label="Kembali ke daftar materi"
		>
			<ArrowLeft size={22} aria-hidden="true" />
		</a>
		<div class="min-w-0 flex-1">
			<h1 class="text-lg leading-tight font-semibold text-ink sm:text-xl">Ringkasan Kaidah</h1>
			<p class="text-xs text-ink-faint">
				{cheatsheets.length} rujukan cepat Jilid 1 & 2
			</p>
		</div>
		<SpeechSpeedToggle />
	</header>

	<!-- Search & Filter Controls -->
	<section class="mt-4 space-y-3" aria-label="Pencarian dan penyaring kaidah">
		<div class="relative">
			<label for="kaidah-search" class="sr-only">Cari kaidah atau contoh bahasa Arab</label>
			<Search
				size={18}
				aria-hidden="true"
				class="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-ink-faint"
			/>
			<input
				id="kaidah-search"
				type="search"
				bind:value={searchQuery}
				placeholder="Cari kaidah, misal: idhafah, dhomir, huruf jar..."
				class="min-h-[44px] w-full rounded-xl border border-ink-soft/60 bg-paper-raised py-2.5 pr-11 pl-10 text-sm text-ink placeholder:text-ink-faint focus:border-accent focus:ring-2 focus:ring-accent focus:outline-none"
			/>
			{#if searchQuery}
				<button
					type="button"
					onclick={() => (searchQuery = '')}
					aria-label="Hapus pencarian"
					class="absolute top-1/2 right-1 grid size-10 -translate-y-1/2 place-items-center rounded-lg text-ink-faint hover:bg-paper-sunk hover:text-ink"
				>
					<X size={16} aria-hidden="true" />
				</button>
			{/if}
		</div>

		<div class="flex flex-wrap items-center justify-between gap-2">
			<div
				class="flex flex-wrap items-center gap-2"
				role="group"
				aria-label="Saring berdasarkan jilid"
			>
				<button
					id="kaidah-filter-all"
					type="button"
					aria-pressed={selectedBook === 'all'}
					onclick={() => (selectedBook = 'all')}
					class={[
						'min-h-[44px] rounded-xl border px-3.5 text-xs font-semibold transition-all active:scale-[0.97]',
						selectedBook === 'all'
							? 'border-accent bg-accent-wash text-accent-ink'
							: 'border-ink-soft/60 bg-paper-raised text-ink-soft hover:bg-paper-sunk'
					]}
				>
					Semua ({cheatsheets.length})
				</button>
				{#each books as book (book.id)}
					{@const count = cheatsheets.filter((s) => s.bookIds.includes(book.id)).length}
					{@const active = selectedBook === book.id}
					<button
						id="kaidah-filter-{book.id}"
						type="button"
						aria-pressed={active}
						onclick={() => (selectedBook = book.id)}
						class={[
							'min-h-[44px] rounded-xl border px-3.5 text-xs font-semibold transition-all active:scale-[0.97]',
							active
								? 'border-accent bg-accent-wash text-accent-ink'
								: 'border-ink-soft/60 bg-paper-raised text-ink-soft hover:bg-paper-sunk'
						]}
					>
						{book.label} ({count})
					</button>
				{/each}
			</div>

			{#if !isSearching && filteredSheets.length > 0}
				<button
					id="kaidah-toggle-all"
					type="button"
					onclick={toggleAllVisible}
					class="min-h-[44px] rounded-xl px-2.5 text-xs font-semibold text-accent-ink transition-colors hover:underline active:bg-paper-sunk"
				>
					{allVisibleOpen ? 'Tutup semua' : 'Buka semua'}
				</button>
			{/if}
		</div>
	</section>

	<!-- Accordion List -->
	<section class="mt-4" aria-label="Daftar ringkasan kaidah">
		{#if filteredSheets.length === 0}
			<div class="rounded-2xl border border-line bg-paper-sunk/70 p-6 text-center">
				<p class="text-sm font-semibold text-ink">Kaidah tidak ditemukan</p>
				<p class="mt-1.5 text-xs leading-relaxed text-ink-soft">
					Tidak ada ringkasan yang cocok dengan "{searchQuery.trim()}". Coba kata kunci lain atau
					tampilkan semua jilid.
				</p>
				<button
					id="kaidah-reset-filters"
					type="button"
					onclick={resetFilters}
					class="mt-4 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-ink px-4 text-xs font-semibold text-paper transition-all hover:bg-ink/90 active:scale-[0.98]"
				>
					Tampilkan semua kaidah
				</button>
			</div>
		{:else}
			<ul class="space-y-3">
				{#each filteredSheets as sheet (sheet.id)}
					{@const expanded = isExpanded(sheet)}
					<li class="overflow-hidden rounded-2xl bg-paper-raised shadow-card">
						<button
							id="sheet-trigger-{sheet.id}"
							type="button"
							aria-expanded={expanded}
							aria-controls="sheet-panel-{sheet.id}"
							onclick={() => toggleSheet(sheet.id)}
							class="flex min-h-[56px] w-full items-start justify-between gap-3 p-4 text-left transition-colors hover:bg-paper-sunk/40 active:bg-paper-sunk/60 sm:p-5"
						>
							<div class="min-w-0 flex-1">
								<div class="flex flex-wrap items-center gap-2">
									<span
										class="rounded-md bg-paper-sunk px-2 py-0.5 text-[11px] font-semibold text-ink-soft"
									>
										{formatBookScope(sheet.bookIds)}
									</span>
									<span lang="ar" dir="rtl" class="text-sm font-semibold text-accent-ink">
										{sheet.arTitle}
									</span>
								</div>
								<h2 class="mt-1.5 text-base font-semibold text-ink">
									{ltr(sheet.title)}
								</h2>
								<p class="mt-0.5 text-xs leading-relaxed text-ink-faint">
									{ltr(sheet.subtitle)}
								</p>
							</div>
							<ChevronDown
								size={20}
								aria-hidden="true"
								class={[
									'mt-1 shrink-0 text-ink-faint transition-transform duration-200',
									expanded && 'rotate-180 text-accent-ink'
								]}
							/>
						</button>

						{#if expanded}
							<div
								id="sheet-panel-{sheet.id}"
								class="border-t border-line px-4 pt-4 pb-4 sm:px-5 sm:pb-5"
							>
								<p class="text-sm leading-relaxed text-ink-soft">
									{ltr(sheet.summary)}
								</p>

								<!-- Key Rules -->
								<div class="mt-3.5 rounded-xl bg-paper-sunk/70 p-3.5">
									<p class="text-xs font-semibold tracking-wide text-ink-soft uppercase">
										Inti kaidah
									</p>
									<ul class="mt-2 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-ink">
										{#each sheet.keyRules as rule, rIdx (rIdx)}
											<li>{ltr(rule)}</li>
										{/each}
									</ul>
								</div>

								<!-- Mobile-Safe Reference Rows -->
								<div class="mt-4">
									<p class="mb-2 text-xs font-semibold tracking-wide text-ink-soft uppercase">
										Tabel pola & contoh
									</p>
									<ul
										class="divide-y divide-line overflow-hidden rounded-xl border border-line bg-paper"
									>
										{#each sheet.rows as row (row.label + row.ar)}
											<li class="p-3 sm:p-3.5">
												<div class="flex items-start justify-between gap-3">
													<div class="min-w-0 flex-1">
														<p class="text-xs font-semibold text-ink-faint">
															{ltr(row.label)}
														</p>
														<p class="mt-0.5 text-xs leading-relaxed text-ink-soft">
															{ltr(row.meaning)}
														</p>
														{#if row.tr}
															<p class="mt-0.5 text-xs text-latin italic">
																{row.tr}
															</p>
														{/if}
													</div>

													<div class="flex shrink-0 items-center gap-1.5">
														<span
															lang="ar"
															dir="rtl"
															class="text-right text-lg font-semibold text-ink sm:text-xl"
														>
															{row.ar}
														</span>
														{#if !row.exampleAr}
															<SpeakerButton
																text={row.ar}
																size="sm"
																label="Dengarkan {row.label}"
															/>
														{/if}
													</div>
												</div>

												{#if row.exampleAr}
													<div
														class="mt-2.5 flex items-start justify-between gap-2.5 rounded-lg bg-paper-raised px-3 py-2"
													>
														<div class="min-w-0 flex-1">
															<p
																lang="ar"
																dir="rtl"
																class="text-right text-base font-medium text-ink sm:text-lg"
															>
																{row.exampleAr}
															</p>
															{#if row.exampleTr}
																<p class="mt-0.5 text-xs text-latin italic">
																	{row.exampleTr}
																</p>
															{/if}
															{#if row.exampleId}
																<p class="mt-0.5 text-xs text-ink-soft">
																	{ltr(row.exampleId)}
																</p>
															{/if}
														</div>
														<SpeakerButton
															text={row.exampleAr}
															size="sm"
															label="Dengarkan contoh {row.label}"
														/>
													</div>
												{/if}
											</li>
										{/each}
									</ul>
								</div>

								{#if sheet.tip}
									<p
										class="mt-3.5 rounded-xl bg-accent-wash/70 px-3.5 py-2.5 text-xs leading-relaxed text-ink"
									>
										<strong class="font-semibold text-accent-ink">Catatan:</strong>
										{ltr(sheet.tip)}
									</p>
								{/if}

								<!-- Related Lessons Deep Links -->
								<div class="mt-4 border-t border-line pt-3.5">
									<p class="mb-2 text-xs font-semibold text-ink-faint">Pelajari di materi:</p>
									<div class="flex flex-wrap gap-2">
										{#each sheet.lessonIds as lessonId (lessonId)}
											{@const lesson = lessonMap.get(lessonId)}
											{#if lesson}
												<a
													href={resolve('/lesson/[id]', { id: lesson.id })}
													class="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-ink-soft/60 bg-paper px-3 text-xs font-semibold text-ink transition-colors hover:bg-paper-sunk active:scale-[0.98]"
												>
													<BookOpen size={14} class="shrink-0 text-accent-ink" aria-hidden="true" />
													<span>{getBook(lesson.bookId).label} · {lesson.label}</span>
												</a>
											{/if}
										{/each}
									</div>
								</div>
							</div>
						{/if}
					</li>
				{/each}
			</ul>
		{/if}
	</section>
</main>
