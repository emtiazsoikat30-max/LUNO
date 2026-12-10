"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const fallbackImage = "/product-placeholder.svg";

type ProductImageProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes?: string;
  className?: string;
  priority?: boolean;
  quality?: number;
};

export function ProductImage({ src, alt, width, height, sizes, className, priority, quality }: ProductImageProps) {
  const [attempt, setAttempt] = useState(0);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (!failed || attempt >= 2) return;
    const timer = window.setTimeout(() => { setAttempt((value) => value + 1); setFailed(false); }, (attempt + 1) * 2000);
    return () => window.clearTimeout(timer);
  }, [attempt, failed]);
  const imageSrc = !src?.trim() || (failed && attempt >= 2) ? fallbackImage : src;

  return <Image key={`${src}-${attempt}`} src={imageSrc} alt={alt} width={width} height={height} sizes={sizes} quality={quality} className={`bg-[#f5f1e8] ${className ?? ""}`} priority={priority} onError={() => setFailed(true)} />;
}
