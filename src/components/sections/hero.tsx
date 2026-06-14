"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, ChevronDown } from "lucide-react";
import { HeroCanvas } from "@/components/three/hero-canvas";

const stats = [
  { value: "12", label: "Curated drops" },
  { value: "4.9", label: "Avg. rating" },
  { value: "60fps", label: "Pure motion" },
];

export function Hero() {
  return (
    <section className="relative flex min-h-dvh items-center overflow-hidden pt-16">
      {/* 3D layer */}
      <div className="absolute inset-0 z-0">
        <div className="absolute left-1/2 top-1/2 h-[140%] w-[140%] -translate-x-1/2 -translate-y-1/2 lg:left-[68%]">
          <HeroCanvas />
        </div>
      </div>

      <div className="container-px relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 py-16 lg:grid-cols-2">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="chip mb-6 backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-neon-pink" />
            New season · Immersive 3D drop
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="font-display text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl"
          >
            Step into the
            <br />
            <span className="text-gradient-neon">Sneaker Universe</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="mt-6 max-w-md text-lg leading-relaxed text-white/65"
          >
            A futuristic luxury marketplace for Jordans, Yeezys and the icons
            that define the culture — rendered in living, breathing 3D.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.19 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Link href="/products" className="neon-button group">
              Explore the drop
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
            <Link href="/products?category=Jordan" className="glass-button">
              Shop Jordan
            </Link>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.26 }}
            className="mt-12 flex max-w-md gap-8"
          >
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="font-display text-2xl font-bold text-white">
                  {s.value}
                </dt>
                <dd className="mt-0.5 text-xs uppercase tracking-wider text-white/45">
                  {s.label}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* spacer for the 3D scene on large screens */}
        <div className="hidden lg:block" aria-hidden />
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2"
      >
        <span className="flex flex-col items-center gap-1.5 text-xs uppercase tracking-widest text-white/40">
          Scroll
          <ChevronDown className="h-4 w-4 animate-bounce" />
        </span>
      </motion.div>
    </section>
  );
}
