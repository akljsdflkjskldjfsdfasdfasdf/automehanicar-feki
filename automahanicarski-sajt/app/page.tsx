import { Navbar } from '@/app/components/Navbar'
import { Hero } from '@/app/components/Hero'
import { Marquee } from '@/app/components/Marquee'
import { About } from '@/app/components/About'
import { Services } from '@/app/components/Services'
import { Pricing } from '@/app/components/Pricing'
import { Contact } from '@/app/components/Contact'
import { Footer } from '@/app/components/Footer'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Services />
        <Pricing />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
