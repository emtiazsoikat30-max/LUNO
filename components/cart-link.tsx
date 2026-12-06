"use client";

import Link from "next/link";
import { useCart } from "@/components/cart-provider";

export function CartLink() {
  const { itemCount } = useCart();
  return <Link href="/cart" className="rounded-full border border-[#0b1830]/20 px-3 py-2 sm:px-4">BAG ({itemCount})</Link>;
}
