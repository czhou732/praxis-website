import { useEffect } from 'react'
import { Layout } from '../components/Layout'
import { Band, Card, CardGrid, Reveal, SectionHead, SubNav } from '../components/ui'
import { CONFERENCES, REPOS, STUDY, TEAMS } from '../data/site'

/* One row per team or study: title and question on the left, people and status
   on the right. Questions only; no results until each abstract is submitted. */
function ResearchRow({ item, index = 0, people }) {
  return (
    <article
      className="scroll-reveal flex flex-wrap gap-x-12 gap-y-6 border-b border-ink/6 py-9 first:pt-0 last:border-b-0"
      style={{ '--sr-delay': `${Math.min(index, 3) * 0.08}s` }}
    >
      <div className="min-w-0 flex-[1_1_30rem]">
        <h3 className="m-0 font-serif text-[1.6rem] leading-[1.15] tracking-[-0.012em]">{item.title}</h3>
        <p className="measure mt-3 mb-0 text-[1rem] leading-[1.65] text-ink-2">{item.body}</p>
        {item.links && (
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
            {item.links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener"
                className="border-b border-cool/40 pb-0.5 font-mono text-[0.72rem] uppercase tracking-[0.1em] text-cool no-underline transition-colors hover:border-cool"
              >
                {l.label} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        )}
      </div>
      <dl className="m-0 min-w-[13.75rem] flex-[0_1_18.75rem]">
        {people.map(([label, value]) => (
          <div key={label} className="mb-3.5">
            <dt className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-muted">{label}</dt>
            <dd className="m-0 mt-1 text-[0.95rem] text-ink">{value}</dd>
          </div>
        ))}
        <span className="mt-1 inline-block rounded-sm border border-cool/45 px-2.5 py-0.5 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-cool">
          {item.status}
        </span>
      </dl>
    </article>
  )
}

function useScrollReveal() {
  useEffect(() => {
    if (typeof window === 'undefined') return
    const els = document.querySelectorAll('.scroll-reveal, .scroll-reveal-img')
    
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach(el => el.classList.add('sr-visible'))
      return
    }
    
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('sr-visible')
            observer.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -50px 0px' }
    )
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

export default function Research () {
  useScrollReveal()

  return (
    <Layout current="/research/">
      <header className="mx-auto w-full max-w-[74rem] px-[clamp(1.25rem,5vw,4rem)] pt-[clamp(3rem,9vw,5.5rem)] pb-[clamp(2rem,5vw,3rem)]">
        <h1 className="m-0 max-w-[18ch] font-serif text-[clamp(2.3rem,5.5vw,3.8rem)] leading-[1.02] tracking-[-0.025em]">
          Research
        </h1>
        <p className="measure mt-6 text-[1.15rem] leading-[1.6] text-ink-2">
          Three member teams and one registered study. Results are posted after each team submits
          its abstract.
        </p>

        <SubNav
          label="Research sections"
          items={[
            { href: '#teams', label: 'Teams' },
            { href: '#study', label: 'Registered study' },
            { href: '#code', label: 'Code' },
            { href: '#conferences', label: 'Presentations' },
            { href: '/syllabus/', label: 'Curriculum' }
          ]}
        />
      </header>

      <Band first>
        <Reveal>
          <SectionHead num="01" title="Member teams" id="teams" />
          {TEAMS.map((t, i) => (
            <ResearchRow
              key={t.title}
              item={t}
              index={i}
              people={[
                ['Lead', t.lead],
                ['Member', t.members.join(', ')]
              ]}
            />
          ))}
        </Reveal>
      </Band>

      <Band>
        <Reveal>
          <SectionHead num="02" title="Registered study" id="study" />
          <ResearchRow
            item={STUDY}
            people={[
              ['Investigator', STUDY.investigator],
              ['Dates', STUDY.dates]
            ]}
          />
        </Reveal>
      </Band>

      <Band>
        <Reveal>
          <SectionHead num="03" title="Code" id="code" />
          <CardGrid cols={2}>
            {REPOS.map((r) => (
              <Card key={r.href} kicker={r.kicker} title={r.title} body={r.body} href={r.href} />
            ))}
          </CardGrid>
        </Reveal>
      </Band>

      <Band>
        <Reveal>
          <SectionHead num="04" title="Presentations" id="conferences" />
          <div className="flex flex-col">
            {CONFERENCES.map((e, i) => (
              <article key={e.title + e.date} className="py-12 first:pt-0">
                <div className="flex flex-col gap-7 lg:flex-row lg:items-start lg:gap-12">
                  {e.photo && (
                    <div className="scroll-reveal lg:w-[30rem] lg:shrink-0" style={{ '--sr-delay': `${i * 0.08}s` }}>
                      <img
                        src={e.photo}
                        alt={`${e.venue}: ${e.title}`}
                        className="block max-h-[22rem] w-auto max-w-full rounded-sm"
                      />
                    </div>
                  )}
                  <div className="lg:min-w-0">
                    <p className="m-0 font-mono text-[0.7rem] uppercase tracking-[0.14em]">
                      <span className="text-cool">{e.kind}</span>
                      <span className="text-muted"> · {e.date} · {e.venue}</span>
                    </p>
                    <h3 className="mt-2.5 mb-0 font-serif text-[1.35rem] leading-[1.2] tracking-[-0.012em]">
                      {e.title}
                    </h3>
                    <p className="mt-2 mb-0 text-[0.95rem] text-ink-2 max-w-[62ch]">{e.body}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </Band>
    </Layout>
  )
}
