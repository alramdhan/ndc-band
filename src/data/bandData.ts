export type GigCategory = 'Semua' | 'Festival' | 'Cafe & Lounge' | 'Konser';

export interface GigItem {
  id: string;
  title: string;
  category: Exclude<GigCategory, 'Semua'>;
  dateIso: string;
  dateLabel: string;
  timeLabel: string;
  city: string;
  venue: string;
  address: string;
  ticketStatus: 'Tersedia' | 'Hampir Habis' | 'Terjual Habis' | 'Gratis Reservasi';
  priceIdr: number;
  setlistNote: string;
}

export type GalleryCategory = 'Semua' | 'Panggung' | 'Cafe' | 'Studio';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'Semua'>;
  dateLabel: string;
  location: string;
  photographer: string;
  imageSrc?: string;
  illustrationType?: 'stage-blueprint' | 'tour-setlist';
  aspect: 'wide' | 'square';
  description: string;
}

export type MerchCategory = 'Semua' | 'Kaos & Hoodie' | 'Musik Fisik' | 'Aksesoris';

export interface MerchProduct {
  id: string;
  name: string;
  category: Exclude<MerchCategory, 'Semua'>;
  priceIdr: number;
  stockStatus: 'Tersedia' | 'Edisi Terbatas';
  description: string;
  sizes: string[];
  imageSrc?: string;
  svgType?: 'totebag' | 'cap' | 'pickset';
  material: string;
}

export interface BandMember {
  id: string;
  name: string;
  role: string;
  instrument: string;
  note: string;
}

export interface BandTrack {
  id: string;
  number: string;
  title: string;
  album: string;
  durationSec: number;
  bpm: number;
  keySignature: string;
  mood: string;
  rootMidi: number;
  progression: number[][];
}

export const HERO_BANNER_IMAGE =
  '/assets/aistudio/Gemini_Generated_Image_j3h588j3h588j3h5_23eed46a.jpeg';

export const BAND_METRICS = [
  { label: 'Personel Aktif', value: '6 Musisi' },
  { label: 'Panggung Sukses', value: '48+ Acara' },
  { label: 'Katalog Karya', value: '2 Album' },
  { label: 'Format Tampil', value: 'Full Band & Akustik' },
];

export const BAND_MEMBERS: BandMember[] = [
  {
    id: 'm1',
    name: 'Indri',
    role: 'Vokalis I',
    instrument: 'Lead Vocal',
    note: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut',
  },
  {
    id: 'm2',
    name: 'Helwa',
    role: 'Vokalis II',
    instrument: 'Lead Vocal',
    note: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut',
  },
  {
    id: 'm3',
    name: 'Bayu',
    role: 'Gitaris Utama',
    instrument: 'Gitar Akustik & Elektrik',
    note: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut',
  },
  {
    id: 'm4',
    name: 'Peel',
    role: 'Bassis',
    instrument: '4-String Bass',
    note: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut',
  },
  {
    id: 'm5',
    name: 'Diki',
    role: 'Keyboardis',
    instrument: 'Keyboard',
    note: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut',
  },
  {
    id: 'm6',
    name: 'Adam',
    role: 'Drummer',
    instrument: 'Drum Kit',
    note: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut',
  },
];

