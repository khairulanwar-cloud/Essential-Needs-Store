import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Essential Needs — Produk Digital untuk Semua Kebutuhan",
  description: "Temukan template PowerPoint, Excel, Canva, ebook, buku anak, dan berbagai produk digital lainnya. Kualitas terjamin, harga terjangkau, siap pakai.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html className="scroll-smooth" lang="id">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-background text-on-surface font-body-md selection:bg-secondary-fixed selection:text-on-secondary-fixed antialiased">
        {children}
      </body>
    </html>
  );
}
