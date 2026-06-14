import type { Metadata } from "next";
import { WishlistClient } from "@/components/product/wishlist-client";

export const metadata: Metadata = {
  title: "Wishlist",
  description: "Your saved N-Nodes grails.",
};

export default function WishlistPage() {
  return (
    <div className="container-px mx-auto max-w-7xl pt-28">
      <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
        Your <span className="text-gradient">Wishlist</span>
      </h1>
      <p className="mt-3 max-w-lg text-white/60">
        The pairs you&apos;re keeping an eye on. Saved right here whenever you
        come back.
      </p>
      <WishlistClient />
    </div>
  );
}
