# makbunga_web — Makbunga Coffeelab Indonesia (`makbunga.com`)

Website company profile resmi **Makbunga Coffeelab Indonesia** (Sulawesi Specialty Coffee — Green Bean & Roasted Bean), dibangun dengan **Astro**, desain kustom **Vanilla CSS** bernuansa hijau & coklat natural, dukungan **dwibahasa (Indonesia & Inggris)**, dan **Keystatic CMS** di `/admin` (`/keystatic`) sebagai panel admin modern mirip WordPress.

## Fitur Utama

- **Dwibahasa Penuh (ID & EN)**: URL terpisah yang ramah SEO (`/` & `/en`, `/produk` & `/en/products`, `/tentang` & `/en/about`, `/jurnal` & `/en/journal`, `/galeri` & `/en/gallery`, `/kontak` & `/en/contact`) lengkap dengan tag `hreflang` dan `sitemap-index.xml`.
- **Panel Admin Mirip WordPress (`/admin` → `/keystatic`)**:
  - **Pengaturan Situs & Logo**: Upload logo utama, logo footer gelap, nomor WhatsApp, email, alamat, jam operasional, dan SEO default.
  - **Halaman Beranda & Tentang**: Edit teks hero, statistik Sulawesi, cerita origin, visi-misi, wilayah origin, dan standar QC Coffeelab.
  - **Katalog Kopi (Green Bean & Roasted Bean)**: Tambah/edit lot kopi lengkap dengan origin, altitude, varietas, proses, skor cupping SCA, kadar air/screen size atau level sangrai, tasting notes ID/EN, dan foto produk.
  - **Jurnal & Catatan Lab**: Editor teks visual (WYSIWYG) untuk artikel dwibahasa.
  - **Galeri Foto**: Upload dan atur urutan foto kebun, sortasi, cupping lab, dan roastery.
- **Tanpa Database Eksternal**: Seluruh konten tersimpan rapi sebagai file JSON dan gambar di repositori Git (`src/content/` & `public/images/uploads/`).

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

- Website (Bahasa Indonesia): `http://127.0.0.1:4321/`
- Website (English): `http://127.0.0.1:4321/en`
- **Admin CMS (mirip WordPress)**: `http://127.0.0.1:4321/admin` (atau `/keystatic`)

## Mengaktifkan Admin CMS Online di `makbunga.com`

Secara default di komputer lokal, Keystatic berjalan dalam mode `local` (langsung menyimpan perubahan ke file lokal tanpa login).

Saat proyek ini di-deploy ke hosting (Vercel, Cloudflare, Netlify, atau VPS Node.js) dengan domain `makbunga.com`:

1. Push repositori `makbunga_web` ke GitHub (bisa private repo).
2. Tambahkan environment variable berikut di dashboard hosting Anda (lihat `.env.example`):
   ```env
   PUBLIC_KEYSTATIC_GITHUB_REPO=username-github/makbunga_web
   KEYSTATIC_GITHUB_CLIENT_ID=...
   KEYSTATIC_GITHUB_CLIENT_SECRET=...
   KEYSTATIC_SECRET=...
   ```
3. Saat Anda membuka `https://makbunga.com/admin`, Keystatic akan meminta login menggunakan akun GitHub yang memiliki akses ke repo. Setiap kali Anda menekan **Save**, konten otomatis ter-commit ke GitHub dan website ter-build ulang otomatis dalam hitungan detik.

## Build Produksi

```bash
npm run build
npm run preview
```