export const GIG_SCHEDULE: GigItem[] = [
  {
    id: 'gig-1',
    title: 'Senja Frekuensi Festival',
    category: 'Festival',
    dateIso: '2026-12-19',
    dateLabel: '19 Des 2026',
    timeLabel: '19:45 WIB',
    city: 'Bandung',
    venue: 'Orchid Forest Cikole Stage',
    address: 'Genteng, Cikole, Lembang, Kabupaten Bandung Barat',
    ticketStatus: 'Tersedia',
    priceIdr: 175000,
    setlistNote: 'Set penuh 60 menit membawakan album Cahaya Pinus & aransemen elektronik.',
  },
  {
    id: 'gig-2',
    title: 'Intimate Acoustic Session',
    category: 'Cafe & Lounge',
    dateIso: '2026-12-26',
    dateLabel: '26 Des 2026',
    timeLabel: '20:30 WIB',
    city: 'Jakarta Selatan',
    venue: 'Kopi Nalar Kemang',
    address: 'Jl. Kemang Timur No. 42, Jakarta Selatan',
    ticketStatus: 'Hampir Habis',
    priceIdr: 85000,
    setlistNote: 'Format akustik kuartet intim lengkap dengan sesi bincang lagu.',
  },
  {
    id: 'gig-3',
    title: 'Malam Tahun Baru: Orbit 2027',
    category: 'Konser',
    dateIso: '2026-12-31',
    dateLabel: '31 Des 2026',
    timeLabel: '22:00 WIB',
    city: 'Yogyakarta',
    venue: 'Taman Budaya Kulon Stage',
    address: 'Jl. Sriwedani No. 1, Ngupasan, Yogyakarta',
    ticketStatus: 'Tersedia',
    priceIdr: 150000,
    setlistNote: 'Konser penutup tahun berkolaborasi dengan tata cahaya proyeksi visual.',
  },
  {
    id: 'gig-4',
    title: 'Weekend Courtyard Live',
    category: 'Cafe & Lounge',
    dateIso: '2027-01-09',
    dateLabel: '09 Jan 2027',
    timeLabel: '19:30 WIB',
    city: 'Surabaya',
    venue: 'Pavilion Roastery & Lounge',
    address: 'Jl. Dharmahusada Indah No. 18, Surabaya',
    ticketStatus: 'Gratis Reservasi',
    priceIdr: 0,
    setlistNote: 'Penampilan santai dua sesi untuk pengunjung cafe & komunitas musik.',
  },
  {
    id: 'gig-5',
    title: 'Nordic Twilight Showcase',
    category: 'Konser',
    dateIso: '2027-01-23',
    dateLabel: '23 Jan 2027',
    timeLabel: '20:00 WIB',
    city: 'Jakarta Pusat',
    venue: 'Gedung Kesenian Ruang Baru',
    address: 'Jl. Cikini Raya No. 73, Jakarta Pusat',
    ticketStatus: 'Terjual Habis',
    priceIdr: 210000,
    setlistNote: 'Konser tunggal perayaan dua tahun perjalanan NDC Band.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Panggung Utama Senja Hutan Pinus',
    category: 'Panggung',
    dateLabel: 'November 2026',
    location: 'Cikole, Bandung',
    photographer: 'Arif Naufal',
    imageSrc: '/src/assets/images/gallery_live_stage_1796791574336.jpg',
    aspect: 'wide',
    description:
      'Penampilan penuh NDC Band di panggung terbuka bernuansa hutan pinus dan lampu Edison hangat.',
  },
  {
    id: 'gal-2',
    title: 'Sesi Akustik Malam di Urban Cafe',
    category: 'Cafe',
    dateLabel: 'Oktober 2026',
    location: 'Kemang, Jakarta',
    photographer: 'Rina Kusuma',
    imageSrc: '/src/assets/images/gallery_acoustic_cafe_1796791575352.jpg',
    aspect: 'square',
    description:
      'Kedekatan bersama pendengar dalam format akustik minimalis di ruang cafe berkapasitas 80 orang.',
  },
  {
    id: 'gal-3',
    title: 'Rekaman Analog Album Kedua',
    category: 'Studio',
    dateLabel: 'September 2026',
    location: 'Studio Ruang Suara, Depok',
    photographer: 'Bima Aditya',
    imageSrc: '/src/assets/images/gallery_studio_session_1796791575235.jpg',
    aspect: 'square',
    description:
      'Proses mixing konsol analog untuk single utama Frekuensi Tengah Malam.',
  },
  {
    id: 'gal-4',
    title: 'Ilustrasi Resmi Tur Cahaya Pinus',
    category: 'Panggung',
    dateLabel: 'Desember 2026',
    location: 'Karya Visual Resmi',
    photographer: 'Studio NDC',
    imageSrc: HERO_BANNER_IMAGE,
    aspect: 'wide',
    description:
      'Karya ilustrasi resmi keenam personel NDC Band di panggung kayu berhias api unggun.',
  },
  {
    id: 'gal-5',
    title: 'Cetak Biru Tata Panggung & Audio',
    category: 'Studio',
    dateLabel: 'Desember 2026',
    location: 'Arsip Produksi NDC',
    photographer: 'Tim Teknis NDC',
    illustrationType: 'stage-blueprint',
    aspect: 'square',
    description:
      'Diagram penempatan mikrofon, monitor panggung, dan jalur synthesizer untuk panggung festival.',
  },
  {
    id: 'gal-6',
    title: 'Catatan Setlist Tur Akhir Tahun',
    category: 'Cafe',
    dateLabel: 'Desember 2026',
    location: 'Arsip Panggung',
    photographer: 'Manajemen NDC',
    illustrationType: 'tour-setlist',
    aspect: 'square',
    description:
      'Susunan lagu pilihan berdurasi 45-60 menit yang disiapkan khusus untuk acara cafe dan festival.',
  },
];

