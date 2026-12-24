import { useCallback, useEffect, useState } from 'react';
import './App.css';
import './components/Journey.css';
import type { Project } from './data';
import { HTML_LANG } from './i18n';
import { RouteContext } from './i18n/context';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import ProjectPage from './pages/ProjectPage';
import { matchRoute, projectPath, routeTitle, type Route } from './routes';

interface View {
  /** Página exibida. */
  route: Route;
  /** Projeto aberto no modal, sobre a página inicial. */
  modal: Project | null;
}

/**
 * Na página inicial, abrir um projeto troca a URL e mostra o modal. Quem chega
 * direto pela URL do projeto vê o mesmo conteúdo em uma página própria.
 */
export default function App({ path }: { path: string }) {
  const [view, setView] = useState<View>(() => ({ route: matchRoute(path), modal: null }));

  useEffect(() => {
    // Botões Voltar e Avançar do navegador
    const handlePopState = () => {
      const route = matchRoute(window.location.pathname);
      setView((current) =>
        route.page === 'project' && current.route.page === 'home' && current.route.locale === route.locale
          ? { route: current.route, modal: route.project }
          : { route, modal: null },
      );
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const { route, modal } = view;
    document.title = routeTitle(modal ? { page: 'project', locale: route.locale, project: modal } : route);
    document.documentElement.lang = HTML_LANG[route.locale];
  }, [view]);

  const { locale } = view.route;
  const openProject = useCallback((project: Project) => {
    window.history.pushState(null, '', projectPath(project, locale));
    setView((current) => ({ ...current, modal: project }));
  }, [locale]);

  // O modal sempre cria uma entrada no histórico, então fechar é voltar
  const closeProject = useCallback(() => {
    setView((current) => ({ ...current, modal: null }));
    window.history.back();
  }, []);

  return (
    <RouteContext value={view.route}>
      {view.route.page === 'home' && (
        <Home selected={view.modal} onOpenProject={openProject} onCloseProject={closeProject} />
      )}
      {view.route.page === 'project' && <ProjectPage project={view.route.project} />}
      {view.route.page === 'not-found' && <NotFound />}
    </RouteContext>
  );
}
