<script lang="ts">
	import { resolve } from '$app/paths';
	import { tick } from 'svelte';
	import AlertCircle from '@lucide/svelte/icons/alert-circle';
	import ArrowLeft from '@lucide/svelte/icons/arrow-left';
	import BookOpen from '@lucide/svelte/icons/book-open';
	import CheckCircle2 from '@lucide/svelte/icons/check-circle-2';
	import ChevronDown from '@lucide/svelte/icons/chevron-down';
	import Download from '@lucide/svelte/icons/download';
	import Layers from '@lucide/svelte/icons/layers';
	import Moon from '@lucide/svelte/icons/moon';
	import ShieldCheck from '@lucide/svelte/icons/shield-check';
	import Sun from '@lucide/svelte/icons/sun';
	import Upload from '@lucide/svelte/icons/upload';
	import StarMark from '#lib/components/StarMark.svelte';
	import {
		exportProgressFile,
		isNativeBackupPlatform,
		parseBackupJson,
		pickNativeBackupFile,
		readWebBackupFile,
		summarizeProgress,
		type ParsedBackup
	} from '#lib/backup.ts';
	import { haptic } from '#lib/haptics.ts';
	import { progress, type Theme } from '#lib/progress.svelte.ts';

	const faqs = [
		{
			q: 'Bagaimana urutan belajar yang disarankan di aplikasi ini?',
			a: 'Mulailah dengan membaca kaidah dan contoh percakapan pada menu Materi Pembelajaran (Pelajaran 1, 2, dan seterusnya). Setelah memahami konsepnya, gunakan menu Flashcard untuk menghafal kosakata pelajaran tersebut, lalu uji pemahamanmu di menu Latihan Soal.'
		},
		{
			q: 'Mengapa progres Flashcard belum langsung menjadi "Dikuasai" setelah 1 kali selesai?',
			a: 'Aplikasi ini menggunakan metode pengulangan berjarak (Leitner Box). Saat kamu menjawab benar untuk pertama kali, kartu masuk ke tahap "Sedang dipelajari". Kartu baru dihitung sebagai "Dikuasai" setelah kamu menjawabnya dengan benar sebanyak 3 kali berturut-turut.'
		},
		{
			q: 'Apakah aplikasi ini membutuhkan koneksi internet?',
			a: 'Tidak. Seluruh materi pelajaran, kosakata, kartu hafalan, latihan soal, hingga font bahasa Arab sudah tersimpan di dalam aplikasi sehingga dapat digunakan 100% secara offline kapan saja.'
		},
		{
			q: 'Apakah progres belajar saya aman jika aplikasi ditutup atau ganti perangkat?',
			a: 'Ya. Progres belajarmu (topik selesai, hafalan flashcard, kosakata tersimpan, streak, dan pilihan tema) disimpan otomatis di perangkatmu. Sebelum ganti perangkat atau menghapus data aplikasi, kamu bisa mencadangkannya ke file JSON lewat Cadangkan Data di atas dan memulihkannya kembali kapan saja.'
		},
		{
			q: 'Apa rujukan materi bahasa Arab yang digunakan?',
			a: 'Seluruh materi disusun dan diadaptasi ke dalam bahasa Indonesia dari seri 8 buku "Madinah Arabic Book" (Durūs al-Lughah al-ʿArabiyyah li-Ghayr an-Nāṭiqīna bihā) karya Dr. V. Abdur Rahim, mantan Profesor Bahasa Arab di Universitas Islam Madinah dan Direktur Pusat Penerjemahan di Kompleks Percetakan Al-Qur\'an Raja Fahd. Saat ini aplikasi mencakup Jilid 1 (10 pelajaran) dan Jilid 2 (13 pelajaran) dengan total 23 pelajaran.'
		},
		{
			q: 'Ke mana saya dapat menyampaikan masukan, kritik, atau pertanyaan?',
			a: 'Jika ada masukan, kritik, ataupun pertanyaan, silakan hubungi ',
			email: 'mhafidk@gmail.com'
		}
	];

	const themeOptions: { value: Theme; label: string; hint: string }[] = [
		{ value: 'light', label: 'Terang', hint: 'Latar kertas hangat' },
		{ value: 'dark', label: 'Gelap', hint: 'Latar gelap di malam hari' }
	];

	let openIndex = $state<number | null>(0);

	function toggleFaq(idx: number) {
		openIndex = openIndex === idx ? null : idx;
	}

	const currentSummary = $derived(summarizeProgress(progress.exportData()));
	const hasAnyProgress = $derived(
		currentSummary.completedLessons > 0 ||
			currentSummary.cardsStudied > 0 ||
			currentSummary.starredWords > 0 ||
			progress.streak > 0
	);

	let fileInputEl = $state<HTMLInputElement | null>(null);
	let importBtnEl = $state<HTMLButtonElement | null>(null);
	let confirmPanelEl = $state<HTMLDivElement | null>(null);
	let busyAction = $state<'export' | 'import' | null>(null);
	let feedback = $state<{ kind: 'success' | 'error'; message: string } | null>(null);
	let pendingRestore = $state<{ filename: string; backup: ParsedBackup } | null>(null);

	const busy = $derived(busyAction !== null);

	function handleThemeKeydown(event: KeyboardEvent, index: number) {
		let nextIndex: number | null = null;
		if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
			nextIndex = (index + 1) % themeOptions.length;
		} else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
			nextIndex = (index - 1 + themeOptions.length) % themeOptions.length;
		} else if (event.key === 'Home') {
			nextIndex = 0;
		} else if (event.key === 'End') {
			nextIndex = themeOptions.length - 1;
		}
		if (nextIndex === null) return;
		event.preventDefault();
		const nextOption = themeOptions[nextIndex];
		progress.theme = nextOption.value;
		document.getElementById(`theme-option-${nextOption.value}`)?.focus();
	}

	function toggleHaptics() {
		progress.toggleHaptics();
		if (progress.haptics) {
			haptic('light');
		}
	}

	function handleWindowKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape' && pendingRestore) {
			event.preventDefault();
			cancelRestore();
		}
	}

	function formatExportDate(iso: string | null): string | null {
		if (!iso) return null;
		const date = new Date(iso);
		if (Number.isNaN(date.getTime())) return null;
		try {
			return new Intl.DateTimeFormat('id-ID', {
				dateStyle: 'medium',
				timeStyle: 'short'
			}).format(date);
		} catch {
			return iso;
		}
	}

	async function handleExport() {
		if (busy) return;
		busyAction = 'export';
		feedback = null;
		pendingRestore = null;
		try {
			const res = await exportProgressFile(progress.exportData());
			if (res.status === 'saved') {
				feedback = {
					kind: 'success',
					message: `Cadangan berhasil disimpan (${res.filename}).`
				};
			}
		} catch {
			feedback = {
				kind: 'error',
				message: 'Gagal menyimpan file cadangan. Coba pilih lokasi penyimpanan lain.'
			};
		} finally {
			busyAction = null;
		}
	}

	async function stageBackupContent(raw: string, filename: string) {
		const parsed = parseBackupJson(raw);
		if (!parsed.ok) {
			pendingRestore = null;
			feedback = { kind: 'error', message: parsed.error };
			return;
		}
		feedback = null;
		pendingRestore = { filename, backup: parsed.backup };
		await tick();
		confirmPanelEl?.focus();
	}

	async function handleImportClick() {
		if (busy) return;
		feedback = null;

		if (isNativeBackupPlatform()) {
			busyAction = 'import';
			try {
				const res = await pickNativeBackupFile();
				if (res.status === 'picked') {
					await stageBackupContent(res.content, res.filename);
				}
			} catch (err) {
				const msg = err instanceof Error ? err.message : '';
				feedback = {
					kind: 'error',
					message: msg.includes('FILE_TOO_LARGE')
						? 'Ukuran file cadangan terlalu besar (maksimal 5 MB).'
						: 'Gagal membuka file cadangan dari perangkat.'
				};
			} finally {
				busyAction = null;
			}
			return;
		}

		fileInputEl?.click();
	}

	async function handleWebFileSelected(event: Event) {
		const input = event.currentTarget as HTMLInputElement;
		const file = input.files?.[0];
		input.value = '';
		if (!file) return;

		busyAction = 'import';
		feedback = null;
		try {
			const raw = await readWebBackupFile(file);
			await stageBackupContent(raw, file.name);
		} catch (err) {
			pendingRestore = null;
			feedback = {
				kind: 'error',
				message: err instanceof Error ? err.message : 'Gagal membaca file cadangan.'
			};
		} finally {
			busyAction = null;
		}
	}

	function confirmRestore() {
		if (!pendingRestore) return;
		progress.importData(pendingRestore.backup.data);
		const restoredName = pendingRestore.filename;
		pendingRestore = null;
		feedback = {
			kind: 'success',
			message: `Progres belajar berhasil dipulihkan dari ${restoredName}.`
		};
		importBtnEl?.focus();
	}

	function cancelRestore() {
		pendingRestore = null;
		importBtnEl?.focus();
	}
