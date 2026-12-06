"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { CatalogProduct } from "@/lib/catalog";
import { sellingPriceBdt } from "@/lib/catalog";

type CartItem = { slug: string; name: string; image: string; priceBdt: number; quantity: number };
type CartContextValue = { items: CartItem[]; itemCount: number; subtotal: number; add: (product: CatalogProduct) => void; remove: (slug: string) => void; updateQuantity: (slug: string, quantity: number) => void };
const CartContext = createContext<CartContextValue | null>(null);
const storageKey = "talbetal-cart";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  useEffect(() => { try { const saved = localStorage.getItem(storageKey); if (saved) setItems(JSON.parse(saved)); } catch {} }, []);
  useEffect(() => { try { localStorage.setItem(storageKey, JSON.stringify(items)); } catch {} }, [items]);
  const value = useMemo<CartContextValue>(() => ({
    items,
    itemCount: items.reduce((total, item) => total + item.quantity, 0),
    subtotal: items.reduce((total, item) => total + item.priceBdt * item.quantity, 0),
    add(product) {
      const priceBdt = sellingPriceBdt(product);
      setItems((current) => {
        const present = current.find((item) => item.slug === product.slug);
        return present ? current.map((item) => item.slug === product.slug ? { ...item, quantity: item.quantity + 1 } : item) : [...current, { slug: product.slug, name: product.name, image: product.image, priceBdt, quantity: 1 }];
      });
      window.fbq?.("track", "AddToCart", { content_type: "product", content_ids: [product.slug], content_name: product.name, value: priceBdt, currency: "BDT", num_items: 1 });
    },
    remove(slug) { setItems((current) => current.filter((item) => item.slug !== slug)); },
    updateQuantity(slug, quantity) { setItems((current) => quantity <= 0 ? current.filter((item) => item.slug !== slug) : current.map((item) => item.slug === slug ? { ...item, quantity } : item)); },
  }), [items]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const cart = useContext(CartContext);
  if (!cart) throw new Error("useCart must be used inside CartProvider");
  return cart;
}
