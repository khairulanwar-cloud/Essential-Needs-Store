import { notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import ProductGallery from "@/components/ProductGallery";
import ProductActions from "@/components/ProductActions";
import RichDescription from "@/components/RichDescription";
import { getProductBySlug, getActiveProducts, getRelatedProducts } from "@/lib/googleSheets";
import RelatedProductCard from "@/components/RelatedProductCard";

export const dynamic = "force-dynamic";
export const revalidate = 60;

export async function generateStaticParams() {
  const products = await getActiveProducts();
  return products.map((p) => ({ slug: p.slug }));
}

function formatPrice(value: number) {
  const formatted = new Intl.NumberFormat("id-ID").format(value);
  return `Rp${formatted}`;
}

interface ProductDetailPageProps {
  params: { slug: string };
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const product = await getProductBySlug(params.slug);

  // If status is inactive or product doesn't exist, return 404
  if (!product || product.status === "inactive") {
    notFound();
  }

  const relatedProducts = await getRelatedProducts(params.slug, product.category);

  return (
    <>
      <Navbar />

      <main className="pt-32 pb-section-gap max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        {/* Top Breadcrumb & Back navigation */}
        <div className="text-body-md text-on-surface-variant mb-6 select-none flex items-center justify-between">
          <Link href="/produk" className="text-primary font-button-text flex items-center gap-2 group">
            <span className="material-symbols-outlined group-hover:-translate-x-1 transition-transform">
              arrow_back
            </span>
            Kembali
          </Link>
          <div className="font-label-caps text-label-caps flex gap-2 items-center">
            <Link href="/" className="hover:text-primary transition-colors">
              Beranda
            </Link>
            <span>/</span>
            <Link href="/produk" className="hover:text-primary transition-colors">
              Produk
            </Link>
            <span>/</span>
            <span className="text-primary font-semibold truncate max-w-[150px] md:max-w-none">
              {product.name}
            </span>
          </div>
        </div>

        {/* 12-column grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
          {/* Left Column: Media Gallery (7/12) */}
          <div className="lg:col-span-7">
            <ProductGallery
              imageUrl={product.imageUrl}
              galleryUrls={product.galleryUrls}
              productName={product.name}
              videoUrl={product.videoUrl}
            />
          </div>

          {/* Right Column: Info & Purchase (5/12) */}
          <div className="lg:col-span-5">
            {/* Category Badge & Gratis Badge */}
            <div className="flex flex-wrap gap-2 items-center">
              <span className="font-label-caps text-label-caps bg-secondary-fixed text-on-secondary-fixed px-3 py-1 rounded-full inline-block">
                {product.category}
              </span>
              {product.price === 0 && (
                <span className="bg-emerald-500 text-white font-label-caps text-[10px] px-3 py-1 rounded-full flex items-center gap-1 select-none font-semibold uppercase tracking-wider">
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
            </div>

            {/* Product Name */}
            <h1 className="font-display-lg text-display-lg text-on-surface mt-3 leading-tight">
              {product.name}
            </h1>

            {/* Interactive Actions, CTA Buttons, Inclusions */}
            <ProductActions
              scalevLink={product.scalevLink}
              productName={product.name}
              status={product.status}
              price={product.price}
              comparePrice={product.comparePrice}
              whatsIncluded={product.whatsIncluded}
              shortDescription={product.shortDescription}
              downloadUrl={product.downloadUrl}
            />

            {/* Spesifikasi (Moved here) */}
            {product.specifications && product.specifications.length > 0 && (
              <div className="mt-6">
                <p className="font-label-caps text-label-caps text-on-surface-variant tracking-widest mb-3">
                  Spesifikasi
                </p>
                <div className="bg-surface-container-low rounded-xl overflow-hidden border border-outline-variant/20">
                  {product.specifications.map((spec, i) => (
                    <div
                      key={i}
                      className="flex justify-between items-center px-4 py-3 border-b border-outline-variant/20 last:border-0"
                    >
                      <span className="font-label-caps text-label-caps text-on-surface-variant tracking-widest">
                        {spec.key}
                      </span>
                      <span className="font-body-md text-body-md text-on-surface font-semibold text-right max-w-[60%]">
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Separator */}
        <div className="border-t border-outline-variant/30 mt-12 mb-10" />

        {/* Bottom Section: Single Column Full Width Rich Description */}
        <div className="w-full">
          <RichDescription
            content={product.description}
            productName={product.name}
          />
        </div>

        {/* TRUST BADGES */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter mt-12 select-none">
          <div className="bg-surface-container-low rounded-xl p-4 flex gap-2 items-center text-on-surface-variant font-label-caps text-label-caps">
            <span className="material-symbols-outlined text-[20px] text-secondary">lock</span>
            Pembayaran Aman via Scalev
          </div>
          <div className="bg-surface-container-low rounded-xl p-4 flex gap-2 items-center text-on-surface-variant font-label-caps text-label-caps">
            <span className="material-symbols-outlined text-[20px] text-secondary">bolt</span>
            Akses Instan setelah pembayaran
          </div>
          <div className="bg-surface-container-low rounded-xl p-4 flex gap-2 items-center text-on-surface-variant font-label-caps text-label-caps">
            <span className="material-symbols-outlined text-[20px] text-secondary">autorenew</span>
            Update Gratis selamanya
          </div>
        </div>
      </main>

      {/* RELATED PRODUCTS */}
      {relatedProducts.length > 0 && (
        <section className="border-t border-outline-variant/30 mt-16 pt-12">
          <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
            {/* Section Header */}
            <div className="flex items-end justify-between mb-8 select-none">
              <div>
                <h2 className="font-headline-md text-headline-md text-on-surface font-semibold">
                  Produk Terkait
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant mt-1">
                  Produk lain yang mungkin Anda butuhkan.
                </p>
              </div>
              <a
                href="/produk"
                className="font-button-text text-secondary hover:underline underline-offset-4 transition-colors whitespace-nowrap"
              >
                Lihat Semua &rarr;
              </a>
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p, idx) => (
                <RelatedProductCard key={`${p.slug}-${idx}`} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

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
