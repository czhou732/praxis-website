import { Layout } from '../components/Layout'
import { CONTAINER, Rail, cn } from '../components/ui'
import { EVENTS } from '../data/events'
import { FOLLOW_URL, SITE } from '../data/site'

/* Events are the Luma calendar itself, embedded: visitors see the same list
   Luma shows, can open any event and register without leaving this page, and
   new events appear here the moment they are published there. */
const CALENDAR_EMBED = 'https://luma.com/embed/calendar/cal-3Ng1i4OSXczOw4O/events?lt=dark'
const RECORDINGS = EVENTS.filter((e) => e.spotify || e.recording)

export default function Events() {
  return (
    <Layout current="/events/">
      <header className={cn(CONTAINER, 'pt-[clamp(2.5rem,7vw,5rem)] pb-10')}>
        <h1 className="m-0 font-serif text-[clamp(2.6rem,6vw,3.75rem)] font-normal leading-[1.05] tracking-[-0.025em]">
          Events
        </h1>
        <p className="mt-6 mb-0 max-w-[36rem] text-[1.1rem] leading-[1.6] text-ink-2">
          Open any event to see the details and register.{' '}
          <a href="/praxis-fall-2026-series.ics" className="link">
            Subscribe to the series calendar
          </a>
          , or{' '}
          <a href={FOLLOW_URL} target="_blank" rel="noopener" className="link">
            follow PRAXIS on Luma
          </a>{' '}
          to get new events by email.
        </p>
      </header>

      <section id="calendar" className={cn(CONTAINER, 'pb-14')}>
        <iframe
          src={CALENDAR_EMBED}
          title="PRAXIS events on Luma"
          loading="lazy"
          allowFullScreen
          className="block h-[34rem] w-full rounded-sm border border-ink/10 bg-ground"
        />
        <p className="mt-3 mb-0 text-[0.9rem] text-muted">
          Not loading?{' '}
          <a href={FOLLOW_URL} target="_blank" rel="noopener" className="link">
            Open the calendar on Luma
          </a>
          .
        </p>
      </section>

      <Rail label="Recordings" id="recordings">
        <div className="flex flex-col gap-5">
          {RECORDINGS.map((e) => (
            <div key={e.title + e.date}>
              <div className="font-serif text-[1.3rem] leading-[1.25]">{e.title}</div>
              <p className="mt-1 mb-0 text-[0.95rem]">
                {e.spotify && (
                  <a href={e.spotify} target="_blank" rel="noopener" className="link">
                    Listen on Spotify
                  </a>
                )}
                {e.recording && (
                  <a href={e.recording} className="link">
                    Watch the recording
                  </a>
                )}
              </p>
            </div>
          ))}
          <p className="m-0 text-[0.95rem] text-muted">
            Not every talk is recorded. More on the{' '}
            <a href="/podcast/" className="link">
              podcast page
            </a>
            .
          </p>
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
