"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/types";

interface HeroVisualProps {
  products: Pick<Product, "name" | "imageUrl" | "slug" | "category">[];
}

export default function HeroVisual({ products }: HeroVisualProps) {
  const [hoveredCard, setHoveredCard] = useState<1 | 2 | null>(null);

  if (!products || products.length === 0) {
    return null;
  }

  const p1 = products[0];
  const p2 = products[1];

  const card1Style = {
    transform: hoveredCard === 1
      ? "translateY(-20px) rotate(-8deg) scale(1.05)"
      : hoveredCard === 2
      ? "translateY(10px) rotate(-8deg) scale(0.97)"
      : "rotate(-8deg)",
    transition: "transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)",
    zIndex: hoveredCard === 1 ? 30 : 10,
  };

  const card2Style = {
    transform: hoveredCard === 2
      ? "translateY(-20px) rotate(4deg) scale(1.05)"
      : hoveredCard === 1
      ? "translateY(10px) rotate(4deg) scale(0.97)"
      : "rotate(4deg)",
    transition: "transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)",
    zIndex: hoveredCard === 2 ? 30 : 20,
  };

  return (
    <div className="relative w-[300px] h-[320px]">
      {/* Card 1 (Back - Left) */}
      {p1 && (
        <div
          style={card1Style}
          className="absolute top-5 left-0 origin-bottom natural-depth rounded-2xl"
          onMouseEnter={() => setHoveredCard(1)}
          onMouseLeave={() => setHoveredCard(null)}
        >
          <Link href={`/produk/${p1.slug}`}>
            <div className="relative w-56 h-72 rounded-2xl overflow-hidden cursor-pointer select-none">
              {p1.imageUrl ? (
                <Image
                  src={p1.imageUrl}
                  alt={p1.name}
                  fill
                  unoptimized
                  className="object-cover"
                />
              ) : (
                <div className="w-56 h-72 bg-surface-container-high flex items-center justify-center rounded-2xl">
                  <span className="material-symbols-outlined text-outline text-4xl">
                    image
                  </span>
                </div>
              )}
              
              {/* Subtle inner shadow for depth */}
              <div className="absolute inset-0 rounded-2xl shadow-[inset_0_0_0_1px_rgba(255,255,255,0.15)]" />

              {/* Gradient overlay — bottom fade to dark */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent pointer-events-none" />

              {/* Product name + category */}
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <p className="font-label-caps text-label-caps text-white/70 tracking-widest mb-1 truncate">
                  {p1.category?.toUpperCase()}
                </p>
                <p className="font-button-text text-button-text text-white leading-snug line-clamp-2 drop-shadow-sm">
                  {p1.name}
                </p>
              </div>
            </div>
          </Link>
        </div>
      )}

      {/* Card 2 (Front - Right) */}
      {p2 && (
        <div
          style={card2Style}
          className="absolute top-0 left-20 origin-bottom natural-depth rounded-2xl"
          onMouseEnter={() => setHoveredCard(2)}
          onMouseLeave={() => setHoveredCard(null)}
        >
          <Link href={`/produk/${p2.slug}`}>
            <div className="relative w-56 h-72 rounded-2xl overflow-hidden cursor-pointer select-none">
              {p2.imageUrl ? (
                <Image
                  src={p2.imageUrl}
                  alt={p2.name}
                  fill
                  unoptimized
                  className="object-cover"
                />
              ) : (
                <div className="w-56 h-72 bg-surface-container-high flex items-center justify-center rounded-2xl">
                  <span className="material-symbols-outlined text-outline text-4xl">
                    image
                  </span>
                </div>
              )}
              
              {/* Subtle inner shadow for depth */}
              <div className="absolute inset-0 rounded-2xl shadow-[inset_0_0_0_1px_rgba(255,255,255,0.15)]" />

              {/* Gradient overlay — bottom fade to dark */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent pointer-events-none" />

              {/* Product name + category */}
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <p className="font-label-caps text-label-caps text-white/70 tracking-widest mb-1 truncate">
                  {p2.category?.toUpperCase()}
                </p>
                <p className="font-button-text text-button-text text-white leading-snug line-clamp-2 drop-shadow-sm">
                  {p2.name}
                </p>
              </div>
            </div>
          </Link>
        </div>
      )}
    </div>
  );
}
