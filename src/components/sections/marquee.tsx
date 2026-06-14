const brands = [
  "AIR JORDAN",
  "YEEZY",
  "DUNK",
  "AIR FORCE 1",
  "AIR MAX",
  "PEGASUS",
];

export function Marquee() {
  const row = [...brands, ...brands];
  return (
    <div className="relative overflow-hidden border-y border-white/10 py-5">
      <style>{`
        @keyframes nn-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .nn-marquee-track { animation: nn-marquee 24s linear infinite; }
        @media (prefers-reduced-motion: reduce) { .nn-marquee-track { animation: none; } }
      `}</style>
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink-950 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink-950 to-transparent" />
      <div className="nn-marquee-track flex w-max items-center gap-14">
        {row.map((b, i) => (
          <span
            key={i}
            className="font-display text-lg font-bold tracking-[0.2em] text-white/30"
          >
            {b}
          </span>
        ))}
      </div>
    </div>
  );
}
