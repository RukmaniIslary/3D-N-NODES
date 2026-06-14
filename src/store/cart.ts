"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { discountedPrice } from "@/lib/utils";

export interface CartLine {
  id: string; // composite: productId-size-color
  productId: string;
  slug: string;
  name: string;
  subtitle: string;
  price: number;
  discount: number;
  size: number;
  color: string;
  accent: string;
  gradient: string;
  quantity: number;
}

interface CartState {
  items: CartLine[];
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
  add: (line: Omit<CartLine, "id" | "quantity">, quantity?: number) => void;
  remove: (id: string) => void;
  setQuantity: (id: string, quantity: number) => void;
  clear: () => void;
}

const lineId = (productId: string, size: number, color: string) =>
  `${productId}-${size}-${color}`;

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      isOpen: false,
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
      toggle: () => set((s) => ({ isOpen: !s.isOpen })),
      add: (line, quantity = 1) =>
        set((state) => {
          const id = lineId(line.productId, line.size, line.color);
          const existing = state.items.find((i) => i.id === id);
          if (existing) {
            return {
              isOpen: true,
              items: state.items.map((i) =>
                i.id === id ? { ...i, quantity: i.quantity + quantity } : i
              ),
            };
          }
          return {
            isOpen: true,
            items: [...state.items, { ...line, id, quantity }],
          };
        }),
      remove: (id) =>
        set((state) => ({ items: state.items.filter((i) => i.id !== id) })),
      setQuantity: (id, quantity) =>
        set((state) => ({
          items: state.items
            .map((i) =>
              i.id === id ? { ...i, quantity: Math.max(1, quantity) } : i
            )
            .filter((i) => i.quantity > 0),
        })),
      clear: () => set({ items: [] }),
    }),
    { name: "n-nodes-cart" }
  )
);

/** Derived selectors (call with the store state). */
export const cartCount = (items: CartLine[]) =>
  items.reduce((n, i) => n + i.quantity, 0);

export const cartSubtotal = (items: CartLine[]) =>
  items.reduce(
    (sum, i) => sum + discountedPrice(i.price, i.discount) * i.quantity,
    0
  );

export const cartSavings = (items: CartLine[]) =>
  items.reduce(
    (sum, i) =>
      sum + (i.price - discountedPrice(i.price, i.discount)) * i.quantity,
    0
  );
