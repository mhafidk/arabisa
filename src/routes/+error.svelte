<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import ArrowLeft from '@lucide/svelte/icons/arrow-left';
</script>

<svelte:head>
	<title>Halaman Tidak Ditemukan · Arabisa</title>
</svelte:head>

<main class="mx-auto flex min-h-dvh w-full max-w-xl flex-col justify-center px-4 py-12 pb-28 text-center sm:px-5">
	<div class="rounded-2xl bg-paper-raised p-6 shadow-card sm:p-8">
		<p class="text-xs font-semibold tracking-wide text-again uppercase tabular-nums">
			Galat {page.status}
		</p>
		<h1 class="mt-2 text-xl font-semibold tracking-tight text-ink sm:text-2xl">
			{page.error?.message ?? 'Halaman tidak ditemukan'}
		</h1>
		<p class="mt-2 text-sm leading-relaxed text-ink-soft">
			Halaman atau materi yang kamu cari tidak tersedia. Silakan kembali ke beranda untuk melanjutkan
			belajar.
		</p>

		<div class="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
			<a
				href={resolve('/')}
				class="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-ink px-5 text-sm font-semibold text-paper transition-all hover:bg-ink/90 active:scale-[0.98]"
			>
				<ArrowLeft size={16} aria-hidden="true" />
				<span>Kembali ke beranda</span>
			</a>
			<a
				href={resolve('/materi')}
				class="inline-flex h-12 items-center justify-center rounded-xl border border-line bg-paper px-5 text-sm font-semibold text-ink transition-colors hover:bg-paper-sunk active:scale-[0.98]"
			>
				Lihat daftar materi
			</a>
		</div>
	</div>
</main>
