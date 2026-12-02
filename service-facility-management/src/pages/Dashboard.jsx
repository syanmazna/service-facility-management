import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, Calendar, PlusCircle, MessageSquare, ChevronLeft, ChevronRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { KATEGORI_LIST, STATUS_LIST } from '../data/mockData';
import StatusBadge from '../components/StatusBadge';
import TranslatableText from '../components/TranslatableText';

export default function Dashboard({ reports }) {
  const { user } = useAuth();
  const { lang, t, translateStatus, translateCategory } = useLanguage();

  const [viewMode, setViewMode] = useState('all'); // 'all' | 'mine'
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedKategori, setSelectedKategori] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Filter laporan (termasuk area kampus)
  const filteredReports = reports.filter((item) => {
    const matchOwner = viewMode === 'mine' ? item.pelapor === user.nama : true;
    const lokasiLengkap = `${item.kampus || ''} ${item.gedung} ${item.lantai} ${item.ruangan}`.toLowerCase();
    const matchSearch =
      item.judul.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lokasiLengkap.includes(searchQuery.toLowerCase());
    const matchKategori = selectedKategori ? item.kategori === selectedKategori : true;
    const matchStatus = selectedStatus ? item.status === selectedStatus : true;
    const matchDate = selectedDate ? item.tanggal === selectedDate : true;

    return matchOwner && matchSearch && matchKategori && matchStatus && matchDate;
  });

  // Hitung Pagination
  const totalPages = Math.max(1, Math.ceil(filteredReports.length / itemsPerPage));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedReports = filteredReports.slice(
    (safePage - 1) * itemsPerPage,
    safePage * itemsPerPage
  );

  // Statistik Status & Kategori
  const stats = {
    total: reports.length,
    menunggu: reports.filter((r) => r.status === 'Menunggu').length,
    diproses: reports.filter((r) => r.status === 'Diproses').length,
    selesai: reports.filter((r) => r.status === 'Selesai').length,
  };

  const categoryCounts = KATEGORI_LIST.map((kat) => ({
    name: kat,
    count: reports.filter((r) => r.kategori === kat).length,
  })).filter((c) => c.count > 0);

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">{t.dashTitle}</h1>
          <p className="text-sm text-slate-500">
            {lang === 'id' ? `Halo ${user.nama}, ${t.dashSubtitle}` : `Hello ${user.nama}, ${t.dashSubtitle}`}
          </p>
        </div>

        {user.role === 'Pelapor' && (
          <Link
            to="/lapor"
            className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg text-sm font-semibold shadow-sm transition"
          >
            <PlusCircle className="w-4 h-4" />
            {t.newReportBtn}
          </Link>
        )}
      </div>

      {/* Kartu Statistik Status */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-xs font-medium text-slate-500">{t.totalReports}</p>
          <p className="text-2xl font-bold text-slate-800 mt-1">{stats.total}</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-xs font-medium text-amber-600">{t.waiting}</p>
          <p className="text-2xl font-bold text-amber-700 mt-1">{stats.menunggu}</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-xs font-medium text-blue-600">{t.inProgress}</p>
          <p className="text-2xl font-bold text-blue-700 mt-1">{stats.diproses}</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-xs font-medium text-emerald-600">{t.completed}</p>
          <p className="text-2xl font-bold text-emerald-700 mt-1">{stats.selesai}</p>
        </div>
      </div>

      {/* Ringkasan Jumlah per Kategori */}
      {categoryCounts.length > 0 && (
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slate-600 mr-1">{t.categoryStats}</span>
          {categoryCounts.map((cat) => (
            <button
              key={cat.name}
              onClick={() => {
                setSelectedKategori(selectedKategori === cat.name ? '' : cat.name);
                setCurrentPage(1);
              }}
              className={`text-xs px-2.5 py-1 rounded-full border transition ${
                selectedKategori === cat.name
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {translateCategory(cat.name)}: <span className="font-bold">{cat.count}</span>
            </button>
          ))}
        </div>
      )}

      {/* Tab Riwayat Pengaduan (Semua vs Laporan Saya) */}
      {user.role === 'Pelapor' && (
        <div className="flex gap-2 border-b border-slate-200 pb-2">
          <button
            onClick={() => { setViewMode('all'); setCurrentPage(1); }}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition ${
              viewMode === 'all' ? 'bg-blue-600 text-white' : 'bg-white text-slate-600 border border-slate-200'
            }`}
          >
            {t.allComplaints}
          </button>
          <button
            onClick={() => { setViewMode('mine'); setCurrentPage(1); }}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition ${
              viewMode === 'mine' ? 'bg-blue-600 text-white' : 'bg-white text-slate-600 border border-slate-200'
            }`}
          >
            {t.myComplaints}
          </button>
        </div>
      )}

      {/* Bar Pencarian & Filter */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            placeholder={t.searchPlaceholder}
            value={searchQuery}
            onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
            className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500"
          />
        </div>

        <select
          value={selectedKategori}
          onChange={(e) => { setSelectedKategori(e.target.value); setCurrentPage(1); }}
          className="text-sm border border-slate-300 rounded-lg px-3 py-2 bg-white text-slate-700"
        >
          <option value="">{t.allCategories}</option>
          {KATEGORI_LIST.map((kat) => (
            <option key={kat} value={kat}>{translateCategory(kat)}</option>
          ))}
        </select>

        <select
          value={selectedStatus}
          onChange={(e) => { setSelectedStatus(e.target.value); setCurrentPage(1); }}
          className="text-sm border border-slate-300 rounded-lg px-3 py-2 bg-white text-slate-700"
        >
          <option value="">{t.allStatuses}</option>
          {STATUS_LIST.map((st) => (
            <option key={st} value={st}>{translateStatus(st)}</option>
          ))}
        </select>

        <input
          type="date"
          value={selectedDate}
          onChange={(e) => { setSelectedDate(e.target.value); setCurrentPage(1); }}
          className="text-sm border border-slate-300 rounded-lg px-3 py-2 text-slate-700"
        />
      </div>

      {/* Daftar Kartu Laporan */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {paginatedReports.length === 0 ? (
          <div className="col-span-full text-center py-12 bg-white rounded-xl border border-slate-200 text-slate-500">
            {t.noReportsFound}
          </div>
        ) : (
          paginatedReports.map((item) => (
            <div key={item.id} className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm flex flex-col justify-between">
              <div>
                <img
                  src={item.foto_url}
                  alt={item.judul}
                  className="w-full h-44 object-cover bg-slate-100"
                />
                <div className="p-4 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
                      {translateCategory(item.kategori)}
                    </span>
                    <StatusBadge status={item.status} />
                  </div>

                  <h3 className="font-bold text-slate-800 text-base line-clamp-1">{item.judul}</h3>

                  <TranslatableText
                    text={item.deskripsi}
                    className="text-xs text-slate-600 line-clamp-2"
                  />

                  <div className="pt-2 space-y-1 text-xs text-slate-500 border-t border-slate-100">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="line-clamp-1">
                        {item.kampus ? `${item.kampus} • ` : ''}
                        {item.gedung} • {item.lantai} • {item.ruangan}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>{item.tanggal} • {t.byUser} {item.pelapor}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-4 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-2">
                <span className="text-xs text-slate-500 flex items-center gap-1">
                  <MessageSquare className="w-3.5 h-3.5" /> {item.komentar.length} {t.comments}
                </span>

                <Link
                  to={`/laporan/${item.id}`}
                  className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition ${
                    user.role === 'Petugas' && (item.status === 'Menunggu' || item.status === 'Diproses')
                      ? 'bg-blue-600 text-white hover:bg-blue-700'
                      : 'text-blue-600 hover:underline'
                  }`}
                >
                  {user.role === 'Petugas' && (item.status === 'Menunggu' || item.status === 'Diproses')
                    ? t.followUp
                    : t.detail}
                </Link>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Kontrol Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 pt-2">
          <button
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={safePage === 1}
            className="p-2 rounded-lg border border-slate-300 bg-white text-slate-600 disabled:opacity-40 hover:bg-slate-50"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-xs font-semibold text-slate-700 px-3">
            {t.page} {safePage} {t.of} {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={safePage === totalPages}
            className="p-2 rounded-lg border border-slate-300 bg-white text-slate-600 disabled:opacity-40 hover:bg-slate-50"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}