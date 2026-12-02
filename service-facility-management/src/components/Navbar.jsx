import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Building2, Globe, Bell, LogOut, Menu, X, CheckCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';

export default function Navbar({ notifications = [], onClearNotifications }) {
  const { lang, toggleLang, t } = useLanguage();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const navItemClass = ({ isActive }) =>
    `block px-3.5 py-2 rounded-lg transition-all text-sm font-medium ${
      isActive
        ? 'bg-blue-50 text-blue-600 font-semibold ring-1 ring-blue-200'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
    }`;

  const handleLogout = () => {
    setMobileMenuOpen(false);
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-2">
        <Link
          to="/"
          onClick={() => setMobileMenuOpen(false)}
          className="flex items-center gap-2 text-blue-600 font-bold text-base sm:text-lg shrink-0"
        >
          <Building2 className="w-6 h-6 shrink-0" />
          <span className="truncate max-w-[170px] sm:max-w-none">{t.appName}</span>
        </Link>

        {/* Menu Desktop */}
        <div className="hidden md:flex items-center gap-2">
          <NavLink to="/" end className={navItemClass}>
            {t.dashboard}
          </NavLink>
          {user?.role === 'Pelapor' && (
            <NavLink to="/lapor" className={navItemClass}>
              {t.newReport}
            </NavLink>
          )}
          {user?.role === 'Admin' && (
            <NavLink to="/fasilitas" className={navItemClass}>
              {t.facilities}
            </NavLink>
          )}
        </div>

        {/* Aksi Kanan */}
        <div className="flex items-center gap-2">
          <div className="hidden lg:flex items-center gap-2 bg-slate-100 px-3 py-1.5 rounded-lg text-xs">
            <span className="font-semibold text-slate-800">{user?.nama}</span>
            <span className="px-1.5 py-0.5 rounded bg-blue-600 text-white font-semibold text-[10px]">
              {user?.role}
            </span>
          </div>

          {/* Dropdown Notifikasi */}
          <div className="relative">
            <button
              onClick={() => setNotifOpen((prev) => !prev)}
              aria-label="Notifikasi"
              className="p-2 text-slate-500 hover:bg-slate-100 rounded-full relative"
            >
              <Bell className="w-5 h-5" />
              {notifications.length > 0 && (
                <span className="w-2.5 h-2.5 bg-red-500 rounded-full absolute top-1.5 right-1.5 ring-2 ring-white"></span>
              )}
            </button>

            {notifOpen && (
              <div className="absolute right-0 mt-2 w-72 sm:w-80 bg-white rounded-xl border border-slate-200 shadow-lg p-3 z-50">
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100">
                  <span className="text-xs font-bold text-slate-800">
                    Notifikasi ({notifications.length})
                  </span>
                  {notifications.length > 0 && (
                    <button
                      onClick={onClearNotifications}
                      className="text-[11px] text-blue-600 hover:underline flex items-center gap-1"
                    >
                      <CheckCheck className="w-3.5 h-3.5" /> Tandai dibaca
                    </button>
                  )}
                </div>

                {notifications.length === 0 ? (
                  <p className="text-xs text-slate-400 text-center py-4">
                    Belum ada notifikasi baru.
                  </p>
                ) : (
                  <div className="space-y-2 max-h-60 overflow-y-auto">
                    {notifications.map((n) => (
                      <div key={n.id} className="p-2.5 rounded-lg bg-blue-50/70 border border-blue-100 text-xs">
                        <p className="text-slate-800 font-medium">{n.pesan}</p>
                        <span className="text-[10px] text-slate-400">{n.waktu}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          <button
            onClick={toggleLang}
            className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold border border-slate-300 rounded-md hover:bg-slate-50 uppercase"
          >
            <Globe className="w-3.5 h-3.5 text-blue-600" />
            {lang}
          </button>

          <button
            onClick={handleLogout}
            className="hidden md:flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-rose-600 border border-rose-200 rounded-md hover:bg-rose-50 transition"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>{t.logout}</span>
          </button>

          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Menu Mobile */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-2 shadow-lg">
          <div className="flex items-center justify-between bg-slate-50 px-3 py-2 rounded-lg text-xs border border-slate-200/70">
            <span className="font-semibold text-slate-800">{user?.nama}</span>
            <span className="px-2 py-0.5 rounded bg-blue-600 text-white font-semibold text-[10px]">
              {user?.role}
            </span>
          </div>
          <NavLink to="/" end onClick={() => setMobileMenuOpen(false)} className={navItemClass}>
            {t.dashboard}
          </NavLink>
          {user?.role === 'Pelapor' && (
            <NavLink to="/lapor" onClick={() => setMobileMenuOpen(false)} className={navItemClass}>
              {t.newReport}
            </NavLink>
          )}
          {user?.role === 'Admin' && (
            <NavLink to="/fasilitas" onClick={() => setMobileMenuOpen(false)} className={navItemClass}>
              {t.facilities}
            </NavLink>
          )}
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-rose-600 bg-rose-50 border border-rose-200 rounded-lg mt-2"
          >
            <LogOut className="w-4 h-4" />
            {t.logout}
          </button>
        </div>
      )}
    </nav>
  );
}