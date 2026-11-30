import { Layout } from '../components/Layout'
import { CONTAINER, Rail, cn } from '../components/ui'
import { CONFERENCES, REPOS, STUDY, TEAMS } from '../data/site'

/* Teams and the registered study: title and question, then who and where it
   stands. Questions only; no results until each abstract is submitted. */
function Entry({ item, meta }) {
  return (
    <div>
      <h3 className="m-0 font-serif text-[1.6rem] font-normal leading-[1.2]">{item.title}</h3>
      <p className="mt-2 mb-0 text-ink-2">{item.body}</p>
      <p className="mt-2 mb-0 text-[0.95rem] text-muted">{meta}</p>
      {item.links && (
        <div className="mt-2.5 flex flex-wrap gap-x-6 gap-y-1.5 text-[0.95rem]">
          {item.links.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noopener" className="link">
              {l.label}
            </a>
          ))}
        </div>
      )}
    </div>
  )
}

export default function Research() {
  return (
    <Layout current="/research/">
      <header className={cn(CONTAINER, 'pt-[clamp(2.5rem,7vw,5rem)] pb-12')}>
        <h1 className="m-0 font-serif text-[clamp(2.6rem,6vw,3.75rem)] font-normal leading-[1.05] tracking-[-0.025em]">
          Research
        </h1>
        <p className="mt-6 mb-0 max-w-[36rem] text-[1.1rem] leading-[1.6] text-ink-2">
          Three member teams and one registered study. Results are posted after each team submits
          its abstract.
        </p>
      </header>

      <Rail label="Member teams" id="teams">
        <div className="flex flex-col gap-9">
          {TEAMS.map((t) => (
            <Entry key={t.title} item={t} meta={`Led by ${t.lead}, with ${t.members.join(', ')}. ${t.status}.`} />
          ))}
        </div>
      </Rail>

      <Rail label="Registered study" id="study">
        <Entry item={STUDY} meta={`${STUDY.investigator}. ${STUDY.dates}. ${STUDY.status}.`} />
      </Rail>

      <Rail label="Code" id="code">
        <div className="flex flex-col gap-4">
          {REPOS.map((r) => (
            <div key={r.href}>
              <a href={r.href} target="_blank" rel="noopener" className="link">
                {r.title}
              </a>
              <div className="text-ink-2">{r.body}</div>
            </div>
          ))}
        </div>
      </Rail>

      <Rail label="Presentations" id="conferences">
        <div className="flex flex-col gap-7">
          {CONFERENCES.map((e) => (
            <div key={e.title + e.date}>
              <div className="text-[0.95rem] text-muted">
                {e.date}. {e.venue}
              </div>
              <div className="mt-0.5 font-serif text-[1.3rem] leading-[1.3]">{e.title}</div>
              <p className="mt-0.5 mb-0 text-[0.95rem] text-ink-2">{e.body}</p>
            </div>
          ))}
        </div>
      </Rail>

      <Rail label="Curriculum" id="curriculum">
        <p className="m-0 text-ink-2">
          The twenty-paper sequence the journal club follows, from reinforcement learning and active
          inference to reading primary literature.
        </p>
        <p className="mt-3 mb-0 text-[0.95rem]">
          <a href="/syllabus/" className="link">
            Read the curriculum
          </a>
        </p>
      </Rail>
    </Layout>
  )
}
