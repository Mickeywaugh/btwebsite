import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { ROUTES, SITE } from '@/site'

/** Scrolls to top and syncs the document title on every route change. */
export default function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    const norm = pathname === '/' ? '/' : pathname.endsWith('/') ? pathname : `${pathname}/`
    const meta = ROUTES.find((r) => r.path === norm)
    document.title = meta ? meta.title : `Page not found | ${SITE.name}`
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname])
  return null
}
