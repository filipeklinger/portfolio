import { HTML_LANG, LOCALES } from '../i18n';
import { useRoute, useTranslations } from '../i18n/context';
import { localizedPath } from '../routes';

const NAMES = { pt: 'Português', en: 'English' };

/** Links para a mesma página em cada idioma. */
export default function LanguageSwitch() {
  const route = useRoute();
  const t = useTranslations().nav;

  return (
    <div role="group" aria-label={t.language} className="flex items-center rounded-full border border-slate-600 p-0.5 text-xs font-semibold">
      {LOCALES.map((locale) => {
        const isCurrent = locale === route.locale;
        return (
          <a
            key={locale}
            href={localizedPath(route, locale)}
            hrefLang={HTML_LANG[locale]}
            lang={HTML_LANG[locale]}
            aria-label={NAMES[locale]}
            aria-current={isCurrent ? 'true' : undefined}
            className={`px-2.5 py-1 rounded-full uppercase transition-colors ${isCurrent ? 'bg-blue-600 text-white' : 'text-slate-300 hover:text-blue-400'}`}
          >
            {locale}
          </a>
        );
      })}
    </div>
  );
}
