import { NextResponse } from "next/server";
import { getCatalogProductImage } from "@/lib/store-db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Keep images CDN-cached for fast repeat visits, while allowing recent admin image edits to show promptly.
const imageCacheControl = "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400";

export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const image = await getCatalogProductImage(slug);
  if (!image) return new NextResponse("Not found", { status: 404, headers: { "Cache-Control": "no-store" } });
  const match = image.match(/^data:(image\/(?:png|jpe?g|webp));base64,([\s\S]+)$/i);
  if (!match) return new NextResponse(null, { status: 307, headers: { "Location": new URL(image, "https://talbetal.vercel.app").toString(), "Cache-Control": imageCacheControl } });
  return new NextResponse(Buffer.from(match[2], "base64"), { headers: { "Content-Type": match[1], "Cache-Control": imageCacheControl, "X-Content-Type-Options": "nosniff" } });
}