</script>

<svelte:window onkeydown={handleWindowKeydown} />

<svelte:head>
	<title>Pengaturan · Arabisa</title>
	<meta
		name="description"
		content="Atur tema tampilan, cadangkan atau pulihkan progres belajar, serta baca informasi dan FAQ Arabisa."
	/>
</svelte:head>

<main
	class="mx-auto flex min-h-dvh w-full max-w-xl flex-col px-4 pt-5 pb-[calc(7rem+var(--safe-area-inset-bottom,env(safe-area-inset-bottom,0px)))] sm:px-5 sm:pb-[calc(6rem+var(--safe-area-inset-bottom,env(safe-area-inset-bottom,0px)))]"
>
	<header class="flex items-center gap-3">
		<a
			id="back-to-home"
			href={resolve('/')}
			class="-ml-2 grid size-11 shrink-0 place-items-center rounded-xl text-ink-soft transition-colors hover:bg-paper-sunk hover:text-ink"
			aria-label="Kembali ke beranda"
		>
			<ArrowLeft size={22} aria-hidden="true" />
		</a>
		<div class="min-w-0 flex-1">
			<h1 class="text-lg leading-tight font-semibold text-ink">Pengaturan</h1>
			<p class="text-xs text-ink-faint">Tema, cadangan data, informasi aplikasi, dan FAQ</p>
		</div>
	</header>

	<!-- 1. Tampilan & Interaksi (Theme & Haptics) -->
	<section class="mt-5" aria-labelledby="theme-heading">
		<h2
			id="theme-heading"
			class="mb-2.5 text-xs font-semibold tracking-wide text-ink-soft uppercase"
		>
			Tampilan & Interaksi
		</h2>

		<div class="rounded-2xl bg-paper-raised p-4 shadow-card sm:p-5">
			<p class="text-sm leading-relaxed text-ink-soft">
				Pilih mode warna yang paling nyaman di matamu saat membaca huruf Arab.
			</p>

			<div
				id="theme-switcher"
				role="radiogroup"
				aria-label="Pilih tema tampilan"
				class="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2"
			>
				{#each themeOptions as option, idx (option.value)}
					{@const active = progress.theme === option.value}
					<button
						id="theme-option-{option.value}"
						type="button"
						role="radio"
						aria-checked={active}
						tabindex={active ? 0 : -1}
						onclick={() => (progress.theme = option.value)}
						onkeydown={(e) => handleThemeKeydown(e, idx)}
						class={[
							'flex min-h-[52px] items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-all active:scale-[0.98]',
							active
								? 'border-accent bg-accent-wash text-accent-ink'
								: 'border-ink-soft/60 bg-paper text-ink-soft hover:bg-paper-sunk'
						]}
					>
						<div
							class={[
								'grid size-9 shrink-0 place-items-center rounded-lg',
								active ? 'bg-paper-raised text-accent-ink' : 'bg-paper-sunk text-ink-soft'
							]}
						>
							{#if option.value === 'light'}
								<Sun size={18} aria-hidden="true" />
							{:else}
								<Moon size={18} aria-hidden="true" />
							{/if}
						</div>
						<div class="min-w-0">
							<span class="block text-sm font-semibold text-ink">{option.label}</span>
							<span class="block text-xs leading-snug text-ink-faint">{option.hint}</span>
						</div>
					</button>
				{/each}
			</div>

			<div class="mt-4 border-t border-line pt-4">
				<button
					id="haptics-toggle"
					type="button"
					role="switch"
					aria-checked={progress.haptics}
					aria-labelledby="haptics-label"
					aria-describedby="haptics-hint"
					onclick={toggleHaptics}
					class="flex min-h-[48px] w-full items-center justify-between gap-3 rounded-xl px-1 py-1 text-left transition-colors hover:bg-paper-sunk/50 active:scale-[0.99]"
				>
					<div class="min-w-0">
						<span id="haptics-label" class="block text-sm font-semibold text-ink">
							Getaran haptik
						</span>
						<span id="haptics-hint" class="block text-xs leading-snug text-ink-faint">
							Getaran halus saat membalik kartu flashcard, menjawab kuis, atau menandai kata.
						</span>
					</div>

					<span class="flex shrink-0 items-center gap-2">
						<span class="text-xs font-medium text-ink-faint">
							{progress.haptics ? 'Aktif' : 'Nonaktif'}
						</span>
						<span
							aria-hidden="true"
							class={[
								'relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border transition-colors',
								progress.haptics ? 'border-accent bg-accent' : 'border-ink-soft/60 bg-paper-sunk'
							]}
						>
							<span
								class={[
									'inline-block size-5 rounded-full transition-transform duration-200',
									progress.haptics ? 'translate-x-5.5 bg-paper-raised' : 'translate-x-1 bg-ink-soft'
								]}
							></span>
						</span>
					</span>
				</button>
			</div>
		</div>
	</section>

	<!-- 2. Backup & Restore Section -->
	<section class="mt-6 sm:mt-7" aria-labelledby="backup-heading">
		<h2
			id="backup-heading"
			class="mb-2.5 text-xs font-semibold tracking-wide text-ink-soft uppercase"
		>
			Cadangkan & Pulihkan Data
		</h2>

		<div class="rounded-2xl bg-paper-raised p-4 shadow-card sm:p-5">
			<p class="text-sm leading-relaxed text-ink-soft">
				Simpan salinan progres belajarmu ke file JSON di perangkat, atau pulihkan cadangan saat
				berganti ponsel. File hanya disimpan di perangkatmu, tanpa internet.
			</p>

			{#if hasAnyProgress}
				<div class="mt-3.5 flex flex-wrap items-center gap-2 text-xs text-ink-soft">
					<span class="rounded-md bg-paper-sunk px-2.5 py-1 font-medium tabular-nums">
						{currentSummary.completedLessons} topik selesai
					</span>
					<span class="rounded-md bg-paper-sunk px-2.5 py-1 font-medium tabular-nums">
						{currentSummary.cardsStudied} kata dipelajari ({currentSummary.cardsMastered} dikuasai)
					</span>
					<span class="rounded-md bg-paper-sunk px-2.5 py-1 font-medium tabular-nums">
						{currentSummary.starredWords} tersimpan
					</span>
					<span class="rounded-md bg-paper-sunk px-2.5 py-1 font-medium tabular-nums">
						{progress.streak} hari beruntun
					</span>
				</div>
			{:else}
				<p class="mt-3 rounded-xl bg-paper-sunk px-3 py-2.5 text-xs leading-relaxed text-ink-soft">
					Belum ada progres tersimpan di perangkat ini. Kamu tetap bisa memulihkan file cadangan
					dari perangkat lain.
				</p>
			{/if}

			<div class="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
				<button
					id="backup-export-btn"
					type="button"
					disabled={busy}
					aria-busy={busyAction === 'export'}
					onclick={handleExport}
					class="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-sm font-semibold text-paper transition-all hover:bg-ink/90 active:scale-[0.98] disabled:opacity-60"
				>
					<Download size={16} aria-hidden="true" />
					<span>{busyAction === 'export' ? 'Menyimpan...' : 'Cadangkan Data'}</span>
				</button>

				<button
					bind:this={importBtnEl}
					id="backup-import-btn"
					type="button"
					disabled={busy}
					aria-busy={busyAction === 'import'}
					onclick={handleImportClick}
					class="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-line bg-paper px-4 py-2.5 text-sm font-semibold text-ink transition-all hover:bg-paper-sunk active:scale-[0.98] disabled:opacity-60"
				>
					<Upload size={16} aria-hidden="true" />
					<span>{busyAction === 'import' ? 'Membuka...' : 'Pulihkan Data'}</span>
				</button>
			</div>

			<input
				bind:this={fileInputEl}
				type="file"
				accept=".json,application/json"
				class="sr-only"
				aria-hidden="true"
				tabindex="-1"
				onchange={handleWebFileSelected}
			/>

			{#if pendingRestore}
				{@const formattedDate = formatExportDate(pendingRestore.backup.exportedAt)}
				<div
					bind:this={confirmPanelEl}
					id="backup-confirm-panel"
					class="mt-4 rounded-xl border border-line bg-paper-sunk/70 p-4"
					role="region"
					tabindex="-1"
					aria-labelledby="restore-confirm-title"
				>
					<p id="restore-confirm-title" class="text-sm font-semibold text-ink">
						Konfirmasi pemulihan data
					</p>
					<p class="mt-1 text-xs break-words text-ink-faint">
						{pendingRestore.filename}{#if formattedDate}
							· {formattedDate}{/if}
					</p>

					<ul class="mt-3 grid grid-cols-1 gap-2 text-xs text-ink sm:grid-cols-2">
						<li class="rounded-lg bg-paper-raised px-2.5 py-2 tabular-nums">
							<span class="block text-xs text-ink-faint">Topik selesai</span>
							<strong class="font-semibold">{pendingRestore.backup.summary.completedLessons}</strong
							>
						</li>
						<li class="rounded-lg bg-paper-raised px-2.5 py-2 tabular-nums">
							<span class="block text-xs text-ink-faint">Kata dipelajari</span>
							<strong class="font-semibold">
								{pendingRestore.backup.summary.cardsStudied} ({pendingRestore.backup.summary
									.cardsMastered} dikuasai)
							</strong>
						</li>
						<li class="rounded-lg bg-paper-raised px-2.5 py-2 tabular-nums">
							<span class="block text-xs text-ink-faint">Kosakata disimpan</span>
							<strong class="font-semibold">{pendingRestore.backup.summary.starredWords}</strong>
						</li>
						<li class="rounded-lg bg-paper-raised px-2.5 py-2 tabular-nums">
							<span class="block text-xs text-ink-faint">Hari beruntun</span>
							<strong class="font-semibold">{pendingRestore.backup.summary.streak}</strong>
						</li>
					</ul>

					<p class="mt-3 text-xs leading-relaxed text-ink-soft">
						Memulihkan file ini akan mengganti seluruh progres belajar yang tersimpan di perangkat
						saat ini.
					</p>

					<div class="mt-3.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
						<button
							id="backup-confirm-restore-btn"
							type="button"
							onclick={confirmRestore}
							class="flex min-h-[44px] w-full items-center justify-center rounded-xl bg-ink px-4 py-2 text-sm font-semibold text-paper transition-all hover:bg-ink/90 active:scale-[0.98]"
						>
							Pulihkan & Ganti Data
						</button>
						<button
							id="backup-cancel-restore-btn"
							type="button"
							onclick={cancelRestore}
							class="flex min-h-[44px] w-full items-center justify-center rounded-xl border border-line bg-paper px-4 py-2 text-sm font-medium text-ink transition-all hover:bg-paper-sunk active:scale-[0.98]"
						>
							Batal
						</button>
					</div>
				</div>
			{/if}

			{#if feedback}
				<div
					id="backup-feedback"
					role={feedback.kind === 'error' ? 'alert' : 'status'}
					aria-live="polite"
					class={[
						'mt-4 flex items-start gap-2.5 rounded-xl p-3 text-xs leading-relaxed text-ink',
						feedback.kind === 'error' ? 'bg-again-wash' : 'bg-good-wash'
					]}
				>
					{#if feedback.kind === 'error'}
						<AlertCircle size={16} class="mt-0.5 shrink-0 text-again" aria-hidden="true" />
					{:else}
						<CheckCircle2 size={16} class="mt-0.5 shrink-0 text-good" aria-hidden="true" />
					{/if}
					<span>{feedback.message}</span>
				</div>
			{/if}
		</div>
	</section>

	<!-- 3. About Section (recessed manuscript colophon) -->
	<section class="mt-6 sm:mt-7" aria-labelledby="about-heading">
		<h2
			id="about-heading"
			class="mb-2.5 text-xs font-semibold tracking-wide text-ink-soft uppercase"
		>
			Tentang Aplikasi
		</h2>

		<div class="rounded-2xl border border-line bg-paper-sunk/70 p-4 sm:p-5">
			<div class="flex items-center gap-3">
				<div
					class="grid size-11 shrink-0 place-items-center rounded-xl bg-accent-wash text-accent"
					aria-hidden="true"
				>
					<StarMark />
				</div>
				<div>
					<h3 class="text-base font-semibold text-ink">Arabisa</h3>
					<p class="text-xs text-ink-faint">Aplikasi belajar kaidah & kosakata bahasa Arab</p>
				</div>
			</div>

			<p class="mt-3.5 text-sm leading-relaxed text-ink-soft">
				Arabisa membantu kamu mempelajari dasar-dasar bahasa Arab dalam bahasa Indonesia langsung
				dari ponsel, tanpa gangguan iklan dan tanpa perlu membuat akun.
			</p>

			<p class="mt-2.5 text-sm leading-relaxed text-ink-soft">
				Materi pembelajaran disusun dari seri 8 buku <strong class="font-semibold text-ink"
					>Madinah Arabic Book</strong
				>
				karya <strong class="font-semibold text-ink">Dr. V. Abdur Rahim</strong>, mantan Profesor
				Bahasa Arab di Universitas Islam Madinah dan Direktur Pusat Penerjemahan di Kompleks
				Percetakan Al-Qur'an Raja Fahd (<em>King Fahd Qur'an Printing Complex</em>). Saat ini
				aplikasi mencakup Jilid 1 dan Jilid 2 yang terdiri dari 23 pelajaran.
			</p>

			<dl class="mt-4 grid grid-cols-1 gap-3 border-t border-line pt-4 sm:grid-cols-3">
				<div class="flex items-start gap-2.5">
					<BookOpen size={16} class="mt-0.5 shrink-0 text-ink-soft" aria-hidden="true" />
					<div>
						<dt class="text-xs font-semibold text-ink">Materi Bertahap</dt>
						<dd class="mt-0.5 text-xs leading-snug text-ink-faint">
							23 pelajaran dari Madinah Arabic Book Jilid 1 & 2
						</dd>
					</div>
				</div>

				<div class="flex items-start gap-2.5">
					<Layers size={16} class="mt-0.5 shrink-0 text-ink-soft" aria-hidden="true" />
					<div>
						<dt class="text-xs font-semibold text-ink">Metode Leitner</dt>
						<dd class="mt-0.5 text-xs leading-snug text-ink-faint">
							Mengulang kata yang belum hafal lebih sering
						</dd>
					</div>
				</div>

				<div class="flex items-start gap-2.5">
					<ShieldCheck size={16} class="mt-0.5 shrink-0 text-ink-soft" aria-hidden="true" />
					<div>
						<dt class="text-xs font-semibold text-ink">100% Offline</dt>
						<dd class="mt-0.5 text-xs leading-snug text-ink-faint">
							Tanpa internet, semua progres tersimpan di perangkatmu
						</dd>
					</div>
				</div>
			</dl>
			<div class="mt-4 border-t border-line pt-2.5">
				<a
					href={resolve('/privasi')}
					class="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold text-accent-ink hover:underline"
				>
					<ShieldCheck size={15} aria-hidden="true" />
					<span>Baca kebijakan privasi</span>
				</a>
			</div>
		</div>
	</section>

	<!-- 4. FAQ Section (single unified accordion sheet) -->
	<section class="mt-6 sm:mt-7" aria-labelledby="faq-heading">
		<h2 id="faq-heading" class="mb-2.5 text-xs font-semibold tracking-wide text-ink-soft uppercase">
			Pertanyaan Umum (FAQ)
		</h2>

		<ul class="divide-y divide-line overflow-hidden rounded-2xl bg-paper-raised shadow-card">
			{#each faqs as item, idx (item.q)}
				{@const isOpen = openIndex === idx}
				<li>
					<button
						type="button"
						aria-expanded={isOpen}
						onclick={() => toggleFaq(idx)}
						class="flex min-h-[44px] w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors hover:bg-paper-sunk/50 active:scale-[0.99]"
					>
						<span class="text-sm font-semibold text-ink">{item.q}</span>
						<ChevronDown
							size={18}
							aria-hidden="true"
							class={[
								'shrink-0 text-ink-faint transition-transform duration-200',
								isOpen && 'rotate-180 text-accent-ink'
							]}
						/>
					</button>

					{#if isOpen}
						<div
							class="border-t border-line/60 bg-paper-sunk/35 px-4 py-3.5 text-sm leading-relaxed text-ink-soft"
						>
							{item.a}{#if item.email}<a
									href="mailto:{item.email}"
									class="font-semibold text-accent-ink underline underline-offset-2">{item.email}</a
								>.{/if}
						</div>
					{/if}
				</li>
			{/each}
		</ul>
	</section>
</main>
