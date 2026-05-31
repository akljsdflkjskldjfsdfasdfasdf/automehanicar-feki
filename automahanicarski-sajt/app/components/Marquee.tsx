const BRANDS = [
  'BMW',
  'Mercedes-Benz',
  'Audi',
  'Volkswagen',
  'Toyota',
  'Ford',
  'Opel',
  'Peugeot',
  'Renault',
  'Škoda',
  'Fiat',
  'Honda',
  'Hyundai',
  'Kia',
  'Nissan',
  'SEAT',
  'Citroën',
  'Mazda',
  'Volvo',
  'Suzuki',
]

export function Marquee() {
  const doubled = [...BRANDS, ...BRANDS]

  return (
    <div className="marquee-wrapper py-8 bg-[#0a0a0a] border-y border-[#161616] overflow-hidden">
      {/* Label */}
      <div className="text-center mb-5">
        <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-zinc-700">
          Servisiramo sve marke vozila
        </span>
      </div>

      <div className="relative overflow-hidden">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-[#0a0a0a] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-[#0a0a0a] to-transparent z-10 pointer-events-none" />

        <div className="marquee-track flex items-center w-max">
          {doubled.map((brand, i) => (
            <div key={i} className="flex items-center shrink-0">
              <span className="text-zinc-600 hover:text-zinc-300 font-semibold text-sm uppercase tracking-[0.12em] whitespace-nowrap transition-colors duration-200 cursor-default px-6">
                {brand}
              </span>
              <span className="text-orange-500/25 text-base shrink-0">•</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
