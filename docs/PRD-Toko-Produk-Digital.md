# Product Requirements Document (PRD)
## Aplikasi Katalog & Storefront Produk Digital

| | |
|---|---|
| **Versi** | 1.0 |
| **Tanggal** | 28 Juni 2026 |
| **Owner / Admin** | 1 admin (pemilik produk) |
| **Status** | Draft |

---

## 1. Latar Belakang & Ringkasan

Aplikasi ini adalah **storefront/katalog** untuk menampilkan berbagai produk digital yang dijual oleh 1 admin (pemilik). Aplikasi **tidak menangani transaksi pembayaran sama sekali** — proses checkout & payment didelegasikan penuh ke **Scalev**. Ketika pengunjung (calon pembeli) menekan tombol "Beli", mereka akan diarahkan (redirect) ke link checkout Scalev yang sudah disiapkan untuk masing-masing produk.

Data produk dikelola lewat **Google Sheets**, sehingga admin bisa menambah/mengedit/menghapus produk hanya dengan mengubah spreadsheet — tanpa perlu dashboard admin/CMS terpisah.

### 1.1 Masalah yang Diselesaikan
- Admin butuh tempat memajang banyak produk digital secara rapi & profesional tanpa membangun sistem e-commerce penuh (cart, payment, invoice, dll) — karena itu sudah ditangani Scalev.
- Admin ingin mengelola katalog produk dengan cara yang familiar (spreadsheet) tanpa perlu belajar CMS baru.

### 1.2 Yang BUKAN Tujuan Aplikasi Ini
- Bukan marketplace multi-tenant (tidak ada konsep "toko orang lain").
- Tidak ada sistem keranjang belanja (cart), checkout, atau payment gateway internal.
- Tidak ada sistem akun/login untuk pembeli.
- Tidak ada manajemen stok/inventory transaksional (stok hanya sebagai status tampilan, bukan dikurangi otomatis oleh sistem).

---

## 2. Target Pengguna

| Peran | Deskripsi | Akses |
|---|---|---|
| **Admin (Anda)** | Pemilik & satu-satunya pengelola produk | Mengedit Google Sheets langsung. Tidak perlu login ke aplikasi (tidak ada dashboard admin). |
| **Visitor / Calon Pembeli** | Publik umum yang mengunjungi website | Hanya bisa browsing, melihat detail produk, dan klik tombol beli → redirect ke Scalev |

---

## 3. Lingkup (Scope)

### 3.1 In-Scope (MVP)
1. Halaman katalog/listing semua produk digital (grid/list).
2. Filter/kategori produk.
3. Pencarian produk sederhana (search by nama).
4. Halaman detail produk (deskripsi, harga, gambar, dll).
5. Tombol "Beli Sekarang" → redirect ke link Scalev sesuai produk.
6. Data produk bersumber dari Google Sheets (real-time/near real-time).
7. Tampilan responsif (desktop & mobile web).
8. Status produk: Aktif / Tidak Aktif / Sold Out (dikontrol manual dari Sheet).

### 3.2 Out-of-Scope (MVP)
- Sistem login/akun member.
- Keranjang belanja multi-produk.
- Payment gateway internal apa pun (full di-handle Scalev).
- Mobile app native (Android/iOS) — hanya web.
- Review/rating produk, wishlist, notifikasi, dsb (bisa jadi fase selanjutnya).
- Multi-admin / multi-vendor.

---

## 4. User Flow

```
Visitor membuka website
        │
        ▼
Halaman Katalog (list semua produk dari Google Sheets)
        │
        ├── Bisa search / filter kategori
        │
        ▼
Klik salah satu produk
        │
        ▼
Halaman Detail Produk
 (nama, deskripsi, harga, gambar, benefit, dll)
        │
        ▼
Klik tombol "Beli Sekarang"
        │
        ▼
Redirect ke link checkout Scalev (tab baru/sama)
        │
        ▼
Proses pembayaran & delivery produk
   ditangani 100% oleh Scalev
```

---

## 5. Functional Requirements

### 5.1 Halaman Katalog (Homepage)
- Menampilkan grid produk: gambar thumbnail, nama, harga, badge kategori, badge status (mis. "Sold Out").
- Produk dengan status `inactive` di Sheet **tidak ditampilkan** sama sekali di katalog.
- Produk dengan status `sold_out` tetap tampil tapi tombol beli disable/diganti label, sesuai keputusan desain.
- Sorting dasar (opsional): terbaru, harga terendah/tertinggi.
- Filter by kategori (dropdown atau tab/chips).
- Search bar (filter nama produk secara client-side atau server-side).

