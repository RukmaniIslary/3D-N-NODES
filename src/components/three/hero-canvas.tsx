"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";

const PearlScene = dynamic(() => import("./pearl-scene"), {
  ssr: false,
  loading: () => <SceneFallback pulse />,
});

function SceneFallback({ pulse = false }: { pulse?: boolean }) {
  return (
    <div className="absolute inset-0 grid place-items-center" aria-hidden>
      <div
        className={`h-48 w-48 rounded-full bg-gradient-to-br from-[#ff2d6e] via-[#9a6bff] to-[#4d8bff] blur-2xl ${
          pulse ? "animate-pulse" : ""
        }`}
      />
      <div className="absolute h-64 w-64 rounded-full border border-white/10 ring-divider animate-spin-slow opacity-50" />
    </div>
  );
}

export function HeroCanvas() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.1, ease: "easeOut" }}
      className="relative h-full w-full"
    >
      <PearlScene />
    </motion.div>
  );
}
