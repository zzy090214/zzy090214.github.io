import { Outlet, ScrollRestoration, useLocation } from 'react-router-dom'

import SplashCursor from '@/components/SplashCursor'
import { SiteFooter } from '@/components/site/SiteFooter'
import { SiteHeader } from '@/components/site/SiteHeader'

export function RootLayout() {
  const { pathname } = useLocation()

  return (
    <div className="selection:bg-tertiary-fixed selection:text-on-tertiary-fixed">
      <ScrollRestoration />
      <SplashCursor
        DENSITY_DISSIPATION={3.5}
        VELOCITY_DISSIPATION={2}
        PRESSURE={0.1}
        CURL={3}
        SPLAT_RADIUS={0.2}
        SPLAT_FORCE={6000}
        COLOR_UPDATE_SPEED={10}
        SHADING
        RAINBOW_MODE={false}
        COLOR="#A855F7"
      />
      <SiteHeader key={pathname} />
      <Outlet />
      <SiteFooter />
    </div>
  )
}
