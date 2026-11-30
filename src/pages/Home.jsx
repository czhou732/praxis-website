import { Layout } from '../components/Layout'
import { CONTAINER, Rail, cn } from '../components/ui'
import { OFFICERS, SITE, TEAMS } from '../data/site'
import { SPEAKERS } from '../data/speakers'
import { longDate } from '../lib/format'

/* Home: the plain-fact headline, what is next, then one short row each for
   research, events, people and joining. Detail lives on the other pages. */
const SHOWCASE = SPEAKERS[SPEAKERS.length - 1]
const RECENT = SPEAKERS.filter((s) => s.status === 'confirmed' && s !== SHOWCASE).slice(-2).reverse()

export default function Home() {
  return (
    <Layout current="/">
      <section className={cn(CONTAINER, 'pt-[clamp(3rem,9vw,6.5rem)] pb-[clamp(3rem,6vw,4.5rem)]')}>
        <h1 className="m-0 max-w-[19ch] font-serif text-[clamp(2.6rem,6.4vw,4.25rem)] font-normal leading-[1.05] tracking-[-0.025em]">
          PRAXIS, a computational psychiatry research group at USC.
        </h1>
        <p className="mt-10 mb-0 max-w-[40rem] text-[1.1rem] leading-[1.6] text-ink-2">
          Research Showcase on Thursday, December 3, 4 to 5 PM, in THH 309K.{' '}
          <a href={SHOWCASE.rsvp} target="_blank" rel="noopener" className="link">
            Register on Luma
          </a>
          .
        </p>
        <p className="mt-2.5 mb-0 max-w-[40rem] text-[1.1rem] leading-[1.6] text-ink-2">
          Applications for Spring 2027 are open December 3 to January 8.
        </p>
      </section>

      <Rail label="Research" id="research">
        <div className="flex flex-col gap-8">
          {TEAMS.map((t) => (
            <div key={t.title}>
              <div className="font-serif text-[1.5rem] leading-[1.2]">{t.title}</div>
              <p className="mt-1.5 mb-0 text-ink-2">{t.body}</p>
              <p className="mt-1.5 mb-0 text-[0.95rem] text-muted">
                Led by {t.lead}, with {t.members.join(', ')}
              </p>
            </div>
          ))}
          <a href="/research/" className="link text-[0.95rem]">
            All research, code and presentations
          </a>
        </div>
      </Rail>

      <Rail label="Events" id="events">
        <div className="flex flex-col gap-5">
          {[SHOWCASE, ...RECENT].map((s) => (
            <div key={s.iso} className="flex flex-wrap gap-x-6 gap-y-1">
              <span className="w-[8.5rem] shrink-0 text-muted">{longDate(s.date)}</span>
              <span className="min-w-0 flex-[1_1_16rem]">
                {s.name}
                {s === SHOWCASE && s.mode.includes('·') ? `, ${s.mode.split(' · ')[1]}` : ''}
              </span>
            </div>
          ))}
          <a href="/events/" className="link text-[0.95rem]">
            All events
          </a>
        </div>
      </Rail>

      <Rail label="People" id="people">
        <div className="flex flex-col gap-3.5">
          {OFFICERS.map((p) => (
            <div key={p.slug} className="flex flex-wrap gap-x-6 gap-y-0.5">
              <a href={`/people/${p.slug}/`} className="w-[14.5rem] shrink-0 text-ink no-underline hover:underline">
                {p.name}
              </a>
              <span className="text-muted">{p.role}</span>
            </div>
          ))}
          <a href="/people/" className="link mt-2 text-[0.95rem]">
            Photos, research associates and advisors
          </a>
        </div>
      </Rail>

      <Rail label="Join" id="join">
        <p className="m-0 max-w-[40rem] text-ink-2">
          PRAXIS is open to undergraduate and graduate students interested in computational
          psychiatry. Spring 2027 applications are open December 3 to January 8. Questions go to{' '}
          <a href={`mailto:${SITE.contact}?subject=Joining%20PRAXIS`} className="link">
            {SITE.contact}
          </a>
          .
        </p>
      </Rail>
    </Layout>
  )
}
