import Link from "next/link";
import { LunoShell } from "@/components/luno-shell";
import { ProductCard } from "@/components/product-card";
import { BuyNowForm } from "@/components/buy-now-form";
import { ProductImage } from "@/components/product-image";
import { formatBdt } from "@/lib/catalog";
import { listCatalogProducts } from "@/lib/store-db";

export default async function CategoryDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const title = slug.split("-").map(word => word[0]?.toUpperCase() + word.slice(1)).join(" "); const products = (await listCatalogProducts()).filter(product => product.category === slug);
  if (products.length === 1) {
    const product = products[0];
    return <LunoShell eyebrow={product.category.replaceAll("-", " ").toUpperCase()} title={product.name}><div className="mt-8 grid gap-8 sm:mt-10 sm:gap-10 lg:grid-cols-2"><ProductImage src={product.image} alt={product.name} width={1200} height={920} sizes="(max-width: 1024px) 100vw, 50vw" className="h-80 w-full object-cover sm:h-[460px]" /><div className="flex flex-col justify-center"><p className="font-sans text-3xl font-bold tabular-nums sm:text-4xl">{formatBdt(product.priceBdt)}</p><p className="mt-5 max-w-lg leading-7 text-[#40506b] sm:mt-6 sm:leading-8">{product.description}</p><p className="mt-6 text-sm text-[#40506b] sm:mt-7">Cash on Delivery available across Bangladesh.</p><BuyNowForm product={product} /></div></div></LunoShell>;
  }
  return <LunoShell eyebrow="CATEGORY" title={title}>{products.length ? <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">{products.map(product => <ProductCard key={product.slug} product={product} />)}</div> : <><p className="mt-5 max-w-xl leading-7 text-[#40506b]">New pieces are being added to this TALBETAL collection.</p><Link href="/products" className="mt-8 inline-block bg-[#09172e] px-6 py-4 text-xs font-bold tracking-[.13em] text-white">VIEW ALL PRODUCTS →</Link></>}</LunoShell>;
}
