import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

import { MediaPlaceholder } from '@/components/site/MediaPlaceholder'
import { Reveal } from '@/components/site/Reveal'

type HighlightTile = {
  cols: string
  heightClass: string
  tag: string
  title: string
  label: string
}

const HIGHLIGHTS: HighlightTile[] = [
  {
    cols: 'md:col-span-8',
    heightClass: 'h-[600px]',
    tag: 'RETAIL • 2023',
    title: 'The Monochrome Boutique',
    label: 'Wide gallery tile placeholder',
  },
  {
    cols: 'md:col-span-4',
    heightClass: 'h-[600px]',
    tag: 'WORKSPACE • 2024',
    title: 'Luma Office',
    label: 'Vertical gallery tile placeholder',
  },
  {
    cols: 'md:col-span-5',
    heightClass: 'h-[450px]',
    tag: 'PUBLIC • 2022',
    title: 'Axis Museum',
    label: 'Square gallery tile placeholder',
  },
  {
    cols: 'md:col-span-7',
    heightClass: 'h-[450px]',
    tag: 'RESIDENTIAL • 2023',
    title: 'Villa Silence',
    label: 'Panoramic gallery tile placeholder',
  },
]

export function HomePage() {
  return (
    <main className="pt-stack-xl">
      {/* Hero */}
      <section className="mx-auto flex min-h-[640px] max-w-container-max flex-col items-center gap-gutter px-margin-mobile py-stack-xl md:min-h-[819px] md:flex-row md:px-margin-desktop">
        <Reveal className="flex w-full flex-col gap-stack-md md:w-1/2">
          <h1 className="font-headline-xl-mobile text-headline-xl-mobile text-primary md:font-headline-xl md:text-headline-xl lg:max-w-lg">
            Curating Silence through <span className="italic text-secondary">Design.</span>
          </h1>
          <p className="max-w-md font-body-lg text-body-lg text-secondary">
            A multi-disciplinary approach to architectural consulting and visual identity, focusing on the
            spaces between elements.
          </p>
          <div className="flex flex-wrap gap-stack-md pt-stack-md">
            <Link
              to="/portfolio"
              className="bg-primary px-stack-lg py-4 font-label-caps text-label-caps text-on-primary transition-opacity hover:opacity-90"
            >
              VIEW WORK
            </Link>
            <Link
              to="/contact"
              className="border border-primary px-stack-lg py-4 font-label-caps text-label-caps text-primary transition-colors hover:bg-surface-container"
            >
              SAY HELLO
            </Link>
          </div>
        </Reveal>
        <Reveal className="relative h-[420px] w-full overflow-hidden md:h-[500px] md:w-1/2">
          <div className="h-full w-full overflow-hidden opacity-90 transition-transform duration-1000 hover:scale-[1.02]">
            <MediaPlaceholder
              label="Architectural façade placeholder — no photograph"
              className="h-full grayscale"
              minHeightClass="min-h-full"
            />
          </div>
        </Reveal>
      </section>

      {/* Philosophy teaser */}
      <section className="bg-surface-container-low py-stack-xl">
        <div className="mx-auto grid max-w-container-max gap-gutter px-margin-mobile md:grid-cols-12 md:px-margin-desktop">
          <Reveal className="flex flex-col gap-unit md:col-span-4">
            <span className="font-label-caps text-label-caps tracking-widest text-secondary">01 / PHILOSOPHY</span>
            <h2 className="font-headline-lg text-headline-lg text-primary">
              Less, but <br />
              intentional.
            </h2>
          </Reveal>
          <Reveal style={{ transitionDelay: '120ms' }} className="flex flex-col gap-stack-md md:col-span-7 md:col-start-6">
            <p className="font-body-lg text-body-lg text-on-surface">
              Based in Mexico City, I work with global brands to reduce visual noise. My practice is built on the belief
              that meaningful design doesn't shout; it provides a quiet clarity that allows the core message to breathe.
            </p>
            <Link
              to="/about"
              className="group inline-flex w-fit cursor-pointer items-center gap-2 border-b border-transparent pb-1 font-label-caps text-label-caps text-primary transition-all hover:border-primary"
            >
              LEARN MORE ABOUT MY PROCESS
              <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" strokeWidth={1.75} aria-hidden />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Portfolio highlights */}
      <section className="mx-auto max-w-container-max px-margin-mobile py-stack-xl md:px-margin-desktop">
        <Reveal className="mb-stack-lg flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="flex flex-col gap-unit">
            <span className="font-label-caps text-label-caps tracking-widest text-secondary">02 / PORTFOLIO</span>
            <h2 className="font-headline-lg text-headline-lg text-primary">Recent Artifacts</h2>
          </div>
          <Link
            to="/portfolio"
            className="hidden font-label-caps text-label-caps text-secondary transition-colors hover:text-primary md:block"
          >
            SEE ALL PROJECTS
          </Link>
        </Reveal>
        <div className="grid grid-cols-1 gap-gutter md:grid-cols-12">
          {HIGHLIGHTS.map((item) => (
            <Reveal
              key={item.title}
              className={`group relative overflow-hidden bg-surface-container ${item.cols} ${item.heightClass}`}
            >
              <MediaPlaceholder
                label={item.label}
                className={`absolute inset-0 min-h-full transition-transform duration-700 group-hover:scale-[1.06] grayscale group-hover:grayscale-0`}
                minHeightClass="min-h-full"
              />
              <div className="pointer-events-none absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/50 to-transparent p-stack-md opacity-0 transition-opacity duration-300 group-hover:pointer-events-none group-hover:opacity-100">
                <span className="font-label-caps text-label-caps text-white/80">{item.tag}</span>
                <h3 className="font-headline-md text-headline-md text-white">{item.title}</h3>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-stack-md text-center md:hidden">
          <Link to="/portfolio" className="font-label-caps text-label-caps text-primary underline underline-offset-4">
            SEE ALL PROJECTS
          </Link>
        </div>
      </section>

      {/* CTA strip */}
      <section className="mx-auto max-w-container-max border-t border-outline-variant px-margin-mobile py-stack-xl md:px-margin-desktop">
        <Reveal className="flex flex-col items-center gap-stack-md text-center">
          <h2 className="max-w-2xl font-headline-lg text-headline-lg text-primary">Ready to reduce the noise?</h2>
          <p className="max-w-lg font-body-lg text-body-lg text-secondary">
            I am currently accepting select projects for 2024. If your brand values clarity and sophistication,
            let's connect.
          </p>
          <div className="mt-stack-md">
            <a
              className="font-headline-md text-headline-md text-primary transition-colors hover:text-tertiary"
              href="mailto:hello@alexrivera.com"
            >
              hello@alexrivera.com
            </a>
          </div>
        </Reveal>
      </section>
    </main>
  )
}
