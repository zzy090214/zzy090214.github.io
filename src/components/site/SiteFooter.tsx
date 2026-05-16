export function SiteFooter() {
  return (
    <footer className="border-t border-outline-variant bg-surface">
      <div className="mx-auto flex w-full max-w-container-max flex-col items-center justify-between gap-gutter px-margin-mobile py-stack-lg md:flex-row md:px-margin-desktop">
        <div className="font-headline-md text-headline-md text-primary">ALEX RIVERA</div>
        <div className="flex flex-wrap justify-center gap-gutter font-label-caps text-label-caps text-secondary">
          <a
            className="inline-block transition-colors duration-200 hover:text-tertiary-fixed-dim"
            href="https://www.instagram.com"
            target="_blank"
            rel="noreferrer"
          >
            INSTAGRAM
          </a>
          <a
            className="inline-block transition-colors duration-200 hover:text-tertiary-fixed-dim"
            href="https://www.linkedin.com"
            target="_blank"
            rel="noreferrer"
          >
            LINKEDIN
          </a>
          <a
            className="inline-block transition-colors duration-200 hover:text-tertiary-fixed-dim"
            href="https://dribbble.com"
            target="_blank"
            rel="noreferrer"
          >
            DRIBBBLE
          </a>
          <a
            className="inline-block transition-colors duration-200 hover:text-tertiary-fixed-dim"
            href="mailto:hello@alexrivera.com"
          >
            EMAIL
          </a>
        </div>
        <div className="font-label-caps text-label-caps text-secondary opacity-50">
          © 2024 ALEX RIVERA. CURATED SILENCE.
        </div>
      </div>
    </footer>
  )
}
