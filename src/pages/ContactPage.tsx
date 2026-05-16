import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { type FormEvent, type ReactNode, useState } from 'react'

import { MediaPlaceholder } from '@/components/site/MediaPlaceholder'
import { Reveal } from '@/components/site/Reveal'

type Phase = 'idle' | 'sending' | 'done'

export function ContactPage() {
  const [phase, setPhase] = useState<Phase>('idle')

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (phase !== 'idle') return
    setPhase('sending')

    window.setTimeout(() => {
      setPhase('done')
      e.currentTarget.reset()
      window.setTimeout(() => setPhase('idle'), 3200)
    }, 1100)
  }

  let buttonInner: ReactNode

  let buttonTone =
    'bg-primary text-on-primary hover:bg-secondary-fixed-dim hover:text-primary'
  let buttonOpacity = ''

  if (phase === 'sending') {
    buttonInner = 'SENDING...'
    buttonTone =
      'bg-primary text-on-primary hover:bg-primary hover:text-on-primary'
    buttonOpacity = 'opacity-60'
  } else if (phase === 'done') {
    buttonInner = 'RECEIVED'
    buttonTone =
      'bg-tertiary-fixed-dim text-primary hover:bg-tertiary-fixed-dim hover:text-primary'
  } else {
    buttonInner = (
      <>
        SEND INQUIRY
        <ArrowRight className="transition-transform group-hover:translate-x-1" strokeWidth={1.75} aria-hidden />
      </>
    )
  }

  const submittingOrDone = phase === 'sending' || phase === 'done'

  return (
    <main>
      {/* Hero */}
      <section className="mx-auto max-w-container-max px-margin-mobile pb-stack-lg pt-[160px] md:px-margin-desktop md:pb-stack-xl">
        <Reveal>
          <h1 className="max-w-[800px] font-headline-xl-mobile text-headline-xl-mobile text-primary md:font-headline-xl md:text-headline-xl">
            Let's curate silence into <br className="hidden md:block" /> meaningful dialogues.
          </h1>
          <p className="mt-stack-md max-w-[500px] font-body-lg text-body-lg text-secondary">
            Currently accepting select commissions and consulting requests for late 2024. Reach out with your vision.
          </p>
        </Reveal>
      </section>

      {/* Split contact + form */}
      <section className="mx-auto max-w-container-max px-margin-mobile pb-stack-xl md:px-margin-desktop">
        <div className="grid grid-cols-1 items-start gap-gutter lg:grid-cols-12">
          <Reveal style={{ transitionDelay: '100ms' }} className="space-y-stack-lg lg:col-span-4">
            <div>
              <span className="mb-unit block font-label-caps text-label-caps text-secondary">INQUIRIES</span>
              <a
                className="font-body-lg text-body-lg text-primary transition-colors hover:text-secondary"
                href="mailto:studio@alexrivera.com"
              >
                studio@alexrivera.com
              </a>
            </div>
            <div>
              <span className="mb-unit block font-label-caps text-label-caps text-secondary">OFFICE</span>
              <p className="font-body-lg text-body-lg text-primary">
                1280 Silence Way
                <br />
                Creative District, NY 10012
              </p>
            </div>
            <div>
              <span className="mb-unit block font-label-caps text-label-caps text-secondary">SOCIAL CONNECT</span>
              <div className="mt-unit flex flex-col gap-4">
                {[
                  ['INSTAGRAM', 'https://www.instagram.com'],
                  ['LINKEDIN', 'https://www.linkedin.com'],
                  ['DRIBBBLE', 'https://dribbble.com'],
                ].map(([label, href]) => (
                  <a
                    key={label}
                    className="inline-flex items-center gap-2 font-label-caps text-label-caps text-primary transition-colors hover:text-on-secondary-container"
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {label} <ArrowUpRight className="size-4" strokeWidth={2} aria-hidden />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal style={{ transitionDelay: '220ms' }} className="bg-surface-container-low p-stack-md lg:col-span-8 md:p-stack-lg">
            <form id="contact-form" className="space-y-stack-md" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 gap-gutter md:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="font-label-caps text-label-caps text-secondary">
                    NAME
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Your full name"
                    className="border-0 border-b border-outline bg-transparent py-3 text-body-md font-body-md outline-none transition-all focus-visible:border-primary"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="font-label-caps text-label-caps text-secondary">
                    EMAIL
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="email@address.com"
                    className="border-0 border-b border-outline bg-transparent py-3 text-body-md font-body-md outline-none transition-all focus-visible:border-primary"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="subject" className="font-label-caps text-label-caps text-secondary">
                  SUBJECT
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  placeholder="Nature of inquiry"
                  className="border-0 border-b border-outline bg-transparent py-3 text-body-md font-body-md outline-none transition-all focus-visible:border-primary"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="font-label-caps text-label-caps text-secondary">
                  MESSAGE
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  placeholder="Share your thoughts..."
                  className="resize-none border-0 border-b border-outline bg-transparent py-3 text-body-md font-body-md outline-none transition-all focus-visible:border-primary"
                />
              </div>
              <div className="flex justify-end pt-stack-md">
                <button
                  type="submit"
                  disabled={submittingOrDone}
                  className={`group flex items-center gap-4 px-margin-desktop py-4 font-label-caps text-label-caps transition-all active:scale-[0.98] disabled:pointer-events-none ${buttonTone} ${buttonOpacity}`}
                >
                  {buttonInner}
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-container-max px-margin-mobile pb-stack-xl md:px-margin-desktop">
        <Reveal style={{ transitionDelay: '260ms' }} className="aspect-[21/9] w-full overflow-hidden">
          <div className="h-full overflow-hidden transition-transform duration-1000 hover:scale-105">
            <MediaPlaceholder
              label="Atmospheric workspace placeholder — monochrome texture"
              minHeightClass="min-h-[200px]"
              className="h-full min-h-[200px]"
            />
          </div>
        </Reveal>
      </section>
    </main>
  )
}
