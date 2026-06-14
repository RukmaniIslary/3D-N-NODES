"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import type { Product } from "@/lib/types";
import { cn, formatCurrency, discountedPrice } from "@/lib/utils";
import { SneakerSvg } from "@/components/shoe/sneaker-svg";
import { WishlistButton } from "./wishlist-button";

export function ProductCard({
  product,
  index = 0,
}: {
  product: Product;
  index?: number;
}) {
  const final = discountedPrice(product.price, product.discount);

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.3), ease: "easeOut" }}
      className="group relative"
    >
      <Link
        href={`/products/${product.slug}`}
        className="block focus-visible:outline-none"
        aria-label={`${product.name} ${product.subtitle}`}
      >
        <div className="glass-card relative overflow-hidden p-5 transition-all duration-300 group-hover:-translate-y-1.5 group-hover:border-white/20 group-focus-within:border-white/20">
          {/* glow */}
          <div
            className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full opacity-40 blur-3xl transition-opacity duration-300 group-hover:opacity-70"
            style={{ background: product.accent }}
            aria-hidden
          />

          <div className="relative mb-1 flex items-start justify-between">
            <div className="flex flex-col gap-1.5">
              {product.discount > 0 && (
                <span className="w-fit rounded-full bg-neon-red/15 px-2.5 py-1 text-[11px] font-semibold text-neon-red ring-1 ring-neon-red/30">
                  -{product.discount}%
                </span>
              )}
              <span className="chip">{product.category}</span>
            </div>
            <WishlistButton slug={product.slug} />
          </div>

          {/* Shoe scene */}
          <div className="relative my-2 aspect-[16/10] w-full">
            <div
              className={cn(
                "absolute inset-0 rounded-2xl bg-gradient-to-br opacity-[0.18] blur-md",
                product.gradient
              )}
              aria-hidden
            />
            <motion.div
              className="relative flex h-full items-center justify-center px-3"
              whileHover={{ rotate: -4, scale: 1.05 }}
              transition={{ type: "spring", stiffness: 220, damping: 18 }}
            >
              <SneakerSvg
                primary={product.colors[0].hex}
                secondary={product.colors[0].hex2 ?? "#11131d"}
                className="drop-shadow-[0_18px_30px_rgba(0,0,0,0.55)]"
              />
            </motion.div>
          </div>

          <div className="relative mt-3">
            <div className="flex items-center gap-1.5 text-xs text-white/55">
              <Star className="h-3.5 w-3.5 fill-amber-300 text-amber-300" />
              <span className="font-medium text-white/80">{product.rating.toFixed(1)}</span>
              <span>·</span>
              <span>{product.reviews.toLocaleString()} reviews</span>
            </div>

            <h3 className="mt-1.5 font-display text-base font-bold leading-tight text-white">
              {product.name}
            </h3>
            <p className="text-sm text-white/55">{product.subtitle}</p>

            <div className="mt-3 flex items-end justify-between">
              <div className="flex items-baseline gap-2">
                <span className="font-display text-lg font-bold text-white">
                  {formatCurrency(final)}
                </span>
                {product.discount > 0 && (
                  <span className="text-sm text-white/40 line-through">
                    {formatCurrency(product.price)}
                  </span>
                )}
              </div>
              <div className="flex -space-x-1.5">
                {product.colors.slice(0, 3).map((c) => (
                  <span
                    key={c.name}
                    className="h-5 w-5 rounded-full border border-white/20"
                    style={{
                      background: c.hex2
                        ? `linear-gradient(135deg, ${c.hex}, ${c.hex2})`
                        : c.hex,
                    }}
                    title={c.name}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
