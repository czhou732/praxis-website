import { Layout } from '../components/Layout'
import { CONTAINER, cn } from '../components/ui'
import { PEOPLE } from '../data/site'

/* One person's page. Every field is optional: a section appears only when the
   person has something to put in it. */
export function personBySlug(slug) {
  return PEOPLE.find((p) => p.slug === slug)
}

function Block({ label, children }) {
  return (
    <div className="mt-9 border-t border-ink/10 pt-6">
      <div className="text-[0.95rem] font-medium text-muted">{label}</div>
      <div className="mt-2.5">{children}</div>
    </div>
  )
}

function ContactRow({ label, children }) {
  return (
    <div className="flex gap-4">
      <span className="w-[5.5rem] shrink-0 text-muted">{label}</span>
      <span className="min-w-0 break-words">{children}</span>
    </div>
  )
}

export default function Profile({ slug }) {
  const p = personBySlug(slug)
  const c = p.contact

  return (
    <Layout current="/people/">
      <div className={cn(CONTAINER, 'pt-4 text-[0.95rem]')}>
        <a href="/people/" className="link">
          People
        </a>
      </div>

      <article className={cn(CONTAINER, 'flex flex-wrap gap-x-16 gap-y-10 pt-10 pb-20')}>
        <div className="w-[22.5rem] max-w-full shrink-0 self-start">
          {p.photo ? (
            <img src={p.photo} alt={p.name} className="block h-auto w-full rounded-sm" />
          ) : (
            <div
              aria-hidden="true"
              className="flex aspect-[3/4] w-full items-center justify-center rounded-sm bg-surface-2 font-serif text-[4.5rem] text-muted"
            >
              {p.initials}
            </div>
          )}
        </div>

        <div className="min-w-0 max-w-[40rem] flex-[1_1_24rem]">
          <h1 className="m-0 font-serif text-[clamp(2.3rem,5vw,3.25rem)] font-normal leading-[1.08] tracking-[-0.02em]">
            {p.name}
          </h1>
          <div className="mt-2 text-[1.05rem] text-muted">{p.role}</div>
          <p className="mt-8 mb-0 text-[1.1rem] leading-[1.65] text-ink-2">{p.bio}</p>

          {p.work && (
            <Block label="Current work">
              <div className="flex flex-col gap-5">
                {p.work.map((w) => (
                  <div key={w.title}>
                    <div className="font-serif text-[1.5rem] leading-[1.25]">{w.title}</div>
                    <p className="mt-1 mb-0 text-ink-2">{w.body}</p>
                    {w.links && (
                      <div className="mt-2.5 flex flex-wrap gap-x-6 gap-y-1.5 text-[0.95rem]">
                        {w.links.map((l) => (
                          <a key={l.href} href={l.href} target="_blank" rel="noopener" className="link">
                            {l.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </Block>
          )}

          {p.duties && (
            <Block label="Role in PRAXIS">
              <p className="m-0 text-ink-2">{p.duties}</p>
            </Block>
          )}

          {p.papers && (
            <Block label="Papers and presentations">
              <div className="flex flex-col gap-5">
                {p.papers.map((x) => (
                  <div key={x.title + x.meta}>
                    <div className="font-serif text-[1.25rem] leading-[1.3]">
                      {x.href ? (
                        <a href={x.href} target="_blank" rel="noopener" className="text-ink no-underline hover:underline">
                          {x.title}
                        </a>
                      ) : (
                        x.title
                      )}
                    </div>
                    <div className="mt-0.5 text-[0.95rem] text-muted">{x.meta}</div>
                  </div>
                ))}
              </div>
            </Block>
          )}

          {p.outside && (
            <Block label="Outside the lab">
              <p className="m-0 text-ink-2">{p.outside}</p>
            </Block>
          )}

          {c && (
            <Block label="Contact">
              <div className="flex flex-col gap-1">
                {c.email && (
                  <ContactRow label="Email">
                    <a href={`mailto:${c.email}`} className="link">
                      {c.email}
                    </a>
                  </ContactRow>
                )}
                {c.website && (
                  <ContactRow label="Website">
                    <a href={c.website} target="_blank" rel="noopener" className="link">
                      {c.website.replace(/^https?:\/\//, '')}
                    </a>
                  </ContactRow>
                )}
                {c.linkedin && (
                  <ContactRow label="LinkedIn">
                    <a href={c.linkedin} target="_blank" rel="noopener" className="link">
                      {c.linkedin.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}
                    </a>
                  </ContactRow>
                )}
              </div>
            </Block>
          )}
        </div>
      </article>
    </Layout>
  )
}
