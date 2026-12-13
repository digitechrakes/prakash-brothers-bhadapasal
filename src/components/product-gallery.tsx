"use client";

import Image from "next/image";
import { useState } from "react";

export function ProductGallery({ images, alt }: { images: string[]; alt: string }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeImage = images[activeIndex];

  if (!activeImage) return null;

  return <div className="product-gallery" aria-label={`${alt} का तस्बिरहरू`}>
    <div className="product-gallery-main">
      <Image src={activeImage} alt={`${alt} (${activeIndex + 1}/${images.length})`} fill sizes="(max-width: 900px) 100vw, 50vw" preload/>
    </div>
    {images.length > 1 && <div className="product-gallery-thumbnails" aria-label="तस्बिर छान्नुहोस्">
      {images.map((src, index) => <button key={src} type="button" data-active={index === activeIndex} aria-label={`${alt} तस्बिर ${index + 1}`} aria-pressed={index === activeIndex} onClick={() => setActiveIndex(index)}>
        <Image src={src} alt="" fill sizes="72px"/>
      </button>)}
    </div>}
  </div>;
}
