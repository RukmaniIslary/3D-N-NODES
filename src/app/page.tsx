import { Hero } from "@/components/sections/hero";
import { Marquee } from "@/components/sections/marquee";
import { Featured } from "@/components/sections/featured";
import { Features } from "@/components/sections/features";
import { Cta } from "@/components/sections/cta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <Featured />
      <Features />
      <Cta />
    </>
  );
}
