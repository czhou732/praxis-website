import { Layout } from '../components/Layout'
import { CONTAINER, Rail, cn } from '../components/ui'
import { EVENTS } from '../data/events'
import { SPEAKERS } from '../data/speakers'
import { FOLLOW_URL, SITE } from '../data/site'
import { longDate, plainVenue } from '../lib/format'

/* The next event first, then a plain record of what has happened. */
const SHOWCASE = SPEAKERS[SPEAKERS.length - 1]

export default function Events() {
  return (
    <Layout current="/events/">
      <header className={cn(CONTAINER, 'pt-[clamp(2.5rem,7vw,5rem)] pb-12')}>
        <h1 className="m-0 font-serif text-[clamp(2.6rem,6vw,3.75rem)] font-normal leading-[1.05] tracking-[-0.025em]">
          Events
        </h1>
        <p className="mt-6 mb-0 max-w-[36rem] text-[1.1rem] leading-[1.6] text-ink-2">
          Seats and RSVPs are managed on{' '}
          <a href={FOLLOW_URL} target="_blank" rel="noopener" className="link">
            Luma
          </a>
          .{' '}
          <a href="/praxis-fall-2026-series.ics" className="link">
            Subscribe to the series calendar
          </a>
          . Recorded sessions are on the{' '}
          <a href="/podcast/" className="link">
            podcast
          </a>
          .
        </p>
      </header>

      <Rail label="Next" id="next">
        <div className="text-[0.95rem] text-muted">Thursday, December 3, 2026, 4 to 5 PM, THH 309K</div>
        <div className="mt-0.5 font-serif text-[1.9rem] leading-[1.2]">{SHOWCASE.name}</div>
        <p className="mt-2.5 mb-0 text-ink-2">
          Member teams present the work they built this semester. Faculty guests join the discussion
          afterward. Spring 2027 applications open that day.
        </p>
        <p className="mt-2.5 mb-0 text-[0.95rem]">
          <a href={SHOWCASE.rsvp} target="_blank" rel="noopener" className="link">
            Register on Luma
          </a>
        </p>
      </Rail>

      <Rail label="Past sessions" id="record">
        <div className="flex flex-col gap-9">
          {EVENTS.map((e) => (
            <div key={e.title + e.date}>
              <div className="text-[0.95rem] text-muted">
                {longDate(e.date)}. {plainVenue(e.venue)}
              </div>
              <div className="mt-0.5 font-serif text-[1.5rem] leading-[1.25]">{e.title}</div>
              <p className="mt-1.5 mb-0 text-ink-2">{e.body}</p>
              {e.spotify && (
                <p className="mt-2 mb-0 text-[0.95rem]">
                  <a href={e.spotify} target="_blank" rel="noopener" className="link">
                    Listen on Spotify
                  </a>
                </p>
              )}
              {e.recording && (
                <p className="mt-2 mb-0 text-[0.95rem]">
                  <a href={e.recording} className="link">
                    Watch the recording
                  </a>
                </p>
              )}
            </div>
          ))}
        </div>
      </Rail>

      <Rail label="Speak at PRAXIS" id="speak">
        <p className="m-0 text-ink-2">
          If you apply computational methods to psychiatric questions, such as modeling, imaging,
          digital phenotyping or clinical machine learning, we would like to host you. Talks run 45
          minutes plus discussion, in person or over Zoom. Write to{' '}
          <a href={`mailto:${SITE.contact}?subject=PRAXIS%20Speaker%20Series`} className="link">
            {SITE.contact}
          </a>
          .
        </p>
      </Rail>
    </Layout>
  )
}
