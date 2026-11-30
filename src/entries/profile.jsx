import { StrictMode } from 'react'
import { hydrateRoot, createRoot } from 'react-dom/client'
import '../styles/app.css'
import Profile from '../pages/Profile'

/* One shell per person at /people/<slug>/. The slug comes from the address, so
   the same entry serves every profile and matches what was prerendered. */
const slug = window.location.pathname.split('/').filter(Boolean).pop()
const root = document.getElementById('root')
const tree = (
  <StrictMode>
    <Profile slug={slug} />
  </StrictMode>
)

if (import.meta.env.DEV) {
  createRoot(root).render(tree)
} else {
  hydrateRoot(root, tree)
}
