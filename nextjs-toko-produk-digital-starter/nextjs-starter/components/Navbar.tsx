"use client";

import { useEffect, useState, Suspense } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

function NavbarSearch() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [searchVal, setSearchVal] = useState("");

  // Sync with URL query parameter when it changes
  useEffect(() => {
    setSearchVal(searchParams.get("q") || "");
  }, [searchParams]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const value = searchVal.trim();
    if (value) {
      router.push(`/produk?q=${encodeURIComponent(value)}`);
    } else {
      router.push("/produk");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative flex items-center select-none">
      <span className="material-symbols-outlined absolute left-3 text-[18px] text-on-surface-variant pointer-events-none">
        search
      </span>
      <input
        type="text"
        placeholder="Cari produk..."
        value={searchVal}
        onChange={(e) => setSearchVal(e.target.value)}
        className="pl-10 pr-4 py-2 w-56 bg-surface-container rounded-lg border border-outline-variant/40 font-body-md text-body-md text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary/30 transition-all"
      />
    </form>
  );
}

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { name: "Beranda", href: "/" },
    { name: "Produk", href: "/produk" },
    { name: "Tentang", href: "/tentang" },
  ];

  const isLinkActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    if (href === "/produk") {
      return pathname === "/produk" || pathname.startsWith("/produk/");
    }
    return pathname === href;
  };

  return (
    <nav
      className={`fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-md border-b border-outline-variant/30 transition-all duration-300 ${
        isScrolled ? "h-16 shadow-lg bg-surface/95" : "h-20"
      }`}
    >
      <div className="flex justify-between items-center h-full px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto gap-gutter">
        {/* Left: Brand Logo */}
        <div className="flex-shrink-0">
          <Link
            href="/"
            className="font-display-lg text-xl sm:text-2xl md:text-display-lg tracking-tight text-primary select-none cursor-pointer"
          >
            Essential Needs
          </Link>
        </div>

        {/* Center: Search Bar (visible only on /produk catalog page) */}
        <div className="flex-grow flex justify-center max-w-md">
          {pathname === "/produk" && (
            <Suspense fallback={<div className="w-56 h-10 bg-surface-container rounded-lg animate-pulse" />}>
              <NavbarSearch />
            </Suspense>
          )}
        </div>

        {/* Right: Nav Links */}
        <div className="flex items-center gap-gutter flex-shrink-0 select-none">
          <div className="flex gap-4 sm:gap-8">
            {links.map((link) => {
              const active = isLinkActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`font-body-md text-sm sm:text-body-md pb-1 border-b-2 transition-colors ${
                    active
                      ? "text-secondary border-secondary font-semibold"
                      : "text-on-surface-variant border-transparent hover:text-primary hover:border-outline"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}
