import type { Metadata } from "next";
import { Suspense } from "react";
import { CatalogClient } from "@/components/product/catalog-client";

export const metadata: Metadata = {
  title: "Catalog",
  description:
    "Browse the full N-Nodes collection — Jordans, Yeezys, Dunks, Air Force, Air Max and Running.",
};

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;

  return (
    <div className="container-px mx-auto max-w-7xl pt-28">
      <header className="mb-2">
        <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
          The <span className="text-gradient">Collection</span>
        </h1>
        <p className="mt-3 max-w-lg text-white/60">
          Every icon, rendered in premium detail. Filter, search and find the
          pair that completes the rotation.
        </p>
      </header>

      <Suspense fallback={null}>
        <CatalogClient initialCategory={category} />
      </Suspense>
    </div>
  );
}
