# Toko Produk Digital — Next.js Starter

Starter code katalog produk digital. Data produk diambil dari Google Sheets,
tombol "Beli Sekarang" redirect ke link checkout Scalev. Tidak ada transaksi/payment
yang ditangani di aplikasi ini.

## Struktur Project

```
app/
  page.tsx                 -> Halaman katalog (homepage)
  produk/[slug]/page.tsx   -> Halaman detail produk
  api/revalidate/route.ts  -> Endpoint untuk update instan setelah edit Sheet
lib/
  googleSheets.ts          -> Fetch & parsing data dari Google Sheets API
  types.ts                 -> Tipe data Product
components/
  ProductCard.tsx           -> Kartu produk di grid katalog
  ProductGrid.tsx           -> Grid + search + filter kategori
```

## 1. Siapkan Google Sheet

1. Buka Google Sheets, import file `products-template.xlsx` (File > Import > Upload),
   atau buat sheet baru lalu samakan kolomnya (lihat sheet "Petunjuk" di file template).
2. Pastikan nama sheet/tab adalah **`products`** (huruf kecil semua) — kode ini membaca
   range `products!A1:Z1000`.
3. Catat **Sheet ID** dari URL Sheet Anda:
   `https://docs.google.com/spreadsheets/d/SHEET_ID_DISINI/edit`

## 2. Buat Service Account Google Cloud (read-only)

1. Buka [Google Cloud Console](https://console.cloud.google.com/) > buat project baru (atau pakai yang sudah ada).
2. Aktifkan **Google Sheets API** untuk project tersebut (menu "APIs & Services" > "Enable APIs").
3. Buka "IAM & Admin" > "Service Accounts" > "Create Service Account".
   - Beri nama bebas, mis. `sheets-reader`.
   - Tidak perlu role apa pun di level project (akses diatur lewat sharing Sheet, bukan IAM).
4. Setelah service account dibuat, buka tab "Keys" > "Add Key" > "Create new key" > pilih **JSON** > download.
5. Buka file JSON tersebut, catat 2 nilai ini:
   - `client_email` -> untuk `GOOGLE_SERVICE_ACCOUNT_EMAIL`
   - `private_key` -> untuk `GOOGLE_PRIVATE_KEY`

## 3. Share Google Sheet ke Service Account

1. Buka Google Sheet Anda > klik "Share"/"Bagikan".
2. Tempel email dari `client_email` (formatnya seperti `xxx@xxx.iam.gserviceaccount.com`).
3. Beri akses **Viewer** saja (read-only) — sudah cukup untuk kebutuhan ini.

## 4. Setup Environment Variables

```bash
cp .env.local.example .env.local
```

Isi `.env.local` dengan:

```
GOOGLE_SERVICE_ACCOUNT_EMAIL=xxx@xxx.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
GOOGLE_SHEET_ID=isi_dengan_sheet_id_anda
REVALIDATE_SECRET=string_rahasia_bebas
```

> **Penting:** `GOOGLE_PRIVATE_KEY` di file JSON sudah dalam format dengan `\n` literal —
> cukup copy-paste apa adanya di antara tanda kutip dua.

## 5. Install & Jalankan

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

## 6. Update Data Tanpa Tunggu Lama (Opsional)

Halaman menggunakan ISR dengan `revalidate = 60` (data ter-update otomatis maksimal
tiap 60 detik). Untuk update instan setelah edit Sheet, buka/bookmark URL:

```
https://domain-anda.com/api/revalidate?secret=ISI_REVALIDATE_SECRET_ANDA
```

## 7. Deploy ke Vercel

1. Push project ini ke GitHub/GitLab.
2. Import repo di [vercel.com](https://vercel.com/new).
3. Saat setup, tambahkan environment variables yang sama seperti di `.env.local`
   (Settings > Environment Variables).
4. Deploy.

## Troubleshooting

- **Error "GOOGLE_SERVICE_ACCOUNT_EMAIL belum di-set"** -> cek `.env.local` sudah dibuat & terisi.
- **Produk tidak muncul** -> pastikan nama tab Sheet adalah `products`, dan kolom
  `status` bukan `inactive`.
- **403 / permission denied dari Google Sheets API** -> pastikan Sheet sudah di-share
  ke email service account sebagai Viewer.
- **Gambar tidak muncul** -> pastikan URL gambar di kolom `image_url` bisa diakses publik
  (coba buka link-nya langsung di browser baru/incognito).
