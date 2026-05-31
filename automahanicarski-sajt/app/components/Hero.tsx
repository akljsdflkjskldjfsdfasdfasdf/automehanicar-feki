'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const STATS = [
  { target: 15, suffix: '+', label: 'Godina iskustva', thousands: false },
  { target: 3000, suffix: '+', label: 'Zadovoljnih klijenata', thousands: true },
  { target: 5, suffix: '', label: 'Servisnih linija', thousands: false },
]

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.3 })

      tl.fromTo(
        '.hero-badge',
        { opacity: 0, y: 24, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: 'power2.out' }
      )
        .fromTo(
          '.hero-word',
          { opacity: 0, y: 70 },
          { opacity: 1, y: 0, duration: 0.75, stagger: 0.12, ease: 'power3.out' },
          '-=0.3'
        )
        .fromTo(
          '.hero-sub',
          { opacity: 0, y: 28 },
          { opacity: 1, y: 0, duration: 0.65, ease: 'power2.out' },
          '-=0.4'
        )
        .fromTo(
          '.hero-btn',
          { opacity: 0, y: 20, scale: 0.96 },
          { opacity: 1, y: 0, scale: 1, duration: 0.55, stagger: 0.1, ease: 'back.out(1.4)' },
          '-=0.35'
        )
        .fromTo(
          '.hero-stat',
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.5, stagger: 0.1, ease: 'power2.out' },
          '-=0.2'
        )
        .fromTo(
          '.hero-scroll',
          { opacity: 0 },
          { opacity: 1, duration: 0.8, ease: 'power1.out' },
          '-=0.2'
        )

      // Counter animation for stats
      STATS.forEach((stat, i) => {
        const el = sectionRef.current?.querySelector(`.stat-val-${i}`)
        if (!el) return
        const proxy = { val: 0 }
        gsap.to(proxy, {
          val: stat.target,
          duration: 2.2,
          delay: 1.4 + i * 0.15,
          ease: 'power2.out',
          onUpdate() {
            const v = Math.round(proxy.val)
            el.textContent = stat.thousands
              ? v.toLocaleString('sr-RS') + stat.suffix
              : v + stat.suffix
          },
        })
      })

      // Parallax on hero image
      gsap.to('.hero-bg-img', {
        yPercent: 18,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      })

      // Subtle parallax on glow blobs
      gsap.to('.hero-glow-1', {
        y: -60,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.5,
        },
      })
      gsap.to('.hero-glow-2', {
        y: -40,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 2,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
    >
      {/* Solid base */}
      <div className="absolute inset-0 bg-[#050505]" />

      {/* Background car image with parallax */}
      <div className="hero-bg-img absolute inset-0 scale-110">
        <Image
          src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1920&q=80"
          alt="Sportski automobil"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Dark overlay — image visible only at 15-20% */}
        <div className="absolute inset-0 bg-[#050505]/82" />
      </div>

      {/* Grid pattern */}
      <div className="absolute inset-0 hero-grid" />

      {/* Glow orbs */}
      <div className="hero-glow-1 absolute top-1/3 left-1/4 w-[520px] h-[520px] rounded-full bg-orange-500/10 blur-[120px] pointer-events-none" />
      <div className="hero-glow-2 absolute bottom-1/4 right-1/4 w-[380px] h-[380px] rounded-full bg-orange-600/8 blur-[100px] pointer-events-none" />

      {/* Vertical accent lines */}
      <div className="absolute left-0 top-0 h-full w-px bg-gradient-to-b from-transparent via-orange-500/10 to-transparent" />
      <div className="absolute right-0 top-0 h-full w-px bg-gradient-to-b from-transparent via-orange-500/10 to-transparent" />

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-6 pt-28 pb-24 flex flex-col items-center text-center w-full">
        {/* Badge */}
        <div className="hero-badge inline-flex items-center gap-2.5 bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-semibold px-4 py-2 rounded-full mb-10 uppercase tracking-widest">
          <span className="pulse-dot w-1.5 h-1.5 bg-orange-500 rounded-full" />
          Profesionalni autoservis · Novi Sad
        </div>

        {/* Heading */}
        <h1 className="text-[clamp(3rem,10vw,8rem)] font-black leading-[0.88] tracking-tighter text-white mb-8 max-w-5xl">
          <div className="overflow-hidden pb-2">
            <span className="hero-word block">Precizno.</span>
          </div>
          <div className="overflow-hidden pb-2">
            <span className="hero-word block text-gradient">Brzo.</span>
          </div>
          <div className="overflow-hidden pb-2">
            <span className="hero-word block">Pouzdano.</span>
          </div>
        </h1>

        {/* Subtitle */}
        <p className="hero-sub text-lg md:text-xl text-zinc-400 max-w-2xl mb-12 leading-relaxed">
          Vaš autoservis u Novom Sadu. Dijagnostika, zamena ulja, kočnice,
          klima i gume — sve na jednom mestu.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mb-24">
          <a
            href="#kontakt"
            className="hero-btn inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-400 active:scale-95 text-white font-bold px-8 py-4 rounded-full text-base transition-all duration-200 hover:scale-105 shadow-[0_0_40px_rgba(249,115,22,0.3)]"
          >
            Zakažite termin
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="shrink-0">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
          <a
            href="#usluge"
            className="hero-btn inline-flex items-center justify-center gap-2 border border-zinc-700 hover:border-zinc-500 text-zinc-300 hover:text-white font-semibold px-8 py-4 rounded-full text-base transition-all duration-200 backdrop-blur-sm"
          >
            Naše usluge
          </a>
        </div>

        {/* Stats with counter */}
        <div className="flex flex-col sm:flex-row gap-10 sm:gap-20 items-center">
          {STATS.map((stat, i) => (
            <div key={stat.label} className="hero-stat flex flex-col items-center gap-1">
              <span className={`stat-val-${i} text-4xl font-black text-white tabular-nums`}>
                0{stat.suffix}
              </span>
              <span className="text-sm text-zinc-500 tracking-wide">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero-scroll absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-zinc-600">
        <span className="text-[10px] uppercase tracking-widest">Skrolujte</span>
        <svg className="bounce-down" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </div>
    </section>
  )
}
