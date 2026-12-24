import { projects, type Project } from './data/projects';
import { SITE_TITLE } from './site';

export type Route =
  | { page: 'home' }
  | { page: 'project'; project: Project }
  | { page: 'not-found' };

export const projectPath = (project: Project) => `/projetos/${project.id}`;

export function matchRoute(pathname: string): Route {
  const path = pathname.replace(/\/+$/, '') || '/';
  if (path === '/') return { page: 'home' };
  const project = projects.find((item) => projectPath(item) === path);
  return project ? { page: 'project', project } : { page: 'not-found' };
}

/** Identifica a rota no HTML gerado, para o cliente saber se pode hidratá-lo. */
export const routeKey = (route: Route) =>
  route.page === 'project' ? projectPath(route.project) : route.page;

export function routeTitle(route: Route) {
  if (route.page === 'project') return `${route.project.title} | Filipe Klinger`;
  if (route.page === 'not-found') return 'Página não encontrada | Filipe Klinger';
  return SITE_TITLE;
}
