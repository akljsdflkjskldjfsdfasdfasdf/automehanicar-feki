'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const FEATURES = [
  'Kompjuterska dijagnostika sa najsavremenijom opremom',
  'Originalni rezervni delovi i certificirana motorna ulja',
  'Iskusni majstori sa 15+ godina prakse u struci',
  'Transparentna cena bez ikakvih skrivenih troškova',
  'Brz termin — obično isti ili sledeći radni dan',
]

export function About() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Image slides in from left
      gsap.fromTo(
        '.about-image-wrap',
        { opacity: 0, x: -48, scale: 1.02 },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
        }
      )

      // Text slides in from right
      gsap.fromTo(
        '.about-header',
        { opacity: 0, x: 40 },
        {
          opacity: 1,
          x: 0,
          duration: 0.9,
          ease: 'power2.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
        }
      )

      // Features stagger
      gsap.fromTo(
        '.about-feature',
        { opacity: 0, x: 24 },
        {
          opacity: 1,
          x: 0,
          duration: 0.5,
          stagger: 0.09,
          ease: 'power2.out',
          scrollTrigger: { trigger: '.about-features', start: 'top 82%' },
        }
      )

      // Floating stat badges
      gsap.fromTo(
        '.about-badge',
        { opacity: 0, scale: 0.85, y: 12 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.15,
          ease: 'back.out(1.7)',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
        }
      )

      // Subtle image parallax
      gsap.to('.about-img', {
        yPercent: -8,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="py-32 px-6 bg-[#050505] overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

        {/* Left — image */}
        <div className="about-image-wrap relative">
          {/* Main image */}
          <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
            <div className="about-img absolute inset-0 scale-110">
              <Image
                src="https://www.getac.com/content/dam/uploads/2023/03/autorepairworkshop_cover.png"
                alt="Mehaničar radi na automobilu"
                fill
                className="object-cover object-center"
                sizes="(max-width:1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            </div>

            {/* Overlay stats */}
            <div className="absolute bottom-4 left-4 flex gap-3 z-10">
              <div className="about-badge bg-black/70 backdrop-blur-sm border border-white/10 rounded-xl px-4 py-3">
                <div className="text-2xl font-black text-white">15+</div>
                <div className="text-xs text-zinc-400 mt-0.5">God. iskustva</div>
              </div>
              <div className="about-badge bg-black/70 backdrop-blur-sm border border-white/10 rounded-xl px-4 py-3">
                <div className="text-2xl font-black text-white">3.000+</div>
                <div className="text-xs text-zinc-400 mt-0.5">Klijenata</div>
              </div>
              <div className="about-badge bg-orange-500/80 backdrop-blur-sm border border-orange-400/30 rounded-xl px-4 py-3">
                <div className="text-2xl font-black text-white">5★</div>
                <div className="text-xs text-orange-100 mt-0.5">Ocena</div>
              </div>
            </div>
          </div>

          {/* Decorative border accent */}
          <div className="absolute -inset-3 rounded-3xl border border-orange-500/10 -z-10" />
          <div className="absolute -inset-6 rounded-3xl border border-orange-500/5 -z-10" />
        </div>

        {/* Right — text */}
        <div>
          <div className="about-header">
            <span className="inline-block text-orange-500 text-xs font-bold uppercase tracking-[0.2em] mb-4">
              Zašto mi
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight leading-tight">
              Vaše Vozilo
              <br />
              <span className="text-gradient">Zaslužuje Najbolje</span>
            </h2>
            <p className="text-zinc-400 text-lg leading-relaxed mb-8">
              U AutoServis NS koristimo najsavremeniju dijagnostičku opremu i
              originalne delove. Svaki servis radimo temeljno — vaša bezbednost
              na putu je naš prioritet.
            </p>
          </div>

          <ul className="about-features space-y-3.5">
            {FEATURES.map((feature) => (
              <li key={feature} className="about-feature flex items-start gap-3.5">
                <div className="w-5 h-5 rounded-full bg-orange-500/15 border border-orange-500/30 flex items-center justify-center shrink-0 mt-0.5">
                  <svg
                    width="9"
                    height="9"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    className="text-orange-400"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </div>
                <span className="text-zinc-300 text-sm leading-relaxed">{feature}</span>
              </li>
            ))}
          </ul>

          <a
            href="#kontakt"
            className="mt-10 inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-400 text-white font-bold px-7 py-3.5 rounded-full text-sm transition-all duration-200 hover:scale-105 shadow-[0_0_28px_rgba(249,115,22,0.25)]"
          >
            Zakažite termin
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
