import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource-variable/manrope'
import './index.css'
import App from './App.tsx'
import { ProjectPage } from './ProjectPage'
import { projects } from './data/site'

const root = document.getElementById('root')!
const project = projects.find(item => location.pathname === '/projects/' + item.slug + '/')
const page = <StrictMode>{project ? <ProjectPage project={project} /> : <App />}</StrictMode>
if (root.hasChildNodes()) hydrateRoot(root, page)
else createRoot(root).render(page)
