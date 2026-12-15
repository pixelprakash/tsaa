import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'

const path = window.location.pathname.replace(/\/?$/, '/')
const root = document.getElementById('root')
const app = <StrictMode><App path={path} /></StrictMode>

// Built pages already contain their HTML; the dev server starts empty.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
