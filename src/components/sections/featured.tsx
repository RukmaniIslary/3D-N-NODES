import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getFeatured } from "@/lib/products";
import { ProductCard } from "@/components/product/product-card";
import { SectionHeading } from "./section-heading";

export function Featured() {
  const featured = getFeatured();
  return (
    <section className="container-px mx-auto max-w-7xl py-24">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading
          eyebrow="The Drop"
          title={
            <>
              Featured <span className="text-gradient">grails</span>
            </>
          }
          description="Hand-picked icons from the collection — the pairs everyone's chasing this season."
        />
        <Link
          href="/products"
          className="group hidden items-center gap-2 text-sm font-semibold text-white/70 transition-colors hover:text-white sm:flex"
        >
          View all
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((p, i) => (
          <ProductCard key={p.id} product={p} index={i} />
        ))}
      </div>

      <div className="mt-10 flex justify-center sm:hidden">
        <Link href="/products" className="glass-button">
          View all sneakers
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
