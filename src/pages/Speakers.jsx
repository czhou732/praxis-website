import { useEffect } from 'react'
import { Layout } from '../components/Layout'
import { CONTAINER, cn } from '../components/ui'

/* /speakers/ moved to /events/. This shell stays so old links, QR codes and
   bookmarks land somewhere: a short note, then an automatic hop. */
export default function Speakers() {
  useEffect(() => {
    const t = setTimeout(() => window.location.replace('/events/'), 1600)
    return () => clearTimeout(t)
  }, [])

  return (
    <Layout current="/events/">
      <header className={cn(CONTAINER, 'py-24')}>
        <h1 className="m-0 max-w-[20ch] font-serif text-[clamp(2.2rem,5vw,3.25rem)] font-normal leading-[1.08] tracking-[-0.02em]">
          The speaker series is now on the Events page.
        </h1>
        <p className="mt-6 mb-0 max-w-[36rem] text-[1.1rem] leading-[1.6] text-ink-2">
          Taking you there in a moment, or{' '}
          <a href="/events/" className="link">
            go directly
          </a>
          .
        </p>
      </header>
    </Layout>
  )
}
