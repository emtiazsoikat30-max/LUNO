import { LunoShell } from "@/components/luno-shell";
import { T } from "@/components/localized-text";
import { CartPageClient } from "@/components/cart-page-client";

export default function CartPage() { return <LunoShell eyebrow={<T id="cart.eyebrow" />} title={<T id="cart.title" />}><CartPageClient /></LunoShell>; }
