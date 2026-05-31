"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SERVICES = [
  {
    title: "Kompjuterska Dijagnostika",
    description:
      "Precizna dijagnostika svih elektronskih sistema — motor, menjač, ABS, airbag i više. Koristimo najsavremeniju opremu.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-6 h-6"
      >
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
        <path d="M7 8l2 2 2-3 2 3 2-2" />
      </svg>
    ),
  },
  {
    title: "Zamena Motornog Ulja",
    description:
      "Servis i zamena motornog ulja svim vrstama vozila. Koristimo originalna i certificirana ulja za svaki motor.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-6 h-6"
      >
        <path d="M12 2C8.5 6 6 9.5 6 13a6 6 0 0 0 12 0c0-3.5-2.5-7-6-11z" />
        <path d="M6 13h12" />
      </svg>
    ),
  },
  {
    title: "Servis Kočnica",
    description:
      "Zamena kočionih pločica, diskova i remontovanje kočionog sistema. Vaša bezbednost je naš prioritet.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-6 h-6"
      >
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="3" />
        <path d="M12 3v3M12 18v3M3 12h3M18 12h3" />
      </svg>
    ),
  },
  {
    title: "Klima Uređaj",
    description:
      "Punjenje i servis klima uređaja. Otkrivamo curenje, čistimo sistem i punimo sa sertifikovanim rashladnim sredstvima.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-6 h-6"
      >
        <path d="M12 2v20M4.93 4.93l14.14 14.14M2 12h20M4.93 19.07l14.14-14.14" />
        <circle cx="12" cy="12" r="2" />
      </svg>
    ),
  },
  {
    title: "Montaža Guma",
    description:
      "Montaža, demontaža i balansiranje guma. Sezonsko čuvanje guma u zaštićenom prostoru, zimske i letnje.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-6 h-6"
      >
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="3" />
        <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.64 5.64l1.41 1.41M16.95 16.95l1.41 1.41M5.64 18.36l1.41-1.41M16.95 7.05l1.41-1.41" />
      </svg>
    ),
  },
];

export function Services() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section header
      gsap.fromTo(
        ".services-header",
        { opacity: 0, y: 48 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".services-header",
            start: "top 85%",
          },
        },
      );

      // Cards stagger
      gsap.fromTo(
        ".service-card",
        { opacity: 0, y: 56, scale: 0.97 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.65,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".services-grid",
            start: "top 80%",
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="usluge" ref={sectionRef} className="py-32 px-6 bg-[#0f0f0f]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="services-header text-center mb-16">
          <span className="inline-block text-orange-500 text-xs font-bold uppercase tracking-[0.2em] mb-4">
            Šta nudimo
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-5 tracking-tight">
            Naše Usluge
          </h2>
          <p className="text-zinc-400 text-lg max-w-xl mx-auto leading-relaxed">
            Kompletan servis vašeg vozila na jednom mestu, uz najsavremeniju
            opremu i iskusne majstore.
          </p>
        </div>

        {/* Grid */}
        <div className="services-grid grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((service) => (
            <div
              key={service.title}
              className="service-card card-glow group relative bg-[#141414] border border-[#222] rounded-2xl p-8 hover:border-orange-500/25 transition-all duration-300 overflow-hidden"
            >
              {/* Top accent line */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-orange-500/0 to-transparent group-hover:via-orange-500/40 transition-all duration-500" />

              {/* Icon */}
              <div className="w-12 h-12 rounded-xl bg-orange-500/10 border border-orange-500/15 flex items-center justify-center text-orange-400 mb-6 group-hover:bg-orange-500/20 group-hover:border-orange-500/30 transition-all duration-300">
                {service.icon}
              </div>

              <h3 className="text-base font-bold text-white mb-3 group-hover:text-orange-50 transition-colors">
                {service.title}
              </h3>
              <p className="text-zinc-500 text-sm leading-relaxed group-hover:text-zinc-400 transition-colors">
                {service.description}
              </p>

              {/* Bottom arrow */}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
