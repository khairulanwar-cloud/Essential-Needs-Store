import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/lib/types";

function formatPrice(value: number) {
  const formatted = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
  return formatted.replace(/\s| /g, "");
}

export default function ProductCard({ product }: { product: Product }) {
  const isSoldOut = product.status === "sold_out";
  const isFree = product.price === 0;
  const hasScalev = Boolean(product.scalevLink);
  const canBuy = !isSoldOut && hasScalev && !isFree; // only paid products show checkout links directly on the grid card

  return (
    <div className="group bg-surface-container-lowest border border-outline-variant/30 rounded-lg overflow-hidden natural-depth-hover transition-all duration-300 flex flex-col justify-between">
      <div>
        <div className="relative aspect-square overflow-hidden bg-surface-container-low">
          {product.imageUrl ? (
            <Image
              src={product.imageUrl}
              alt={product.name}
              fill
              unoptimized
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
          ) : (
            <div className="w-full h-full bg-surface-container-high flex items-center justify-center text-on-surface-variant font-label-caps text-xs">
              NO IMAGE
            </div>
          )}
          
          {/* Badges */}
          <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
            {product.price === 0 && (
              <span className="bg-emerald-500 text-white font-label-caps text-[10px] px-3 py-1 rounded-full uppercase tracking-widest text-center select-none flex items-center gap-1">
                {product.downloadUrl && (
                  <span
                    className="material-symbols-outlined text-[12px]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    download
                  </span>
                )}
                GRATIS
              </span>
            )}
            {product.isNewArrival && (
              <span className="bg-primary text-on-primary font-label-caps text-[10px] px-3 py-1 rounded-full uppercase tracking-widest text-center select-none">
                BARU
              </span>
            )}
            {product.isFeatured && (
              <span className="bg-secondary text-on-secondary font-label-caps text-[10px] px-3 py-1 rounded-full uppercase tracking-widest text-center select-none">
                TERLARIS
              </span>
            )}
            {isSoldOut && (
              <span className="bg-error text-on-error font-label-caps text-[10px] px-3 py-1 rounded-full uppercase tracking-widest text-center select-none font-semibold">
                HABIS
              </span>
            )}
          </div>
        </div>

        <div className="p-6 pb-0">
          <div className="flex justify-between items-start mb-2">
            <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider select-none">
              {product.category}
            </span>
          </div>
          <Link href={`/produk/${product.slug}`}>
            <h3 className="font-headline-sm text-headline-sm mb-1 text-primary hover:text-secondary transition-colors cursor-pointer line-clamp-2 min-h-[56px] leading-tight">
              {product.name}
            </h3>
          </Link>
          <div className="flex flex-col gap-1 mb-4">
            <div className="flex items-baseline gap-2">
              <span className="text-secondary font-headline-sm">
                {formatPrice(product.price)}
              </span>
              {product.comparePrice ? (
                <span className="text-on-surface-variant line-through text-body-md">
                  {formatPrice(product.comparePrice)}
                </span>
              ) : null}
            </div>
            
            {product.price === 0 && (
              <Link href={`/produk/${product.slug}`}>
                <div className="flex items-center gap-1 mt-1 cursor-pointer">
                  <span
                    className="material-symbols-outlined text-emerald-600 text-[14px]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    download
                  </span>
                  <span className="font-label-caps text-label-caps text-emerald-600">
                    {product.downloadUrl ? "Download Gratis" : "Dapatkan Gratis"}
                  </span>
                </div>
              </Link>
            )}
          </div>
        </div>
      </div>

      <div className="p-6 pt-0">
        <div className={`${canBuy || isSoldOut ? "grid grid-cols-2" : "flex"} gap-3 mt-4`}>
          <Link
            href={`/produk/${product.slug}`}
            className={`py-3 text-center border border-primary text-primary font-button-text text-button-text rounded-lg hover:bg-surface-container-high transition-all active:scale-95 ${
              canBuy || isSoldOut ? "w-full" : "w-full flex-grow"
            }`}
          >
            Lihat Detail
          </Link>
          
          {(canBuy || isSoldOut) && (
            canBuy ? (
              <a
                href={product.scalevLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 text-center bg-primary text-on-primary font-button-text text-button-text rounded-lg hover:opacity-90 transition-all active:scale-95 shadow-sm"
              >
                Beli Sekarang
              </a>
            ) : (
              <button
                disabled
                className="w-full py-3 text-center bg-surface-container-high text-on-surface-variant/40 font-button-text text-button-text rounded-lg cursor-not-allowed"
              >
                Habis
              </button>
            )
          )}
        </div>
      </div>
    </div>
  );
}
