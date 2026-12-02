import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Calendar, User, Send, Star, Trash2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import StatusBadge from '../components/StatusBadge';
import TranslatableText from '../components/TranslatableText';
import { STATUS_LIST, KAMPUS_MAP_QUERY } from '../data/mockData';

export default function DetailLaporan({
  reports,
  onUpdateStatus,
  onAddComment,
  onRateReport,
  onDeleteReport,
}) {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { lang, translateStatus, translateCategory } = useLanguage();

  const [commentText, setCommentText] = useState('');
  const [hoverRating, setHoverRating] = useState(0);

  const report = reports.find((item) => String(item.id) === String(id));

  if (!report) {
    return (
      <div className="max-w-3xl mx-auto p-8 text-center">
        <p className="text-slate-600 mb-4">
          {lang === 'id' ? 'Laporan tidak ditemukan.' : 'Report not found.'}
        </p>
        <Link to="/" className="text-blue-600 hover:underline font-medium">
          ← {lang === 'id' ? 'Kembali ke Dashboard' : 'Back to Dashboard'}
        </Link>
      </div>
    );
  }

  // Susun query Google Maps sesuai area kampus yang dipilih
  const mapQuery = encodeURIComponent(
    KAMPUS_MAP_QUERY[report.kampus] || `${report.gedung} UIN Syarif Hidayatullah Jakarta`
  );
  const mapEmbedUrl = `https://maps.google.com/maps?q=${mapQuery}&z=17&output=embed`;
  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    const newComment = {
      id: Date.now(),
      pengirim: user.nama,
      role: user.role,
      isi: commentText.trim(),
      waktu: new Date().toLocaleString('id-ID', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    onAddComment(report.id, newComment);
    setCommentText('');
  };

  const handleDelete = () => {
    const confirmMsg =
      lang === 'id'
        ? 'Yakin ingin menghapus laporan ini?'
        : 'Are you sure you want to delete this report?';
    if (window.confirm(confirmMsg)) {
      onDeleteReport(report.id);
      navigate('/');
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 space-y-6">
      {/* Navigasi Kembali & Tombol Hapus */}
      <div className="flex items-center justify-between">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm text-slate-600 hover:text-blue-600"
        >
          <ArrowLeft className="w-4 h-4" />
          {lang === 'id' ? 'Kembali ke Dashboard' : 'Back to Dashboard'}
        </Link>

        {(user.role === 'Admin' || (user.role === 'Pelapor' && report.status === 'Menunggu')) && (
          <button
            onClick={handleDelete}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-50 border border-rose-200 px-3 py-1.5 rounded-lg transition"
          >
            <Trash2 className="w-3.5 h-3.5" />
            {lang === 'id' ? 'Hapus Laporan' : 'Delete Report'}
          </button>
        )}
      </div>

      {/* Kartu Utama Detail Laporan */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
        <img
          src={report.foto_url}
          alt={report.judul}
          className="w-full max-h-96 object-cover bg-slate-100"
        />

        <div className="p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2.5 py-1 rounded">
                {translateCategory(report.kategori)}
              </span>
              <StatusBadge status={report.status} />
            </div>

            {user.role === 'Petugas' && (
              <div className="flex items-center gap-2">
                <label className="text-xs font-medium text-slate-500">
                  {lang === 'id' ? 'Ubah Status:' : 'Update Status:'}
                </label>
                <select
                  value={report.status}
                  onChange={(e) => {
                    const nextStatus = e.target.value;
                    if (
                      nextStatus !== report.status &&
                      window.confirm(
                        lang === 'id'
                          ? `Ubah status laporan ini menjadi "${translateStatus(nextStatus)}"?`
                          : `Change this report status to "${translateStatus(nextStatus)}"?`
                      )
                    ) {
                      onUpdateStatus(report.id, nextStatus);
                    }
                  }}
                  className="text-xs border border-slate-300 rounded-lg px-3 py-1.5 bg-white font-semibold text-slate-700 focus:outline-none focus:border-blue-500"
                >
                  {STATUS_LIST.map((st) => (
                    <option key={st} value={st}>
                      {translateStatus(st)}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          <h1 className="text-2xl font-bold text-slate-800">{report.judul}</h1>

          <TranslatableText
            text={report.deskripsi}
            className="text-sm text-slate-600 leading-relaxed"
          />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-slate-100 text-xs text-slate-600">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-blue-600 shrink-0" />
              <span>
                {report.kampus && `${report.kampus} • `}
                {report.gedung}, {report.lantai}, {report.ruangan}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-blue-600 shrink-0" />
              <span>{report.tanggal}</span>
            </div>
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-blue-600 shrink-0" />
              <span>
                {lang === 'id' ? 'Pelapor' : 'Reporter'}: {report.pelapor}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Fitur Bonus: Rating Penanganan (Muncul jika Status = Selesai) */}
      {report.status === 'Selesai' && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-bold text-emerald-900 text-sm">
              {lang === 'id' ? 'Penilaian Hasil Penanganan' : 'Service Resolution Rating'}
            </h3>
            <p className="text-xs text-emerald-700">
              {report.rating
                ? lang === 'id'
                  ? `Pelapor memberikan nilai ${report.rating} dari 5 bintang.`
                  : `Reporter rated ${report.rating} out of 5 stars.`
                : lang === 'id'
                ? 'Laporan telah selesai ditangani. Berikan rating kepuasan Anda.'
                : 'Report has been resolved. Please rate your satisfaction.'}
            </p>
          </div>

          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => {
              const isFilled = (hoverRating || report.rating || 0) >= star;
              return (
                <button
                  key={star}
                  type="button"
                  disabled={user.role !== 'Pelapor'}
                  onMouseEnter={() => user.role === 'Pelapor' && setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  onClick={() => user.role === 'Pelapor' && onRateReport(report.id, star)}
                  className="p-1 disabled:cursor-default"
                >
                  <Star
                    className={`w-6 h-6 transition ${
                      isFilled ? 'fill-amber-400 text-amber-400' : 'text-slate-300'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Grid Bawah: Diskusi/Komentar & Lokasi Google Maps */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Kolom Komentar */}
        <div className="lg:col-span-3 bg-white rounded-xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between space-y-4">
          <div>
            <h2 className="font-bold text-slate-800 text-base mb-3">
              {lang === 'id' ? 'Komunikasi & Tindak Lanjut' : 'Comments & Follow-up'}
            </h2>

            <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
              {report.komentar.length === 0 ? (
                <p className="text-xs text-slate-400 italic py-4 text-center">
                  {lang === 'id'
                    ? 'Belum ada komentar pada laporan ini.'
                    : 'No comments on this report yet.'}
                </p>
              ) : (
                report.komentar.map((k) => (
                  <div
                    key={k.id}
                    className={`p-3 rounded-lg text-xs ${
                      k.role === 'Petugas'
                        ? 'bg-blue-50 border border-blue-100 ml-4'
                        : 'bg-slate-50 border border-slate-200 mr-4'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-slate-800">
                        {k.pengirim}{' '}
                        <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-white border border-slate-200 text-slate-600">
                          {k.role}
                        </span>
                      </span>
                      <span className="text-[11px] text-slate-400">{k.waktu}</span>
                    </div>
                    <TranslatableText text={k.isi} className="text-slate-700" />
                  </div>
                ))
              )}
            </div>
          </div>

          <form onSubmit={handleCommentSubmit} className="flex gap-2 pt-2 border-t border-slate-100">
            <input
              type="text"
              placeholder={lang === 'id' ? 'Tulis pesan atau update...' : 'Write a message or update...'}
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              className="flex-1 text-xs border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500"
            />
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-1"
            >
              <Send className="w-3.5 h-3.5" />
              {lang === 'id' ? 'Kirim' : 'Send'}
            </button>
          </form>
        </div>

        {/* Kolom Integrasi Google Maps Dinamis Sesuai Kampus */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3">
          <h2 className="font-bold text-slate-800 text-base">
            {lang === 'id' ? 'Lokasi Kampus (Google Maps)' : 'Campus Location (Google Maps)'}
          </h2>
          <p className="text-xs text-slate-500">
            {report.kampus && <span className="font-semibold text-slate-700">{report.kampus} • </span>}
            {report.gedung} • {report.lantai} ({report.ruangan})
          </p>
          <div className="rounded-lg overflow-hidden border border-slate-200 h-60">
            <iframe
              key={mapEmbedUrl}
              title={`Lokasi ${report.kampus || report.gedung}`}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              src={mapEmbedUrl}
            />
          </div>
        </div>
      </div>
    </div>
  );
}