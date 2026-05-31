'use client'

import { useEffect, useRef } from 'react'
import { useActionState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { sendContactEmail } from '@/app/actions'

gsap.registerPlugin(ScrollTrigger)

const INFO = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 16.92z" />
      </svg>
    ),
    label: 'Telefon',
    value: '+381 21 555 1234',
    href: 'tel:+381215551234',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
    label: 'Email',
    value: 'servis@autoservisns.rs',
    href: 'mailto:servis@autoservisns.rs',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
    label: 'Adresa',
    value: 'Bulevar oslobođenja 123, Novi Sad',
    href: 'https://www.openstreetmap.org/?mlat=45.2471&mlon=19.8442',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
    label: 'Radno vreme',
    value: 'Pon–Pet 08:00–17:00\nSub 08:00–13:00',
    href: null,
  },
]

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null)
  const [state, formAction, pending] = useActionState(sendContactEmail, null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact-header',
        { opacity: 0, y: 48 },
        {
          opacity: 1, y: 0, duration: 0.8, ease: 'power2.out',
          scrollTrigger: { trigger: '.contact-header', start: 'top 85%' },
        }
      )
      gsap.fromTo(
        '.contact-info-item',
        { opacity: 0, x: -32 },
        {
          opacity: 1, x: 0, duration: 0.55, stagger: 0.1, ease: 'power2.out',
          scrollTrigger: { trigger: '.contact-grid', start: 'top 80%' },
        }
      )
      gsap.fromTo(
        '.contact-form',
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.7, ease: 'power2.out',
          scrollTrigger: { trigger: '.contact-grid', start: 'top 80%' },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="kontakt" ref={sectionRef} className="py-32 px-6 bg-[#0f0f0f]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="contact-header text-center mb-16">
          <span className="inline-block text-orange-500 text-xs font-bold uppercase tracking-[0.2em] mb-4">
            Stupite u kontakt
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-5 tracking-tight">
            Zakažite Termin
          </h2>
          <p className="text-zinc-400 text-lg max-w-xl mx-auto leading-relaxed">
            Popunite formu i naš tim će vam se javiti u najkraćem roku.
          </p>
        </div>

        {/* Grid */}
        <div className="contact-grid grid lg:grid-cols-[1fr_1.4fr] gap-10 items-start">
          {/* Left — contact info + map */}
          <div className="space-y-4">
            {INFO.map((item) => (
              <div
                key={item.label}
                className="contact-info-item flex items-start gap-4 bg-[#141414] border border-[#222] rounded-2xl p-5 hover:border-orange-500/25 transition-colors duration-300 group"
              >
                <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/15 flex items-center justify-center text-orange-400 shrink-0 group-hover:bg-orange-500/20 transition-colors">
                  {item.icon}
                </div>
                <div>
                  <p className="text-xs text-zinc-500 mb-1 font-semibold uppercase tracking-wider">{item.label}</p>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="text-sm font-medium text-zinc-200 hover:text-orange-400 transition-colors leading-relaxed whitespace-pre-line"
                      target={item.href.startsWith('http') ? '_blank' : undefined}
                      rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-sm font-medium text-zinc-200 leading-relaxed whitespace-pre-line">
                      {item.value}
                    </p>
                  )}
                </div>
              </div>
            ))}

            {/* OpenStreetMap embed */}
            <div className="contact-info-item rounded-2xl overflow-hidden border border-[#222] h-52 relative">
              <iframe
                title="Lokacija AutoServis NS"
                src="https://www.openstreetmap.org/export/embed.html?bbox=19.8292%2C45.2371%2C19.8592%2C45.2571&layer=mapnik&marker=45.2471%2C19.8442"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                className="w-full h-full grayscale opacity-80"
              />
              {/* Dark overlay to blend with theme */}
              <div className="absolute inset-0 pointer-events-none bg-[#050505]/25 mix-blend-multiply" />
              {/* Link to full map */}
              <a
                href="https://www.openstreetmap.org/?mlat=45.2471&mlon=19.8442#map=16/45.2471/19.8442"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-2 right-2 bg-black/70 backdrop-blur-sm text-zinc-400 hover:text-orange-400 text-[10px] px-2 py-1 rounded-md transition-colors border border-white/10"
              >
                Otvori mapu ↗
              </a>
            </div>
          </div>

          {/* Right — form */}
          <div className="contact-form">
            {state?.success ? (
              <div className="bg-[#141414] border border-orange-500/25 rounded-2xl p-10 flex flex-col items-center text-center gap-4">
                <div className="w-16 h-16 rounded-full bg-orange-500/15 border border-orange-500/25 flex items-center justify-center text-orange-400">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white">Poruka je poslata!</h3>
                <p className="text-zinc-400 leading-relaxed">
                  Hvala na poruci. Javićemo vam se što pre, obično u roku od nekoliko sati.
                </p>
                <a href="#" className="mt-2 text-orange-400 hover:text-orange-300 text-sm font-semibold transition-colors">
                  ← Nazad na početak
                </a>
              </div>
            ) : (
              <form
                action={formAction}
                className="bg-[#141414] border border-[#222] rounded-2xl p-8 space-y-5"
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider" htmlFor="ime">
                      Ime <span className="text-orange-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="ime"
                      name="ime"
                      required
                      placeholder="Vaše ime"
                      className="w-full bg-[#0f0f0f] border border-[#2a2a2a] text-zinc-100 placeholder-zinc-600 text-sm rounded-xl px-4 py-3 outline-none focus:border-orange-500/60 focus:ring-1 focus:ring-orange-500/20 transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider" htmlFor="prezime">
                      Prezime <span className="text-orange-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="prezime"
                      name="prezime"
                      required
                      placeholder="Vaše prezime"
                      className="w-full bg-[#0f0f0f] border border-[#2a2a2a] text-zinc-100 placeholder-zinc-600 text-sm rounded-xl px-4 py-3 outline-none focus:border-orange-500/60 focus:ring-1 focus:ring-orange-500/20 transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider" htmlFor="telefon">
                    Broj telefona <span className="text-orange-500">*</span>
                  </label>
                  <input
                    type="tel"
                    id="telefon"
                    name="telefon"
                    required
                    placeholder="+381 60 123 4567"
                    className="w-full bg-[#0f0f0f] border border-[#2a2a2a] text-zinc-100 placeholder-zinc-600 text-sm rounded-xl px-4 py-3 outline-none focus:border-orange-500/60 focus:ring-1 focus:ring-orange-500/20 transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider" htmlFor="poruka">
                    Vaša poruka <span className="text-orange-500">*</span>
                  </label>
                  <textarea
                    id="poruka"
                    name="poruka"
                    required
                    rows={5}
                    placeholder="Opišite kvar ili uslugu koja vam je potrebna..."
                    className="w-full bg-[#0f0f0f] border border-[#2a2a2a] text-zinc-100 placeholder-zinc-600 text-sm rounded-xl px-4 py-3 outline-none focus:border-orange-500/60 focus:ring-1 focus:ring-orange-500/20 transition-colors resize-none"
                  />
                </div>

                {state?.error && (
                  <div className="flex items-start gap-2.5 bg-red-500/10 border border-red-500/25 rounded-xl px-4 py-3">
                    <svg className="w-4 h-4 text-red-400 mt-0.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <path d="M12 8v4M12 16h.01" />
                    </svg>
                    <p className="text-sm text-red-400">{state.error}</p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={pending}
                  className="w-full flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-400 disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl text-base transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-[0_0_30px_rgba(249,115,22,0.2)]"
                >
                  {pending ? (
                    <>
                      <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Slanje...
                    </>
                  ) : (
                    <>
                      Pošalji poruku
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z" />
                      </svg>
                    </>
                  )}
                </button>

                <p className="text-center text-xs text-zinc-600">
                  Odgovaramo u roku od 24h radnim danom.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
