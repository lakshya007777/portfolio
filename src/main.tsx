import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

const root = document.getElementById('root')!
// Production detail pages are static. Vite's dev server serves the same components on demand.
if (import.meta.env.DEV && location.pathname !== '/') {
  import('./ProjectPage').then(({ DetailPage, pages }) => {
    const page = pages.find(item => item.path === location.pathname.replace(/\/?$/, '/'))
    createRoot(root).render(page ? <DetailPage page={page} /> : <a href="/">Page not found. Return home</a>)
  })
} else {
  const page = <StrictMode><App /></StrictMode>
  if (root.hasChildNodes()) hydrateRoot(root, page)
  else createRoot(root).render(page)
}
