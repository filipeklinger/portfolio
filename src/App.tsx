import { useCallback, useEffect, useState } from 'react';
import './App.css';
import './components/Journey.css';
import type { Project } from './data/projects';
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
        route.page === 'project' && current.route.page === 'home'
          ? { route: current.route, modal: route.project }
          : { route, modal: null },
      );
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    document.title = routeTitle(view.modal ? { page: 'project', project: view.modal } : view.route);
  }, [view]);

  const openProject = useCallback((project: Project) => {
    window.history.pushState(null, '', projectPath(project));
    setView((current) => ({ ...current, modal: project }));
  }, []);

  // O modal sempre cria uma entrada no histórico, então fechar é voltar
  const closeProject = useCallback(() => {
    setView((current) => ({ ...current, modal: null }));
    window.history.back();
  }, []);

  if (view.route.page === 'project') return <ProjectPage project={view.route.project} />;
  if (view.route.page === 'not-found') return <NotFound />;
  return <Home selected={view.modal} onOpenProject={openProject} onCloseProject={closeProject} />;
}
