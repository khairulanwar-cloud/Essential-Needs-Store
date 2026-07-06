import Navbar from "@/components/Navbar";
import CatalogClient from "./CatalogClient";
import { getActiveProducts } from "@/lib/googleSheets";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function CatalogPage() {
  const products = await getActiveProducts();

  return (
    <>
      <Navbar />

      <main className="pt-32 pb-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <CatalogClient products={products} />
      </main>

      {/* Footer */}
      <footer className="w-full bg-surface border-t border-outline-variant/30 mt-section-gap">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter px-margin-mobile md:px-margin-desktop py-12 max-w-container-max mx-auto">
          <div className="col-span-1 md:col-span-1">
            <span className="font-headline-sm text-headline-sm text-primary mb-4 block">
              Essential Needs Store
            </span>
            <p className="font-body-md text-body-md text-on-surface-variant mb-6">
              Menyediakan berbagai produk digital berkualitas untuk mendukung kreativitas dan produktivitas Anda.
            </p>
            <div className="flex gap-4 select-none">
              <span className="material-symbols-outlined text-on-surface-variant cursor-pointer hover:text-primary">
                alternate_email
              </span>
              <span className="material-symbols-outlined text-on-surface-variant cursor-pointer hover:text-primary">
                share
              </span>
            </div>
          </div>
          <div>
            <h4 className="font-label-caps text-label-caps text-primary mb-6">Tautan Langsung</h4>
            <ul className="space-y-3">
              <li>
                <Link
                  className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors"
                  href="/produk"
                >
                  Semua Produk
                </Link>
              </li>
              <li>
                <Link
                  className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors"
                  href="/produk"
                >
                  Produk Terlaris
                </Link>
              </li>
              <li>
                <Link
                  className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors"
                  href="/produk"
                >
                  Produk Baru
                </Link>
              </li>
              <li>
                <Link
                  className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors"
                  href="/produk"
                >
                  Harga Terbaik
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-label-caps text-label-caps text-primary mb-6">Perusahaan</h4>
            <ul className="space-y-3">
              <li>
                <Link
                  className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors"
                  href="/tentang"
                >
                  Tentang Kami
                </Link>
              </li>
              <li>
                <Link
                  className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors"
                  href="#"
                >
                  Kebijakan Privasi
                </Link>
              </li>
              <li>
                <Link
                  className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors"
                  href="#"
                >
                  Syarat & Ketentuan
                </Link>
              </li>
              <li>
                <Link
                  className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors"
                  href="/#faq"
                >
                  Kontak
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-label-caps text-label-caps text-primary mb-6">Newsletter</h4>
            <p className="font-body-md text-body-md text-on-surface-variant mb-4">
              Dapatkan notifikasi saat ada produk baru dirilis.
            </p>
            <div className="flex gap-2">
              <input
                className="bg-surface-container-low border border-outline-variant/30 rounded-lg px-4 py-2 w-full focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all text-on-surface text-sm"
                placeholder="Alamat email Anda"
                type="email"
              />
              <button className="bg-primary text-on-primary px-4 py-2 rounded-lg font-button-text hover:opacity-95 transition-opacity">
                Gabung
              </button>
            </div>
          </div>
        </div>
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-8 border-t border-outline-variant/20 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-body-md text-body-md text-on-surface-variant">
            © 2026 Essential Needs Store. All rights reserved.
          </p>
          <div className="flex gap-8">
            <Link className="text-on-surface-variant hover:text-primary text-body-md" href="#">
              Info Pengiriman
            </Link>
            <Link className="text-on-surface-variant hover:text-primary text-body-md" href="#">
              Kebijakan Pengembalian
            </Link>
          </div>
        </div>
      </footer>
    </>
  );
}
