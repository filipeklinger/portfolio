import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.tsx'
import { projects } from './data/projects.ts'
import { matchRoute, projectPath, routeKey, routeTitle } from './routes.ts'

/** Corta o texto em um limite de palavra, para a meta description. */
function truncate(text: string, max = 155) {
  if (text.length <= max) return text
  return `${text.slice(0, text.lastIndexOf(' ', max - 1)).replace(/[\s,.;:]+$/, '')}…`
}

function page(path: string, file: string, description?: string) {
  const route = matchRoute(path)
  return {
    path,
    file,
    description,
    key: routeKey(route),
    title: routeTitle(route),
    html: renderToString(
      <StrictMode>
        <App path={path} />
      </StrictMode>,
    ),
  }
}

/** Páginas geradas no build por scripts/prerender.mjs. */
export const home = page('/', 'index.html')
export const notFound = page('/404', '404.html')
export const projectPages = projects.map((project) => ({
  ...page(projectPath(project), `${projectPath(project).slice(1)}.html`, truncate(project.summary)),
  name: project.title,
}))

export { SITE_URL } from './site.ts'
