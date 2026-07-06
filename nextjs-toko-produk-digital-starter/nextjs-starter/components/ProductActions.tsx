"use client";

import { useState } from "react";
import type { ProductStatus } from "@/lib/types";

interface ProductActionsProps {
  scalevLink: string;
  productName: string;
  status: ProductStatus;
  price: number;
  comparePrice?: number;
  whatsIncluded: string[];
  shortDescription?: string;
  downloadUrl?: string;
}

function formatPrice(value: number) {
  const formatted = new Intl.NumberFormat("id-ID").format(value);
  return `Rp${formatted}`;
}

export default function ProductActions({
  scalevLink,
  productName,
  status,
  price,
  comparePrice,
  whatsIncluded,
  shortDescription,
  downloadUrl,
}: ProductActionsProps) {
  const [copied, setCopied] = useState(false);

  const isSoldOut = status === "sold_out";

  const handleShare = () => {
    if (typeof window !== "undefined") {
      if (navigator.share) {
        navigator
          .share({
            title: productName,
            url: window.location.href,
          })
          .catch(() => {});
      } else {
        navigator.clipboard.writeText(window.location.href).then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        });
      }
    }
  };

  return (
    <div>
      {/* Price Row */}
      <div className="flex items-baseline gap-3 mt-4 flex-wrap select-none">
        <span className="font-display-lg text-display-lg text-on-surface">
          {formatPrice(price)}
        </span>
        {comparePrice && comparePrice > price && (
          <>
            <span className="font-body-lg text-body-lg text-on-surface-variant line-through">
              {formatPrice(comparePrice)}
            </span>
            <span className="font-label-caps text-label-caps bg-error-container text-error px-2 py-1 rounded-md">
              Hemat {Math.round((1 - price / comparePrice) * 100)}%
            </span>
          </>
        )}
      </div>

      {/* Short Description */}
      {shortDescription && (
        <div className="bg-surface-container-low rounded-xl p-4 mt-4 border border-outline-variant/20">
          <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
            {shortDescription}
          </p>
        </div>
      )}

      {/* CTA Buttons */}
      <div className="mt-6 space-y-3">
        {isSoldOut ? (
          <button
            disabled
            className="w-full py-3.5 bg-surface-container text-on-surface-variant font-button-text text-button-text rounded-xl cursor-not-allowed flex items-center justify-center"
          >
            Habis Terjual
          </button>
        ) : price === 0 && downloadUrl ? (
          /* FREE — direct download */
          <a
            href={downloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            download
            className="w-full py-3.5 bg-emerald-500 text-white font-button-text text-button-text rounded-xl hover:bg-emerald-600 active:scale-95 transition-all flex items-center justify-center gap-2 shadow-sm group"
          >
            <span
              className="material-symbols-outlined text-[20px] group-hover:animate-bounce"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              download
            </span>
            Download Gratis
          </a>
        ) : price === 0 && scalevLink ? (
          /* FREE — via Scalev fallback */
          <a
            href={scalevLink}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3.5 bg-emerald-500 text-white font-button-text text-button-text rounded-xl hover:bg-emerald-600 active:scale-95 transition-all flex items-center justify-center gap-2 shadow-sm"
          >
            <span
              className="material-symbols-outlined text-[20px]"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              card_giftcard
            </span>
            Dapatkan Gratis
          </a>
        ) : price > 0 && scalevLink ? (
          /* PAID — redirect to Scalev */
          <a
            href={scalevLink}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3.5 bg-secondary text-on-secondary font-button-text text-button-text rounded-xl hover:opacity-90 active:scale-95 transition-all flex items-center justify-center gap-2 shadow-sm"
          >
            <span
              className="material-symbols-outlined text-[18px]"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              bolt
            </span>
            Beli Sekarang
          </a>
        ) : null}

        <button
          onClick={handleShare}
          className="w-full py-3 border border-outline text-on-surface font-button-text text-button-text rounded-xl hover:bg-surface-container transition-all flex items-center justify-center gap-2"
        >
          <span className="material-symbols-outlined text-[18px]">share</span>
          {copied ? "Link Disalin!" : "Bagikan Produk"}
        </button>
      </div>

      {/* What's Included */}
      {whatsIncluded.length > 0 && (
        <div className="mt-6">
          <p className="font-label-caps text-label-caps text-on-surface-variant tracking-widest mb-3">
            Yang Didapatkan
          </p>
          <div className="space-y-2.5">
            {whatsIncluded.map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <span
                  className="material-symbols-outlined text-secondary text-[20px] mt-0.5 flex-shrink-0"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  check_circle
                </span>
                <span className="font-body-md text-body-md text-on-surface">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
