import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App.jsx'
import { langOf, languages, setLang } from './i18n.js'
import './index.css'

const path = window.location.pathname.replace(/\/?$/, '/')
const code = langOf(path)
// English pages don't download the translations
setLang(code, code === 'en' ? [] : (await import('./translations.js')).default)
document.documentElement.lang = languages.find((l) => l.code === code).html

const root = document.getElementById('root')
const app = <StrictMode><App path={path} /></StrictMode>

// Built pages already contain their HTML; the dev server starts empty.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
