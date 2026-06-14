"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useEffect } from "react";
import { useCart, cartSubtotal, cartSavings, cartCount } from "@/store/cart";
import { formatCurrency, discountedPrice } from "@/lib/utils";
import { SneakerSvg } from "@/components/shoe/sneaker-svg";
import { useMounted } from "@/lib/use-mounted";

export function CartDrawer() {
  const mounted = useMounted();
  const isOpen = useCart((s) => s.isOpen);
  const close = useCart((s) => s.close);
  const items = useCart((s) => s.items);
  const setQuantity = useCart((s) => s.setQuantity);
  const remove = useCart((s) => s.remove);

  const subtotal = cartSubtotal(items);
  const savings = cartSavings(items);
  const count = cartCount(items);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, close]);

  return (
    <AnimatePresence>
      {mounted && isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={close}
            className="fixed inset-0 z-[150] bg-ink-950/70 backdrop-blur-sm"
            aria-hidden
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
            className="fixed right-0 top-0 z-[160] flex h-dvh w-full max-w-md flex-col border-l border-white/10 bg-ink-900/95 backdrop-blur-2xl"
            role="dialog"
            aria-label="Shopping cart"
          >
            <header className="flex items-center justify-between border-b border-white/10 px-6 py-5">
              <h2 className="flex items-center gap-2 font-display text-lg font-bold">
                <ShoppingBag className="h-5 w-5" />
                Your Bag
                <span className="text-white/50">({count})</span>
              </h2>
              <button
                type="button"
                onClick={close}
                aria-label="Close cart"
                className="grid h-10 w-10 place-items-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </header>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
                <div className="grid h-20 w-20 place-items-center rounded-full bg-white/5">
                  <ShoppingBag className="h-8 w-8 text-white/40" />
                </div>
                <div>
                  <p className="font-display text-lg font-semibold">Your bag is empty</p>
                  <p className="mt-1 text-sm text-white/55">
                    Discover the drop and add your grails.
                  </p>
                </div>
                <Link href="/products" onClick={close} className="neon-button mt-2">
                  Explore Catalog
                </Link>
              </div>
            ) : (
              <>
                <ul className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
                  {items.map((item) => {
                    const final = discountedPrice(item.price, item.discount);
                    return (
                      <li key={item.id} className="glass-card flex gap-3 p-3">
                        <div className="relative grid h-20 w-24 shrink-0 place-items-center overflow-hidden rounded-xl bg-white/5">
                          <div
                            className="absolute inset-0 opacity-30 blur-md"
                            style={{ background: item.accent }}
                            aria-hidden
                          />
                          <SneakerSvg
                            className="relative w-20"
                            primary={item.accent}
                            secondary="#11131d"
                          />
                        </div>
                        <div className="flex min-w-0 flex-1 flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <p className="truncate font-display text-sm font-semibold">
                                {item.name}
                              </p>
                              <p className="truncate text-xs text-white/55">
                                {item.subtitle} · {item.color} · US {item.size}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => remove(item.id)}
                              aria-label="Remove item"
                              className="text-white/45 transition-colors hover:text-neon-red cursor-pointer"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                          <div className="mt-auto flex items-center justify-between pt-2">
                            <div className="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 p-0.5">
                              <button
                                type="button"
                                onClick={() => setQuantity(item.id, item.quantity - 1)}
                                aria-label="Decrease quantity"
                                className="grid h-7 w-7 place-items-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span className="w-6 text-center text-sm font-semibold tabular-nums">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => setQuantity(item.id, item.quantity + 1)}
                                aria-label="Increase quantity"
                                className="grid h-7 w-7 place-items-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>
                            <span className="font-display text-sm font-bold tabular-nums">
                              {formatCurrency(final * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>

                <footer className="border-t border-white/10 px-6 py-5">
                  {savings > 0 && (
                    <div className="mb-2 flex items-center justify-between text-sm text-neon-pink">
                      <span>You save</span>
                      <span className="font-semibold tabular-nums">
                        {formatCurrency(savings)}
                      </span>
                    </div>
                  )}
                  <div className="mb-4 flex items-center justify-between">
                    <span className="text-white/70">Subtotal</span>
                    <span className="font-display text-xl font-bold tabular-nums">
                      {formatCurrency(subtotal)}
                    </span>
                  </div>
                  <Link href="/cart" onClick={close} className="neon-button w-full">
                    Checkout
                  </Link>
                  <button
                    type="button"
                    onClick={close}
                    className="mt-2 w-full text-center text-sm text-white/55 transition-colors hover:text-white cursor-pointer"
                  >
                    Continue shopping
                  </button>
                </footer>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
