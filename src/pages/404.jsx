import { Layout } from '../components/Layout'
import { CONTAINER, cn } from '../components/ui'

export default function NotFound() {
  return (
    <Layout>
      <section className={cn(CONTAINER, 'py-24')}>
        <h1 className="m-0 font-serif text-[clamp(2.6rem,6vw,3.75rem)] font-normal leading-[1.05] tracking-[-0.025em]">
          Page not found
        </h1>
        <p className="mt-6 mb-0 text-[1.1rem] text-ink-2">
          <a href="/" className="link">
            Go to the home page
          </a>
        </p>
      </section>
    </Layout>
  )
}