export const MERCH_PRODUCTS: MerchProduct[] = [
  {
    id: 'merch-1',
    name: 'Kaos Oversize Gelombang Suara',
    category: 'Kaos & Hoodie',
    priceIdr: 195000,
    stockStatus: 'Tersedia',
    description:
      'Katun combed 24s heavyweight berwarna arang gelap dengan sablon emblem gelombang frekuensi emas.',
    sizes: ['S', 'M', 'L', 'XL'],
    imageSrc: '/src/assets/images/merch_oversized_tee_1796791576037.jpg',
    material: '100% Heavy Cotton 240gsm',
  },
  {
    id: 'merch-2',
    name: 'Hoodie Edisi Malam Pinus',
    category: 'Kaos & Hoodie',
    priceIdr: 425000,
    stockStatus: 'Edisi Terbatas',
    description:
      'Hoodie pullover fleece tebal dengan bordir presisi benang metalik keemasan di bagian dada.',
    sizes: ['M', 'L', 'XL'],
    imageSrc: '/src/assets/images/merch_hoodie_edition_1796791575364.jpg',
    material: 'Cotton Fleece 330gsm',
  },
  {
    id: 'merch-3',
    name: 'Vinyl LP Cahaya Pinus & Booklet Lirik',
    category: 'Musik Fisik',
    priceIdr: 540000,
    stockStatus: 'Edisi Terbatas',
    description:
      'Piringan hitam 12-inci berwarna amber transparan lengkap dengan buku lirik 16 halaman dan pick gitar.',
    sizes: ['One Size'],
    imageSrc: '/src/assets/images/merch_vinyl_pack_1796791575930.jpg',
    material: '180g Translucent Amber Vinyl',
  },
  {
    id: 'merch-4',
    name: 'Totebag Kanvas Tur 2026',
    category: 'Aksesoris',
    priceIdr: 135000,
    stockStatus: 'Tersedia',
    description:
      'Tas kanvas tebal berjahitan ganda, muat laptop 15 inci dan piringan vinyl dengan saku dalam.',
    sizes: ['One Size'],
    svgType: 'totebag',
    material: 'Kanvas Marsoto 14oz',
  },
  {
    id: 'merch-5',
    name: 'Topi Twill Monogram NDC',
    category: 'Aksesoris',
    priceIdr: 145000,
    stockStatus: 'Tersedia',
    description:
      'Topi 6-panel berbahan twill hitam matte dengan pengatur gesper logam dan bordir monogram.',
    sizes: ['All Size'],
    svgType: 'cap',
    material: 'Brushed Cotton Twill',
  },
  {
    id: 'merch-6',
    name: 'Paket Pick Gitar Kuningan & Pin',
    category: 'Aksesoris',
    priceIdr: 85000,
    stockStatus: 'Tersedia',
    description:
      'Kotak kolektor berisi 3 pick gitar kuningan ukir laser dan 2 pin enamel bertema NDC Band.',
    sizes: ['One Size'],
    svgType: 'pickset',
    material: 'Brushed Brass & Enamel',
  },
];

export const BAND_TRACKS: BandTrack[] = [
  {
    id: 'trk-1',
    number: '01',
    title: 'Senja di Hutan Pinus',
    album: 'Cahaya Pinus (2026)',
    durationSec: 48,
    bpm: 92,
    keySignature: 'D Mayor',
    mood: 'Akustik Hangat & Synth Pad',
    rootMidi: 62,
    progression: [
      [62, 66, 69, 73],
      [59, 62, 66, 69],
      [55, 59, 62, 66],
      [57, 61, 64, 69],
    ],
  },
  {
    id: 'trk-2',
    number: '02',
    title: 'Frekuensi Tengah Malam',
    album: 'Orbit Ruang (2026)',
    durationSec: 52,
    bpm: 104,
    keySignature: 'A Minor',
    mood: 'Elektro-Pop Futuristik',
    rootMidi: 57,
    progression: [
      [57, 60, 64, 67],
      [53, 57, 60, 64],
      [60, 64, 67, 71],
      [55, 59, 62, 67],
    ],
  },
  {
    id: 'trk-3',
    number: '03',
    title: 'Langkah Menuju Panggung',
    album: 'Live Session Kemang',
    durationSec: 44,
    bpm: 98,
    keySignature: 'E Minor',
    mood: 'Indie Groove Lounge',
    rootMidi: 64,
    progression: [
      [64, 67, 71, 74],
      [60, 64, 67, 71],
      [57, 60, 64, 69],
      [59, 63, 66, 71],
    ],
  },
];
