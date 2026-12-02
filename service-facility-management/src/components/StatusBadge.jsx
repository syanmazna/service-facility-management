import { useLanguage } from '../context/LanguageContext';

export default function StatusBadge({ status }) {
  const { translateStatus } = useLanguage();

  const styles = {
    Menunggu: 'bg-amber-100 text-amber-800 border-amber-200',
    Diproses: 'bg-blue-100 text-blue-800 border-blue-200',
    Selesai: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    Ditolak: 'bg-rose-100 text-rose-800 border-rose-200',
  };

  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${styles[status] || 'bg-slate-100 text-slate-700'}`}>
      {translateStatus(status)}
    </span>
  );
}