import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Building2, UserPlus, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

export default function Register() {
  const { register } = useAuth();
  const { lang } = useLanguage();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    nama: '',
    email: '',
    password: '',
    role: 'Pelapor',
  });
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const res = register(formData);
    if (res.success) {
      navigate('/');
    } else {
      setError(res.message);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col justify-center items-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-5">
        <div className="flex items-center gap-2 text-blue-600 font-bold text-lg">
          <Building2 className="w-6 h-6" />
          <span>Campus Facility</span>
        </div>

        <div>
          <h1 className="text-xl font-bold text-slate-800">
            {lang === 'id' ? 'Daftar Akun Baru' : 'Create New Account'}
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            {lang === 'id'
              ? 'Registrasi untuk mahasiswa, dosen, petugas, atau admin kampus.'
              : 'Register for students, lecturers, staff, or campus admins.'}
          </p>
        </div>

        {error && (
          <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              {lang === 'id' ? 'Nama Lengkap' : 'Full Name'}
            </label>
            <input
              type="text"
              required
              placeholder="Contoh: Syandana Mazna"
              value={formData.nama}
              onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
              className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Email</label>
            <input
              type="email"
              required
              placeholder="nama@uinjkt.ac.id"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Password</label>
            <input
              type="password"
              required
              placeholder="Minimal 3 karakter"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              {lang === 'id' ? 'Daftar Sebagai (Role)' : 'Register As (Role)'}
            </label>
            <select
              value={formData.role}
              onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 bg-white text-slate-700"
            >
              <option value="Pelapor">Pelapor (Mahasiswa / Dosen / Tendik)</option>
              <option value="Petugas">Petugas Teknisi Fasilitas</option>
              <option value="Admin">Admin Pengelola</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 transition"
          >
            <UserPlus className="w-4 h-4" />
            {lang === 'id' ? 'Daftar' : 'Register'}
          </button>
        </form>

        <p className="text-xs text-center text-slate-600">
          {lang === 'id' ? 'Sudah punya akun?' : 'Already have an account?'}{' '}
          <Link to="/login" className="text-blue-600 font-semibold hover:underline">
            {lang === 'id' ? 'Masuk di sini' : 'Login here'}
          </Link>
        </p>
      </div>
    </div>
  );
}