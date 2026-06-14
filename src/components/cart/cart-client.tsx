"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Minus,
  Plus,
  Trash2,
  ShoppingBag,
  ArrowRight,
  Check,
  Lock,
} from "lucide-react";
import {
  useCart,
  cartSubtotal,
  cartSavings,
  cartCount,
} from "@/store/cart";
import { formatCurrency, discountedPrice } from "@/lib/utils";
import { SneakerSvg } from "@/components/shoe/sneaker-svg";
import { useMounted } from "@/lib/use-mounted";

const SHIPPING_THRESHOLD = 250;
const SHIPPING_FEE = 15;
const TAX_RATE = 0.08;

export function CartClient() {
  const mounted = useMounted();
  const items = useCart((s) => s.items);
  const setQuantity = useCart((s) => s.setQuantity);
  const remove = useCart((s) => s.remove);
  const clear = useCart((s) => s.clear);
  const [placed, setPlaced] = useState(false);

  if (!mounted) {
    return (
      <div className="mt-10 h-64 animate-pulse rounded-3xl bg-white/5" aria-hidden />
    );
  }

  const subtotal = cartSubtotal(items);
  const savings = cartSavings(items);
  const count = cartCount(items);
  const shipping = subtotal >= SHIPPING_THRESHOLD || subtotal === 0 ? 0 : SHIPPING_FEE;
  const tax = Math.round(subtotal * TAX_RATE);
  const total = subtotal + shipping + tax;
  const freeShippingProgress = Math.min(100, (subtotal / SHIPPING_THRESHOLD) * 100);

  if (placed) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel mt-10 flex flex-col items-center gap-4 px-6 py-20 text-center"
      >
        <div className="grid h-16 w-16 place-items-center rounded-full bg-emerald-500/20">
          <Check className="h-8 w-8 text-emerald-400" />
        </div>
        <h2 className="font-display text-2xl font-bold">Order confirmed</h2>
        <p className="max-w-md text-white/60">
          Thanks for shopping the N-Nodes universe. A confirmation has been sent
          and your grails are being prepped for dispatch.
        </p>
        <Link href="/products" className="neon-button mt-2">
          Continue shopping
        </Link>
      </motion.div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="glass-panel mt-10 flex flex-col items-center gap-4 px-6 py-20 text-center">
        <div className="grid h-16 w-16 place-items-center rounded-full bg-white/5">
          <ShoppingBag className="h-7 w-7 text-white/40" />
        </div>
        <h2 className="font-display text-xl font-semibold">Your bag is empty</h2>
        <p className="max-w-sm text-white/55">
          You haven&apos;t added any sneakers yet. Explore the collection and
          find your next pair.
        </p>
        <Link href="/products" className="neon-button mt-2">
          Explore catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="mt-8 grid gap-8 lg:grid-cols-[1.6fr_1fr]">
      {/* Items */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <p className="text-sm text-white/55">
            {count} {count === 1 ? "item" : "items"}
          </p>
          <button
            type="button"
            onClick={clear}
            className="text-sm text-white/50 transition-colors hover:text-neon-red cursor-pointer"
          >
            Clear bag
          </button>
        </div>

        <ul className="space-y-3">
          <AnimatePresence initial={false}>
            {items.map((item) => {
              const final = discountedPrice(item.price, item.discount);
              return (
                <motion.li
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="glass-card flex gap-4 p-4"
                >
                  <Link
                    href={`/products/${item.slug}`}
                    className="relative grid h-24 w-28 shrink-0 place-items-center overflow-hidden rounded-xl bg-white/5"
                  >
                    <div
                      className="absolute inset-0 opacity-30 blur-md"
                      style={{ background: item.accent }}
                      aria-hidden
                    />
                    <SneakerSvg
                      className="relative w-24"
                      primary={item.accent}
                      secondary="#11131d"
                    />
                  </Link>

                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <Link
                          href={`/products/${item.slug}`}
                          className="font-display font-semibold transition-colors hover:text-white"
                        >
                          {item.name}
                        </Link>
                        <p className="text-sm text-white/55">
                          {item.subtitle} · {item.color} · US {item.size}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => remove(item.id)}
                        aria-label="Remove item"
                        className="text-white/45 transition-colors hover:text-neon-red cursor-pointer"
                      >
                        <Trash2 className="h-4.5 w-4.5" />
                      </button>
                    </div>

                    <div className="mt-auto flex items-center justify-between pt-3">
                      <div className="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 p-1">
                        <button
                          type="button"
                          onClick={() => setQuantity(item.id, item.quantity - 1)}
                          aria-label="Decrease quantity"
                          className="grid h-8 w-8 place-items-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="w-8 text-center text-sm font-semibold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => setQuantity(item.id, item.quantity + 1)}
                          aria-label="Increase quantity"
                          className="grid h-8 w-8 place-items-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                      <span className="font-display text-lg font-bold tabular-nums">
                        {formatCurrency(final * item.quantity)}
                      </span>
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>
      </div>

      {/* Summary */}
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <div className="glass-panel p-6">
          <h2 className="font-display text-xl font-bold">Order summary</h2>

          {/* Free shipping progress */}
          <div className="mt-5">
            {shipping === 0 ? (
              <p className="text-sm font-medium text-emerald-400">
                You&apos;ve unlocked free express shipping.
              </p>
            ) : (
              <p className="text-sm text-white/60">
                Add{" "}
                <span className="font-semibold text-white">
                  {formatCurrency(SHIPPING_THRESHOLD - subtotal)}
                </span>{" "}
                more for free shipping.
              </p>
            )}
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-neon-red to-neon-blue"
                initial={{ width: 0 }}
                animate={{ width: `${freeShippingProgress}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </div>

          <dl className="mt-6 space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-white/60">Subtotal</dt>
              <dd className="font-medium tabular-nums">{formatCurrency(subtotal)}</dd>
            </div>
            {savings > 0 && (
              <div className="flex justify-between text-neon-pink">
                <dt>Discount savings</dt>
                <dd className="font-medium tabular-nums">-{formatCurrency(savings)}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-white/60">Shipping</dt>
              <dd className="font-medium tabular-nums">
                {shipping === 0 ? "Free" : formatCurrency(shipping)}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-white/60">Estimated tax</dt>
              <dd className="font-medium tabular-nums">{formatCurrency(tax)}</dd>
            </div>
            <div className="my-2 border-t border-white/10" />
            <div className="flex items-baseline justify-between">
              <dt className="font-display text-base font-semibold">Total</dt>
              <dd className="font-display text-2xl font-bold tabular-nums">
                {formatCurrency(total)}
              </dd>
            </div>
          </dl>

          <button
            type="button"
            onClick={() => setPlaced(true)}
            className="neon-button mt-6 w-full"
          >
            <Lock className="h-4 w-4" />
            Secure checkout
            <ArrowRight className="h-4 w-4" />
          </button>
          <p className="mt-3 text-center text-xs text-white/45">
            Cards &amp; crypto accepted · Encrypted checkout
          </p>
        </div>
      </aside>
    </div>
  );
}
