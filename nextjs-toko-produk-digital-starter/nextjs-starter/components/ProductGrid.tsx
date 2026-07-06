"use client";

import { useMemo, useState } from "react";
import type { Product } from "@/lib/types";
import ProductCard from "./ProductCard";

export default function ProductGrid({ products }: { products: Product[] }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  const categories = useMemo(() => {
    const set = new Set(products.map((p) => p.category).filter(Boolean));
    return ["all", ...Array.from(set)];
  }, [products]);

  const filtered = products.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "all" || p.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div className="w-full md:w-80">
          <input
            type="text"
            placeholder="Cari produk..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white border border-[#E2E8F0] text-[#1E293B] rounded-lg px-4 py-2.5 text-sm placeholder-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:border-transparent transition-all"
          />
        </div>

        <div className="flex flex-wrap gap-2 items-center">
          {categories.map((c) => {
            const isActive = category === c;
            return (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-full border transition-all ${
                  isActive
                    ? "bg-[#0F766E] text-white border-transparent"
                    : "bg-white text-[#64748B] border-[#E2E8F0] hover:text-[#1E293B] hover:border-[#CBD5E1]"
                }`}
              >
                {c === "all" ? "Semua Kategori" : c}
              </button>
            );
          })}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-20 bg-white border border-[#E2E8F0] rounded-2xl">
          <p className="text-[#64748B] text-base font-medium">Tidak ada produk yang cocok.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {filtered.map((p, idx) => (
            <ProductCard key={`${p.slug}-${p.category}-${idx}`} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
