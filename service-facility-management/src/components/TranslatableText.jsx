import { useState } from 'react';
import { Languages } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function TranslatableText({ text, className = '' }) {
  const { lang } = useLanguage();
  const [translated, setTranslated] = useState('');
  const [showTranslated, setShowTranslated] = useState(false);
  const [loading, setLoading] = useState(false);

  // Jika mode Bahasa Indonesia, langsung tampilkan teks asli
  if (lang === 'id') {
    return <p className={className}>{text}</p>;
  }

  const handleTranslate = async (e) => {
    e.preventDefault();
    if (showTranslated) {
      setShowTranslated(false);
      return;
    }
    if (translated) {
      setShowTranslated(true);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(
        `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=id|en`
      );
      const data = await res.json();
      const result = data?.responseData?.translatedText || text;
      setTranslated(result);
      setShowTranslated(true);
    } catch {
      setTranslated(text);
      setShowTranslated(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <p className={className}>{showTranslated ? translated : text}</p>
      <button
        type="button"
        onClick={handleTranslate}
        disabled={loading}
        className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-blue-600 hover:underline"
      >
        <Languages className="w-3 h-3" />
        {loading
          ? 'Translating...'
          : showTranslated
          ? 'Show original'
          : 'Translate to English'}
      </button>
    </div>
  );
}