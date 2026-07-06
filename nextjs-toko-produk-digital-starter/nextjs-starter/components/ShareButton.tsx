"use client";

import { useState } from "react";

export default function ShareButton() {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const url = window.location.href;
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: document.title,
          url: url,
        });
      } catch (err) {
        console.error("Error sharing page:", err);
      }
    } else if (typeof navigator !== "undefined" && navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (err) {
        console.error("Error copying URL:", err);
      }
    }
  };

  return (
    <button
      onClick={handleShare}
      className="w-full py-3 border border-primary text-primary font-button-text text-button-text rounded-lg hover:bg-surface-container-high transition-all active:scale-95 flex items-center justify-center gap-2 select-none"
    >
      <span className="material-symbols-outlined text-[18px]">share</span>
      {copied ? "Link Berhasil Disalin!" : "Bagikan Produk"}
    </button>
  );
}
