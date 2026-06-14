"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  ShoppingBag,
  Star,
  Truck,
  RotateCcw,
  ShieldCheck,
  Move3d,
} from "lucide-react";
import type { Product } from "@/lib/types";
import { cn, formatCurrency, discountedPrice } from "@/lib/utils";
import { useCart } from "@/store/cart";
import { WishlistButton } from "./wishlist-button";
import { SneakerSvg } from "@/components/shoe/sneaker-svg";

const ProductViewerScene = dynamic(
  () => import("@/components/three/product-viewer-scene"),
  {
    ssr: false,
    loading: () => (
      <div className="grid h-full w-full place-items-center">
        <div className="h-32 w-32 animate-pulse rounded-full bg-white/10 blur-xl" />
      </div>
    ),
  }
);

const perks = [
  { icon: Truck, label: "Express shipping" },
  { icon: ShieldCheck, label: "Verified authentic" },
  { icon: RotateCcw, label: "30-day returns" },
];

export function ProductDetail({ product }: { product: Product }) {
  const add = useCart((s) => s.add);
  const [colorIdx, setColorIdx] = useState(0);
  const [size, setSize] = useState<number | null>(null);
  const [view, setView] = useState<"3d" | "flat">("3d");
  const [added, setAdded] = useState(false);
  const [error, setError] = useState(false);

  const color = product.colors[colorIdx];
  const final = discountedPrice(product.price, product.discount);

  function handleAdd() {
    if (size === null) {
      setError(true);
      return;
    }
    add({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      subtitle: product.subtitle,
      price: product.price,
      discount: product.discount,
      size,
      color: color.name,
      accent: product.accent,
      gradient: product.gradient,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  }

  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
      {/* Visual */}
      <div className="lg:sticky lg:top-24 lg:self-start">
        <div className="glass-panel relative aspect-square w-full overflow-hidden">
          <div
            className={cn(
              "absolute inset-0 bg-gradient-to-br opacity-20 blur-2xl",
              product.gradient
            )}
            aria-hidden
          />
          <AnimatePresence mode="wait">
            {view === "3d" ? (
              <motion.div
                key="3d"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0"
              >
                <ProductViewerScene color={color.hex} accent={product.accent} />
              </motion.div>
            ) : (
              <motion.div
                key="flat"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 grid place-items-center p-12"
              >
                <SneakerSvg
                  primary={color.hex}
                  secondary={color.hex2 ?? "#11131d"}
                  className="drop-shadow-[0_24px_44px_rgba(0,0,0,0.6)]"
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* view toggle */}
          <div className="absolute left-4 top-4 flex gap-1 rounded-full border border-white/10 bg-ink-950/60 p-1 backdrop-blur-md">
            {(["3d", "flat"] as const).map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setView(v)}
                className={cn(
                  "rounded-full px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                  view === v ? "bg-white text-ink-950" : "text-white/70 hover:text-white"
                )}
              >
                {v === "3d" ? "3D" : "Side"}
              </button>
            ))}
          </div>

          {view === "3d" && (
            <span className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-white/10 bg-ink-950/60 px-3 py-1.5 text-xs text-white/70 backdrop-blur-md">
              <Move3d className="h-3.5 w-3.5" />
              Drag to rotate
            </span>
          )}
          <div className="absolute right-4 top-4">
            <WishlistButton slug={product.slug} />
          </div>
        </div>
      </div>

      {/* Info */}
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="chip">{product.category}</span>
          <span className="chip">{product.brand}</span>
          {product.stock <= 10 && (
            <span className="rounded-full bg-neon-red/15 px-3 py-1 text-xs font-semibold text-neon-red ring-1 ring-neon-red/30">
              Only {product.stock} left
            </span>
          )}
        </div>

        <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
          {product.name}
        </h1>
        <p className="mt-1 text-lg text-white/55">{product.subtitle}</p>

        <div className="mt-4 flex items-center gap-3">
          <div className="flex items-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={cn(
                  "h-4 w-4",
                  i < Math.round(product.rating)
                    ? "fill-amber-300 text-amber-300"
                    : "text-white/20"
                )}
              />
            ))}
          </div>
          <span className="text-sm text-white/60">
            {product.rating.toFixed(1)} · {product.reviews.toLocaleString()} reviews
          </span>
        </div>

        <div className="mt-6 flex items-baseline gap-3">
          <span className="font-display text-3xl font-bold">
            {formatCurrency(final)}
          </span>
          {product.discount > 0 && (
            <>
              <span className="text-lg text-white/40 line-through">
                {formatCurrency(product.price)}
              </span>
              <span className="rounded-full bg-neon-pink/15 px-2.5 py-1 text-sm font-semibold text-neon-pink">
                Save {formatCurrency(product.price - final)}
              </span>
            </>
          )}
        </div>

        <p className="mt-6 max-w-prose leading-relaxed text-white/65">
          {product.description}
        </p>

        {/* Colors */}
        <div className="mt-8">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white/60">
              Colorway
            </h2>
            <span className="text-sm text-white/50">{color.name}</span>
          </div>
          <div className="flex gap-3">
            {product.colors.map((c, i) => (
              <button
                key={c.name}
                type="button"
                onClick={() => setColorIdx(i)}
                aria-label={`Select ${c.name}`}
                aria-pressed={i === colorIdx}
                className={cn(
                  "relative h-11 w-11 rounded-full border-2 transition-all duration-200 cursor-pointer",
                  i === colorIdx
                    ? "border-white scale-105"
                    : "border-white/20 hover:border-white/50"
                )}
                style={{
                  background: c.hex2
                    ? `linear-gradient(135deg, ${c.hex}, ${c.hex2})`
                    : c.hex,
                }}
              >
                {i === colorIdx && (
                  <Check className="absolute inset-0 m-auto h-4 w-4 text-white drop-shadow" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Sizes */}
        <div className="mt-8">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white/60">
              Select size (US)
            </h2>
            <button className="text-sm text-white/50 underline-offset-2 hover:text-white hover:underline cursor-pointer">
              Size guide
            </button>
          </div>
          <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
            {product.sizes.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => {
                  setSize(s);
                  setError(false);
                }}
                aria-pressed={size === s}
                className={cn(
                  "h-11 rounded-xl border text-sm font-semibold tabular-nums transition-all duration-200 cursor-pointer",
                  size === s
                    ? "border-white bg-white text-ink-950"
                    : "border-white/15 bg-white/5 text-white/80 hover:border-white/40"
                )}
              >
                {s}
              </button>
            ))}
          </div>
          <AnimatePresence>
            {error && (
              <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                role="alert"
                className="mt-3 text-sm text-neon-red"
              >
                Please select a size to continue.
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* Actions */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={handleAdd}
            className={cn(
              "neon-button flex-1 transition-all",
              added && "!bg-none !bg-emerald-500 !shadow-none"
            )}
          >
            {added ? (
              <>
                <Check className="h-5 w-5" />
                Added to bag
              </>
            ) : (
              <>
                <ShoppingBag className="h-5 w-5" />
                Add to bag · {formatCurrency(final)}
              </>
            )}
          </button>
        </div>

        {/* Perks */}
        <div className="mt-8 grid grid-cols-3 gap-3">
          {perks.map((p) => (
            <div
              key={p.label}
              className="glass-card flex flex-col items-center gap-2 px-2 py-4 text-center"
            >
              <p.icon className="h-5 w-5 text-white/70" />
              <span className="text-xs text-white/60">{p.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
