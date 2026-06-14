import type { Metadata } from "next";
import { CartClient } from "@/components/cart/cart-client";

export const metadata: Metadata = {
  title: "Your Bag",
  description: "Review your N-Nodes bag and check out.",
};

export default function CartPage() {
  return (
    <div className="container-px mx-auto max-w-7xl pt-28">
      <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
        Your <span className="text-gradient">Bag</span>
      </h1>
      <CartClient />
    </div>
  );
}
