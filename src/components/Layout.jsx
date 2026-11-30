import { NAV, SITE } from '../data/site'
import { cn, CONTAINER } from './ui'

function Nav({ current }) {
  return (
    <nav aria-label="Main">
      <div className={cn(CONTAINER, 'flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-8')}>
        <a href="/" className="font-serif text-[1.35rem] tracking-[0.2em] text-ink no-underline">
          PRAXIS
        </a>
        <div className="flex flex-wrap gap-x-7 gap-y-1 text-[0.95rem]">
          {NAV.map((item) => {
            const active = item.href === current
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'no-underline transition-colors',
                  active ? 'font-medium text-ink' : 'text-muted hover:text-ink'
                )}
              >
                {item.label}
              </a>
            )
          })}
        </div>
      </div>
    </nav>
  )
}

function Footer() {
  return (
    <footer className="border-t border-ink/10">
      <div className={cn(CONTAINER, 'py-10')}>
        <p className="m-0 text-[0.9rem] text-muted">© 2026 PRAXIS. Founded by Peter Zhou.</p>
        <p className="mt-3 mb-0 max-w-[60ch] text-[0.85rem] leading-[1.7] text-muted">{SITE.disclaimer}</p>
      </div>
    </footer>
  )
}

export function Layout({ current, children }) {
  return (
    <>
      <a
        href="#main"
        className="absolute -left-[9999px] top-0 z-50 bg-cool px-4 py-2.5 text-[0.9rem] text-ground focus:left-0"
      >
        Skip to content
      </a>
      <Nav current={current} />
      <main id="main">{children}</main>
      <Footer />
    </>
  )
}
