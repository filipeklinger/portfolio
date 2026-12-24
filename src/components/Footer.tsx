import { useCurrentMonth } from '../hooks/useCurrentMonth';
import { useTranslations } from '../i18n/context';

export default function Footer() {
  const t = useTranslations().footer;
  const year = Math.floor(useCurrentMonth() / 12);

  return (
    <footer className="bg-slate-950 text-slate-400 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
        <div className="mb-4">
          <span className="text-blue-400">&lt;</span>Filipe Klinger<span className="text-blue-400">/&gt;</span>
        </div>
        <p className="text-sm sm:text-base">&copy; {year} Filipe Klinger. {t.copyright}</p>
      </div>
    </footer>
  );
}
