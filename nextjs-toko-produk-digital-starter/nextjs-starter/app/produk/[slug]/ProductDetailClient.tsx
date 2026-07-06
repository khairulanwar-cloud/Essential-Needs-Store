"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/types";

function formatPrice(value: number) {
  const formatted = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
  return formatted.replace(/\s| /g, "");
}

interface ProductDetailClientProps {
  product: Product;
}

export default function ProductDetailClient({ product }: ProductDetailClientProps) {
  const images = [product.imageUrl, ...product.galleryUrls].filter(Boolean);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const isSoldOut = product.status === "sold_out";
  const hasScalev = Boolean(product.scalevLink);
  const canBuy = !isSoldOut && hasScalev;

  const parts = product.shortDescription
    ? product.shortDescription.split("|").map((p) => p.trim())
    : [];
  const introText = parts[0] || "";
  const bulletPoints = parts.slice(1).filter(Boolean);

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <nav className="text-body-md text-on-surface-variant mb-8 select-none">
        <Link href="/" className="hover:text-primary transition-colors">
          Beranda
        </Link>
        <span className="mx-2">/</span>
        <Link href="/produk" className="hover:text-primary transition-colors">
          Produk
        </Link>
        <span className="mx-2">/</span>
        <span className="text-primary font-semibold">{product.name}</span>
      </nav>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
        {/* Left Column: Media Gallery (7/12) */}
        <div className="lg:col-span-7 space-y-gutter">
          <div className="bg-surface-container rounded-xl overflow-hidden aspect-[4/3] border border-outline-variant/30 relative select-none">
            {images[activeImageIndex] ? (
              <Image
                src={images[activeImageIndex]}
                alt={product.name}
                fill
                unoptimized
                className="object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-on-surface-variant font-label-caps text-xs bg-surface-container-high">
                NO IMAGE
              </div>
            )}
          </div>

          {/* Thumbnails Row */}
          {images.length > 1 && (
            <div className="grid grid-cols-4 gap-unit md:gap-gutter select-none">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`bg-surface-container rounded-lg overflow-hidden aspect-square border-2 transition-all ${
                    activeImageIndex === idx
                      ? "border-primary"
                      : "border-outline-variant/30 opacity-70 hover:opacity-100"
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.name} gallery ${idx + 1}`}
                    className="w-full h-full object-cover pointer-events-none"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Info & Purchase (5/12) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2">
            <span className="font-label-caps text-label-caps bg-surface-container-high px-3 py-1 rounded-full text-on-surface-variant inline-block uppercase tracking-wider select-none">
              {product.category}
            </span>
            <h1 className="font-display-lg text-display-lg-mobile md:text-headline-md text-primary leading-tight">
              {product.name}
            </h1>
            <div className="flex items-center gap-3 py-2 select-none">
              <span className="font-headline-md text-headline-md text-primary">
                {formatPrice(product.price)}
              </span>
              {product.comparePrice && (
                <span className="font-body-md text-body-md text-on-surface-variant line-through">
                  {formatPrice(product.comparePrice)}
                </span>
              )}
            </div>
          </div>

          {/* Action Box */}
          <div className="p-6 border border-outline-variant/30 rounded-xl bg-surface-container-lowest natural-depth space-y-6">
            {introText && (
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                {introText}
              </p>
            )}

            {canBuy ? (
              <a
                href={product.scalevLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 bg-secondary text-on-secondary rounded-lg font-button-text text-button-text flex items-center justify-center gap-2 hover:bg-secondary-container transition-all active:scale-95 shadow-sm text-center select-none"
              >
                <span className="material-symbols-outlined">bolt</span>
                Beli Sekarang
              </a>
            ) : (
              <button
                disabled
                className="w-full py-4 bg-surface-container-high text-on-surface-variant/40 rounded-lg font-button-text text-button-text flex items-center justify-center gap-2 cursor-not-allowed select-none text-center"
              >
                {isSoldOut ? "Habis" : "Beli Sekarang"}
              </button>
            )}

            <Link
              href="/produk"
              className="block text-center text-primary font-button-text hover:underline transition-all select-none"
            >
              ← Kembali ke Katalog
            </Link>
          </div>

          {/* Bullet Points */}
          {bulletPoints.length > 0 && (
            <div className="space-y-4">
              <h3 className="font-label-caps text-label-caps text-on-surface uppercase tracking-wider font-semibold select-none">
                Apa Yang Didapatkan
              </h3>
              <ul className="space-y-3">
                {bulletPoints.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-secondary select-none">
                      check_circle
                    </span>
                    <span className="font-body-md text-on-surface-variant">
                      {bullet}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Description Section */}
      <div className="mt-section-gap border-t border-outline-variant/20 pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
          <div className="lg:col-span-8">
            <h2 className="font-headline-md text-headline-md text-primary mb-6">Deskripsi Produk</h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed whitespace-pre-line">
              {product.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
