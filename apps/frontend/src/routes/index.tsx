import { createFileRoute, useNavigate } from '@tanstack/react-router'
import {
	ArrowRight,
	MessageCircle,
	RefreshCw,
	Zap,
} from 'lucide-react'
import { useState } from 'react'
import { seedInitialDataIfEmpty } from '@/lib/db'

export const Route = createFileRoute('/')({
	component: FreeClosingLandingPage,
})

function FreeClosingLandingPage() {
	const navigate = useNavigate()
	const [isSeeding, setIsSeeding] = useState(false)

	const handleOpenApp = async () => {
		setIsSeeding(true)
		try {
			await seedInitialDataIfEmpty()
			if (typeof localStorage !== 'undefined') {
				localStorage.setItem('freeclosing_mode', 'local_first')
				localStorage.setItem('scalechat_token', 'local_offline_token')
				localStorage.setItem('scalechat_app_id', 'freeclosing-local')
				localStorage.setItem('scalechat_org_slug', 'freeclosing')
				localStorage.setItem(
					'scalechat_user',
					JSON.stringify({
						id: 'owner',
						name: 'Muhamad Basim',
						email: 'muhamad@basim.id',
						role: 'admin',
					})
				)
			}
			navigate({ to: '/dashboard' })
		} catch (err) {
			console.error('Failed to initialize local workspace:', err)
			navigate({ to: '/dashboard' })
		} finally {
			setIsSeeding(false)
		}
	}

	return (
		<div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-slate-950">
			{/* Top Bar - Functional telemetry, no rainbow gradients */}
			<div className="bg-slate-900 border-b border-slate-800 px-4 py-2 text-center text-xs text-slate-300 flex items-center justify-center gap-2">
				<span className="font-mono text-[11px] text-emerald-400 font-semibold px-2 py-0.5 rounded bg-emerald-950/80 border border-emerald-800/60">
					Claude Sonnet 5 Engine
				</span>
				<span>Arsitektur Local-First mandiri. Biaya server Rp 0 untuk operasional UMKM.</span>
			</div>

			{/* Navigation Header */}
			<header className="border-b border-slate-800 bg-slate-950/95 sticky top-0 z-50">
				<div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
					<div className="flex items-center gap-3">
						<div className="w-9 h-9 rounded-lg bg-emerald-600 flex items-center justify-center text-slate-950 font-bold shadow-sm">
							<MessageCircle className="w-5 h-5 text-white" />
						</div>
						<div>
							<div className="flex items-center gap-2">
								<span className="font-bold text-base text-white tracking-tight">FreeClosing</span>
								<span className="text-[10px] font-mono uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-slate-800 text-emerald-400 border border-slate-700">
									Local-First
								</span>
							</div>
							<span className="text-[11px] text-slate-400 font-mono">freeclosing.basim.id</span>
						</div>
					</div>

					<div className="hidden md:flex items-center gap-6 text-xs text-slate-300 font-medium">
						<a href="#alur-kerja" className="hover:text-white transition-colors">Alur Approval</a>
						<a href="#arsitektur" className="hover:text-white transition-colors">Arsitektur Claude</a>
						<a href="#perbandingan" className="hover:text-white transition-colors">Perbandingan</a>
						<a href="#spesifikasi" className="hover:text-white transition-colors">Spesifikasi</a>
					</div>

					<div className="flex items-center gap-3">
						<button
							onClick={handleOpenApp}
							disabled={isSeeding}
							className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-semibold text-xs transition-colors shadow-sm active:scale-95 cursor-pointer disabled:opacity-50"
						>
							{isSeeding ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Zap className="w-3.5 h-3.5" />}
							<span>Buka Aplikasi</span>
						</button>
					</div>
				</div>
			</header>

			{/* Hero Section - Solid contrast, no blurred radial orbs */}
			<main className="flex-1">
				<section className="pt-14 pb-16 md:pt-20 md:pb-24 border-b border-slate-800/80">
					<div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
						<div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-slate-900 border border-slate-800 text-xs text-slate-300 mb-6 font-mono">
							<span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
							<span>Model Produksi: Claude Sonnet 5 &amp; Haiku 4.5</span>
						</div>

						<h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
							Asisten WhatsApp untuk Tim Sales Closing Cepat. Data Lokal, Tanpa Biaya Server.
						</h1>

						<p className="mt-5 text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
							FreeClosing mencatat riwayat pembeli, menyinkronkan stok produk, dan menyusun draf penawaran WhatsApp otomatis menggunakan penalaran Claude. Draf diperiksa oleh operator manusia sebelum terkirim ke pelanggan.
						</p>

						<div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
							<button
								onClick={handleOpenApp}
								disabled={isSeeding}
								className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-sm transition-colors cursor-pointer shadow-md"
							>
								<span>Buka Workspace Gratis</span>
								<ArrowRight className="w-4 h-4" />
							</button>

							<a
								href="#alur-kerja"
								className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 font-medium text-sm transition-colors"
							>
								<span>Pelajari Alur Approval</span>
							</a>
						</div>

						<div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3 text-left max-w-3xl mx-auto pt-6 border-t border-slate-900 text-xs text-slate-400">
							<div className="p-3 rounded-lg bg-slate-900/50 border border-slate-800/60">
								<div className="text-slate-200 font-semibold mb-1">01. Biaya Server</div>
								<div>Rp 0 seumur hidup untuk single-device</div>
							</div>
							<div className="p-3 rounded-lg bg-slate-900/50 border border-slate-800/60">
								<div className="text-slate-200 font-semibold mb-1">02. Penyimpanan</div>
								<div>IndexedDB lokal via Dexie.js</div>
							</div>
							<div className="p-3 rounded-lg bg-slate-900/50 border border-slate-800/60">
								<div className="text-slate-200 font-semibold mb-1">03. Kendali Kirim</div>
								<div>Human approval gate 1-klik</div>
							</div>
							<div className="p-3 rounded-lg bg-slate-900/50 border border-slate-800/60">
								<div className="text-slate-200 font-semibold mb-1">04. Kecepatan Draf</div>
								<div>Kurang dari 1.5 detik dengan cache</div>
							</div>
						</div>
					</div>
				</section>

				{/* Alur Kerja Section - Grounded UI simulation */}
				<section id="alur-kerja" className="py-16 bg-slate-900/40 border-b border-slate-800">
					<div className="max-w-4xl mx-auto px-4 sm:px-6">
						<div className="mb-8 text-left">
							<span className="text-xs font-mono font-semibold uppercase tracking-wider text-emerald-400">Mekanisme Kontrol</span>
							<h2 className="text-xl sm:text-2xl font-bold text-white mt-1">
								Draf Disiapkan Berdasarkan Data Riil, Dikirim Hanya Setelah Disetujui
							</h2>
							<p className="mt-2 text-xs sm:text-sm text-slate-400">
								Sistem membaca riwayat chat dan ketersediaan stok di memori lokal. Jawaban disajikan dalam kartu pratinjau untuk ditinjau oleh operator toko.
							</p>
						</div>

						{/* Mocked WhatsApp & Claude Interface */}
						<div className="bg-slate-950 rounded-xl border border-slate-800 shadow-xl overflow-hidden text-left">
							<div className="bg-slate-900 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
								<div className="flex items-center gap-3">
									<div className="w-7 h-7 rounded-full bg-slate-700 flex items-center justify-center font-mono font-bold text-xs text-slate-200">
										BS
									</div>
									<div>
										<div className="text-xs font-semibold text-white">Budi Santoso (0812-3456-7890)</div>
										<div className="text-[10px] text-emerald-400 font-mono">Lead Terverifikasi • Tahap Follow-Up</div>
									</div>
								</div>
								<div className="flex items-center gap-2">
									<span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
										Claude Sonnet 5
									</span>
								</div>
							</div>

							<div className="p-4 sm:p-5 space-y-4 font-sans text-xs sm:text-sm">
								{/* Inbound Message */}
								<div className="max-w-md">
									<div className="text-[10px] text-slate-500 mb-1 font-mono">Pesan Pelanggan WhatsApp (14:32 WIB)</div>
									<div className="bg-slate-900 p-3.5 rounded-lg border border-slate-800 text-slate-200 leading-relaxed">
										Halo Kak, kopi arabika 250g masih ready 2 bungkus? Bisa sekalian cek ongkir ke Sukmajaya Depok?
									</div>
								</div>

								{/* AI Review Card */}
								<div className="bg-slate-900/90 border border-slate-700 rounded-lg p-4 space-y-3">
									<div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
										<div className="text-xs font-semibold text-white flex items-center gap-2">
											<span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
											<span>Rekomendasi Draf Balasan</span>
										</div>
										<div className="text-[11px] font-mono text-slate-400">
											Akurasi Data: 96% • Stok: 45 pack
										</div>
									</div>

									<div className="bg-slate-950 p-3 rounded border border-slate-800 text-slate-200 leading-relaxed font-sans">
										Halo Kak Budi, Kopi Arabika 250g ready Kak. Untuk 2 bungkus totalnya Rp130.000. Ongkir ke Sukmajaya Depok estimasi Rp9.000 via J&amp;T (1 hari sampai). Mau langsung kami siapkan pesanannya sekarang Kak?
									</div>

									<div className="text-[11px] font-mono text-slate-400 bg-slate-950/60 p-2 rounded border border-slate-900">
										Nalar Sistem: Stok produk terverifikasi aman. Total nominal dihitung otomatis. Ajakan aksi diarahkan ke konfirmasi pesanan.
									</div>

									{/* Clean Action Buttons without emojis */}
									<div className="pt-2 flex flex-wrap items-center gap-2">
										<button
											onClick={handleOpenApp}
											className="px-3.5 py-1.5 rounded bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-xs transition-colors cursor-pointer"
										>
											Kirim Balasan
										</button>
										<button
											onClick={handleOpenApp}
											className="px-3.5 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium text-xs transition-colors cursor-pointer border border-slate-700"
										>
											Edit Naskah
										</button>
										<button
											onClick={handleOpenApp}
											className="px-3.5 py-1.5 rounded bg-transparent hover:bg-slate-800 text-slate-400 font-medium text-xs transition-colors cursor-pointer"
										>
											Abaikan
										</button>
									</div>
								</div>
							</div>
						</div>
					</div>
				</section>

				{/* Arsitektur Teknis Claude Section */}
				<section id="arsitektur" className="py-16 max-w-5xl mx-auto px-4 sm:px-6">
					<div className="mb-10 text-left">
						<span className="text-xs font-mono font-semibold uppercase tracking-wider text-emerald-400">Fondasi Mesin Nalar</span>
						<h2 className="text-xl sm:text-2xl font-bold text-white mt-1">
							Dua Lapisan Claude untuk Kecepatan dan Efisiensi Biaya
						</h2>
						<p className="mt-2 text-xs sm:text-sm text-slate-400">
							FreeClosing membagi komputasi menjadi dua tier agar respon tetap instan tanpa boros token.
						</p>
					</div>

					<div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
						{/* Tier 1 */}
						<div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 flex flex-col justify-between">
							<div>
								<div className="flex items-center justify-between mb-3">
									<span className="font-mono text-xs font-bold text-slate-300">Tier 1: Triage Ringan</span>
									<span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-emerald-400 border border-slate-700">
										Claude Haiku 4.5
									</span>
								</div>
								<p className="text-xs text-slate-300 leading-relaxed mb-4">
									Memeriksa pesan masuk dalam waktu kurang dari 800 milidetik. Pesan diklasifikasikan ke dalam kategori Hot Lead, Pertanyaan Produk, Kendala Pengiriman, atau Obrolan Santai. Pesan yang tidak membutuhkan tindak lanjut disaring tanpa memicu pembuatan draf.
								</p>
							</div>
							<div className="text-[11px] font-mono text-slate-400 pt-3 border-t border-slate-800/80">
								Fokus: Latensi sub-detik &amp; proteksi fokus tim sales
							</div>
						</div>

						{/* Tier 2 */}
						<div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 flex flex-col justify-between">
							<div>
								<div className="flex items-center justify-between mb-3">
									<span className="font-mono text-xs font-bold text-slate-300">Tier 2: Sintesis dengan Cache</span>
									<span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-emerald-400 border border-slate-700">
										Claude Sonnet 5
									</span>
								</div>
								<p className="text-xs text-slate-300 leading-relaxed mb-4">
									Katalog produk dan panduan toko disimpan menggunakan fitur Prompt Caching Anthropic. Claude Sonnet 5 menyusun draf penawaran yang sopan dan akurat dengan penghematan biaya token hingga 90% dibanding pengiriman prompt penuh secara berulang.
								</p>
							</div>
							<div className="text-[11px] font-mono text-slate-400 pt-3 border-t border-slate-800/80">
								Fokus: Akurasi data stok, sopan santun bahasa, &amp; efisiensi token
							</div>
						</div>
					</div>
				</section>

				{/* Perbandingan Arsitektur - Structured Data Table */}
				<section id="perbandingan" className="py-16 bg-slate-900/40 border-y border-slate-800">
					<div className="max-w-5xl mx-auto px-4 sm:px-6 text-left">
						<div className="mb-8">
							<span className="text-xs font-mono font-semibold uppercase tracking-wider text-emerald-400">Transparansi Model</span>
							<h2 className="text-xl sm:text-2xl font-bold text-white mt-1">
								Perbandingan Arsitektur: Cloud SaaS Konvensional vs FreeClosing
							</h2>
						</div>

						<div className="overflow-x-auto">
							<table className="w-full text-left text-xs text-slate-300 border border-slate-800 rounded-lg">
								<thead className="bg-slate-900 text-slate-200 font-mono uppercase text-[11px] border-b border-slate-800">
									<tr>
										<th className="py-3 px-4">Parameter</th>
										<th className="py-3 px-4 text-slate-400">Cloud CRM Konvensional</th>
										<th className="py-3 px-4 text-emerald-400 bg-slate-950/80">FreeClosing (Local-First)</th>
									</tr>
								</thead>
								<tbody className="divide-y divide-slate-800/80 font-sans">
									<tr>
										<td className="py-3 px-4 font-semibold text-white">Penyimpanan Database</td>
										<td className="py-3 px-4 text-slate-400">Server terpusat (PostgreSQL/Redis bulanan)</td>
										<td className="py-3 px-4 text-slate-200 bg-slate-950/40 font-medium">IndexedDB browser lokal via Dexie.js</td>
									</tr>
									<tr>
										<td className="py-3 px-4 font-semibold text-white">Biaya Langganan Server</td>
										<td className="py-3 px-4 text-slate-400">Rp 200rb s/d Rp 1.5jt per bulan per pengguna</td>
										<td className="py-3 px-4 text-emerald-400 bg-slate-950/40 font-semibold">Rp 0 (gratis selamanya di 1 perangkat)</td>
									</tr>
									<tr>
										<td className="py-3 px-4 font-semibold text-white">Kedaulatan Data Kontak</td>
										<td className="py-3 px-4 text-slate-400">Tersimpan di server penyedia SaaS</td>
										<td className="py-3 px-4 text-slate-200 bg-slate-950/40 font-medium">100% tersimpan di perangkat pemilik toko</td>
									</tr>
									<tr>
										<td className="py-3 px-4 font-semibold text-white">Risiko Jawaban AI Liar</td>
										<td className="py-3 px-4 text-slate-400">Tinggi (bot berbicara langsung tanpa rem)</td>
										<td className="py-3 px-4 text-slate-200 bg-slate-950/40 font-medium">Nol (wajib persetujuan manusia sebelum kirim)</td>
									</tr>
									<tr>
										<td className="py-3 px-4 font-semibold text-white">Format Pencadangan</td>
										<td className="py-3 px-4 text-slate-400">Terkunci di sistem vendor</td>
										<td className="py-3 px-4 text-slate-200 bg-slate-950/40 font-medium">Ekspor mandiri berkas .freeclosing (JSON)</td>
									</tr>
								</tbody>
							</table>
						</div>
					</div>
				</section>

				{/* Spesifikasi Teknis Ringkas */}
				<section id="spesifikasi" className="py-16 max-w-5xl mx-auto px-4 sm:px-6 text-left">
					<div className="p-6 rounded-xl bg-slate-900/50 border border-slate-800">
						<div className="text-xs font-mono font-semibold uppercase text-emerald-400 mb-2">Informasi Rilis &amp; Lisensi</div>
						<h3 className="text-base font-bold text-white mb-3">Dibangun untuk Kemandirian Usaha Lokal</h3>
						<p className="text-xs text-slate-300 leading-relaxed mb-4">
							FreeClosing adalah perangkat lunak sumber terbuka yang dirancang tanpa ketergantungan API komersial tersembunyi. Pengguna dapat menghubungkan kunci API Anthropic Claude milik sendiri untuk mengaktifkan asisten closing, atau menggunakan seluruh fitur kontak dan kanban penjualan secara luring tanpa koneksi internet.
						</p>
						<div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-400 pt-3 border-t border-slate-800">
							<div>Versi: 2.1.0 (Produksi)</div>
							<div>Arsitektur: React 18 + Dexie.js + Vite</div>
							<div>Hosting: Cloudflare Pages Edge</div>
							<div>Kontak Pengembang: muhamad@basim.id</div>
						</div>
					</div>
				</section>
			</main>

			{/* Footer - Minimalist & Grounded */}
			<footer className="border-t border-slate-800 bg-slate-950 py-8">
				<div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-sans">
					<div>
						<span className="font-semibold text-slate-400">FreeClosing</span>
						<span className="ml-2">Sistem asisten closing penjualan WhatsApp untuk UMKM Indonesia.</span>
					</div>

					<div className="flex items-center gap-3 font-mono text-[11px]">
						<span>Muhamad Basim</span>
						<span>•</span>
						<a href="mailto:muhamad@basim.id" className="text-slate-400 hover:text-emerald-400 transition-colors">
							muhamad@basim.id
						</a>
						<span>•</span>
						<span>Tangerang Selatan, Indonesia</span>
					</div>
				</div>
			</footer>
		</div>
	)
}
