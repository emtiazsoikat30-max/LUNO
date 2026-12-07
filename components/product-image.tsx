"use client";

import Image from "next/image";
import { useState } from "react";

const fallbackImage = "/product-placeholder.svg";

type ProductImageProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes?: string;
  className?: string;
  priority?: boolean;
};

export function ProductImage({ src, alt, width, height, sizes, className, priority }: ProductImageProps) {
  const [hasFailed, setHasFailed] = useState(false);
  const imageSrc = hasFailed || !src?.trim() ? fallbackImage : src;

  return <Image src={imageSrc} alt={alt} width={width} height={height} sizes={sizes} className={className} priority={priority} onError={() => setHasFailed(true)} />;
}
