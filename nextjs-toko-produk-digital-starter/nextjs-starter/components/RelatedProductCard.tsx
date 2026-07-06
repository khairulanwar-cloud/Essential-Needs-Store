import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/lib/types";

interface RelatedProductCardProps {
  product: Product;
}

function formatPrice(value: number): string {
  return "Rp" + new Intl.NumberFormat("id-ID").format(value);
}

export default function RelatedProductCard({ product }: RelatedProductCardProps) {
  const isSoldOut = product.status === "sold_out";

  return (
    <Link href={`/produk/${product.slug}`} className="group block select-none">
      <div className="bg-surface-container-low rounded-xl overflow-hidden border border-outline-variant/30 natural-depth-hover transition-all duration-300 flex flex-col justify-between h-full">
        <div>
          {/* Image — aspect-[4/3] */}
          <div className="relative aspect-[4/3] overflow-hidden bg-surface-container">
            {product.imageUrl ? (
              <Image
                src={product.imageUrl}
                alt={product.name}
                fill
                unoptimized
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
            ) : (
              <div className="w-full h-full bg-surface-container-high flex items-center justify-center">
                <span className="material-symbols-outlined text-outline text-4xl">
                  image
                </span>
              </div>
            )}
            
            {/* Overlay gradient at bottom for legibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />

            {/* Sold out status overlay badge */}
            {isSoldOut && (
              <span className="bg-primary/80 text-on-primary font-label-caps text-label-caps px-3 py-1 rounded-bl-lg absolute top-0 right-0 z-10 uppercase tracking-widest font-semibold">
                HABIS
              </span>
            )}
          </div>

          {/* Card Body */}
          <div className="p-5 pb-0">
            {/* Category */}
            <p className="font-label-caps text-label-caps text-secondary mb-2 tracking-widest uppercase">
              {product.category}
            </p>

            {/* Name */}
            <h3 className="font-headline-sm text-headline-sm text-on-surface group-hover:text-secondary transition-colors line-clamp-2 min-h-[56px] leading-tight">
              {product.name}
            </h3>
          </div>
        </div>

        {/* Price wrapper at bottom to align evenly */}
        <div className="p-5 pt-0 mt-3">
          <div className="flex items-baseline gap-2">
            <span className="font-headline-sm text-headline-sm text-on-surface">
              {formatPrice(product.price)}
            </span>
            {product.comparePrice && !isNaN(product.comparePrice) ? (
              <span className="font-body-md text-body-md text-on-surface-variant line-through">
                {formatPrice(product.comparePrice)}
              </span>
            ) : null}
          </div>
        </div>
      </div>
    </Link>
  );
}
