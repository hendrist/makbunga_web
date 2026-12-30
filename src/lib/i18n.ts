export type Lang = 'id' | 'en';

export const PROCESS_LABELS: Record<string, { id: string; en: string }> = {
  washed: { id: 'Full Washed', en: 'Full Washed' },
  natural: { id: 'Natural', en: 'Natural' },
  wine: { id: 'Wine Process', en: 'Wine Process' },
  honey: { id: 'Honey Process', en: 'Honey Process' },
  'wet-hulled': { id: 'Wet-Hulled (Giling Basah)', en: 'Wet-Hulled (Giling Basah)' },
  anaerobic: { id: 'Anaerobic Natural', en: 'Anaerobic Natural' },
};

export const CATEGORY_LABELS: Record<string, { id: string; en: string }> = {
  'green-bean': { id: 'Green Bean', en: 'Green Bean' },
  'roasted-bean': { id: 'Roasted Bean', en: 'Roasted Bean' },
};

export const JOURNAL_CATEGORY_LABELS: Record<string, { id: string; en: string }> = {
  origin: { id: 'Origin Sulawesi', en: 'Sulawesi Origin' },
  'lab-notes': { id: 'Catatan Lab', en: 'Lab Notes' },
  roasting: { id: 'Roasting & Seduh', en: 'Roasting & Brew' },
  sustainability: { id: 'Keberlanjutan', en: 'Sustainability' },
};

export const GALLERY_CATEGORY_LABELS: Record<string, { id: string; en: string }> = {
  origin: { id: 'Kebun & Origin', en: 'Farms & Origin' },
  'green-bean': { id: 'Green Bean', en: 'Green Bean' },
  coffeelab: { id: 'Coffeelab & Cupping', en: 'Coffeelab & Cupping' },
  'roasted-bean': { id: 'Roastery & Seduh', en: 'Roastery & Brew' },
};

