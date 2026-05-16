import { ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'

import { MediaPlaceholder } from '@/components/site/MediaPlaceholder'
import { Reveal } from '@/components/site/Reveal'

const FILTERS = ['All Projects', 'Branding', 'Digital', 'Typography']

const PROJECTS = [
  {
    key: 'p1',
    cols: 'md:col-span-8',
    offset: '',
    ratio: 'aspect-[16/10]',
    eyebrow: 'Branding / Identity',
    title: 'Lumina Architectural Studio',
  },
  {
    key: 'p2',
    cols: 'md:col-span-4',
    offset: 'md:mt-24',
    ratio: 'aspect-[3/4]',
    eyebrow: 'Digital / UX',
    title: 'Ethereal Interface System',
  },
  {
    key: 'p3',
    cols: 'md:col-span-5',
    offset: '',
    ratio: 'aspect-square',
    eyebrow: 'Typography / Print',
    title: 'The Serif Collection',
  },
  {
    key: 'p4',
    cols: 'md:col-span-7',
    offset: 'md:-mt-12',
    ratio: 'aspect-[16/9]',
    eyebrow: 'Branding / Spatial',
    title: 'Habitat Concept Store',
  },
  {
    key: 'p5',
    cols: 'md:col-span-12',
    offset: 'mt-12',
    ratio: 'aspect-[21/9]',
    eyebrow: 'Editorial / Art Direction',
    title: 'Silence Quarterly',
    wideAction: true,
  },
]

export function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState<string>(FILTERS[0] ?? 'All Projects')

  return (
    <main className="pt-stack-xl">
      {/* Hero */}
      <section className="mx-auto mb-stack-xl mt-stack-lg max-w-container-max px-margin-mobile md:px-margin-desktop">
        <Reveal className="max-w-3xl">
          <h1 className="mb-stack-md font-headline-xl-mobile text-headline-xl-mobile text-primary md:font-headline-xl md:text-headline-xl">
            Selected work from a decade of <span className="italic">intentional</span> design.
          </h1>
          <p className="max-w-xl font-body-lg text-body-lg text-secondary">
            A curated selection of projects focusing on visual identity, digital experiences, and the intersection of
            form and function.
          </p>
        </Reveal>
      </section>

      {/* Filters */}
      <section className="mx-auto mb-stack-lg max-w-container-max px-margin-mobile md:px-margin-desktop">
        <Reveal className="overflow-x-auto">
          <div className="flex items-center gap-gutter whitespace-nowrap border-b border-outline-variant/30 pb-4">
            {FILTERS.map((filter) => {
              const selected = activeFilter === filter
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={[
                    'pb-4 font-label-caps text-label-caps transition-all',
                    selected
                      ? 'border-b-2 border-primary pb-4 text-primary'
                      : 'text-secondary hover:text-primary',
                  ].join(' ')}
                >
                  {filter}
                </button>
              )
            })}
          </div>
        </Reveal>
      </section>

      {/* Asymmetric grid */}
      <section
        className="mx-auto max-w-container-max px-margin-mobile pb-stack-xl md:px-margin-desktop"
        aria-label={`Portfolio projects; showing ${activeFilter}`}
      >
        <div className="grid grid-cols-1 gap-gutter md:grid-cols-12">
          {PROJECTS.map((project, index) => (
            <article
              key={`${project.key}-${activeFilter}`}
              className={`group cursor-pointer ${project.cols} ${project.offset}`}
            >
              <Reveal style={{ transitionDelay: `${Math.min(index, 8) * 40}ms` }}>
                <div className={`relative overflow-hidden bg-surface-container-low ${project.ratio}`}>
                  <MediaPlaceholder
                    label={`${project.title} visual placeholder`}
                    className="absolute inset-0 h-full transition-transform duration-700 group-hover:scale-[1.03]"
                    minHeightClass="min-h-full"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-primary/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                </div>
                <div className={`mt-6 flex ${project.wideAction ? 'items-end justify-between gap-6' : 'items-baseline justify-between'}`}>
                  <div>
                    <span className="mb-2 block font-label-caps text-label-caps text-secondary">{project.eyebrow}</span>
                    <h3 className="font-headline-md text-headline-md text-primary">{project.title}</h3>
                  </div>
                  {!project.wideAction && (
                    <ArrowRight
                      className="-translate-x-2 text-primary opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                      strokeWidth={1.75}
                      aria-hidden
                    />
                  )}
                  {project.wideAction && (
                    <div className="pb-1">
                      <button
                        type="button"
                        className="border border-primary px-6 py-2 font-label-caps text-label-caps text-primary transition-all duration-300 hover:bg-primary hover:text-on-primary"
                      >
                        View Project
                      </button>
                    </div>
                  )}
                </div>
              </Reveal>
            </article>
          ))}
        </div>
      </section>

      {/* CTA band */}
      <section className="bg-surface-container-lowest py-stack-xl">
        <div className="mx-auto max-w-container-max px-margin-mobile text-center md:px-margin-desktop">
          <Reveal>
            <h2 className="mb-stack-md font-headline-lg text-headline-lg text-primary">Have a vision?</h2>
            <p className="mx-auto mb-stack-lg max-w-xl font-body-lg text-body-lg text-secondary">
              I am currently accepting select commissions for late 2024. Let's discuss how we can bring clarity to your
              brand.
            </p>
            <Link
              className="inline-block bg-primary px-12 py-5 font-label-caps text-label-caps text-on-primary transition-opacity hover:opacity-90"
              to="/contact"
            >
              START A PROJECT
            </Link>
          </Reveal>
        </div>
      </section>
    </main>
  )
}