### 5.2 Halaman Detail Produk
- URL unik per produk (slug, contoh: `/produk/nama-produk`).
- Menampilkan: nama, gambar (bisa lebih dari 1), deskripsi lengkap (mendukung format paragraf/list), harga (dengan opsi harga coret/diskon), kategori, dan benefit/fitur produk.
- Tombol **"Beli Sekarang"** yang membuka link Scalev sesuai kolom `scalev_link` di Sheet (disarankan dibuka di tab baru: `target="_blank"`).
- Jika status `sold_out` atau `inactive` → tombol beli disembunyikan/disable dengan pesan yang sesuai.

### 5.3 Sumber Data Produk — Google Sheets
- Satu Google Sheet sebagai "database" utama, dibaca via **Google Sheets API** (service account, read-only).
- Setiap baris = 1 produk. Lihat struktur kolom di bagian [6. Struktur Data](#6-struktur-data-google-sheets).
- Perubahan di Sheet (tambah/edit/hapus baris, ubah status) akan tercermin di website dalam rentang waktu singkat (lihat strategi cache di bagian Teknis).
- Admin **tidak perlu** akses ke kode/dashboard — cukup edit Sheet.

### 5.4 Redirect ke Scalev
- Setiap baris produk punya 1 kolom `scalev_link` (URL checkout produk tersebut di Scalev).
- Tombol beli = simple link/anchor ke URL tersebut, tidak ada logic tambahan (tidak ada cart, tidak ada multi-produk checkout).
- Jika kolom `scalev_link` kosong → tombol beli otomatis disable, untuk mencegah broken link.

### 5.5 Kategori
- Kategori diambil dari kolom `category` di Sheet (bukan tabel master terpisah, demi kesederhanaan).
- Halaman bisa generate filter kategori otomatis dari nilai unik kolom tersebut.

---

## 6. Struktur Data (Google Sheets)

Sheet: **`products`**

| Kolom | Tipe | Wajib | Keterangan |
|---|---|---|---|
| `id` | string/number | ✅ | ID unik produk |
| `slug` | string | ✅ | Untuk URL detail produk, harus unik |
| `name` | string | ✅ | Nama produk |
| `category` | string | ✅ | Nama kategori |
| `price` | number | ✅ | Harga jual (tampil) |
| `compare_price` | number | ❌ | Harga "coret" sebelum diskon (opsional) |
| `short_description` | string | ❌ | Untuk kartu produk di katalog |
| `description` | string (long text/markdown) | ✅ | Deskripsi lengkap di halaman detail |
| `image_url` | string (URL) | ✅ | Gambar utama |
| `gallery_urls` | string (comma-separated URLs) | ❌ | Gambar tambahan |
| `scalev_link` | string (URL) | ✅ | Link checkout Scalev |
| `status` | enum: `active` / `inactive` / `sold_out` | ✅ | Kontrol tampil/tidak |
| `is_featured` | boolean | ❌ | Untuk highlight produk tertentu |
| `created_at` | date | ❌ | Untuk sorting "terbaru" |

> **Catatan:** Gambar disarankan diupload ke layanan hosting gambar (mis. Google Drive dengan link publik, Cloudinary, atau folder `public` di hosting) lalu diisi URL-nya di Sheet — bukan upload file langsung ke Sheet.

---

## 7. Arsitektur Teknis (Sesuai Preferensi: Custom Code + Website)

### 7.1 Rekomendasi Stack
| Layer | Rekomendasi | Alasan |
|---|---|---|
| Framework | **Next.js (React)** | SEO-friendly (SSR/SSG/ISR), cocok untuk katalog publik |
| Styling | Tailwind CSS | Cepat untuk build UI custom |
| Data Source | Google Sheets API v4 (`googleapis` library) via **Service Account** | Read-only, aman, tidak perlu OAuth interaktif |
| Hosting | Vercel | Native support Next.js, gratis untuk skala kecil |
| Gambar | Next.js Image Optimization / Cloudinary (opsional) | Performance |

### 7.2 Strategi "Live" Data dari Google Sheets
Karena Google Sheets tidak punya webhook native, ada 2 opsi (boleh dipilih sesuai kebutuhan kecepatan update vs efisiensi):

1. **ISR (Incremental Static Regeneration)** — *Direkomendasikan untuk MVP*
   - Data di-fetch & di-cache, lalu auto-regenerate setiap interval tertentu (mis. setiap 60 detik).
   - Pro: cepat, hemat API quota.
   - Kontra: ada delay maksimal seinterval revalidate sebelum perubahan tampil.

2. **On-demand Revalidation**
   - Sediakan 1 API route rahasia (mis. `/api/revalidate?secret=xxx`) yang admin panggil (lewat bookmark/shortcut) setiap kali selesai edit Sheet, untuk trigger update instan.
   - Bisa dikombinasikan dengan opsi 1 sebagai fallback.

> Untuk kebutuhan "real-time langsung tanpa delay", bisa pakai SSR tanpa cache — tapi ini akan memboroskan quota Google Sheets API jika traffic tinggi. **Disarankan kombinasi ISR (60–300 detik) + tombol/endpoint revalidate manual.**

### 7.3 Keamanan
- Service Account Google Sheets diberi akses **read-only** ke Sheet.
- Credential service account disimpan sebagai environment variable, tidak pernah di-commit ke repo/expose ke client.
- Tidak ada endpoint write ke Sheet dari aplikasi (admin edit langsung di Google Sheets UI).

---

## 8. Non-Functional Requirements

| Kategori | Requirement |
|---|---|
| **Performance** | Halaman katalog & detail load < 2 detik (dengan caching/ISR) |
| **SEO** | Tiap produk punya meta title/description unik, URL slug rapi, sitemap.xml otomatis |
| **Responsive** | Tampil optimal di mobile, tablet, desktop |
| **Reliability** | Jika Google Sheets API gagal diakses, tampilkan data hasil cache terakhir (graceful fallback), bukan error blank page |
| **Maintainability** | Admin bisa kelola 100% konten produk tanpa sentuh kode |

---

## 9. Sitemap / Daftar Halaman

1. `/` — Homepage / Katalog semua produk
2. `/produk/[slug]` — Detail produk
3. `/kategori/[kategori]` — (opsional) Listing produk per kategori
4. `/tentang` — (opsional) About/contact info
5. `/sitemap.xml`, `/robots.txt` — SEO

---

## 10. Metrik Keberhasilan (Success Metrics)

- Waktu admin menambah produk baru: **< 2 menit** (cukup isi 1 baris di Sheet).
- Tidak ada broken link tombol beli (link Scalev kosong/invalid harus tidak tampil tombolnya).
- Page load time katalog & detail sesuai target performance.
- Bounce rate rendah di halaman detail produk (indikasi UX baik sebelum redirect ke Scalev).

---

## 11. Risiko & Asumsi

| Risiko/Asumsi | Mitigasi |
|---|---|
| Format data di Sheet berantakan (typo kolom, harga bukan angka, dll) | Validasi & sanitasi data saat fetch; siapkan dokumentasi/template Sheet yang baku untuk admin |
| Google Sheets API quota terlampaui jika traffic tinggi | Strategi caching (ISR) di bagian 7.2 |
| Admin lupa update status produk yang sudah tidak dijual | Pertimbangkan fase berikutnya: auto-expire berdasarkan `created_at` atau reminder |
| Gambar produk hosting terpisah, link bisa rusak | Dokumentasikan cara hosting gambar yang stabil (Cloudinary/Drive public link) |

---

## 12. Fase Pengembangan (Roadmap Singkat)

**Fase 1 — MVP**
- Setup Next.js + integrasi Google Sheets API (read-only)
- Halaman katalog + detail produk + redirect Scalev
- Filter kategori & search dasar
- Deploy ke Vercel

**Fase 2 — Enhancement (opsional, future)**
- Featured products / bestseller section
- Filter harga, sorting lanjutan
- Analytics (klik tombol beli per produk, page views)
- Open Graph image otomatis per produk untuk share di social media

---

## 13. Open Questions (Perlu Diputuskan Sebelum/Selama Development)

- [ ] Apakah perlu domain custom? Sudah ada domain yang akan dipakai?
- [ ] Berapa estimasi jumlah produk di awal (puluhan/ratusan)? — Mempengaruhi keputusan pagination.
- [ ] Apakah perlu dukungan multi-gambar/galeri di detail produk, atau cukup 1 gambar utama?
- [ ] Apakah perlu Google Analytics / Meta Pixel untuk tracking traffic & konversi klik ke Scalev?

---

*Dokumen ini adalah draft v1.0 dan bisa disesuaikan lebih lanjut sesuai diskusi teknis dengan developer.*
