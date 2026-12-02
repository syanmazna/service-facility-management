import { useState } from 'react';
import { Plus, Pencil, Trash2, Search, Building2, X, Check } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { KATEGORI_LIST } from '../data/mockData';

export default function KelolaFasilitas({ facilities, onAddFacility, onUpdateFacility, onDeleteFacility }) {
  const { user } = useAuth();
  const { lang } = useLanguage();

  const [searchQuery, setSearchQuery] = useState('');
  const [filterKategori, setFilterKategori] = useState('');

  // State Modal Form (Tambah & Edit)
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    nama: '',
    kategori: KATEGORI_LIST[0],
    gedung: '',
    lantai: '',
    ruangan: '',
    kondisi: 'Baik',
  });

  if (user?.role !== 'Admin') {
    return (
      <div className="max-w-3xl mx-auto p-8 text-center">
        <p className="text-rose-600 font-semibold">
          Akses ditolak. Halaman ini hanya dapat diakses oleh Admin.
        </p>
      </div>
    );
  }

  const openAddModal = () => {
    setEditingId(null);
    setFormData({
      nama: '',
      kategori: KATEGORI_LIST[0],
      gedung: '',
      lantai: '',
      ruangan: '',
      kondisi: 'Baik',
    });
    setIsModalOpen(true);
  };

  const openEditModal = (item) => {
    setEditingId(item.id);
    setFormData({
      nama: item.nama,
      kategori: item.kategori,
      gedung: item.gedung,
      lantai: item.lantai,
      ruangan: item.ruangan,
      kondisi: item.kondisi,
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      onUpdateFacility({ id: editingId, ...formData });
    } else {
      onAddFacility({ id: Date.now(), ...formData });
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id, nama) => {
    if (window.confirm(`Hapus fasilitas "${nama}" dari daftar?`)) {
      onDeleteFacility(id);
    }
  };

  const filteredFacilities = facilities.filter((item) => {
    const lokasi = `${item.gedung} ${item.lantai} ${item.ruangan}`.toLowerCase();
    const matchSearch =
      item.nama.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lokasi.includes(searchQuery.toLowerCase());
    const matchKategori = filterKategori ? item.kategori === filterKategori : true;
    return matchSearch && matchKategori;
  });

  const kondisiBadge = (kondisi) => {
    if (kondisi === 'Baik') return 'bg-emerald-100 text-emerald-800 border-emerald-200';
    if (kondisi === 'Perlu Perbaikan') return 'bg-amber-100 text-amber-800 border-amber-200';
    return 'bg-rose-100 text-rose-800 border-rose-200';
  };

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            {lang === 'id' ? 'Manajemen Data Fasilitas Kampus' : 'Campus Facilities Management'}
          </h1>
          <p className="text-sm text-slate-500">
            {lang === 'id'
              ? 'Kelola inventaris fasilitas per gedung, lantai, dan ruangan.'
              : 'Manage facility inventory across buildings, floors, and rooms.'}
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg text-sm font-semibold shadow-sm transition"
        >
          <Plus className="w-4 h-4" />
          {lang === 'id' ? 'Tambah Fasilitas' : 'Add Facility'}
        </button>
      </div>

      {/* Filter & Pencarian */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            placeholder={lang === 'id' ? 'Cari nama fasilitas atau ruangan...' : 'Search facility or room...'}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500"
          />
        </div>

        <select
          value={filterKategori}
          onChange={(e) => setFilterKategori(e.target.value)}
          className="text-sm border border-slate-300 rounded-lg px-3 py-2 bg-white text-slate-700"
        >
          <option value="">{lang === 'id' ? 'Semua Kategori' : 'All Categories'}</option>
          {KATEGORI_LIST.map((kat) => (
            <option key={kat} value={kat}>{kat}</option>
          ))}
        </select>
      </div>

      {/* Tabel Responsif Data Fasilitas */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600 uppercase">
                <th className="py-3.5 px-4">Nama Fasilitas</th>
                <th className="py-3.5 px-4">Kategori</th>
                <th className="py-3.5 px-4">Lokasi (Gedung / Lantai / Ruang)</th>
                <th className="py-3.5 px-4">Kondisi</th>
                <th className="py-3.5 px-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filteredFacilities.length === 0 ? (
                <tr>
                  <td colSpan="5" className="py-10 text-center text-slate-500">
                    Data fasilitas tidak ditemukan.
                  </td>
                </tr>
              ) : (
                filteredFacilities.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/70 transition">
                    <td className="py-3.5 px-4 font-semibold text-slate-800 flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-blue-600 shrink-0" />
                      <span>{item.nama}</span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="text-xs font-medium bg-blue-50 text-blue-700 px-2.5 py-1 rounded">
                        {item.kategori}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-slate-600 text-xs">
                      {item.gedung} • {item.lantai} • <span className="font-medium text-slate-800">{item.ruangan}</span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${kondisiBadge(item.kondisi)}`}>
                        {item.kondisi}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right space-x-2 whitespace-nowrap">
                      <button
                        onClick={() => openEditModal(item)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-md transition"
                      >
                        <Pencil className="w-3.5 h-3.5" /> Edit
                      </button>
                      <button
                        onClick={() => handleDelete(item.id, item.nama)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-rose-600 bg-rose-50 hover:bg-rose-100 rounded-md transition"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Hapus
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Tambah / Edit Fasilitas */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-md w-full p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="text-lg font-bold text-slate-800">
                {editingId ? 'Edit Data Fasilitas' : 'Tambah Fasilitas Baru'}
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Nama Fasilitas / Perangkat</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Proyektor Epson EB-X500"
                  value={formData.nama}
                  onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
                  className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Kategori</label>
                  <select
                    value={formData.kategori}
                    onChange={(e) => setFormData({ ...formData, kategori: e.target.value })}
                    className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 bg-white"
                  >
                    {KATEGORI_LIST.map((kat) => (
                      <option key={kat} value={kat}>{kat}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Kondisi</label>
                  <select
                    value={formData.kondisi}
                    onChange={(e) => setFormData({ ...formData, kondisi: e.target.value })}
                    className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 bg-white"
                  >
                    <option value="Baik">Baik</option>
                    <option value="Perlu Perbaikan">Perlu Perbaikan</option>
                    <option value="Rusak Berat">Rusak Berat</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Gedung</label>
                  <input
                    type="text"
                    required
                    placeholder="Gedung FST"
                    value={formData.gedung}
                    onChange={(e) => setFormData({ ...formData, gedung: e.target.value })}
                    className="w-full text-sm border border-slate-300 rounded-lg px-2.5 py-2"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Lantai</label>
                  <input
                    type="text"
                    required
                    placeholder="Lantai 2"
                    value={formData.lantai}
                    onChange={(e) => setFormData({ ...formData, lantai: e.target.value })}
                    className="w-full text-sm border border-slate-300 rounded-lg px-2.5 py-2"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Ruangan</label>
                  <input
                    type="text"
                    required
                    placeholder="Lab 1"
                    value={formData.ruangan}
                    onChange={(e) => setFormData({ ...formData, ruangan: e.target.value })}
                    className="w-full text-sm border border-slate-300 rounded-lg px-2.5 py-2"
                  />
                </div>
              </div>

              <div className="pt-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 border border-slate-300 rounded-lg hover:bg-slate-50"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg flex items-center gap-1.5"
                >
                  <Check className="w-4 h-4" />
                  {editingId ? 'Simpan Perubahan' : 'Tambah Fasilitas'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}