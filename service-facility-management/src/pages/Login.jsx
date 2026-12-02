import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Building2, LogIn, AlertCircle, Globe } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

export default function Login() {
  const { login } = useAuth();
  const { lang, toggleLang } = useLanguage();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const res = login(email, password);
    if (res.success) {
      navigate('/');
    } else {
      setError(res.message);
    }
  };

  // Tombol bantu isi akun demo biar cepat saat presentasi/testing
  const quickLogin = (demoEmail) => {
    const res = login(demoEmail, '123');
    if (res.success) navigate('/');
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col justify-center items-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
        {/* Header & Language Switcher */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2 text-blue-600 font-bold text-lg">
            <Building2 className="w-6 h-6" />
            <span>Campus Facility</span>
          </div>
          <button
            onClick={toggleLang}
            className="flex items-center gap-1 px-2.5 py-1 text-xs font-semibold border border-slate-300 rounded-md hover:bg-slate-50 uppercase"
          >
            <Globe className="w-3.5 h-3.5 text-blue-600" />
            {lang}
          </button>
        </div>

        <div>
          <h1 className="text-xl font-bold text-slate-800">
            {lang === 'id' ? 'Masuk ke Akun Anda' : 'Sign In to Your Account'}
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            {lang === 'id'
              ? 'Sistem Pengaduan & Manajemen Fasilitas Kampus FST'
              : 'FST Campus Service & Facility Management System'}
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
            <label className="block text-xs font-semibold text-slate-700 mb-1">Email Kampus</label>
            <input
              type="email"
              required
              placeholder="nama@uinjkt.ac.id"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Password</label>
            <input
              type="password"
              required
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 transition"
          >
            <LogIn className="w-4 h-4" />
            {lang === 'id' ? 'Masuk' : 'Login'}
          </button>
        </form>

        {/* Akun Demo Sekali Klik */}
        <div className="pt-4 border-t border-slate-100">
          <p className="text-[11px] font-medium text-slate-400 text-center mb-2">
            Login Cepat (Akun Demo Testing):
          </p>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => quickLogin('syandana@uinjkt.ac.id')}
              className="text-xs py-1.5 px-2 rounded border border-slate-200 hover:bg-blue-50 hover:border-blue-200 text-slate-700 font-medium"
            >
              Pelapor
            </button>
            <button
              type="button"
              onClick={() => quickLogin('petugas@uinjkt.ac.id')}
              className="text-xs py-1.5 px-2 rounded border border-slate-200 hover:bg-blue-50 hover:border-blue-200 text-slate-700 font-medium"
            >
              Petugas
            </button>
            <button
              type="button"
              onClick={() => quickLogin('admin@uinjkt.ac.id')}
              className="text-xs py-1.5 px-2 rounded border border-slate-200 hover:bg-blue-50 hover:border-blue-200 text-slate-700 font-medium"
            >
              Admin
            </button>
          </div>
        </div>

        <p className="text-xs text-center text-slate-600">
          {lang === 'id' ? 'Belum punya akun?' : "Don't have an account?"}{' '}
          <Link to="/register" className="text-blue-600 font-semibold hover:underline">
            {lang === 'id' ? 'Daftar sekarang' : 'Register here'}
          </Link>
        </p>
      </div>
    </div>
  );
}