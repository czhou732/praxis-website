/**
 * SSR entry used only at build time by scripts/prerender.mjs.
 * Each page is rendered to static HTML and injected into its shell, so the
 * deployed site is real markup rather than an empty #root waiting on JavaScript.
 */
import Home from './pages/Home'
import Research from './pages/Research'
import Speakers from './pages/Speakers'
import Syllabus from './pages/Syllabus'
import Events from './pages/Events'
import Podcast from './pages/Podcast'
import People from './pages/People'
import Profile from './pages/Profile'
import { PEOPLE } from './data/site'

export const ROUTES = {
  'index.html': Home,
  'research/index.html': Research,
  'speakers/index.html': Speakers,
  'syllabus/index.html': Syllabus,
  'events/index.html': Events,
  'podcast/index.html': Podcast,
  'people/index.html': People,
  ...Object.fromEntries(
    PEOPLE.map((p) => [`people/${p.slug}/index.html`, () => <Profile slug={p.slug} />])
  )
}
