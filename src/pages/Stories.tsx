import { Calendar, User } from 'lucide-react'

import { Badge } from '../components/Badge'
import { PageHero } from '../components/PageHero'
import { Photo } from '../components/Photo'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { STORIES } from '../data'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Stories() {
  useDocumentTitle('Stories from Afghanistan')

  return (
    <>
      <PageHero photo="hero" size="sm" eyebrow="Stories" title="Culture, heritage and trip reports" crumbs={[{ label: 'Home', to: '/' }, { label: 'Stories' }]} />
      <div className="mx-auto mt-12 max-w-[1100px] px-5 sm:px-8">
        <p className="text-[16px] leading-relaxed text-body">
          Notes from the road: heritage, culture and the small moments that make a trip. Written by our guides and travellers.
        </p>

        <section className="mt-14 flex flex-col gap-12">
          {STORIES.map((s) => (
            <Reveal key={s.slug} y={16}>
              <article className="grid gap-6 lg:grid-cols-[320px_1fr] lg:gap-10">
                <Photo name={s.photo} loading="lazy" className="aspect-[4/3] w-full rounded-[var(--radius-md)] object-cover" />
                <div className="flex flex-col gap-3">
                  <div className="flex flex-wrap items-center gap-2 text-[12px] text-body">
                    <Badge tone="neutral">{s.tag}</Badge>
                    <span className="inline-flex items-center gap-1"><Calendar className="size-3.5" aria-hidden />{s.date}</span>
                    <span className="inline-flex items-center gap-1"><User className="size-3.5" aria-hidden />{s.author}</span>
                  </div>
                  <SectionHeading title={s.title} size="md" />
                  <p className="text-[14px] font-medium text-ink">{s.excerpt}</p>
                  <div className="flex flex-col gap-3 text-[14px] leading-relaxed text-body">
                    {s.body.map((para, j) => (
                      <p key={j}>{para}</p>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </section>
      </div>
    </>
  )
}