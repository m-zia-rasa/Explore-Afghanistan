import { ExternalLink } from 'lucide-react'

import { ButtonLink } from '../components/Button'
import { PageHero } from '../components/PageHero'
import { Photo } from '../components/Photo'
import { SectionHeading } from '../components/SectionHeading'
import { VISA } from '../data'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Visa() {
  useDocumentTitle('Visa and entry requirements')

  return (
    <>
      <PageHero photo="cairo" size="sm" eyebrow={VISA.eyebrow} title={VISA.title} crumbs={[{ label: 'Home', to: '/' }, { label: 'Visa' }]} />
      <div className="mx-auto mt-12 max-w-[1100px] px-5 sm:px-8">
        <p className="text-[16px] leading-relaxed text-body">{VISA.body}</p>
        <p className="mt-3 text-[13px] text-body/80">{VISA.note}</p>

        <section className="mt-14" aria-labelledby="visa-steps">
          <SectionHeading title={<span id="visa-steps">How to get your visa</span>} size="md" />
          <ol className="mt-8 flex flex-col gap-6">
            {VISA.steps.map((s, i) => (
              <li key={s.title} className="flex gap-4">
                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-brand text-[14px] font-semibold text-white">{i + 1}</span>
                <div>
                  <h3 className="text-[16px] font-semibold text-ink">{s.title}</h3>
                  <p className="mt-1 text-[14px] leading-relaxed text-body">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-14 grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading title="Documents you will need" size="md" />
            <ul className="mt-6 flex flex-col gap-2 text-[14px] text-body">
              {VISA.documents.map((d) => (
                <li key={d} className="flex gap-3">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brand" aria-hidden />
                  {d}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading title="Tips" size="md" />
            <ul className="mt-6 flex flex-col gap-2 text-[14px] text-body">
              {VISA.tips.map((t) => (
                <li key={t} className="flex gap-3">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brand" aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mt-14" aria-labelledby="visa-links">
          <SectionHeading title={<span id="visa-links">Official sources</span>} size="md" />
          <ul className="mt-6 flex flex-col gap-3">
            {VISA.links.map((l) => (
              <li key={l.href}>
                <a href={l.href} target="_blank" rel="noreferrer" className="inline-flex min-h-10 items-center gap-2 text-[14px] font-medium text-brand hov:underline">
                  {l.label}
                  <ExternalLink className="size-4" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 rounded-[var(--radius-md)] bg-peach p-6">
          <p className="text-[14px] text-ink">Need help with your visa? Our planners reply within one working day.</p>
          <ButtonLink to="/contact?type=custom" size="lg">Talk to a planner</ButtonLink>
        </div>
      </div>

      <div className="mx-auto mt-16 max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <Photo name="philae" loading="lazy" className="aspect-[16/9] w-full rounded-[var(--radius-md)] object-cover" />
      </div>
    </>
  )
}
