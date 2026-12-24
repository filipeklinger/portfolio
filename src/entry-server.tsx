import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.tsx'
import { getProjects } from './data/index.ts'
import { HTML_LANG, LOCALES, translations, type Locale } from './i18n/index.ts'
import { homePath, localizedPath, matchRoute, projectPath, routeKey, routeTitle, type Route } from './routes.ts'
import { SITE_URL } from './site.ts'

const OG_LOCALE: Record<Locale, string> = { pt: 'pt_BR', en: 'en_US' }
const OG_IMAGE: Record<Locale, string> = { pt: '/og.png', en: '/og-en.png' }

const url = (path: string) => SITE_URL + path

/** Corta o texto em um limite de palavra, para a meta description. */
function truncate(text: string, max = 155) {
  if (text.length <= max) return text
  return `${text.slice(0, text.lastIndexOf(' ', max - 1)).replace(/[\s,.;:]+$/, '')}…`
}

function structuredData(route: Route, path: string) {
  const { meta } = translations[route.locale]
  const base = { '@context': 'https://schema.org', url: url(path), inLanguage: HTML_LANG[route.locale] }
  if (route.page === 'project') {
    return {
      ...base,
      '@type': 'CreativeWork',
      name: route.project.title,
      description: route.project.summary,
      contributor: { '@type': 'Person', name: 'Filipe Klinger', url: url('/') },
    }
  }
  return {
    ...base,
    '@type': 'ProfilePage',
    mainEntity: {
      '@type': 'Person',
      name: 'Filipe Klinger',
      jobTitle: meta.jobTitle,
      url: url('/'),
      image: url('/eu.webp'),
      sameAs: ['https://linkedin.com/in/filipeklinger', 'https://github.com/filipeklinger'],
      knowsAbout: ['.NET', 'Angular', 'React', 'Node.js', 'TypeScript', 'AWS', meta.architecture],
    },
  }
}

function page(path: string, file: string) {
  const route = matchRoute(path)
  const { meta } = translations[route.locale]
  const isProject = route.page === 'project'
  return {
    file,
    url: url(path),
    key: routeKey(route),
    lang: HTML_LANG[route.locale],
    title: routeTitle(route),
    description: isProject ? truncate(route.project.summary) : meta.description,
    socialDescription: isProject ? truncate(route.project.summary) : meta.socialDescription,
    ogLocale: OG_LOCALE[route.locale],
    image: url(OG_IMAGE[route.locale]),
    imageAlt: meta.imageAlt,
    structuredData: structuredData(route, path),
    // A versão em português é a padrão para os demais idiomas
    alternates: [
      ...LOCALES.map((locale) => ({ lang: HTML_LANG[locale], url: url(localizedPath(route, locale)) })),
      { lang: 'x-default', url: url(localizedPath(route, 'pt')) },
    ],
    html: renderToString(
      <StrictMode>
        <App path={path} />
      </StrictMode>,
    ),
  }
}

/** Páginas geradas no build por scripts/prerender.mjs. */
export const pages = LOCALES.flatMap((locale) => [
  page(homePath(locale), locale === 'pt' ? 'index.html' : `${locale}.html`),
  ...getProjects(locale).map((project) => {
    const path = projectPath(project, locale)
    return page(path, `${path.slice(1)}.html`)
  }),
])

/** A hospedagem serve uma única 404; em /en, o cliente a troca pela versão em inglês. */
export const notFound = page('/404', '404.html')
