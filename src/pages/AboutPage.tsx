import { ArrowRight, LayoutGrid, PenLine, Target } from 'lucide-react'
import { Link } from 'react-router-dom'

import { MediaPlaceholder } from '@/components/site/MediaPlaceholder'
import { Reveal } from '@/components/site/Reveal'

const EXPERIENCES = [
  {
    dates: '2021 — PRESENT',
    title: 'Senior Art Director',
    org: 'Lumiere Global Studio',
    detail:
      'Leading a team of designers to redefine digital presence for Fortune 500 clients, focusing on architectural minimalism and high-end consumer journeys.',
  },
  {
    dates: '2018 — 2021',
    title: 'Visual Identity Designer',
    org: 'Ethereal Branding Co.',
    detail:
      'Crafting comprehensive identity systems. Developed brand guidelines for over 30 independent boutiques and luxury labels across Europe.',
  },
  {
    dates: '2015 — 2018',
    title: 'Freelance Consultant',
    org: 'Independent',
    detail:
      'Working at the intersection of UI/UX and Art Direction, collaborating with startups to establish their initial visual footprint in the tech landscape.',
  },
]

export function AboutPage() {
  return (
    <main className="pb-stack-xl pt-[140px]">
      <section className="mx-auto mb-stack-xl max-w-container-max px-margin-mobile md:px-margin-desktop">
        <div className="grid grid-cols-1 gap-gutter md:grid-cols-12">
          <Reveal className="md:col-span-8">
            <span className="mb-unit block font-label-caps text-label-caps text-secondary">INTRODUCTION</span>
            <h1 className="mb-stack-md font-headline-xl-mobile leading-none text-primary md:font-headline-xl md:text-headline-xl">
              Architecting digital narratives through <span className="italic">intentional</span> design.
            </h1>
          </Reveal>
          <Reveal style={{ transitionDelay: '140ms' }} className="flex items-end md:col-span-4">
            <p className="font-body-lg text-body-lg text-secondary">
              Based in New York, Alex Rivera is a multi-disciplinary designer specializing in the intersection of visual
              identity and digital strategy.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Atmospheric studio strip — portrait removed per content policy */}
      <section className="mx-auto mb-stack-xl max-w-container-max px-margin-mobile md:px-margin-desktop">
        <Reveal className="aspect-[16/7] w-full overflow-hidden">
          <div className="relative h-full w-full grayscale">
            <MediaPlaceholder
              label="Studio atmosphere placeholder — abstract texture, no portraits"
              className="h-full transition-transform duration-1000 hover:scale-[1.02]"
              minHeightClass="min-h-[200px]"
            />
          </div>
        </Reveal>
      </section>

      {/* Philosophy */}
      <section className="mb-stack-xl bg-surface-container-low py-stack-xl">
        <div className="mx-auto max-w-container-max px-margin-mobile md:px-margin-desktop">
          <div className="grid grid-cols-1 gap-gutter md:grid-cols-12">
            <Reveal style={{ transitionDelay: '80ms' }} className="text-center md:col-span-10 md:col-start-2">
              <span className="mb-stack-md block font-label-caps text-label-caps text-secondary">PHILOSOPHY</span>
              <blockquote className="font-headline-lg text-headline-lg leading-tight text-primary">
                “True sophistication lies in what we choose to omit. I believe design should serve as a silent, powerful
                conduit for purpose, never competing with the essence it carries.”
              </blockquote>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="mx-auto mb-stack-xl max-w-container-max px-margin-mobile md:px-margin-desktop">
        <div className="grid grid-cols-1 gap-gutter md:grid-cols-12">
          <Reveal className="md:col-span-4">
            <h2 className="mb-stack-md font-headline-md text-headline-md text-primary">Professional Journey</h2>
            <p className="text-secondary md:pr-8">
              A decade of refining visual languages for brands that value silence as much as sound.
            </p>
          </Reveal>
          <Reveal style={{ transitionDelay: '120ms' }} className="md:col-span-8">
            <div className="flex flex-col gap-stack-md md:gap-stack-md">
              {EXPERIENCES.map((row) => (
                <div
                  key={row.dates}
                  className="group flex flex-col justify-between gap-4 border-b border-outline-variant pb-stack-md md:flex-row"
                >
                  <div>
                    <span className="mb-2 block font-label-caps text-label-caps text-secondary">{row.dates}</span>
                    <h3 className="font-body-lg font-semibold text-body-lg text-primary">{row.title}</h3>
                    <p className="text-secondary">{row.org}</p>
                  </div>
                  <div className="md:w-1/2">
                    <p className="text-body-md font-body-md text-secondary">{row.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Skills bento */}
      <section className="mx-auto mb-stack-xl max-w-container-max px-margin-mobile md:px-margin-desktop">
        <Reveal className="grid grid-cols-1 gap-unit md:grid-cols-3">
          <div className="flex aspect-square flex-col justify-between border border-outline-variant/30 bg-surface-container p-stack-md md:aspect-auto md:h-[400px]">
            <Target className="size-10 text-primary" strokeWidth={1.75} aria-hidden />
            <div>
              <h4 className="mb-2 font-label-caps text-label-caps text-primary">DESIGN STRATEGY</h4>
              <p className="text-body-md font-body-md text-secondary">
                Translating business objectives into aesthetic frameworks that resonate with premium audiences.
              </p>
            </div>
          </div>
          <div className="flex aspect-square flex-col justify-between bg-primary p-stack-md text-on-primary md:aspect-auto md:h-[400px]">
            <PenLine className="size-10 text-on-primary" strokeWidth={1.75} aria-hidden />
            <div>
              <h4 className="mb-2 font-label-caps text-label-caps text-on-primary">ART DIRECTION</h4>
              <p className="text-body-md font-body-md text-on-primary-container">
                Creating a cohesive visual voice across photography, typography, and motion to ensure brand narrative integrity.
              </p>
            </div>
          </div>
          <div className="flex aspect-square flex-col justify-between border border-outline-variant/30 bg-surface-container p-stack-md md:aspect-auto md:h-[400px]">
            <LayoutGrid className="size-10 text-primary" strokeWidth={1.75} aria-hidden />
            <div>
              <h4 className="mb-2 font-label-caps text-label-caps text-primary">VISUAL IDENTITY</h4>
              <p className="text-body-md font-body-md text-secondary">
                Developing timeless, minimalist icons and typographic systems that age with grace and clarity.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Resume row */}
      <section className="mx-auto mb-stack-xl max-w-container-max px-margin-mobile py-stack-lg md:px-margin-desktop">
        <Reveal className="flex flex-col items-center justify-between gap-stack-md border-b border-outline-variant pb-stack-lg pt-stack-md">
          <h2 className="text-center font-headline-md text-headline-md text-primary md:text-left">
            Interested in the finer details?
          </h2>
          <Link
            to="/contact"
            className="group inline-flex items-center gap-4 border border-primary px-stack-lg py-4 font-label-caps text-label-caps text-primary transition-all duration-300 hover:bg-primary hover:text-on-primary active:opacity-70"
          >
            REQUEST FULL CV
            <ArrowRight className="size-5 transition-transform group-hover:translate-y-1" aria-hidden />
          </Link>
        </Reveal>
      </section>
    </main>
  )
}
