import type { ReactNode } from 'react'
import Header from '@/sections/Header'
import CtaBand from '@/sections/CtaBand'
import Footer from '@/sections/Footer'
import { useReveal } from '@/hooks/useReveal'

/** Standard inner-page frame: header, content, CTA band, footer. */
export default function PageShell({ children }: { children: ReactNode }) {
  useReveal()
  return (
    <div className="min-h-dvh bg-paper text-foreground">
      <Header />
      <main>{children}</main>
      <CtaBand />
      <Footer />
    </div>
  )
}
