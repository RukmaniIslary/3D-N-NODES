"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { products } from "@/lib/products";
import { useWishlist } from "@/store/wishlist";
import { useMounted } from "@/lib/use-mounted";
import { ProductCard } from "./product-card";

export function WishlistClient() {
  const mounted = useMounted();
  const ids = useWishlist((s) => s.ids);

  if (!mounted) {
    return (
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-80 animate-pulse rounded-2xl bg-white/5" aria-hidden />
        ))}
      </div>
    );
  }

  const saved = products.filter((p) => ids.includes(p.slug));

  if (saved.length === 0) {
    return (
      <div className="glass-panel mt-10 flex flex-col items-center gap-4 px-6 py-20 text-center">
        <div className="grid h-16 w-16 place-items-center rounded-full bg-white/5">
          <Heart className="h-7 w-7 text-white/40" />
        </div>
        <h2 className="font-display text-xl font-semibold">No saved sneakers yet</h2>
        <p className="max-w-sm text-white/55">
          Tap the heart on any product to save it here for later.
        </p>
        <Link href="/products" className="neon-button mt-2">
          Discover sneakers
        </Link>
      </div>
    );
  }

  return (
    <div className="mt-10">
      <p className="mb-6 text-sm text-white/50">
        {saved.length} saved {saved.length === 1 ? "item" : "items"}
      </p>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {saved.map((p, i) => (
          <ProductCard key={p.id} product={p} index={i} />
        ))}
      </div>
    </div>
  );
}
