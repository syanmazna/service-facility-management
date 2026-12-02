export const KATEGORI_LIST = [
  'Ruang Kelas',
  'Laboratorium',
  'Komputer',
  'Jaringan Internet',
  'AC',
  'Proyektor',
  'Lift',
  'Fasilitas Lainnya',
];

export const KAMPUS_LIST = [
  'Kampus 1 (Ciputat)',
  'Kampus 2 (Cireundeu)',
  'Kampus PPG (Bojongsari)',
];

export const KAMPUS_MAP_QUERY = {
  'Kampus 1 (Ciputat)': '-6.3065,106.7539',
  'Kampus 2 (Cireundeu)': '-6.3112,106.7628',
  'Kampus PPG (Bojongsari)': '-6.3958,106.7432',
};

export const STATUS_LIST = ['Menunggu', 'Diproses', 'Selesai', 'Ditolak'];

export const INITIAL_REPORTS = [
  {
    id: 1,
    judul: 'AC Bocor dan Tidak Dingin',
    kategori: 'AC',
    kampus: 'Kampus 1 (Ciputat)',
    gedung: 'Gedung FST',
    lantai: 'Lantai 3',
    ruangan: 'R. 304',
    deskripsi: 'Air menetes deras dari unit indoor AC mengenai meja mahasiswa bagian depan.',
    foto_url: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=600&q=80',
    status: 'Menunggu',
    pelapor: 'Syandana',
    tanggal: '2026-12-01',
    rating: null,
    komentar: [
      { id: 101, pengirim: 'Syandana', role: 'Pelapor', isi: 'Mohon segera dicek sebelum jadwal kuliah siang.', waktu: '2026-12-01 08:30' }
    ],
  },
  {
    id: 2,
    judul: 'Koneksi Wi-Fi Kampus Terputus',
    kategori: 'Jaringan Internet',
    kampus: 'Kampus 2 (Cireundeu)',
    gedung: 'Gedung FISIP',
    lantai: 'Lantai 2',
    ruangan: 'Lab Komputer 1',
    deskripsi: 'Sinyal Wi-Fi kampus terhubung tapi tidak ada akses internet saat praktikum.',
    foto_url: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=600&q=80',
    status: 'Diproses',
    pelapor: 'Budi Santoso',
    tanggal: '2026-12-02',
    rating: null,
    komentar: [
      { id: 102, pengirim: 'Pak Rudi', role: 'Petugas', isi: 'Sedang dilakukan pengecekan router di lantai 2.', waktu: '2026-12-02 09:15' }
    ],
  },
  {
    id: 3,
    judul: 'Kabel HDMI Proyektor Rusak',
    kategori: 'Proyektor',
    kampus: 'Kampus PPG (Bojongsari)',
    gedung: 'Gedung Utama PPG',
    lantai: 'Lantai 1',
    ruangan: 'Aula Utama',
    deskripsi: 'Tampilan layar berkedip merah karena konektor HDMI longgar.',
    foto_url: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=600&q=80',
    status: 'Selesai',
    pelapor: 'Syandana',
    tanggal: '2026-11-28',
    rating: 5,
    komentar: [
      { id: 103, pengirim: 'Pak Rudi', role: 'Petugas', isi: 'Kabel HDMI sudah diganti dengan yang baru.', waktu: '2026-11-28 14:00' }
    ],
  },
];

export const INITIAL_FACILITIES = [
  { id: 1, nama: 'AC Daikin 2 PK', kategori: 'AC', gedung: 'Gedung FST', lantai: 'Lantai 3', ruangan: 'R. 304', kondisi: 'Perlu Perbaikan' },
  { id: 2, nama: 'Router Cisco Gigabit', kategori: 'Jaringan Internet', gedung: 'Gedung FST', lantai: 'Lantai 2', ruangan: 'Lab Komputer 1', kondisi: 'Baik' },
  { id: 3, nama: 'Proyektor Epson EB-X500', kategori: 'Proyektor', gedung: 'Gedung Teater', lantai: 'Lantai 1', ruangan: 'Aula Utama', kondisi: 'Baik' },
];