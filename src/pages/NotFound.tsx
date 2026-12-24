import PageLayout from '../components/PageLayout';
import { translations } from '../translations';

const t = translations.notFound;

export default function NotFound() {
  return (
    <PageLayout>
      <div className="text-center py-20">
        <p className="text-7xl font-bold text-blue-400 mb-6">404</p>
        <h1 className="text-3xl sm:text-4xl font-bold mb-4">{t.title}</h1>
        <p className="text-lg text-slate-300 mb-10">{t.description}</p>
        <a href="/" className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold transition-colors">
          {t.backHome}
        </a>
      </div>
    </PageLayout>
  );
}
