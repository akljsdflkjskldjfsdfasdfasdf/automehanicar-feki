const LINKS = [
  { label: 'Usluge', href: '#usluge' },
  { label: 'Cenovnik', href: '#cenovnik' },
  { label: 'Kontakt', href: '#kontakt' },
]

export function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-[#151515]">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <a href="#" className="inline-block text-xl font-black tracking-tight mb-4">
              Auto<span className="text-orange-500">Servis</span>
              <span className="text-orange-400 text-sm font-bold ml-1">NS</span>
            </a>
            <p className="text-zinc-500 text-sm leading-relaxed max-w-xs">
              Profesionalni autoservis u Novom Sadu. Vaše vozilo je u
              najboljim rukama.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-zinc-600 mb-5">Navigacija</p>
            <ul className="space-y-3">
              {LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-zinc-500 hover:text-orange-400 transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-zinc-600 mb-5">Kontakt</p>
            <ul className="space-y-3">
              <li>
                <a href="tel:+381215551234" className="text-sm text-zinc-500 hover:text-orange-400 transition-colors">
                  +381 21 555 1234
                </a>
              </li>
              <li>
                <a href="mailto:servis@autoservisns.rs" className="text-sm text-zinc-500 hover:text-orange-400 transition-colors">
                  servis@autoservisns.rs
                </a>
              </li>
              <li>
                <span className="text-sm text-zinc-600">Bulevar oslobođenja 123, Novi Sad</span>
              </li>
              <li>
                <span className="text-sm text-zinc-600">Pon–Pet 08:00–17:00 · Sub 08:00–13:00</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-[#151515] flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-zinc-700">
            © {new Date().getFullYear()} AutoServis NS. Sva prava zadržana.
          </p>
          <p className="text-xs text-zinc-700">
            Novi Sad, Srbija
          </p>
        </div>
      </div>
    </footer>
  )
}
