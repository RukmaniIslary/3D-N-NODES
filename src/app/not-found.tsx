import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-px mx-auto grid min-h-dvh max-w-2xl place-items-center text-center">
      <div>
        <p className="font-display text-7xl font-extrabold text-gradient-neon sm:text-8xl">
          404
        </p>
        <h1 className="mt-4 font-display text-2xl font-bold sm:text-3xl">
          This drop slipped away
        </h1>
        <p className="mx-auto mt-3 max-w-md text-white/60">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
          Let&apos;s get you back to the universe.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="neon-button">
            Back home
          </Link>
          <Link href="/products" className="glass-button">
            Browse catalog
          </Link>
        </div>
      </div>
    </div>
  );
}
