"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { products, categories } from "@/lib/products";
import { discountedPrice } from "@/lib/utils";
import { ProductCard } from "./product-card";
import type { Category } from "@/lib/types";

type SortKey = "featured" | "price-asc" | "price-desc" | "rating" | "newest";

const sortOptions: { key: SortKey; label: string }[] = [
  { key: "featured", label: "Featured" },
  { key: "price-asc", label: "Price: Low to High" },
  { key: "price-desc", label: "Price: High to Low" },
  { key: "rating", label: "Top Rated" },
  { key: "newest", label: "Newest" },
];

export function CatalogClient({ initialCategory }: { initialCategory?: string }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<Category | "All">(
    (categories.includes(initialCategory as Category)
      ? (initialCategory as Category)
      : "All")
  );
  const [sort, setSort] = useState<SortKey>("featured");

  const filtered = useMemo(() => {
    let list = products.slice();

    if (active !== "All") list = list.filter((p) => p.category === active);

    const q = query.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.tags.some((t) => t.includes(q))
      );
    }

    switch (sort) {
      case "price-asc":
        list.sort(
          (a, b) =>
            discountedPrice(a.price, a.discount) -
            discountedPrice(b.price, b.discount)
        );
        break;
      case "price-desc":
        list.sort(
          (a, b) =>
            discountedPrice(b.price, b.discount) -
            discountedPrice(a.price, a.discount)
        );
        break;
      case "rating":
        list.sort((a, b) => b.rating - a.rating);
        break;
      case "newest":
        list.sort((a, b) => b.releaseYear - a.releaseYear);
        break;
      default:
        list.sort((a, b) => Number(b.featured) - Number(a.featured));
    }
    return list;
  }, [active, query, sort]);

  const filterChips: (Category | "All")[] = ["All", ...categories];

  return (
    <div>
      {/* Controls */}
      <div className="sticky top-16 z-40 -mx-5 mb-8 border-b border-white/10 bg-ink-950/70 px-5 py-4 backdrop-blur-xl sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Search */}
          <div className="relative w-full lg:max-w-sm">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
            <label htmlFor="search" className="sr-only">
              Search sneakers
            </label>
            <input
              id="search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Jordans, Yeezys, Dunks…"
              className="h-11 w-full rounded-full border border-white/10 bg-white/5 pl-11 pr-10 text-sm text-white placeholder:text-white/40 transition-colors focus:border-white/25 focus:outline-none focus:ring-2 focus:ring-neon-blue/50"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 grid h-6 w-6 -translate-y-1/2 place-items-center rounded-full text-white/50 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Sort */}
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-white/40" />
            <label htmlFor="sort" className="sr-only">
              Sort by
            </label>
            <select
              id="sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="h-11 rounded-full border border-white/10 bg-white/5 px-4 text-sm text-white transition-colors focus:border-white/25 focus:outline-none focus:ring-2 focus:ring-neon-blue/50 cursor-pointer"
            >
              {sortOptions.map((o) => (
                <option key={o.key} value={o.key} className="bg-ink-900">
                  {o.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Category chips */}
        <div className="mx-auto mt-4 flex max-w-7xl flex-wrap gap-2">
          {filterChips.map((c) => {
            const isActive = active === c;
            return (
              <button
                key={c}
                type="button"
                onClick={() => setActive(c)}
                aria-pressed={isActive}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-white text-ink-950"
                    : "border border-white/10 bg-white/5 text-white/70 hover:border-white/25 hover:text-white"
                }`}
              >
                {c}
              </button>
            );
          })}
        </div>
      </div>

      <p className="mb-6 text-sm text-white/50">
        {filtered.length} {filtered.length === 1 ? "result" : "results"}
        {active !== "All" && <> in {active}</>}
      </p>

      <AnimatePresence mode="popLayout">
        {filtered.length > 0 ? (
          <motion.div
            layout
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            {filtered.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="glass-card flex flex-col items-center justify-center gap-3 py-20 text-center"
          >
            <p className="font-display text-lg font-semibold">No sneakers found</p>
            <p className="max-w-sm text-sm text-white/55">
              Try a different search or clear your filters to see the full
              collection.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActive("All");
              }}
              className="glass-button mt-2"
            >
              Reset filters
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
