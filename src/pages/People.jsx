import { Layout } from '../components/Layout'
import { CONTAINER, cn } from '../components/ui'
import { ADVISORS, ASSOCIATES, OFFICERS } from '../data/site'

/* Everyone in one place. The founder leads in a row of his own; officers and
   research associates follow in a four-across grid. Each person links to a
   page of their own. */
const [FOUNDER, ...OTHER_OFFICERS] = OFFICERS

function Portrait({ person, className }) {
  return person.photo ? (
    <img
      src={person.photo}
      alt={person.name}
      loading="lazy"
      className={cn('block w-full rounded-sm', className)}
    />
  ) : (
    <div
      aria-hidden="true"
      className={cn(
        'flex w-full items-center justify-center rounded-sm bg-surface-2 font-serif text-[3rem] text-muted',
        className
      )}
    >
      {person.initials}
    </div>
  )
}

function Tile({ person, showRole }) {
  return (
    <a href={`/people/${person.slug}/`} className="block min-w-0 text-inherit no-underline">
      <Portrait person={person} className="aspect-[3/4] object-cover object-[center_20%]" />
      <div className="mt-3.5 font-serif text-[1.4rem] leading-[1.2]">{person.name}</div>
      {showRole && <div className="mt-0.5 text-[0.95rem] text-muted">{person.role}</div>}
    </a>
  )
}

function Group({ title, children }) {
  return (
    <section className="border-t border-ink/10 py-12">
      <div className={CONTAINER}>
        <h2 className="m-0 mb-8 font-serif text-[1.75rem] font-normal tracking-[-0.01em]">{title}</h2>
        {children}
      </div>
    </section>
  )
}

const GRID = 'grid gap-x-8 gap-y-10 [grid-template-columns:repeat(auto-fill,minmax(12.5rem,1fr))]'

export default function People() {
  return (
    <Layout current="/people/">
      <header className={cn(CONTAINER, 'pt-[clamp(2.5rem,7vw,5rem)] pb-12')}>
        <h1 className="m-0 font-serif text-[clamp(2.6rem,6vw,3.75rem)] font-normal leading-[1.05] tracking-[-0.025em]">
          People
        </h1>
      </header>

      <section className="border-t border-ink/10 py-12">
        <a
          href={`/people/${FOUNDER.slug}/`}
          className={cn(CONTAINER, 'flex flex-wrap gap-x-10 gap-y-7 text-inherit no-underline')}
        >
          <div className="w-[15rem] max-w-full shrink-0 self-start">
            <Portrait person={FOUNDER} className="h-auto" />
          </div>
          <div className="min-w-0 max-w-[35rem] flex-[1_1_22rem] self-center">
            <div className="font-serif text-[clamp(1.9rem,3.2vw,2.25rem)] leading-[1.15] tracking-[-0.015em]">
              {FOUNDER.name}
            </div>
            <div className="mt-1.5 text-[1rem] text-muted">{FOUNDER.role}</div>
            <p className="mt-4 mb-0 text-[1.05rem] leading-[1.65] text-ink-2">{FOUNDER.bio}</p>
            <div className="link mt-3.5 text-[0.95rem]">Read more</div>
          </div>
        </a>
      </section>

      <Group title="Officers">
        <div className={GRID}>
          {OTHER_OFFICERS.map((p) => (
            <Tile key={p.slug} person={p} showRole />
          ))}
        </div>
      </Group>

      <Group title="Research associates">
        <div className={GRID}>
          {ASSOCIATES.map((p) => (
            <Tile key={p.slug} person={p} />
          ))}
        </div>
      </Group>

      <Group title="Advisors">
        <div className="flex max-w-[40rem] flex-col gap-3.5">
          {ADVISORS.map((a) => (
            <div key={a.name} className="flex flex-wrap gap-x-6 gap-y-0.5">
              {a.href ? (
                <a
                  href={a.href}
                  target="_blank"
                  rel="noopener"
                  className="w-[14.5rem] shrink-0 font-serif text-[1.35rem] text-ink no-underline hover:underline"
                >
                  {a.name}
                </a>
              ) : (
                <span className="w-[14.5rem] shrink-0 font-serif text-[1.35rem]">{a.name}</span>
              )}
              <span className="pt-1 text-muted">{a.role}</span>
            </div>
          ))}
        </div>
      </Group>
    </Layout>
  )
}
