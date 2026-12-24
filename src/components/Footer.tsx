import { useCurrentYear } from '../hooks/useCurrentYear';
import { translations } from '../translations';

export default function Footer() {
  const year = useCurrentYear();

  return (
    <footer className="bg-slate-950 text-slate-400 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
        <div className="mb-4">
          <span className="text-blue-400">&lt;</span>Filipe Klinger<span className="text-blue-400">/&gt;</span>
        </div>
        <p className="text-sm sm:text-base">&copy; {year} Filipe Klinger. {translations.footer.copyright}</p>
      </div>
    </footer>
  );
}
