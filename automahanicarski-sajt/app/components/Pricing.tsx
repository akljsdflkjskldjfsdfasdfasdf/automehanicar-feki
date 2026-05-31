'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const PRICES = [
  {
    service: 'Kompjuterska dijagnostika',
    price: 'od 2.000 RSD',
    duration: '~30 min',
  },
  {
    service: 'Zamena motornog ulja + filter',
    price: 'od 3.500 RSD',
    duration: '~45 min',
    popular: true,
  },
  {
    service: 'Servis kočnica – prednje',
    price: 'od 8.000 RSD',
    duration: '~1 sat',
  },
  {
    service: 'Servis kočnica – zadnje',
    price: 'od 7.000 RSD',
    duration: '~1 sat',
  },
  {
    service: 'Punjenje klima uređaja',
    price: 'od 4.500 RSD',
    duration: '~45 min',
  },
  {
    service: 'Montaža + balansiranje guma (4 kom)',
    price: 'od 2.500 RSD',
    duration: '~1 sat',
  },
  {
    service: 'Zamena filtera vazduha',
    price: 'od 1.500 RSD',
    duration: '~20 min',
  },
  {
    service: 'Mali servis',
    price: 'od 8.000 RSD',
    duration: '~2 sata',
  },
  {
    service: 'Veliki servis',
    price: 'od 15.000 RSD',
    duration: '~4 sata',
    popular: true,
  },
]

export function Pricing() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.pricing-header',
        { opacity: 0, y: 48 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: { trigger: '.pricing-header', start: 'top 85%' },
        }
      )

      gsap.fromTo(
        '.price-row',
        { opacity: 0, x: -24 },
        {
          opacity: 1,
          x: 0,
          duration: 0.5,
          stagger: 0.07,
          ease: 'power2.out',
          scrollTrigger: { trigger: '.pricing-table', start: 'top 78%' },
        }
      )

      gsap.fromTo(
        '.pricing-note',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: { trigger: '.pricing-note', start: 'top 90%' },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="cenovnik" ref={sectionRef} className="py-32 px-6 bg-[#050505]">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="pricing-header text-center mb-16">
          <span className="inline-block text-orange-500 text-xs font-bold uppercase tracking-[0.2em] mb-4">
            Transparentne cene
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-5 tracking-tight">
            Cenovnik Usluga
          </h2>
          <p className="text-zinc-400 text-lg max-w-xl mx-auto leading-relaxed">
            Fer cene bez skrivenih troškova. Konačna cena zavisi od tipa vozila
            i stanja — kontaktirajte nas za tačan predračun.
          </p>
        </div>

        {/* Table */}
        <div className="pricing-table rounded-2xl border border-[#222] overflow-hidden">
          {/* Table header */}
          <div className="grid grid-cols-3 bg-[#111] border-b border-[#222] px-6 py-3">
            <span className="text-xs font-bold uppercase tracking-widest text-zinc-500">Usluga</span>
            <span className="text-xs font-bold uppercase tracking-widest text-zinc-500 text-center">Trajanje</span>
            <span className="text-xs font-bold uppercase tracking-widest text-zinc-500 text-right">Cena</span>
          </div>

          {PRICES.map((item, i) => (
            <div
              key={item.service}
              className={`price-row grid grid-cols-3 items-center px-6 py-5 border-b border-[#1a1a1a] last:border-0 transition-colors duration-200 hover:bg-[#0f0f0f] group ${
                item.popular ? 'bg-orange-500/5' : ''
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium text-zinc-200 group-hover:text-white transition-colors">
                  {item.service}
                </span>
                {item.popular && (
                  <span className="hidden sm:inline-block text-[10px] font-bold bg-orange-500/15 text-orange-400 px-2 py-0.5 rounded-full uppercase tracking-wider">
                    Popular
                  </span>
                )}
              </div>
              <div className="flex justify-center">
                <span className="text-xs text-zinc-500 bg-zinc-800/50 px-2.5 py-1 rounded-full">
                  {item.duration}
                </span>
              </div>
              <div className="text-right">
                <span className={`text-sm font-bold ${item.popular ? 'text-orange-400' : 'text-zinc-100'}`}>
                  {item.price}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Note */}
        <div className="pricing-note mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-orange-500/8 border border-orange-500/15 rounded-2xl px-6 py-5">
          <div className="flex items-start gap-3">
            <svg className="w-5 h-5 text-orange-400 mt-0.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 8v4M12 16h.01" />
            </svg>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Cene su informativne i mogu se razlikovati u zavisnosti od marke i modela vozila.
              Pozovite nas za besplatnu procenu.
            </p>
          </div>
          <a
            href="#kontakt"
            className="shrink-0 bg-orange-500 hover:bg-orange-400 text-white text-sm font-bold px-6 py-2.5 rounded-full transition-all duration-200 hover:scale-105 whitespace-nowrap"
          >
            Pošaljite upit
          </a>
        </div>
      </div>
    </section>
  )
}
