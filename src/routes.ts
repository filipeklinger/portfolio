import { getProjects, type Project } from './data';
import { translations, type Locale } from './i18n';

export type Route =
  | { page: 'home'; locale: Locale }
  | { page: 'project'; locale: Locale; project: Project }
  | { page: 'not-found'; locale: Locale };

export const homePath = (locale: Locale) => (locale === 'en' ? '/en' : '/');

export const projectPath = (project: Project, locale: Locale) =>
  locale === 'en' ? `/en/projects/${project.slug}` : `/projetos/${project.slug}`;

export function matchRoute(pathname: string): Route {
  const path = pathname.replace(/\/+$/, '') || '/';
  const locale: Locale = path === '/en' || path.startsWith('/en/') ? 'en' : 'pt';
  if (path === homePath(locale)) return { page: 'home', locale };
  const project = getProjects(locale).find((item) => projectPath(item, locale) === path);
  return project ? { page: 'project', locale, project } : { page: 'not-found', locale };
}

/** Endereço da mesma página em outro idioma. */
export function localizedPath(route: Route, locale: Locale) {
  if (route.page !== 'project') return homePath(locale);
  const project = getProjects(locale).find((item) => item.id === route.project.id);
  return project ? projectPath(project, locale) : homePath(locale);
}

/** Identifica a rota no HTML gerado, para o cliente saber se pode hidratá-lo. */
export const routeKey = (route: Route) =>
  route.page === 'project'
    ? projectPath(route.project, route.locale)
    : `${route.page}:${route.locale}`;

export function routeTitle(route: Route) {
  const t = translations[route.locale];
  if (route.page === 'project') return `${route.project.title} | Filipe Klinger`;
  if (route.page === 'not-found') return `${t.notFound.title} | Filipe Klinger`;
  return t.meta.siteTitle;
}
