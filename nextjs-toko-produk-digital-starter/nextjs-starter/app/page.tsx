import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import ProductCard from "@/components/ProductCard";
import HeroVisual from "@/components/HeroVisual";
import {
  getActiveProducts,
  getFeaturedProduct,
  getNewArrivals,
  getFeaturedTestimonials,
  getFAQs,
} from "@/lib/googleSheets";

export const dynamic = "force-dynamic";

function formatPrice(value: number) {
  const formatted = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
  return formatted.replace(/\s| /g, "");
}

function getCategoryIcon(category: string): string {
  const cat = category.toLowerCase().trim();
  if (cat.includes("ebook")) return "menu_book";
  if (cat.includes("template")) return "view_quilt";
  if (cat.includes("course")) return "school";
  if (cat.includes("notion")) return "note_stack";
  if (cat.includes("excel")) return "table";
  if (cat.includes("canva")) return "brush";
  return "folder";
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 0) return "";
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
}

export default async function HomePage() {
  const activeProducts = await getActiveProducts();
  const featuredProduct = await getFeaturedProduct();
  const newArrivals = await getNewArrivals();
  const testimonials = await getFeaturedTestimonials();
  const faqs = await getFAQs();

  // Pick up to 2 products for the Hero float visual
  const heroProducts = newArrivals.slice(0, 2).length === 2
    ? newArrivals.slice(0, 2)
    : activeProducts.slice(0, 2);

  // Dynamically extract unique categories from active products
  const uniqueCategories: string[] = [];
  const seenCategories = new Set<string>();
  for (const p of activeProducts) {
    if (p.category) {
      const normalized = p.category.toLowerCase().trim();
      if (!seenCategories.has(normalized)) {
        seenCategories.add(normalized);
        uniqueCategories.push(p.category.trim());
      }
    }
  }

  // Parse Featured Product Description and Bullet Points
  let featuredIntro = "";
  let featuredBullets: string[] = [];
  if (featuredProduct) {
    const desc = featuredProduct.shortDescription || featuredProduct.description;
    const parts = desc.split("|").map((p) => p.trim());
    featuredIntro = parts[0] || "";
    featuredBullets = parts.slice(1).filter(Boolean);
  }

  return (
    <>
      <Navbar />

      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative overflow-hidden">
          <div className="relative z-10 max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop w-full pt-20 pb-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* LEFT: existing hero text + buttons — no changes to content */}
            <div className="max-w-3xl">
              <span className="font-label-caps text-label-caps text-secondary mb-4 block tracking-widest uppercase">
                PRODUK DIGITAL PILIHAN
              </span>
              <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-primary mb-6 leading-tight">
                Temukan Produk Digital <br />
                untuk Semua Kebutuhan
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-10 max-w-2xl">
                Dari template presentasi, spreadsheet, hingga ebook dan buku anak — semua tersedia dalam satu tempat, siap pakai.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/produk"
                  className="bg-primary text-on-primary px-8 py-4 rounded-lg font-button-text text-button-text flex items-center gap-2 hover:translate-y-[-2px] transition-all shadow-lg shadow-primary/10"
                >
                  Jelajahi Produk
                  <span className="material-symbols-outlined">arrow_forward</span>
                </Link>
                <Link
                  href="/produk"
                  className="bg-transparent border border-outline px-8 py-4 rounded-lg font-button-text text-button-text hover:bg-surface-container-low transition-all"
                >
                  Lihat Semua Kategori
                </Link>
              </div>
            </div>

            {/* RIGHT: floating cards visual — hidden on mobile */}
            <div className="hidden lg:flex items-center justify-center relative min-h-[360px]">
              <HeroVisual products={heroProducts} />
            </div>
          </div>
        </section>

        {/* Categories Grid (Bento Style) */}
        <section className="py-section-gap max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="mb-12 flex justify-between items-end">
            <div>
              <h2 className="font-headline-md text-headline-md text-primary">Temukan Sesuai Kebutuhan</h2>
              <p className="text-on-surface-variant mt-2">Pilih dari berbagai kategori produk digital yang tersedia</p>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-gutter">
            {uniqueCategories.map((cat) => (
              <Link
                key={cat}
                href={`/produk?category=${encodeURIComponent(cat)}`}
                className="glass-panel p-6 rounded-xl flex flex-col items-center justify-center text-center gap-4 hover:border-secondary transition-all group cursor-pointer"
              >
                <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-on-secondary transition-all">
                  <span className="material-symbols-outlined">
                    {getCategoryIcon(cat)}
                  </span>
                </div>
                <span className="font-label-caps text-label-caps uppercase">{cat}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* Featured Product Spotlight */}
        {featuredProduct && (
          <section className="py-section-gap bg-surface-container-lowest">
            <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
              <div className="flex flex-col lg:flex-row items-center gap-16">
                <div className="w-full lg:w-1/2 relative">
                  <div className="absolute -top-6 -left-6 bg-secondary text-on-secondary px-6 py-2 rounded-full font-label-caps text-label-caps z-20 select-none">
                    Best Seller
                  </div>
                  <div className="aspect-square bg-surface-container-high rounded-2xl overflow-hidden natural-shadow border border-outline-variant/30">
                    {featuredProduct.imageUrl ? (
                      <Image
                        src={featuredProduct.imageUrl}
                        alt={featuredProduct.name}
                        width={600}
                        height={600}
                        unoptimized
                        className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                      />
                    ) : null}
                  </div>
                </div>
                <div className="w-full lg:w-1/2">
                  <h2 className="font-headline-md text-headline-md text-primary mb-4">
                    {featuredProduct.name}
                  </h2>
                  <p className="font-body-lg text-body-lg text-on-surface-variant mb-8">
                    {featuredIntro}
                  </p>
                  
                  {featuredBullets.length > 0 && (
                    <div className="space-y-4 mb-10">
                      {featuredBullets.map((bullet, idx) => (
                        <div key={idx} className="flex items-start gap-3">
                          <span
                            className="material-symbols-outlined text-secondary"
                            style={{ fontVariationSettings: "'FILL' 1" }}
                          >
                            check_circle
                          </span>
                          <span className="font-body-md text-on-surface">{bullet}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="flex items-baseline gap-3 mb-8">
                    <span className="font-headline-md text-headline-md text-primary">
                      {formatPrice(featuredProduct.price)}
                    </span>
                    {featuredProduct.comparePrice && (
                      <span className="font-body-md text-body-md text-on-surface-variant line-through">
                        {formatPrice(featuredProduct.comparePrice)}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-6">
                    {featuredProduct.status === "sold_out" ? (
                      <button
                        disabled
                        className="bg-surface-container-high text-on-surface-variant/40 px-10 py-4 rounded-lg font-button-text text-button-text cursor-not-allowed select-none"
                      >
                        Habis
                      </button>
                    ) : featuredProduct.price === 0 && featuredProduct.downloadUrl ? (
                      <a
                        href={featuredProduct.downloadUrl}
                        download
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-emerald-500 text-white px-10 py-4 rounded-lg font-button-text text-button-text hover:bg-emerald-600 transition-all flex items-center gap-2 shadow-sm"
                      >
                        <span
                          className="material-symbols-outlined text-[20px]"
                          style={{ fontVariationSettings: "'FILL' 1" }}
                        >
                          download
                        </span>
                        Download Gratis
                      </a>
                    ) : featuredProduct.price === 0 && featuredProduct.scalevLink ? (
                      <a
                        href={featuredProduct.scalevLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-emerald-500 text-white px-10 py-4 rounded-lg font-button-text text-button-text hover:bg-emerald-600 transition-all flex items-center gap-2 shadow-sm"
                      >
                        <span
                          className="material-symbols-outlined text-[20px]"
                          style={{ fontVariationSettings: "'FILL' 1" }}
                        >
                          card_giftcard
                        </span>
                        Dapatkan Gratis
                      </a>
                    ) : featuredProduct.scalevLink ? (
                      <a
                        href={featuredProduct.scalevLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-primary text-on-primary px-10 py-4 rounded-lg font-button-text text-button-text hover:bg-on-primary-fixed transition-all"
                      >
                        Beli Sekarang
                      </a>
                    ) : null}
                    <Link
                      href={`/produk/${featuredProduct.slug}`}
                      className="text-secondary font-button-text flex items-center gap-2 group"
                    >
                      Lihat Detail
                      <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">
                        chevron_right
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Latest Releases Section */}
        <section className="py-section-gap max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="font-headline-md text-headline-md text-primary">Produk Terbaru</h2>
              <p className="text-on-surface-variant mt-2">Produk digital terbaru yang baru kami tambahkan</p>
            </div>
            <Link
              href="/produk"
              className="text-primary font-button-text underline decoration-secondary underline-offset-4"
            >
              Lihat Katalog →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
            {newArrivals.map((product, idx) => (
              <ProductCard key={`${product.slug}-${product.category}-${idx}`} product={product} />
            ))}
          </div>
        </section>

        {/* Testimonials Section */}
        {testimonials.length > 0 && (
          <section className="py-section-gap bg-surface border-t border-b border-outline-variant/30">
            <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
              <div className="text-center mb-16">
                <h2 className="font-headline-md text-headline-md text-primary">
                  Apa Kata Pelanggan Kami
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
                {testimonials.map((t) => (
                  <div
                    key={t.id}
                    className="p-8 bg-surface-container-lowest border border-outline-variant/30 rounded-xl natural-shadow flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex gap-1 text-secondary mb-4 select-none">
                        {Array.from({ length: Math.min(5, Math.max(1, t.rating)) }).map((_, i) => (
                          <span
                            key={i}
                            className="material-symbols-outlined"
                            style={{ fontVariationSettings: "'FILL' 1" }}
                          >
                            star
                          </span>
                        ))}
                      </div>
                      <p className="font-body-md text-body-md text-on-surface-variant italic mb-6">
                        &quot;{t.content}&quot;
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      {t.avatarUrl ? (
                        <div className="w-12 h-12 rounded-full overflow-hidden relative border border-outline-variant/30">
                          <Image
                            src={t.avatarUrl}
                            alt={t.name}
                            fill
                            unoptimized
                            className="object-cover"
                          />
                        </div>
                      ) : (
                        <div className="w-12 h-12 rounded-full bg-secondary-fixed text-on-secondary-fixed flex items-center justify-center font-button-text text-sm select-none">
                          {getInitials(t.name)}
                        </div>
                      )}
                      <div>
                        <p className="font-button-text text-on-surface">{t.name}</p>
                        <p className="font-label-caps text-[10px] text-on-surface-variant uppercase">
                          {t.role}, {t.company}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* FAQ Section */}
        {faqs.length > 0 && (
          <section id="faq" className="py-section-gap max-w-3xl mx-auto px-margin-mobile md:px-0">
            <h2 className="font-headline-md text-headline-md text-primary text-center mb-12">
              Pertanyaan yang Sering Diajukan
            </h2>
            <div className="space-y-4">
              {faqs.map((faq) => (
                <details
                  key={faq.id}
                  className="group p-6 border border-outline-variant/30 rounded-xl bg-white transition-all cursor-pointer open:ring-1 open:ring-secondary select-none"
                >
                  <summary className="flex justify-between items-center font-button-text list-none [&::-webkit-details-marker]:hidden">
                    {faq.question}
                    <span className="material-symbols-outlined transition-transform group-open:rotate-180">
                      expand_more
                    </span>
                  </summary>
                  <p className="mt-4 text-on-surface-variant font-body-md leading-relaxed whitespace-pre-line">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
            <div className="mt-12 text-center">
              <Link
                className="text-secondary font-button-text hover:underline underline-offset-8"
                href="/faq"
              >
                Kunjungi halaman FAQ lengkap →
              </Link>
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="w-full mt-section-gap bg-surface border-t border-outline-variant/30">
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
                <a
                  className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                  href="#faq"
                >
                  Kontak
                </a>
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
