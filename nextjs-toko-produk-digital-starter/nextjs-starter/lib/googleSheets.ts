import { google } from "googleapis";
import type { Product, ProductStatus, Testimonial, FAQ } from "./types";
import http from "http";
import https from "https";

// Node.js keep-alive socket reuse bug under newer runtimes (v22/v24) causes ERR_STREAM_PREMATURE_CLOSE.
// Disabling keep-alive on the global agents fixes this socket recycling issue.
(http.globalAgent as any).keepAlive = false;
(https.globalAgent as any).keepAlive = false;

function hasCredentials(): boolean {
  return !!(
    process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL &&
    process.env.GOOGLE_PRIVATE_KEY &&
    process.env.GOOGLE_SHEET_ID
  );
}

function getAuth() {
  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const key = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n");

  if (!email || !key) {
    throw new Error(
      "GOOGLE_SERVICE_ACCOUNT_EMAIL atau GOOGLE_PRIVATE_KEY belum di-set. Cek file .env.local Anda."
    );
  }

  return new google.auth.JWT({
    email,
    key,
    scopes: ["https://www.googleapis.com/auth/spreadsheets.readonly"],
  });
}

function getCleanSheetId(): string {
  let sheetId = process.env.GOOGLE_SHEET_ID;
  if (!sheetId) {
    throw new Error("GOOGLE_SHEET_ID belum di-set. Cek file .env.local Anda.");
  }

  // Extract ID if a full URL or a path with slashes was provided
  if (sheetId.includes("/")) {
    const parts = sheetId.split("/");
    const dIndex = parts.indexOf("d");
    if (dIndex !== -1 && parts[dIndex + 1]) {
      sheetId = parts[dIndex + 1];
    } else {
      sheetId = parts[0];
    }
  }
  return sheetId;
}

function rowToProduct(headers: string[], row: string[]): Product | null {
  const get = (col: string) => {
    const idx = headers.indexOf(col);
    return idx === -1 ? "" : String(row[idx] ?? "");
  };

  const slug = get("slug").trim();
  if (!slug) return null;

  const priceStr = get("price").replace(/\D/g, "");
  const compareStr = get("compare_price").replace(/\D/g, "");

  return {
    id: get("id"),
    slug,
    name: get("name"),
    category: get("category"),
    price: Number(priceStr) || 0,
    comparePrice: compareStr ? Number(compareStr) : undefined,
    shortDescription: get("short_description"),
    description: get("description"),
    imageUrl: get("image_url"),
    galleryUrls: get("gallery_urls")
      ? get("gallery_urls")
          .split(",")
          .map((u) => u.trim())
          .filter(Boolean)
      : [],
    scalevLink: get("scalev_link"),
    status: (get("status") || "inactive") as ProductStatus,
    isFeatured: get("is_featured").toUpperCase() === "TRUE",
    isNewArrival: get("is_new_arrival").toUpperCase() === "TRUE",
    createdAt: get("created_at"),
    whatsIncluded: get("whats_included")
      ? get("whats_included")
          .split("|")
          .map((s) => s.trim())
          .filter(Boolean)
      : [],
    specifications: get("specifications")
      ? get("specifications")
          .split("|")
          .map((s) => {
            const idx = s.indexOf(":");
            return idx === -1
              ? null
              : { key: s.slice(0, idx).trim(), value: s.slice(idx + 1).trim() };
          })
          .filter((item): item is { key: string; value: string } => item !== null)
      : [],
    videoUrl: get("video_url").trim() || undefined,
    downloadUrl: get("download_url").trim() || undefined,
  };
}

function rowToTestimonial(headers: string[], row: string[]): Testimonial | null {
  const get = (col: string) => {
    const idx = headers.indexOf(col);
    return idx === -1 ? "" : String(row[idx] ?? "");
  };

  const id = get("id").trim();
  if (!id) return null;

  return {
    id,
    name: get("name"),
    role: get("role"),
    company: get("company"),
    avatarUrl: get("avatar_url") || undefined,
    rating: Number(get("rating")) || 5,
    content: get("content"),
    isFeatured: get("is_featured").toUpperCase() === "TRUE",
    status: get("status"),
  };
}

function rowToFAQ(headers: string[], row: string[]): FAQ | null {
  const get = (col: string) => {
    const idx = headers.indexOf(col);
    return idx === -1 ? "" : String(row[idx] ?? "");
  };

  const id = get("id").trim();
  if (!id) return null;

  return {
    id,
    question: get("question"),
    answer: get("answer"),
    order: Number(get("order")) || 0,
    status: get("status"),
  };
}

