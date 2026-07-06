"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useMemo, useState, useEffect, Suspense } from "react";
import type { Product } from "@/lib/types";
import ProductCard from "@/components/ProductCard";

interface CatalogClientProps {
  products: Product[];
}

const ITEMS_PER_PAGE = 6;

const matchesSearch = (p: Product, query: string) => {
  if (!query) return true;
  const qLower = query.toLowerCase();
  return (
    p.name.toLowerCase().includes(qLower) ||
    p.category.toLowerCase().includes(qLower) ||
    Boolean(p.shortDescription && p.shortDescription.toLowerCase().includes(qLower))
  );
};

const matchesCategory = (p: Product, category: string) => {
  if (category === "all") return true;
  return p.category.toLowerCase() === category.toLowerCase();
};

const sortFn = (a: Product, b: Product, sortVal: string) => {
  if (sortVal === "newest") {
    const timeA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
    const timeB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
    return timeB - timeA;
  }
  if (sortVal === "price_asc") {
    return a.price - b.price;
  }
  if (sortVal === "price_desc") {
    return b.price - a.price;
  }
  return 0;
};

function CatalogContent({ products }: CatalogClientProps) {
  const searchParams = useSearchParams();
  const router = useRouter();

  // Search query from url "?q=..."
  const q = searchParams.get("q") || "";
  
  // Category from url "?category=..."
  const categoryParam = searchParams.get("category") || "all";
  
  const [selectedCategoryState, setSelectedCategoryState] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState("newest");
  const [mobileSearchVal, setMobileSearchVal] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const selectedCategory = selectedCategoryState !== null ? selectedCategoryState : categoryParam;

  // Sync mobile search input with URL search param
  useEffect(() => {
    setMobileSearchVal(q);
  }, [q]);

  // Sync category param with local state if changed
  useEffect(() => {
    setSelectedCategoryState(categoryParam);
  }, [categoryParam]);

  // Reset pagination to page 1 when search query, category, or sorting changes
  useEffect(() => {
    setCurrentPage(1);
  }, [q, selectedCategory, sortBy]);

  // Extract unique categories from products (never changes, computed from original products list)
  const categories = useMemo(() => {
    const set = new Set<string>();
    const unique: string[] = [];
    for (const p of products) {
      if (p.category) {
        const normalized = p.category.toLowerCase().trim();
        if (!set.has(normalized)) {
          set.add(normalized);
          unique.push(p.category.trim());
        }
      }
    }
    return unique;
  }, [products]);

  // Handle category radio change
  const handleCategoryChange = (cat: string) => {
    setSelectedCategoryState(cat);
    const params = new URLSearchParams(window.location.search);
    if (cat === "all") {
      params.delete("category");
    } else {
      params.set("category", cat);
    }
    router.replace(`/produk?${params.toString()}`);
  };

  // Handle mobile search input change
  const handleMobileSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setMobileSearchVal(val);
    
    const params = new URLSearchParams(window.location.search);
    if (val) {
      params.set("q", val);
    } else {
      params.delete("q");
    }
    router.replace(`/produk?${params.toString()}`);
  };

  // Reset all filters
  const handleResetFilters = () => {
    setSelectedCategoryState("all");
    setSortBy("newest");
    setMobileSearchVal("");
    router.replace("/produk");
  };

  // 1. Purely derived filtered & sorted list (never store in state, never mutate original products)
  const filteredAndSorted = useMemo(() => {
    return products
      .filter((p) => matchesSearch(p, q))
      .filter((p) => matchesCategory(p, selectedCategory))
      .sort((a, b) => sortFn(a, b, sortBy));
  }, [products, q, selectedCategory, sortBy]);

  // 2. Purely derived pagination mathematics
  const totalItems = filteredAndSorted.length;
  const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);
  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    const end = start + ITEMS_PER_PAGE;
    return filteredAndSorted.slice(start, end);
  }, [filteredAndSorted, currentPage]);

  const activeCategoryHeading = selectedCategory === "all" ? "Semua Produk" : selectedCategory;

  return (
    <div className="flex flex-col lg:flex-row gap-gutter">
      {/* Sidebar Filters */}
      <aside className="w-full lg:w-64 flex-shrink-0 space-y-8 select-none">
        <div className="lg:sticky lg:top-28">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-headline-sm text-headline-sm text-primary">Filter</h2>
            <button
              onClick={handleResetFilters}
              className="text-secondary font-label-caps text-label-caps hover:underline"
            >
              Reset Filter
            </button>
          </div>

          {/* Categories Radio Selection */}
          <div className="mb-8 border-b border-outline-variant/20 pb-6">
            <h3 className="font-label-caps text-label-caps mb-4 text-on-surface-variant uppercase tracking-wider">
              Kategori
            </h3>
            <div className="space-y-3">
              <label className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="radio"
                  name="category"
                  checked={selectedCategory.toLowerCase() === "all"}
                  onChange={() => handleCategoryChange("all")}
                  className="w-5 h-5 border-outline-variant text-secondary focus:ring-secondary/20 cursor-pointer"
                />
                <span className="text-body-md group-hover:text-primary transition-colors text-on-surface">
                  Semua Produk
                </span>
              </label>
              {categories.map((cat) => (
                <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="radio"
                    name="category"
                    checked={selectedCategory.toLowerCase() === cat.toLowerCase()}
                    onChange={() => handleCategoryChange(cat)}
                    className="w-5 h-5 border-outline-variant text-secondary focus:ring-secondary/20 cursor-pointer"
                  />
                  <span className="text-body-md group-hover:text-primary transition-colors text-on-surface">
                    {cat}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Sort Dropdown */}
          <div className="mb-8">
            <h3 className="font-label-caps text-label-caps mb-4 text-on-surface-variant uppercase tracking-wider">
              Urutkan
            </h3>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full bg-surface-container-low border border-outline-variant/30 rounded-lg p-3 text-body-md text-on-surface outline-none focus:ring-2 focus:ring-secondary/20 cursor-pointer"
            >
              <option value="newest">Produk Terbaru</option>
              <option value="price_asc">Harga Terendah</option>
              <option value="price_desc">Harga Tertinggi</option>
            </select>
          </div>
        </div>
      </aside>

      {/* Main Catalog Content */}
      <div className="flex-grow space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-outline-variant/20 pb-6">
          <div>
            <h1 className="font-headline-md text-headline-md text-primary capitalize">
              {activeCategoryHeading}
            </h1>
            <p className="text-on-surface-variant font-body-md mt-1">
              Menampilkan {totalItems} produk {totalItems > ITEMS_PER_PAGE ? `(Halaman ${currentPage} dari ${totalPages})` : ""}
            </p>
          </div>

          {/* Mobile Search Input (lg:hidden) */}
          <div className="lg:hidden w-full sm:w-72 relative">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">
              search
            </span>
            <input
              type="text"
              value={mobileSearchVal}
              onChange={handleMobileSearchChange}
              className="w-full bg-surface border border-outline-variant/30 rounded-lg py-2.5 pl-10 pr-4 focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none text-on-surface text-sm"
              placeholder="Cari..."
            />
          </div>
        </div>

        {/* Product Grid */}
        {totalItems === 0 ? (
          <div className="text-center py-20 bg-white border border-outline-variant/20 rounded-2xl">
            <p className="text-on-surface-variant text-base font-medium">
              Tidak ada produk yang cocok dengan filter Anda.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-gutter">
            {paginatedProducts.map((product, idx) => (
              <ProductCard key={`${product.slug}-${product.category}-${idx}`} product={product} />
            ))}
          </div>
        )}

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-2 mt-12 select-none">
            <button
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="w-10 h-10 rounded-lg border border-outline-variant/30 flex items-center justify-center text-on-surface-variant hover:text-primary hover:border-outline disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]">chevron_left</span>
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
              const isActive = page === currentPage;
              return (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`w-10 h-10 rounded-lg font-button-text text-button-text transition-all ${
                    isActive
                      ? "bg-secondary text-on-secondary shadow-sm"
                      : "border border-outline-variant/30 text-on-surface-variant hover:border-outline hover:text-primary"
                  }`}
                >
                  {page}
                </button>
              );
            })}

            <button
              onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="w-10 h-10 rounded-lg border border-outline-variant/30 flex items-center justify-center text-on-surface-variant hover:text-primary hover:border-outline disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]">chevron_right</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function CatalogClient({ products }: CatalogClientProps) {
  return (
    <Suspense fallback={<div className="text-center py-25 text-on-surface-variant animate-pulse font-body-lg">Memuat katalog...</div>}>
      <CatalogContent products={products} />
    </Suspense>
  );
}
