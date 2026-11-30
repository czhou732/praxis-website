import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export const cn = (...args) => twMerge(clsx(args))

/* Shared page gutter: the same left edge on every page. */
export const GUTTER = 'px-[clamp(1.25rem,5vw,2.5rem)]'
export const CONTAINER = cn('mx-auto w-full max-w-[70rem]', GUTTER)

/* ---------- primitives ---------- */

const PILL_TONE = {
  ok: 'border-good/40 text-good',
  wait: 'border-hold/40 text-hold',
  info: 'border-ink/20 text-ink-2'
}

export function Pill({ tone = 'info', children }) {
  return (
    <span
      className={cn(
        'inline-block whitespace-nowrap rounded-sm border px-2 py-0.5 text-[0.8rem]',
        PILL_TONE[tone]
      )}
    >
      {children}
    </span>
  )
}

export function Button({ href, variant = 'primary', children, ...rest }) {
  return (
    <a
      href={href}
      className={cn(
        'inline-block rounded-sm border px-5 py-2.5 text-[0.95rem] font-medium no-underline transition-colors',
        variant === 'primary'
          ? 'border-transparent bg-ink text-ground hover:bg-ink-2'
          : 'border-ink/20 text-ink hover:border-ink/50'
      )}
      {...rest}
    >
      {children}
    </a>
  )
}

export function Eyebrow({ children, className }) {
  return <p className={cn('text-[0.95rem] text-muted', className)}>{children}</p>
}

/* Kept as a pass-through so older pages need no change. */
export function Reveal({ children, className }) {
  return className ? <div className={className}>{children}</div> : <>{children}</>
}

export function SectionHead({ title, id }) {
  return (
    <h2
      id={id}
      className="mb-8 mt-0 scroll-mt-24 font-serif text-[clamp(1.6rem,3vw,2rem)] font-normal leading-[1.15] tracking-[-0.01em]"
    >
      {title}
    </h2>
  )
}

export function Band({ children, className, first = false }) {
  return (
    <section
      className={cn(
        CONTAINER,
        first ? 'pt-10 pb-12' : 'border-t border-ink/10 py-14',
        className
      )}
    >
      {children}
    </section>
  )
}

/* One row of a page: the section name on the left, its content on the right. */
export function Rail({ label, id, children }) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-ink/10 py-10">
      <div className={cn(CONTAINER, 'flex flex-wrap gap-x-12 gap-y-4')}>
        <h2 className="m-0 w-full pt-1 text-[0.95rem] font-medium leading-normal text-muted md:w-[11.25rem] md:shrink-0">
          {label}
        </h2>
        <div className="min-w-0 max-w-[45rem] flex-[1_1_28rem]">{children}</div>
      </div>
    </section>
  )
}

/* ---------- card grid (older pages) ---------- */

export function CardGrid({ children, cols = 3 }) {
  return (
    <div
      className={cn(
        'grid gap-5',
        cols === 3
          ? '[grid-template-columns:repeat(auto-fit,minmax(16rem,1fr))]'
          : '[grid-template-columns:repeat(auto-fit,minmax(20rem,1fr))]'
      )}
    >
      {children}
    </div>
  )
}

export function Card({ kicker, title, body, href }) {
  const Tag = href ? 'a' : 'div'
  return (
    <Tag
      href={href}
      {...(href ? { target: '_blank', rel: 'noopener' } : {})}
      className={cn(
        'flex h-full flex-col rounded-sm border border-ink/10 bg-surface p-6 text-inherit no-underline',
        href && 'transition-colors hover:border-ink/30'
      )}
    >
      {kicker && <span className="mb-2 block text-[0.85rem] text-muted">{kicker}</span>}
      <h3 className="mb-2 mt-0 font-serif text-[1.35rem] font-normal leading-[1.25]">{title}</h3>
      <p className="m-0 text-[0.95rem] text-ink-2">{body}</p>
    </Tag>
  )
}

/* ---------- sub-links under a page header ---------- */
export function SubNav({ items, label }) {
  return (
    <nav aria-label={label} className="mt-7 flex flex-wrap gap-x-7 gap-y-2 text-[0.95rem]">
      {items.map((item) => (
        <a
          key={item.href}
          href={item.href}
          aria-current={item.current ? 'page' : undefined}
          className={cn(
            'no-underline transition-colors',
            item.current ? 'text-ink' : 'text-muted hover:text-ink'
          )}
        >
          {item.label}
        </a>
      ))}
    </nav>
  )
}

/* ---------- Spotify glyph (Simple Icons, CC0), inherits text color ---------- */
export function SpotifyIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" className={className}>
      <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
    </svg>
  )
}
