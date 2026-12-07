"use client";

import Link from "next/link";
import { useCart } from "@/components/cart-provider";
import { formatBdt } from "@/lib/catalog";
import { ProductImage } from "@/components/product-image";

export function CartPageClient() {
  const { items, subtotal, remove, updateQuantity } = useCart();
  if (!items.length) return <div className="mt-10 border border-[#0b1830]/10 bg-[#fffdf8] p-8"><p className="leading-7 text-[#40506b]">Your bag is empty. Browse the TALBETAL collection to add your first item.</p><Link href="/products" className="mt-7 inline-block bg-[#09172e] px-6 py-4 text-xs font-bold tracking-[.13em] text-white">SHOP TALBETAL →</Link></div>;
  return <div className="mt-10 grid max-w-4xl gap-5 md:grid-cols-[1fr_300px]"><div className="space-y-4">{items.map((item) => <article key={item.slug} className="flex gap-4 border border-[#0b1830]/10 bg-[#fffdf8] p-4"><ProductImage src={item.image} alt="" width={160} height={160} sizes="80px" className="h-20 w-20 object-contain" /><div className="min-w-0 flex-1"><Link href={`/products/${item.slug}`} className="font-semibold">{item.name}</Link><p className="mt-1 text-sm">{formatBdt(item.priceBdt)}</p><div className="mt-3 flex items-center gap-3"><label className="text-xs">Qty <select value={item.quantity} onChange={(event) => updateQuantity(item.slug, Number(event.target.value))} className="ml-1 border p-1">{Array.from({ length: 10 }, (_, index) => <option key={index + 1}>{index + 1}</option>)}</select></label><button type="button" onClick={() => remove(item.slug)} className="text-xs font-bold text-red-700">REMOVE</button></div></div></article>)}</div><aside className="h-fit border border-[#0b1830]/15 bg-white p-6 text-sm text-[#243554]"><p className="text-xs font-bold tracking-[.12em] text-[#b38b45]">ORDER SUMMARY</p><p className="mt-4 flex justify-between"><span>Subtotal</span><b>{formatBdt(subtotal)}</b></p><p className="mt-2 text-xs text-[#68758a]">Delivery is calculated during checkout.</p><p className="mt-4 flex justify-between border-t border-[#0b1830]/15 pt-4 text-base font-bold"><span>Total</span><span>{formatBdt(subtotal)}</span></p></aside></div>;
}
