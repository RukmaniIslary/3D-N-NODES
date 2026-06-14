"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function Cta() {
  return (
    <section className="container-px mx-auto max-w-7xl pb-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="glass-panel relative overflow-hidden px-6 py-16 text-center sm:px-12 sm:py-20"
      >
        <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-neon-red/30 blur-[100px]" aria-hidden />
        <div className="pointer-events-none absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-neon-blue/30 blur-[100px]" aria-hidden />

        <div className="relative">
          <h2 className="mx-auto max-w-2xl font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            Your next grail is one
            <span className="text-gradient-neon"> rotation </span>
            away
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/65 sm:text-lg">
            Join the N-Nodes universe and unlock early access to limited drops,
            members-only colorways and immersive launches.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Link href="/products" className="neon-button group">
              Start shopping
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
            <Link href="/products?category=Yeezy" className="glass-button">
              Browse Yeezy
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