/** Ambil semua produk (termasuk yang inactive) langsung dari Google Sheets. */
export async function getAllProducts(): Promise<Product[]> {
  if (!hasCredentials()) {
    console.warn("Warning: Google Sheets credentials are not configured. Returning empty product list.");
    return [];
  }
  try {
    const sheetId = getCleanSheetId();
    const auth = getAuth();
    const sheets = google.sheets({ version: "v4", auth });

    const res = await sheets.spreadsheets.values.get({
      spreadsheetId: sheetId,
      range: `products!A1:Z1000`,
    });

    const rows = res.data.values;
    if (!rows || rows.length < 2) return [];

    const [headerRow, ...dataRows] = rows;
    const headers = headerRow.map((h) => String(h).trim());

    return dataRows
      .map((row) => rowToProduct(headers, row as string[]))
      .filter((p): p is Product => p !== null);
  } catch (error) {
    console.error("Error fetching products from Google Sheets:", error);
    return [];
  }
}

/** Ambil produk yang boleh tampil di katalog (semua kecuali status inactive). */
export async function getActiveProducts(): Promise<Product[]> {
  const all = await getAllProducts();
  return all.filter((p) => p.status !== "inactive");
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const all = await getAllProducts();
  return all.find((p) => p.slug === slug) ?? null;
}

export async function getFeaturedProduct(): Promise<Product | null> {
  const active = await getActiveProducts();
  return active.find((p) => p.isFeatured) ?? null;
}

export async function getNewArrivals(): Promise<Product[]> {
  const active = await getActiveProducts();
  return active
    .filter((p) => p.isNewArrival)
    .sort((a, b) => {
      const timeA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
      const timeB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
      return timeB - timeA;
    })
    .slice(0, 4);
}

export async function getAllTestimonials(): Promise<Testimonial[]> {
  if (!hasCredentials()) {
    console.warn("Warning: Google Sheets credentials are not configured. Returning empty testimonials list.");
    return [];
  }

  try {
    const sheetId = getCleanSheetId();
    const auth = getAuth();
    const sheets = google.sheets({ version: "v4", auth });
    const res = await sheets.spreadsheets.values.get({
      spreadsheetId: sheetId,
      range: `testimonials!A1:Z1000`,
    });

    const rows = res.data.values;
    if (!rows || rows.length < 2) return [];

    const [headerRow, ...dataRows] = rows;
    const headers = headerRow.map((h) => String(h).trim());

    return dataRows
      .map((row) => rowToTestimonial(headers, row as string[]))
      .filter((t): t is Testimonial => t !== null);
  } catch (error) {
    console.error("Error fetching testimonials from Google Sheets:", error);
    return [];
  }
}

export async function getTestimonials(): Promise<Testimonial[]> {
  const all = await getAllTestimonials();
  return all.filter((t) => t.status === "active");
}

export async function getFeaturedTestimonials(): Promise<Testimonial[]> {
  const active = await getTestimonials();
  return active.filter((t) => t.isFeatured);
}

export async function getAllFAQs(): Promise<FAQ[]> {
  if (!hasCredentials()) {
    console.warn("Warning: Google Sheets credentials are not configured. Returning empty FAQs list.");
    return [];
  }

  try {
    const sheetId = getCleanSheetId();
    const auth = getAuth();
    const sheets = google.sheets({ version: "v4", auth });
    const res = await sheets.spreadsheets.values.get({
      spreadsheetId: sheetId,
      range: `faq!A1:Z1000`,
    });

    const rows = res.data.values;
    if (!rows || rows.length < 2) return [];

    const [headerRow, ...dataRows] = rows;
    const headers = headerRow.map((h) => String(h).trim());

    return dataRows
      .map((row) => rowToFAQ(headers, row as string[]))
      .filter((f): f is FAQ => f !== null);
  } catch (error) {
    console.error("Error fetching FAQs from Google Sheets:", error);
    return [];
  }
}

export async function getFAQs(): Promise<FAQ[]> {
  const all = await getAllFAQs();
  return all
    .filter((f) => f.status === "active")
    .sort((a, b) => a.order - b.order);
}

export async function getRelatedProducts(
  currentSlug: string,
  category: string,
  limit = 4
): Promise<Product[]> {
  const all = await getAllProducts();
  
  const candidates = all.filter(
    (p) =>
      (p.status === "active" || p.status === "sold_out") &&
      p.slug !== currentSlug
  );

  const sameCategory = candidates.filter(
    (p) => p.category.toLowerCase() === category.toLowerCase()
  );
  const otherCategories = candidates.filter(
    (p) => p.category.toLowerCase() !== category.toLowerCase()
  );

  const prioritySort = (a: Product, b: Product) => {
    if (a.isFeatured && !b.isFeatured) return -1;
    if (!a.isFeatured && b.isFeatured) return 1;
    if (a.isNewArrival && !b.isNewArrival) return -1;
    if (!a.isNewArrival && b.isNewArrival) return 1;
    return 0;
  };

  sameCategory.sort(prioritySort);
  otherCategories.sort(prioritySort);

  const result: Product[] = [];
  
  for (const p of sameCategory) {
    if (result.length >= limit) break;
    result.push(p);
  }

  for (const p of otherCategories) {
    if (result.length >= limit) break;
    result.push(p);
  }

  return result;
}