export const UI = {
  id: {
    nav: {
      home: 'Home',
      about: 'Tentang',
      products: 'Katalog',
      journal: 'Jurnal',
      gallery: 'Galeri',
      contact: 'Kontak',
      inquire: 'Hubungi Kami',
    },
    routes: {
      home: '/',
      about: '/tentang',
      products: '/produk',
      journal: '/jurnal',
      gallery: '/galeri',
      contact: '/kontak',
    },
    common: {
      exploreCatalog: 'Jelajahi Katalog Kopi',
      requestSample: 'Minta Sampel / Penawaran',
      readMore: 'Baca Selengkapnya',
      viewDetails: 'Lihat Spesifikasi Lot',
      viewAllProducts: 'Lihat Semua Kopi',
      viewAllJournal: 'Semua Catatan Jurnal',
      viewGallery: 'Lihat Galeri Lengkap',
      backToProducts: 'Kembali ke Katalog Kopi',
      backToJournal: 'Kembali ke Jurnal',
      inStock: 'Tersedia',
      seasonal: 'Musiman / Pre-Order',
      cuppingScore: 'Skor Cupping',
      altitude: 'Ketinggian',
      origin: 'Origin',
      varietal: 'Varietas',
      process: 'Proses',
      roastLevel: 'Level Sangrai',
      moisture: 'Kadar Air',
      screenSize: 'Grade & Screen',
      harvest: 'Musim Panen',
      packaging: 'Kemasan',
      pricing: 'Informasi Harga',
      tastingNotes: 'Profil Rasa (Tasting Notes)',
      filterAll: 'Semua',
      allOrigins: 'Semua Origin',
      allProcesses: 'Semua Proses',
      noResults: 'Belum ada lot kopi yang sesuai dengan filter tersebut.',
      orderViaWhatsapp: 'Tanya Lot Ini via WhatsApp',
      requestQuoteForm: 'Kirim Permintaan via Formulir',
      featuredLotsEyebrow: 'Kurasi Panen Sulawesi',
      featuredLotsTitle: 'Green Bean & Roasted Bean Pilihan',
      featuredLotsDesc:
        'Setiap lot dipilih langsung dari petani mitra di dataran tinggi Sulawesi, dikurasi melalui protokol cupping standar SCA di laboratorium kami.',
      journalEyebrow: 'Dari Meja Cupping & Kebun',
      journalTitle: 'Jurnal & Catatan Coffeelab',
      footerNavTitle: 'Navigasi',
      footerCatalogTitle: 'Katalog',
      footerContactTitle: 'Coffeelab & Kontak',
      allGreenBeans: 'Green Bean Sulawesi',
      allRoastedBeans: 'Roasted Bean Spesialti',
      adminPortal: 'Admin CMS',
      copyright: 'Hak cipta dilindungi.',
      contactForm: {
        title: 'Formulir Permintaan Sampel & Kemitraan',
        subtitle:
          'Untuk roastery, kedai kopi, importir, maupun penikmat kopi spesialti. Tim kami merespons dalam 1 hari kerja.',
        name: 'Nama Lengkap',
        company: 'Nama Perusahaan / Kedai / Roastery (Opsional)',
        email: 'Alamat Email',
        whatsapp: 'Nomor WhatsApp',
        interest: 'Kebutuhan Utama',
        interestOptions: [
          'Green Bean Grosir / Ekspor',
          'Roasted Bean Wholesale (Kedai / Horeca)',
          'Permintaan Sample Box',
          'Private Label / Custom Roasting',
          'Kunjungan Coffeelab & Cupping',
        ],
        message: 'Detail Kebutuhan (Origin, volume estimasi, profil rasa, dll.)',
        submitWhatsapp: 'Kirim Pesan via WhatsApp',
        submitEmail: 'Kirim via Email',
        sentNote: 'Pesan Anda telah disiapkan — jendela WhatsApp / email akan terbuka otomatis.',
      },
    },
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      products: 'Catalog',
      journal: 'Journal',
      gallery: 'Gallery',
      contact: 'Contact',
      inquire: 'Contact Us',
    },
    routes: {
      home: '/en',
      about: '/en/about',
      products: '/en/products',
      journal: '/en/journal',
      gallery: '/en/gallery',
      contact: '/en/contact',
    },
    common: {
      exploreCatalog: 'Explore Coffee Catalog',
      requestSample: 'Request Sample / Quote',
      readMore: 'Read Article',
      viewDetails: 'View Lot Specs',
      viewAllProducts: 'View Full Catalog',
      viewAllJournal: 'All Lab Journal Notes',
      viewGallery: 'Explore Full Gallery',
      backToProducts: 'Back to Coffee Catalog',
      backToJournal: 'Back to Journal',
      inStock: 'Available',
      seasonal: 'Seasonal / Pre-Order',
      cuppingScore: 'Cupping Score',
      altitude: 'Altitude',
      origin: 'Origin',
      varietal: 'Varietal',
      process: 'Process',
      roastLevel: 'Roast Profile',
      moisture: 'Moisture',
      screenSize: 'Grade & Screen',
      harvest: 'Harvest Crop',
      packaging: 'Packaging',
      pricing: 'Pricing & MOQ',
      tastingNotes: 'Tasting Notes',
      filterAll: 'All',
      allOrigins: 'All Origins',
      allProcesses: 'All Processes',
      noResults: 'No coffee lots match your selected filters.',
      orderViaWhatsapp: 'Inquire on WhatsApp',
      requestQuoteForm: 'Send Inquiry via Form',
      featuredLotsEyebrow: 'Sulawesi Harvest Curation',
      featuredLotsTitle: 'Featured Green & Roasted Beans',
      featuredLotsDesc:
        'Each lot is sourced directly from smallholder partners across Sulawesi highlands and verified through SCA cupping protocols in our lab.',
      journalEyebrow: 'From the Cupping Table & Highlands',
      journalTitle: 'Journal & Lab Notes',
      footerNavTitle: 'Navigation',
      footerCatalogTitle: 'Catalog',
      footerContactTitle: 'Coffeelab & Contact',
      allGreenBeans: 'Sulawesi Green Beans',
      allRoastedBeans: 'Specialty Roasted Beans',
      adminPortal: 'CMS Admin',
      copyright: 'All rights reserved.',
      contactForm: {
        title: 'Sample & Partnership Inquiry',
        subtitle:
          'For roasteries, specialty cafés, green coffee importers, and discerning coffee lovers. We reply within one business day.',
        name: 'Full Name',
        company: 'Company / Café / Roastery (Optional)',
        email: 'Email Address',
        whatsapp: 'WhatsApp Number',
        interest: 'Primary Interest',
        interestOptions: [
          'Wholesale / Export Green Beans',
          'Wholesale Roasted Beans (Café / Horeca)',
          'Roastery Sample Box Request',
          'Private Label / Custom Roasting',
          'Coffeelab Visit & Cupping Session',
        ],
        message: 'Inquiry Details (Origins, estimated volume, flavor profile, etc.)',
        submitWhatsapp: 'Send via WhatsApp',
        submitEmail: 'Send via Email',
        sentNote: 'Your inquiry is ready — WhatsApp / email will open automatically.',
      },
    },
  },
} as const;

export function getAlternateUrl(pathname: string, targetLang: Lang): string {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (targetLang === 'en') {
    if (clean === '/') return '/en';
    if (clean === '/tentang') return '/en/about';
    if (clean === '/produk') return '/en/products';
    if (clean.startsWith('/produk/')) return clean.replace('/produk/', '/en/products/');
    if (clean === '/jurnal') return '/en/journal';
    if (clean.startsWith('/jurnal/')) return clean.replace('/jurnal/', '/en/journal/');
    if (clean === '/galeri') return '/en/gallery';
    if (clean === '/kontak') return '/en/contact';
    return clean.startsWith('/en') ? clean : '/en';
  } else {
    if (clean === '/en') return '/';
    if (clean === '/en/about') return '/tentang';
    if (clean === '/en/products') return '/produk';
    if (clean.startsWith('/en/products/')) return clean.replace('/en/products/', '/produk/');
    if (clean === '/en/journal') return '/jurnal';
    if (clean.startsWith('/en/journal/')) return clean.replace('/en/journal/', '/jurnal/');
    if (clean === '/en/gallery') return '/galeri';
    if (clean === '/en/contact') return '/kontak';
    return clean.startsWith('/en') ? '/' : clean;
  }
}

export function formatDate(dateStr: string, lang: Lang): string {
  if (!dateStr) return '';
  const date = new Date(dateStr + 'T00:00:00');
  if (Number.isNaN(date.getTime())) return dateStr;
  return new Intl.DateTimeFormat(lang === 'id' ? 'id-ID' : 'en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}
