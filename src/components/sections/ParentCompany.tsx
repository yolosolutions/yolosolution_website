import { ArrowUpRight } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'
import { site } from '@/data/site'

/** Slim band introducing the parent company. Used on Home and About. */
export function ParentCompany() {
  const { parent } = site
  return (
    <section aria-label={`Part of ${parent.name}`} className="bg-white pt-10 sm:pt-12">
      <Container>
        <Reveal>
          <div className="flex flex-col items-start gap-5 rounded-2xl border border-ink-200 bg-white p-6 shadow-soft sm:flex-row sm:items-center sm:gap-8 sm:px-8">
            <img
              src={parent.logo}
              alt={parent.name}
              width={331}
              height={123}
              className="h-12 w-auto shrink-0 sm:h-14"
            />
            <div className="flex-1 sm:border-l sm:border-ink-200 sm:pl-8">
              <p className="font-display text-lg font-bold text-ink-900">
                The digital division of {parent.name}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-ink-500">{parent.description}</p>
            </div>
            <a
              href={parent.url}
              target="_blank"
              rel="noopener"
              className="inline-flex shrink-0 items-center gap-1.5 py-2 text-sm font-semibold text-brand-600 transition-colors hover:text-brand-700"
            >
              Visit {parent.name} <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
