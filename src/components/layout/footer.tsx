import Link from "next/link";

const groups = [
  {
    title: "Shop",
    links: [
      { href: "/products", label: "All Sneakers" },
      { href: "/products?category=Jordan", label: "Jordan" },
      { href: "/products?category=Yeezy", label: "Yeezy" },
      { href: "/products?category=Dunk", label: "Dunk" },
    ],
  },
  {
    title: "Universe",
    links: [
      { href: "/", label: "Home" },
      { href: "/wishlist", label: "Wishlist" },
      { href: "/cart", label: "Cart" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/", label: "About" },
      { href: "/", label: "Returns" },
      { href: "/", label: "Privacy" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative mt-24 border-t border-white/10">
      <div className="container-px mx-auto max-w-7xl py-14">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="font-display text-xl font-extrabold tracking-tight">
              N-<span className="text-gradient">NODES</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/55">
              Premium Sneaker Universe. Immersive 3D drops, glass-finished
              icons and a checkout built for the future.
            </p>
            <div className="mt-5 flex gap-2">
              <span className="chip">Jordan</span>
              <span className="chip">Yeezy</span>
              <span className="chip">Air Max</span>
            </div>
          </div>

          {groups.map((g) => (
            <div key={g.title}>
              <h3 className="font-display text-sm font-semibold text-white">
                {g.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {g.links.map((l, i) => (
                  <li key={`${l.label}-${i}`}>
                    <Link
                      href={l.href}
                      className="text-sm text-white/55 transition-colors hover:text-white"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row">
          <p>© {new Date().getFullYear()} N-Nodes. A concept experience.</p>
          <p>Crafted with Next.js · Three.js · Framer Motion</p>
        </div>
      </div>
    </footer>
  );
}
