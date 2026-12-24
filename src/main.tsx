import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { matchRoute, routeKey } from './routes.ts'

const root = document.getElementById('root')!
const path = window.location.pathname

const app = (
  <StrictMode>
    <App path={path} />
  </StrictMode>
)

// Em produção o HTML já vem pronto do build; em desenvolvimento, vem vazio
if (root.dataset.route === routeKey(matchRoute(path))) {
  hydrateRoot(root, app)
} else {
  root.replaceChildren()
  createRoot(root).render(app)
}
