"use client";

import { motion } from "framer-motion";
import { Box, ShieldCheck, Truck, Sparkles, RotateCcw, Wallet } from "lucide-react";
import { SectionHeading } from "./section-heading";

const features = [
  {
    icon: Box,
    title: "Immersive 3D",
    desc: "Inspect every drop in real-time 3D — rotate, zoom and feel the materials before you buy.",
    accent: "from-[#ff2d6e] to-[#9a6bff]",
  },
  {
    icon: ShieldCheck,
    title: "Verified Authentic",
    desc: "Every pair is authenticated by experts. 100% genuine, guaranteed or your money back.",
    accent: "from-[#4d8bff] to-[#5defef]",
  },
  {
    icon: Truck,
    title: "Express Worldwide",
    desc: "Tracked delivery to 40+ countries, with carbon-neutral shipping on every order.",
    accent: "from-[#9a6bff] to-[#ff5cc8]",
  },
  {
    icon: Wallet,
    title: "Crypto Checkout",
    desc: "Pay your way — cards or crypto via a secure, lightning-fast checkout flow.",
    accent: "from-[#5defef] to-[#4d8bff]",
  },
  {
    icon: RotateCcw,
    title: "30-Day Returns",
    desc: "Changed your mind? Free, no-questions returns within 30 days of delivery.",
    accent: "from-[#ff5cc8] to-[#ff2d6e]",
  },
  {
    icon: Sparkles,
    title: "Member Drops",
    desc: "Early access to limited releases and members-only colorways you won't find anywhere else.",
    accent: "from-[#9a6bff] to-[#4d8bff]",
  },
];

export function Features() {
  return (
    <section className="container-px mx-auto max-w-7xl py-24">
      <SectionHeading
        eyebrow="Why N-Nodes"
        title={
          <>
            A store from the <span className="text-gradient">future</span>
          </>
        }
        description="Premium aesthetics, real 3D interactivity and a frictionless experience — engineered for the next generation of sneakerheads."
      />

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: Math.min(i * 0.06, 0.3) }}
            className="glass-card group relative overflow-hidden p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/20"
          >
            <div
              className={`mb-5 grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br ${f.accent} shadow-lg`}
            >
              <f.icon className="h-6 w-6 text-white" strokeWidth={2} />
            </div>
            <h3 className="font-display text-lg font-bold">{f.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/60">{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
