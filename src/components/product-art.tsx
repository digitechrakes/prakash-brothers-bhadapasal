import type { Product } from "@/lib/products";

export function ProductArt({ art, className = "" }: { art: Product["art"]; className?: string }) {
  return <div className={`product-art ${className}`} aria-label="वास्तविक उत्पादनको तस्बिर उपलब्ध हुन बाँकी" role="img">
    <svg viewBox="0 0 240 210" fill="none" aria-hidden="true">
      <ellipse cx="120" cy="180" rx="78" ry="9" fill="currentColor" opacity=".12" />
      {art === "plate" && <g stroke="currentColor" strokeWidth="5"><ellipse cx="120" cy="103" rx="74" ry="57"/><ellipse cx="120" cy="103" rx="57" ry="41"/><ellipse cx="120" cy="103" rx="38" ry="25"/><path d="M73 91c15-16 79-18 96-1" opacity=".45"/></g>}
      {art === "pot" && <g stroke="currentColor" strokeWidth="5" strokeLinejoin="round"><path d="M68 87h104l-8 66a18 18 0 0 1-18 16H94a18 18 0 0 1-18-16l-8-66Z"/><path d="M80 77c3-26 77-26 80 0M102 69c1-29 35-29 36 0M59 101h-16v37h27M181 101h16v37h-27"/><path d="M81 103h78" opacity=".45"/></g>}
      {art === "pan" && <g stroke="currentColor" strokeWidth="5" strokeLinejoin="round"><path d="M52 110a68 48 0 0 0 136 0H52Z"/><path d="M176 108h44v12h-48M75 97c8-9 22-14 44-14s37 5 45 14"/><path d="M80 124h81" opacity=".4"/></g>}
      {art === "puja" && <g stroke="currentColor" strokeWidth="5" strokeLinejoin="round"><path d="M88 139h64l-8 23H96l-8-23ZM78 135h84M102 136l8-48h20l8 48M110 89c-16-13 2-27 10-45 8 18 26 32 10 45M118 138V105"/><path d="M92 72c-17-9-22-24-18-37 17 8 24 20 18 37ZM148 72c17-9 22-24 18-37-17 8-24 20-18 37Z"/></g>}
    </svg>
  </div>;
}
