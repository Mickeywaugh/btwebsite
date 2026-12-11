import Header from '@/sections/Header'
import Hero from '@/sections/Hero'
import Products from '@/sections/Products'
import Applications from '@/sections/Applications'
import Manufacturing from '@/sections/Manufacturing'
import Timeline from '@/sections/Timeline'
import Contact from '@/sections/Contact'
import CtaBand from '@/sections/CtaBand'
import Footer from '@/sections/Footer'
import { useReveal } from '@/hooks/useReveal'

export default function Home() {
  useReveal()
  return (
    <div className="min-h-dvh bg-paper text-foreground">
      <Header />
      <main>
        <Hero />
        <Products />
        <Applications />
        <Manufacturing />
        <Timeline />
        <Contact />
        <CtaBand />
      </main>
      <Footer />
    </div>
  )
}
