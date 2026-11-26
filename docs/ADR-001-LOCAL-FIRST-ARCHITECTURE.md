# ADR-001: Adopsi Arsitektur Local-First (FreeKasir Pattern) untuk OpenCRM

* **Status**: Approved
* **Tanggal**: 2026-10-10
* **Pembuat Keputusan**: Basim & Morel (Systems Architect)

---

## 1. Konteks & Masalah
Arsitektur awal OpenCRM dibangun menggunakan pola SaaS konvensional terpusat:
* Backend: Bun + ElysiaJS + BullMQ worker + cron scheduler.
* Database: PostgreSQL 16 + ekstensi `pgvector` untuk embedding AI.
* Cache & Queue: Redis 7.
* Frontend: TanStack Start SSR via Nitro server.

### Friction & Trade-off:
1. **Biaya Infrastruktur Tinggi**: Menjalankan VPS untuk menampung PostgreSQL, Redis, dan Bun worker memakan biaya bulanan yang membengkak seiring bertambahnya pengguna gratisan.
2. **Ketergantungan Internet Penuh**: Pengguna tidak dapat membuka kontak, riwayat transaksi, atau katalog produk saat sinyal internet drop.
3. **Benchmarking FreeKasir (`jipraks/kasirgratisan`)**: FreeKasir berhasil melayani ribuan UMKM di seluruh Indonesia dengan biaya server developer **Rp 0** karena mengadopsi model *Client-Side IndexedDB* + *Static PWA* + *Capacitor Android APK*, lalu memonetisasi fitur *multi-device cloud sync* dan *WA Order*.

---

## 2. Keputusan Arsitektur (The Decision)
Kami memutuskan untuk merombak arsitektur OpenCRM ke **Model Hybrid Local-First**:

1. **Client-Side Core Storage**:
   * Seluruh entitas CRM (Kontak, Pipeline Leads, Canned Responses, Katalog Produk, Formulir, Riwayat Chat) disimpan di browser/device pengguna menggunakan **IndexedDB via Dexie.js**.
2. **Dual Zero-Cost WhatsApp Connectors**:
   * *Local Companion (Gratis)*: Executable mini portabel di PC lokal admin untuk menjaga koneksi WhatsApp Baileys langsung ke browser via localhost. Biaya server pengembang: Rp 0.
   * *Meta Cloud API Direct (Gratis)*: Pengguna memakai kredensial resmi milik sendiri, webhook di-relay oleh Cloudflare Worker free-tier.
3. **Client-Side Knowledge Retrieval & BYOK AI**:
   * Dokumen FAQ/Knowledge Base disimpan di IndexedDB lokal. Pencarian dokumen menggunakan text search / in-memory local embeddings (tanpa server `pgvector`).
   * Eksekusi LLM memakai *Bring Your Own Key* (Google Gemini / OpenAI / Groq) langsung dari perangkat pengguna.
4. **Pure Static Packaging**:
   * Menghilangkan runtime server SSR Nitro. Frontend di-build sebagai pure static SPA + PWA (`vite-plugin-pwa`) dan di-host di Cloudflare Pages (Rp 0 server).
   * Mempersiapkan wrapper Capacitor untuk rilis Android APK ke Google Play Store.
5. **Freemium Monetization Model**:
   * Tier Gratis: 100% offline-ready, 1 perangkat, backup/restore via file `.opencrm` (JSON).
   * Tier Berbayar: Multi-device real-time sync (Cloudflare D1 / Durable Objects), Hosted 24/7 Cloud WhatsApp Gateway, dan Managed AI Token Packs.

---

## 3. Konsekuensi & Mitigasi

### Keuntungan:
* **Zero Server Burn Rate**: Biaya server developer tetap Rp 0 bahkan jika jumlah pengguna gratis melonjak puluhan ribu.
* **Kedaulatan Data (Data Privacy)**: Data pelanggan UMKM tersimpan privat di perangkat mereka sendiri, bukan di server pihak ketiga.
* **Kecepatan & Offline Resiliency**: Operasi CRUD berlangsung instan (<5ms) karena query langsung ke memori lokal/IndexedDB.

### Tantangan & Mitigasi:
* **Risiko Storage Browser Terhapus**:
  * *Mitigasi*: Request `navigator.storage.persist()`, sediakan fitur export/import `.opencrm` yang mudah, dan tampilkan banner pengingat backup periodik.
* **WhatsApp Standby 24/7 pada Tier Gratis**:
  * *Mitigasi*: Pengguna gratis menjalankan Local Companion di laptop/PC kasir mereka saat jam kerja, atau menggunakan Meta Cloud API resmi. Jika ingin bot menyala 24/7 tanpa laptop hidup, mereka diarahkan ke paket langganan Hosted Relay.
