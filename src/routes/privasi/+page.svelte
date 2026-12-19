<script lang="ts">
	import { resolve } from '$app/paths';
	import ArrowLeft from '@lucide/svelte/icons/arrow-left';
	import ShieldCheck from '@lucide/svelte/icons/shield-check';
</script>

<svelte:head>
	<title>Kebijakan Privasi · Arabisa</title>
	<meta
		name="description"
		content="Kebijakan Privasi aplikasi Arabisa: 100% offline dan tidak mengumpulkan data pribadi pengguna."
	/>
</svelte:head>

<main
	class="mx-auto flex min-h-dvh w-full max-w-xl flex-col px-4 pt-5 pb-[calc(7rem+var(--safe-area-inset-bottom,env(safe-area-inset-bottom,0px)))] sm:px-5 sm:pb-[calc(6rem+var(--safe-area-inset-bottom,env(safe-area-inset-bottom,0px)))]"
>
	<header class="flex items-center gap-3">
		<a
			id="back-to-pengaturan"
			href={resolve('/pengaturan')}
			class="-ml-2 grid size-11 shrink-0 place-items-center rounded-xl text-ink-soft transition-colors hover:bg-paper-sunk hover:text-ink"
			aria-label="Kembali ke halaman Pengaturan"
		>
			<ArrowLeft size={22} aria-hidden="true" />
		</a>
		<div class="min-w-0 flex-1">
			<h1 class="truncate text-lg leading-tight font-semibold text-ink">Kebijakan Privasi</h1>
			<p class="text-xs text-ink-faint">Terakhir diperbarui: 19 Desember 2026</p>
		</div>
	</header>

	<article
		class="mt-5 space-y-5 rounded-2xl bg-paper-raised p-4 text-sm leading-relaxed text-ink-soft shadow-card sm:p-5"
	>
		<div class="flex items-start gap-3 rounded-xl bg-good-wash p-3.5 text-ink">
			<ShieldCheck size={20} class="mt-0.5 shrink-0 text-good" aria-hidden="true" />
			<p class="text-xs leading-relaxed">
				<strong class="font-semibold">Ringkasan:</strong> Arabisa berjalan 100% secara offline. Kami tidak
				mengumpulkan, menyimpan di server, melacak, atau membagikan data pribadi apa pun dari perangkatmu.
			</p>
		</div>

		<section class="space-y-2">
			<h2 class="text-base font-semibold text-ink">1. Pengumpulan Data Pribadi</h2>
			<p>
				Aplikasi <strong class="font-semibold text-ink">Arabisa</strong> (<code
					>com.mhk.arabisa</code
				>) tidak mengumpulkan informasi pribadi apa pun seperti nama, alamat email, nomor telepon,
				lokasi geografis, maupun pengenal perangkat. Aplikasi ini dapat digunakan sepenuhnya tanpa
				pendaftaran akun.
			</p>
		</section>

		<section class="space-y-2">
			<h2 class="text-base font-semibold text-ink">2. Penyimpanan Data Lokal di Perangkat</h2>
			<p>
				Seluruh catatan progres belajarmu, meliputi topik pelajaran yang selesai, progres hafalan
				<em>flashcard</em> (Leitner box), kosakata yang disimpan, daftar soal latihan yang perlu
				diulang, runtutan hari belajar (<em>streak</em>), kecepatan audio pelafalan, serta pilihan
				tema tampilan terang atau gelap, disimpan secara lokal di penyimpanan internal perangkatmu (<code
					>localStorage</code
				>).
			</p>
			<p>
				Data tersebut tidak pernah dikirim ke server mana pun dan dapat kamu hapus kapan saja dengan
				menghapus data aplikasi melalui pengaturan perangkat atau mencopot pemasangan (<em
					>uninstall</em
				>) aplikasi. Kamu juga dapat mengekspor dan memulihkan salinan progres secara manual dalam
				format JSON di perangkatmu sendiri melalui halaman Pengaturan.
			</p>
		</section>

		<section class="space-y-2">
			<h2 class="text-base font-semibold text-ink">3. Layanan Pihak Ketiga, Analitik & Iklan</h2>
			<p>
				Arabisa tidak menggunakan layanan analitik pihak ketiga, perangkat pelacak (<em>tracker</em
				>), maupun jaringan periklanan. Seluruh materi pelajaran, kosakata, audio pelafalan, latihan
				soal, dan huruf bahasa Arab telah dikemas langsung di dalam aplikasi.
			</p>
		</section>

		<section class="space-y-2">
			<h2 class="text-base font-semibold text-ink">4. Privasi Anak-Anak</h2>
			<p>
				Karena Arabisa tidak mengumpulkan data pribadi apa pun dari penggunanya, aplikasi ini aman
				digunakan oleh pelajar dari berbagai kalangan usia tanpa risiko pengumpulan data anak di
				bawah umur.
			</p>
		</section>

		<section class="space-y-2">
			<h2 class="text-base font-semibold text-ink">5. Perubahan Kebijakan Privasi</h2>
			<p>
				Apabila di masa mendatang terdapat pembaruan pada kebijakan privasi ini, perubahan tersebut
				akan dicantumkan pada halaman ini dan diperbarui melalui rilis pembaruan aplikasi.
			</p>
		</section>

		<section class="space-y-2 border-t border-line pt-4">
			<h2 class="text-base font-semibold text-ink">6. Kontak</h2>
			<p>
				Jika kamu memiliki pertanyaan mengenai Kebijakan Privasi ini, silakan hubungi pengembang
				melalui email di
				<a
					href="mailto:mhafidk@gmail.com"
					class="font-semibold text-accent-ink underline underline-offset-2">mhafidk@gmail.com</a
				>.
			</p>
		</section>
	</article>
</main>
