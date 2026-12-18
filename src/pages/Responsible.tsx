import { ButtonLink } from '../components/Button'
import { PageHero } from '../components/PageHero'
import { Photo } from '../components/Photo'
import { SectionHeading } from '../components/SectionHeading'
import { RESPONSIBLE } from '../data'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Responsible() {
  useDocumentTitle('Responsible travel and community impact')

  return (
    <>
      <PageHero photo="cairo" size="sm" eyebrow={RESPONSIBLE.eyebrow} title={RESPONSIBLE.title} crumbs={[{ label: 'Home', to: '/' }, { label: 'Responsible travel' }]} />
      <div className="mx-auto mt-12 max-w-[1100px] px-5 sm:px-8">
        <p className="text-[16px] leading-relaxed text-body">{RESPONSIBLE.body}</p>

        <section className="mt-14" aria-labelledby="pillars">
          <SectionHeading title={<span id="pillars">How your trip supports local people</span>} size="md" />
          <ul className="mt-8 grid gap-6 sm:grid-cols-2">
            {RESPONSIBLE.pillars.map((p) => (
              <li key={p.title} className="rounded-[var(--radius-md)] border border-line bg-surface p-6">
                <h3 className="text-[16px] font-semibold text-ink">{p.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-body">{p.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-14" aria-labelledby="commitments">
          <SectionHeading title={<span id="commitments">Our commitments</span>} size="md" />
          <ul className="mt-6 flex flex-col gap-2 text-[14px] text-body">
            {RESPONSIBLE.commitments.map((c) => (
              <li key={c} className="flex gap-3">
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brand" aria-hidden />
                {c}
              </li>
            ))}
          </ul>
        </section>

        <p className="mt-10 text-[13px] text-body/80">{RESPONSIBLE.note}</p>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-[var(--radius-md)] bg-peach p-6">
          <p className="text-[14px] text-ink">Want a trip that gives back? Talk to a planner.</p>
          <ButtonLink to="/contact?type=custom" size="lg">Talk to a planner</ButtonLink>
        </div>
      </div>

      <div className="mx-auto mt-16 max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <Photo name="hero" loading="lazy" className="aspect-[16/9] w-full rounded-[var(--radius-md)] object-cover" />
      </div>
    </>
  )
}