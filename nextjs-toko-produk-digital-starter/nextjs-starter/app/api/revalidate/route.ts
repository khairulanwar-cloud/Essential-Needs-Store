import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

// Panggil endpoint ini setiap selesai edit Google Sheet untuk update instan,
// tanpa perlu menunggu interval ISR (60 detik).
// Contoh: https://domainanda.com/api/revalidate?secret=ISI_REVALIDATE_SECRET_ANDA
export async function GET(req: NextRequest) {
  const secret = req.nextUrl.searchParams.get("secret");

  if (!secret || secret !== process.env.REVALIDATE_SECRET) {
    return NextResponse.json({ message: "Invalid secret" }, { status: 401 });
  }

  revalidatePath("/");
  revalidatePath("/produk/[slug]", "page");

  return NextResponse.json({ revalidated: true, now: Date.now() });
}
