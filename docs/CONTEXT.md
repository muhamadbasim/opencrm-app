# Project Context & Domain Model: FreeClosing (formerly OpenCRM)

## 1. Domain Overview & Purpose
**FreeClosing** (`freeclosing.basim.id`) adalah asisten closing penjualan WhatsApp dan CRM percakapan untuk UMKM, toko online, dan tim sales Indonesia yang mengadopsi model **"Arsitektur Gratis" ala FreeKasir (jipraks/kasirgratisan)**.
Tujuan utama:
1. Menyediakan aplikasi manajemen kontak, follow-up, dan draf balasan AI yang 100% gratis dijalankan untuk single-device/UMKM dengan biaya infrastruktur developer **Rp 0** (zero database server bills).
2. Memposisikan produk secara strategis sebagai **Human-in-the-Loop AI Commerce Co-pilot** bertenaga Claude (Anthropic) untuk memenangkan program **Claude for Startups**.

* **Website Domain**: `https://freeclosing.basim.id` (Cloudflare Pages)
* **Company Domain Email**: `muhamad@basim.id` (Cloudflare Email Routing)

---

## 2. Canonical Domain Terms

| Canonical Term | Definisi / Makna Domain | Jangan Tertukar Dengan |
| :--- | :--- | :--- |
| **FreeClosing** | Brand resmi produk: Asisten AI bantu CS cepat closing di WhatsApp dengan kontrol manusia 1-klik. | Bot auto-reply kaku atau chatbot broadcast spam. |
| **Local-First CRM** | Paradigma di mana seluruh master data (kontak, pipeline, tag, template pesan, produk, riwayat chat) disimpan dan dieksekusi secara lokal di perangkat klien (IndexedDB via Dexie.js / PWA). | Cloud SaaS konvensional yang mewajibkan server database terpusat (PostgreSQL/Redis). |
| **Active Stream vs Passive POS** | Karakteristik CRM yang memerlukan koneksi duplex aktif untuk menerima pesan masuk pelanggan 24/7. | POS Kasir yang hanya mencatat transaksi pasif saat kasir mengetik. |
| **Local Bridge** | Konektor WhatsApp (Baileys/WABA) yang berjalan langsung di environment pengguna (desktop/lokal/PWA). | Server gateway terpusat milik penyedia SaaS. |
| **Cloud Relay (Managed Bridge)** | Layanan opsional cloud untuk menjaga koneksi WhatsApp tetap standby 24/7 dan menyinkronkan chat ke banyak staf (fitur berbayar/freemium). | Server database utama aplikasi. |
| **BYOK (Bring Your Own Key)** | Pengguna memakai API key AI mereka sendiri (Claude/Gemini/Groq) untuk draf otomatis. | Model token terpusat yang ditagihkan ke developer. |
| **One-Click Vault** | Format pencadangan file lokal `.freeclosing` (JSON terenkripsi) untuk migrasi atau proteksi mandiri. | Database dump MySQL/PostgreSQL konvensional. |

---

## 3. Core Architectural Constraints
1. **Zero Server Bill for Free Tier**: Core aplikasi dapat di-serve sebagai static SPA/PWA (Cloudflare Pages / Vercel / GitHub Pages) dengan biaya hosting Rp 0 bagi developer.
2. **Offline-Capable Master Data**: Kontak, katalog, canned responses, pipeline, dan data transaksi tetap bisa diakses dan diedit tanpa internet.
3. **Data Sovereignty**: Data pelanggan tersimpan di perangkat pengguna sendiri secara privat, meningkatkan kepercayaan privasi pengguna.
4. **Android APK & PWA Parity**: Single codebase frontend yang dapat diakses langsung via web browser desktop/mobile sekaligus dibungkus rapi ke Android APK (Capacitor).

---

## 4. Current State & Decision Log
* **[Decided - 2026-10-10]**: Mengadopsi **Model Hybrid Local-First (FreeKasir Pattern)**. Core CRM (kontak, pipeline, katalog, riwayat obrolan) berjalan di sisi klien (IndexedDB) dengan zero-cost server hosting.
* **[Decided - 2026-10-10]**: Arsitektur konektivitas WhatsApp mengusung **Dual Zero-Cost Connectors**:
  1. *Local Companion (Scan QR / Baileys)*: Berjalan di komputer/laptop pengguna sendiri (single-binary lokal), direct connection ke browser PWA. Biaya server pengembang: Rp 0.
  2. *Meta Cloud API Direct (WABA)*: Pengguna memakai kredensial resmi milik sendiri, webhook ditampung Cloudflare Worker free tier. Biaya server pengembang: Rp 0.
  3. *Hosted Cloud Bridge (Monetisasi)*: Layanan cloud relay 24/7 terkelola bagi pengguna yang ingin bot/WA menyala tanpa menghidupkan laptop lokal.
* **[Decided - 2026-10-10]**: Mekanisme AI Chatbot & Knowledge Base mengadopsi **BYOK (Bring Your Own Key) + Client-Side Semantic/Text Search**:
  1. *Local Knowledge Store*: Dokumen FAQ & katalog produk tersimpan di IndexedDB pengguna.
  2. *Zero-Server Retrieval*: Pencarian dokumen dilakukan di sisi klien (BM25 / in-memory local embeddings), mengeliminasi ketergantungan pada server eksternal `pgvector`.
  3. *Zero-Cost LLM Execution*: Request diarahkan langsung dari browser/local bridge ke provider AI pengguna (Google Gemini, OpenAI, Groq, OpenRouter). Biaya token developer: Rp 0.
  4. *Monetisasi*: Add-on paket token AI terkelola (Managed AI Auto-Pilot) untuk pengguna non-teknis.
* **[Decided - 2026-10-10]**: Strategi Backup & Sinkronisasi mengadopsi **Two-Tier Model (Offline File-Vault + Freemium Cloud Sync)**:
  1. *Tier Gratis (Local File-Vault)*: Proteksi `navigator.storage.persist()`, backup/restore instan via export/import file `.opencrm` (JSON), dan pengingat backup periodik.
  2. *Tier Berbayar (Multi-Device Sync)*: Sinkronisasi real-time multi-device/multi-staff via Cloudflare D1/WebSockets terenkripsi ujung-ke-ujung (E2EE) sebagai penopang monetisasi utama.
* **[Decided - 2026-10-10]**: Frontend Stack & Packaging beralih ke **Pure Client-Side SPA + PWA (Vite + Workbox) + Capacitor Android APK**:
  1. Menghapus ketergantungan SSR Nitro server, menghasilkan output statis murni yang di-host di Cloudflare Pages (Rp 0 server).
  2. Mengintegrasikan `vite-plugin-pwa` untuk instalasi offline homescreen PWA.
  3. Menyiapkan wrapper Capacitor untuk mendistribusikan aplikasi sebagai native Android APK di Google Play Store (identik dengan FreeKasir).
