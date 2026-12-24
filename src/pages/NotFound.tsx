import MatrixRainCanvas from '../components/MatrixRainCanvas';
import NotFoundIllustration from '../components/NotFoundIllustration';
import PageLayout from '../components/PageLayout';
import { translations } from '../translations';

const t = translations.notFound;

export default function NotFound() {
  return (
    <PageLayout background={<MatrixRainCanvas className="opacity-25" speed={0.35} />}>
      <div className="text-center py-12 sm:py-16">
        <p className="sr-only">404</p>
        <NotFoundIllustration className="w-full max-w-sm sm:max-w-md mx-auto mb-10" />
        <h1 className="text-3xl sm:text-4xl font-bold mb-4">{t.title}</h1>
        <p className="text-lg text-slate-300 mb-10">{t.description}</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="/" className="border-2 border-transparent bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold transition-colors">
            {t.backHome}
          </a>
          <a href="/#projects" className="border-2 border-blue-400 text-blue-400 bg-slate-900/60 hover:bg-blue-400 hover:text-slate-900 px-8 py-4 rounded-lg font-semibold transition-colors">
            {t.viewProjects}
          </a>
        </div>
      </div>
    </PageLayout>
  );
}
