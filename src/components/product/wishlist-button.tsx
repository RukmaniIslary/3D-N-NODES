"use client";

import { Heart } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useWishlist } from "@/store/wishlist";
import { useMounted } from "@/lib/use-mounted";

export function WishlistButton({
  slug,
  className,
}: {
  slug: string;
  className?: string;
}) {
  const mounted = useMounted();
  const toggle = useWishlist((s) => s.toggle);
  const ids = useWishlist((s) => s.ids);
  const active = mounted && ids.includes(slug);

  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.85 }}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(slug);
      }}
      aria-pressed={active}
      aria-label={active ? "Remove from wishlist" : "Add to wishlist"}
      className={cn(
        "grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-ink-950/50 backdrop-blur-md transition-colors duration-200 cursor-pointer",
        active ? "text-neon-pink" : "text-white/70 hover:text-white",
        className
      )}
    >
      <Heart className={cn("h-5 w-5", active && "fill-neon-pink")} />
    </motion.button>
  );
}
