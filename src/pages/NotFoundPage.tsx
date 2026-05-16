import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-container-max flex-col justify-center px-margin-mobile pb-stack-xl pt-[160px] text-center md:px-margin-desktop">
      <span className="mb-unit font-label-caps text-label-caps tracking-widest text-secondary">404</span>
      <h1 className="mb-stack-md font-headline-lg text-headline-lg text-primary md:font-headline-xl md:text-headline-xl">
        This silence is unintended.
      </h1>
      <p className="mx-auto mb-stack-lg max-w-xl font-body-lg text-body-lg text-secondary">
        The route you chose doesn’t resolve to a curated page yet. Follow the breadcrumbs back Home.
      </p>
      <Link
        to="/"
        className="mx-auto bg-primary px-stack-lg py-4 font-label-caps text-label-caps text-on-primary transition-opacity hover:opacity-90"
      >
        RETURN HOME
      </Link>
    </main>
  )
}
