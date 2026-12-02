import { createContext, useContext, useState } from 'react';

const translations = {
  id: {
    appName: 'Campus Service & Facility',
    dashboard: 'Dasbor',
    newReport: 'Buat Laporan',
    facilities: 'Data Fasilitas',
    login: 'Masuk',
    logout: 'Keluar',
    welcome: 'Selamat Datang di Sistem Pengaduan Fasilitas FST',
    // Dashboard & Statistik
    dashTitle: 'Dashboard Pengaduan Fasilitas',
    dashSubtitle: 'pantau status pelaporan fasilitas kampus di sini.',
    newReportBtn: 'Buat Laporan Baru',
    totalReports: 'Total Laporan',
    waiting: 'Menunggu',
    inProgress: 'Diproses',
    completed: 'Selesai',
    rejected: 'Ditolak',
    categoryStats: 'Statistik Kategori:',
    allComplaints: 'Semua Pengaduan Kampus',
    myComplaints: 'Riwayat Pengaduan Saya',
    searchPlaceholder: 'Cari judul atau lokasi...',
    allCategories: 'Semua Kategori',
    allStatuses: 'Semua Status',
    noReportsFound: 'Tidak ada laporan yang sesuai dengan filter pencarian.',
    byUser: 'Oleh',
    comments: 'Komentar',
    followUp: 'Tindak Lanjuti →',
    detail: 'Detail →',
    page: 'Halaman',
    of: 'dari',
    // Translasi Nilai Status & Kategori (tampilan saja, value asli tetap ID)
    statusMap: {
      Menunggu: 'Menunggu',
      Diproses: 'Diproses',
      Selesai: 'Selesai',
      Ditolak: 'Ditolak',
    },
    categoryMap: {
      'Ruang Kelas': 'Ruang Kelas',
      Laboratorium: 'Laboratorium',
      Komputer: 'Komputer',
      'Jaringan Internet': 'Jaringan Internet',
      AC: 'AC',
      Proyektor: 'Proyektor',
      Lift: 'Lift',
      'Fasilitas Lainnya': 'Fasilitas Lainnya',
    },
  },
  en: {
    appName: 'Campus Service & Facility',
    dashboard: 'Dashboard',
    newReport: 'Submit Report',
    facilities: 'Facilities Data',
    login: 'Login',
    logout: 'Logout',
    welcome: 'Welcome to FST Campus Facility Reporting System',
    // Dashboard & Stats
    dashTitle: 'Facility Complaints Dashboard',
    dashSubtitle: 'monitor campus facility reports here.',
    newReportBtn: 'New Report',
    totalReports: 'Total Reports',
    waiting: 'Pending',
    inProgress: 'In Progress',
    completed: 'Completed',
    rejected: 'Rejected',
    categoryStats: 'Category Statistics:',
    allComplaints: 'All Campus Reports',
    myComplaints: 'My Report History',
    searchPlaceholder: 'Search title or location...',
    allCategories: 'All Categories',
    allStatuses: 'All Statuses',
    noReportsFound: 'No reports match your search filters.',
    byUser: 'By',
    comments: 'Comments',
    followUp: 'Follow Up →',
    detail: 'Details →',
    page: 'Page',
    of: 'of',
    // Translasi Nilai Status & Kategori
    statusMap: {
      Menunggu: 'Pending',
      Diproses: 'In Progress',
      Selesai: 'Completed',
      Ditolak: 'Rejected',
    },
    categoryMap: {
      'Ruang Kelas': 'Classroom',
      Laboratorium: 'Laboratory',
      Komputer: 'Computer',
      'Jaringan Internet': 'Internet Network',
      AC: 'AC',
      Proyektor: 'Projector',
      Lift: 'Elevator',
      'Fasilitas Lainnya': 'Other Facilities',
    },
  },
};

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('id');
  const toggleLang = () => setLang((prev) => (prev === 'id' ? 'en' : 'id'));

  const translateStatus = (status) => translations[lang].statusMap[status] || status;
  const translateCategory = (cat) => translations[lang].categoryMap[cat] || cat;

  return (
    <LanguageContext.Provider
      value={{ lang, toggleLang, t: translations[lang], translateStatus, translateCategory }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);