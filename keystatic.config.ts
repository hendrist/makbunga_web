import { config, fields, collection, singleton } from '@keystatic/core';

/**
 * Storage mode:
 * - Default (lokal / dev): simpan langsung ke folder src/content & public/images/uploads
 * - Produksi (GitHub): set env PUBLIC_KEYSTATIC_GITHUB_REPO="username/makbunga_web"
 *   agar Admin Panel di makbunga.com/admin bisa login pakai GitHub dan auto-deploy.
 */
const githubRepo = import.meta.env?.PUBLIC_KEYSTATIC_GITHUB_REPO as
  | `${string}/${string}`
  | undefined;

const storage = githubRepo
  ? ({
      kind: 'github' as const,
      repo: githubRepo,
    } as const)
  : ({
      kind: 'local' as const,
    } as const);

const richTextOptions = {
  bold: true,
  italic: true,
  heading: [2, 3, 4] as (2 | 3 | 4)[],
  blockquote: true,
  orderedList: true,
  unorderedList: true,
  link: true,
  divider: true,
};

export default config({
  storage,
  ui: {
    brand: {
      name: 'Makbunga Coffeelab CMS',
    },
    navigation: {
      'Pengaturan & Halaman': ['siteSettings', 'homePage', 'aboutPage', 'linkPage'],
      'Katalog & Konten': ['products', 'journal', 'gallery'],
    },
  },
  singletons: {
    siteSettings: singleton({
      label: 'Pengaturan Situs, Logo & Icon',
      path: 'src/content/settings/site',
      format: { data: 'json' },
      schema: {
        brandName: fields.text({
          label: 'Nama Brand',
          defaultValue: 'Makbunga Coffeelab Indonesia',
          validation: { isRequired: true },
        }),
        shortName: fields.text({
          label: 'Nama Singkat',
          defaultValue: 'Makbunga Coffeelab',
        }),
        logo: fields.image({
          label: 'Logo Utama (Upload PNG/SVG transparan)',
          description:
            'Upload logo resmi Makbunga Coffeelab di sini. Jika kosong, sistem menampilkan monogram botanical default.',
          directory: 'public/images/uploads/site',
          publicPath: '/images/uploads/site/',
        }),
        logoDarkBg: fields.image({
          label: 'Logo untuk Latar Gelap / Footer (Opsional)',
          description:
            'Versi logo warna terang/putih untuk footer hijau gelap. Opsional.',
          directory: 'public/images/uploads/site',
          publicPath: '/images/uploads/site/',
        }),
        favicon: fields.image({
          label: 'Icon Web / Favicon (PNG/SVG persegi, misal 512x512)',
          description:
            'Icon kecil yang muncul di tab browser dan bookmark makbunga.com.',
          directory: 'public/images/uploads/site',
          publicPath: '/images/uploads/site/',
        }),
        taglineId: fields.text({
          label: 'Tagline (Bahasa Indonesia)',
          defaultValue: 'Kopi Spesialti Dataran Tinggi Sulawesi — Green Bean & Roasted Bean',
        }),
        taglineEn: fields.text({
          label: 'Tagline (English)',
          defaultValue: 'Sulawesi Highland Specialty Coffee — Green Bean & Roasted Bean',
        }),
        seoDescriptionId: fields.text({
          label: 'Deskripsi SEO Default (ID)',
          multiline: true,
        }),
        seoDescriptionEn: fields.text({
          label: 'Default SEO Description (EN)',
          multiline: true,
        }),
        contactEmail: fields.text({
          label: 'Email Resmi',
          defaultValue: 'hello@makbunga.com',
        }),
        whatsappNumber: fields.text({
          label: 'Nomor WhatsApp (Format Internasional tanpa +, misal 6285399999027)',
          defaultValue: '6285399999027',
        }),
        phoneDisplay: fields.text({
          label: 'Nomor Telepon Tampil',
          defaultValue: '+62 853-9999-9027',
        }),
        addressId: fields.text({
          label: 'Alamat Coffeelab & Roastery (ID)',
          multiline: true,
        }),
        addressEn: fields.text({
          label: 'Coffeelab & Roastery Address (EN)',
          multiline: true,
        }),
        hoursId: fields.text({
          label: 'Jam Operasional (ID)',
          defaultValue: 'Senin – Sabtu, 08.30 – 17.30 WITA',
        }),
        hoursEn: fields.text({
          label: 'Operating Hours (EN)',
          defaultValue: 'Monday – Saturday, 08:30 – 17:30 WITA',
        }),
        instagramUrl: fields.url({
          label: 'URL Instagram',
        }),
        linkedinUrl: fields.url({
          label: 'URL LinkedIn (Opsional)',
        }),
        footerNoteId: fields.text({
          label: 'Catatan Footer (ID)',
          multiline: true,
        }),
        footerNoteEn: fields.text({
          label: 'Footer Note (EN)',
          multiline: true,
        }),
      },
    }),

    homePage: singleton({
      label: 'Halaman Beranda',
      path: 'src/content/pages/home',
      format: { data: 'json' },
      schema: {
        heroEyebrowId: fields.text({ label: 'Label Atas Hero (ID)' }),
        heroEyebrowEn: fields.text({ label: 'Hero Eyebrow (EN)' }),
        heroTitleId: fields.text({ label: 'Judul Utama Hero (ID)', multiline: true }),
        heroTitleEn: fields.text({ label: 'Hero Main Title (EN)', multiline: true }),
        heroSubtitleId: fields.text({ label: 'Subjudul Hero (ID)', multiline: true }),
        heroSubtitleEn: fields.text({ label: 'Hero Subtitle (EN)', multiline: true }),
        heroImage: fields.image({
          label: 'Foto Utama Hero',
          directory: 'public/images/uploads/home',
          publicPath: '/images/uploads/home/',
        }),
        stats: fields.array(
          fields.object({
            value: fields.text({ label: 'Angka / Nilai (misal 1.400–1.900m)' }),
            labelId: fields.text({ label: 'Keterangan (ID)' }),
            labelEn: fields.text({ label: 'Label (EN)' }),
          }),
          {
            label: 'Statistik Utama Sulawesi & Lab',
            itemLabel: (props) => props.fields.value.value || 'Statistik',
          }
        ),
        storyEyebrowId: fields.text({ label: 'Label Cerita Origin (ID)' }),
        storyEyebrowEn: fields.text({ label: 'Origin Story Eyebrow (EN)' }),
        storyTitleId: fields.text({ label: 'Judul Cerita Origin (ID)' }),
        storyTitleEn: fields.text({ label: 'Origin Story Title (EN)' }),
        storyBodyId: fields.text({ label: 'Paragraf Cerita Origin (ID)', multiline: true }),
        storyBodyEn: fields.text({ label: 'Origin Story Body (EN)', multiline: true }),
        storyImage: fields.image({
          label: 'Foto Cerita Origin (Perkebunan / Pasca Panen)',
          directory: 'public/images/uploads/home',
          publicPath: '/images/uploads/home/',
        }),
        labEyebrowId: fields.text({ label: 'Label Bagian Coffeelab (ID)' }),
        labEyebrowEn: fields.text({ label: 'Coffeelab Section Eyebrow (EN)' }),
        labTitleId: fields.text({ label: 'Judul Bagian Coffeelab (ID)' }),
        labTitleEn: fields.text({ label: 'Coffeelab Section Title (EN)' }),
        labBodyId: fields.text({ label: 'Deskripsi Coffeelab (ID)', multiline: true }),
        labBodyEn: fields.text({ label: 'Coffeelab Description (EN)', multiline: true }),
        labImage: fields.image({
          label: 'Foto Coffeelab & Cupping',
          directory: 'public/images/uploads/home',
          publicPath: '/images/uploads/home/',
        }),
        pillars: fields.array(
          fields.object({
            code: fields.text({ label: 'Nomor / Kode (misal 01)' }),
            titleId: fields.text({ label: 'Judul Pilar (ID)' }),
            titleEn: fields.text({ label: 'Pillar Title (EN)' }),
            descId: fields.text({ label: 'Deskripsi (ID)', multiline: true }),
            descEn: fields.text({ label: 'Description (EN)', multiline: true }),
          }),
          {
            label: 'Pilar Proses & Standar Kualitas',
            itemLabel: (props) => props.fields.titleId.value || 'Pilar',
          }
        ),
        ctaTitleId: fields.text({ label: 'Judul CTA Wholesale / Sampel (ID)' }),
        ctaTitleEn: fields.text({ label: 'Wholesale / Sample CTA Title (EN)' }),
        ctaBodyId: fields.text({ label: 'Deskripsi CTA (ID)', multiline: true }),
        ctaBodyEn: fields.text({ label: 'CTA Description (EN)', multiline: true }),
      },
    }),

    aboutPage: singleton({
      label: 'Halaman Tentang',
      path: 'src/content/pages/about',
      format: { data: 'json' },
      schema: {
        heroEyebrowId: fields.text({ label: 'Label Atas Hero (ID)' }),
        heroEyebrowEn: fields.text({ label: 'Hero Eyebrow (EN)' }),
        heroTitleId: fields.text({ label: 'Judul Halaman (ID)' }),
        heroTitleEn: fields.text({ label: 'Page Title (EN)' }),
        heroLeadId: fields.text({ label: 'Paragraf Pembuka 1 (ID)', multiline: true }),
        heroLeadEn: fields.text({ label: 'Opening Paragraph 1 (EN)', multiline: true }),
        heroWelcomeId: fields.text({ label: 'Paragraf Sambutan (ID)', multiline: true }),
        heroWelcomeEn: fields.text({ label: 'Welcome Paragraph (EN)', multiline: true }),
        mainImage: fields.image({
          label: 'Foto Utama Tentang Kami',
          directory: 'public/images/uploads/about',
          publicPath: '/images/uploads/about/',
        }),
        originImage: fields.image({
          label: 'Foto Pendukung Ekosistem / Prosesor',
          directory: 'public/images/uploads/about',
          publicPath: '/images/uploads/about/',
        }),
        certificateImage: fields.image({
          label: 'Foto Sertifikat / Penghargaan Kopi (Opsional)',
          directory: 'public/images/uploads/about',
          publicPath: '/images/uploads/about/',
        }),
        journeyHeadingId: fields.text({ label: 'Judul Perjalanan Kami (ID)' }),
        journeyHeadingEn: fields.text({ label: 'Our Journey Heading (EN)' }),
        milestones: fields.array(
          fields.object({
            badge: fields.text({ label: 'Label Tahap / Tahun (misal 2017 • The Roots)' }),
            titleId: fields.text({ label: 'Judul Tahap (ID)' }),
            titleEn: fields.text({ label: 'Milestone Title (EN)' }),
            bodyId: fields.text({ label: 'Cerita Tahap (ID)', multiline: true }),
            bodyEn: fields.text({ label: 'Milestone Story (EN)', multiline: true }),
            highlightsId: fields.array(fields.text({ label: 'Poin (ID)' }), {
              label: 'Daftar Poin Tambahan (ID, opsional)',
              itemLabel: (props) => props.value || 'Poin',
            }),
            highlightsEn: fields.array(fields.text({ label: 'Bullet (EN)' }), {
              label: 'Extra Bullets (EN, optional)',
              itemLabel: (props) => props.value || 'Bullet',
            }),
          }),
          {
            label: 'Perjalanan Kami (Dari Akar, Bunga, hingga Benih)',
            itemLabel: (props) => props.fields.titleId.value || 'Tahap',
          }
        ),
        visionId: fields.text({ label: 'Visi (ID)', multiline: true }),
        visionEn: fields.text({ label: 'Vision (EN)', multiline: true }),
        missionId: fields.text({ label: 'Misi (ID)', multiline: true }),
        missionEn: fields.text({ label: 'Mission (EN)', multiline: true }),
        coreValues: fields.array(
          fields.object({
            title: fields.text({ label: 'Nama Nilai (misal Science-Based)' }),
            descId: fields.text({ label: 'Deskripsi (ID)', multiline: true }),
            descEn: fields.text({ label: 'Description (EN)', multiline: true }),
          }),
          {
            label: 'Nilai Inti (Core Values)',
            itemLabel: (props) => props.fields.title.value || 'Nilai',
          }
        ),
        businessPillars: fields.array(
          fields.object({
            code: fields.text({ label: 'Nomor (01, 02, 03)' }),
            title: fields.text({ label: 'Nama Pilar Bisnis' }),
            descId: fields.text({ label: 'Deskripsi (ID)', multiline: true }),
            descEn: fields.text({ label: 'Description (EN)', multiline: true }),
          }),
          {
            label: 'Pilar Bisnis Kami',
            itemLabel: (props) => props.fields.title.value || 'Pilar',
          }
        ),
        partnersHeadingId: fields.text({ label: 'Judul Mitra Kolaborasi (ID)' }),
        partnersHeadingEn: fields.text({ label: 'Collaboration Partners Heading (EN)' }),
        partnersIntroId: fields.text({ label: 'Paragraf Mitra Kolaborasi (ID)', multiline: true }),
        partnersIntroEn: fields.text({ label: 'Collaboration Partners Intro (EN)', multiline: true }),
        partners: fields.array(
          fields.object({
            name: fields.text({ label: 'Nama / Akun Mitra' }),
            url: fields.text({ label: 'URL Opsional (kosongkan jika tidak ada)' }),
          }),
          {
            label: 'Daftar Mitra Bisnis Kolaborasi',
            itemLabel: (props) => props.fields.name.value || 'Mitra',
          }
        ),
        connectHeadingId: fields.text({ label: 'Judul Temukan & Terhubung (ID)' }),
        connectHeadingEn: fields.text({ label: 'Find & Connect Heading (EN)' }),
        connectAddress: fields.text({ label: 'Alamat Lengkap', multiline: true }),
        connectWhatsappDisplay: fields.text({ label: 'Tampilan Nomor WhatsApp' }),
        connectWhatsappNumber: fields.text({ label: 'Nomor WhatsApp (628...)' }),
        connectInstagramHandle: fields.text({ label: 'Handle Instagram (misal @makbunga_prosesor_kopi)' }),
        connectInstagramUrl: fields.text({ label: 'URL Instagram' }),
      },
    }),

    linkPage: singleton({
      label: 'Halaman Link (/link)',
      path: 'src/content/pages/link',
      format: { data: 'json' },
      schema: {
        title: fields.text({
          label: 'Judul Profil',
          defaultValue: 'Makbunga Coffeelab Indonesia',
          validation: { isRequired: true },
        }),
        subtitle: fields.text({
          label: 'Subjudul / Tagline',
          defaultValue: 'Sulawesi Specialty Coffee • Green Bean & Roasted Bean',
        }),
        bio: fields.text({
          label: 'Deskripsi Singkat',
          multiline: true,
        }),
        avatarImage: fields.image({
          label: 'Foto Profil / Logo Khusus Halaman Link (Opsional)',
          description:
            'Jika kosong, otomatis memakai Logo Utama dari Pengaturan Situs.',
          directory: 'public/images/uploads/site',
          publicPath: '/images/uploads/site/',
        }),
        links: fields.array(
          fields.object({
            label: fields.text({
              label: 'Nama Tombol (misal Shopee Official Store)',
              validation: { isRequired: true },
            }),
            sublabel: fields.text({
              label: 'Keterangan Singkat di Bawah Nama Tombol',
            }),
            platform: fields.select({
              label: 'Ikon / Platform',
              options: [
                { label: 'WhatsApp', value: 'whatsapp' },
                { label: 'Shopee', value: 'shopee' },
                { label: 'Tokopedia', value: 'tokopedia' },
                { label: 'TikTok', value: 'tiktok' },
                { label: 'Facebook', value: 'facebook' },
                { label: 'Google Maps', value: 'maps' },
                { label: 'Lynk (Lynk.id)', value: 'lynk' },
                { label: 'Instagram', value: 'instagram' },
                { label: 'Website / Katalog', value: 'website' },
                { label: 'Lainnya (Link Umum)', value: 'custom' },
              ],
              defaultValue: 'custom',
            }),
            url: fields.url({
              label: 'Alamat URL Tujuan (https://...)',
              validation: { isRequired: true },
            }),
            highlight: fields.checkbox({
              label: 'Jadikan Tombol Utama (Warna Hijau Tua Menonjol)',
              defaultValue: false,
            }),
            active: fields.checkbox({
              label: 'Tampilkan Tombol Ini',
              defaultValue: true,
            }),
          }),
          {
            label: 'Daftar Tombol di makbunga.com/link',
            itemLabel: (props) =>
              `${props.fields.label.value || 'Tombol'} (${props.fields.platform.value})`,
          }
        ),
      },
    }),
  },

  collections: {
    products: collection({
      label: 'Katalog Kopi (Green & Roasted)',
      slugField: 'name',
      path: 'src/content/products/*',
      format: { data: 'json' },
      columns: ['name', 'category', 'origin', 'cuppingScore', 'inStock'],
      schema: {
        name: fields.slug({
          name: {
            label: 'Nama Produk / Lot Kopi',
            validation: { isRequired: true },
          },
          slug: {
            label: 'URL Slug',
            description: 'Otomatis dibuat dari nama produk (misal: mamasa-sesenapadang-green-bean)',
          },
        }),
        category: fields.select({
          label: 'Kategori Produk',
          options: [
            { label: 'Green Bean (Biji Mentah)', value: 'green-bean' },
            { label: 'Roasted Bean (Biji Sangrai)', value: 'roasted-bean' },
          ],
          defaultValue: 'green-bean',
        }),
        featured: fields.checkbox({
          label: 'Tampilkan di Halaman Beranda (Unggulan)',
          defaultValue: true,
        }),
        inStock: fields.checkbox({
          label: 'Tersedia Saat Ini (In Stock)',
          defaultValue: true,
        }),
        origin: fields.text({
          label: 'Asal / Origin Sulawesi',
          defaultValue: 'Sesenapadang, Mamasa, Sulawesi Barat',
        }),
        altitude: fields.text({
          label: 'Ketinggian (Altitude)',
          defaultValue: '1.500 – 1.800 mdpl',
        }),
        varietal: fields.text({
          label: 'Varietas',
          defaultValue: 'S795, Typica, Lini S',
        }),
        process: fields.select({
          label: 'Proses Pasca Panen',
          options: [
            { label: 'Full Washed', value: 'washed' },
            { label: 'Natural', value: 'natural' },
            { label: 'Wine Process', value: 'wine' },
            { label: 'Honey', value: 'honey' },
            { label: 'Wet-Hulled (Giling Basah)', value: 'wet-hulled' },
            { label: 'Anaerobic Natural', value: 'anaerobic' },
          ],
          defaultValue: 'natural',
        }),
        cuppingScore: fields.text({
          label: 'Skor Cupping SCA',
          defaultValue: '86.50',
        }),
        roastLevel: fields.text({
          label: 'Level Sangrai (Khusus Roasted Bean — kosongkan untuk Green Bean)',
        }),
        moisture: fields.text({
          label: 'Kadar Air / Moisture (Khusus Green Bean, misal 11.2%)',
        }),
        screenSize: fields.text({
          label: 'Ukuran Biji / Grade (Khusus Green Bean, misal Screen 16–18, Grade 1)',
        }),
        harvestSeason: fields.text({
          label: 'Musim Panen / Crop Year',
          defaultValue: '2026 Main Crop',
        }),
        packagingId: fields.text({
          label: 'Pilihan Kemasan (ID)',
          defaultValue: 'GrainPro 30 kg & 60 kg',
        }),
        packagingEn: fields.text({
          label: 'Packaging Options (EN)',
          defaultValue: '30 kg & 60 kg GrainPro Bags',
        }),
        priceDisplayId: fields.text({
          label: 'Info Harga / MOQ (ID)',
          defaultValue: 'Hubungi untuk penawaran grosir & sampel',
        }),
        priceDisplayEn: fields.text({
          label: 'Pricing / MOQ Info (EN)',
          defaultValue: 'Contact for wholesale & sample pricing',
        }),
        tastingNotesId: fields.array(
          fields.text({ label: 'Catatan Rasa (ID)' }),
          {
            label: 'Tasting Notes (Bahasa Indonesia)',
            itemLabel: (props) => props.value || 'Note',
          }
        ),
        tastingNotesEn: fields.array(
          fields.text({ label: 'Tasting Note (EN)' }),
          {
            label: 'Tasting Notes (English)',
            itemLabel: (props) => props.value || 'Note',
          }
        ),
        summaryId: fields.text({
          label: 'Ringkasan Singkat (ID)',
          multiline: true,
        }),
        summaryEn: fields.text({
          label: 'Short Summary (EN)',
          multiline: true,
        }),
        descriptionId: fields.mdx.inline({
          label: 'Deskripsi Lengkap & Rekomendasi Seduh/Roasting (ID)',
          options: richTextOptions,
        }),
        descriptionEn: fields.mdx.inline({
          label: 'Full Description & Brew/Roast Notes (EN)',
          options: richTextOptions,
        }),
        image: fields.image({
          label: 'Foto Produk',
          directory: 'public/images/uploads/products',
          publicPath: '/images/uploads/products/',
        }),
      },
    }),

    journal: collection({
      label: 'Jurnal & Catatan Lab',
      slugField: 'titleId',
      path: 'src/content/journal/*',
      format: { data: 'json' },
      columns: ['titleId', 'category', 'publishedDate'],
      schema: {
        titleId: fields.slug({
          name: {
            label: 'Judul Artikel (ID)',
            validation: { isRequired: true },
          },
          slug: {
            label: 'URL Slug',
          },
        }),
        titleEn: fields.text({
          label: 'Article Title (EN)',
          validation: { isRequired: true },
        }),
        publishedDate: fields.date({
          label: 'Tanggal Publikasi',
          validation: { isRequired: true },
        }),
        category: fields.select({
          label: 'Kategori',
          options: [
            { label: 'Origin Sulawesi', value: 'origin' },
            { label: 'Catatan Lab & Cupping', value: 'lab-notes' },
            { label: 'Roasting & Seduh', value: 'roasting' },
            { label: 'Keberlanjutan & Petani', value: 'sustainability' },
          ],
          defaultValue: 'origin',
        }),
        author: fields.text({
          label: 'Penulis',
          defaultValue: 'Tim Makbunga Coffeelab',
        }),
        readTime: fields.text({
          label: 'Estimasi Baca',
          defaultValue: '5 min',
        }),
        coverImage: fields.image({
          label: 'Foto Sampul Artikel',
          directory: 'public/images/uploads/journal',
          publicPath: '/images/uploads/journal/',
        }),
        excerptId: fields.text({
          label: 'Ringkasan Artikel (ID)',
          multiline: true,
        }),
        excerptEn: fields.text({
          label: 'Article Excerpt (EN)',
          multiline: true,
        }),
        bodyId: fields.mdx.inline({
          label: 'Isi Artikel Lengkap (Bahasa Indonesia)',
          options: richTextOptions,
        }),
        bodyEn: fields.mdx.inline({
          label: 'Full Article Body (English)',
          options: richTextOptions,
        }),
      },
    }),

    gallery: collection({
      label: 'Galeri Foto',
      slugField: 'titleId',
      path: 'src/content/gallery/*',
      format: { data: 'json' },
      columns: ['titleId', 'category', 'location', 'order'],
      schema: {
        titleId: fields.slug({
          name: {
            label: 'Judul Foto (ID)',
            validation: { isRequired: true },
          },
          slug: {
            label: 'Slug',
          },
        }),
        titleEn: fields.text({
          label: 'Photo Title (EN)',
          validation: { isRequired: true },
        }),
        category: fields.select({
          label: 'Kategori Galeri',
          options: [
            { label: 'Kebun & Origin Sulawesi', value: 'origin' },
            { label: 'Green Bean & Sortasi', value: 'green-bean' },
            { label: 'Coffeelab & Cupping', value: 'coffeelab' },
            { label: 'Roastery & Seduh', value: 'roasted-bean' },
          ],
          defaultValue: 'origin',
        }),
        location: fields.text({
          label: 'Lokasi Pengambilan Foto',
          defaultValue: 'Sulawesi Selatan, Indonesia',
        }),
        captionId: fields.text({
          label: 'Keterangan Foto (ID)',
          multiline: true,
        }),
        captionEn: fields.text({
          label: 'Photo Caption (EN)',
          multiline: true,
        }),
        image: fields.image({
          label: 'Upload Foto',
          directory: 'public/images/uploads/gallery',
          publicPath: '/images/uploads/gallery/',
        }),
        order: fields.integer({
          label: 'Urutan Tampil (angka kecil tampil lebih dulu)',
          defaultValue: 10,
        }),
      },
    }),
  },
});
