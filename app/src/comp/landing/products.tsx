"use client";

import Image from "next/image";
import { useRef } from "react";

const products = ["GitHub integration", "Readiness checks", "AWS deployment"];

export function Products() {
  const track = useRef<HTMLUListElement>(null);

  function move(direction: number) {
    const list = track.current;
    if (!list) return;
    const max = list.scrollWidth - list.clientWidth;
    const atEdge = direction < 0 ? list.scrollLeft < 2 : list.scrollLeft >= max - 2;
    const left = atEdge ? (direction < 0 ? max : 0) : list.scrollLeft + direction * list.clientWidth;
    list.scrollTo({ left, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }

  return (
    <section id="products" aria-labelledby="products-title" className="mx-auto w-full max-w-[1150px] px-4 pb-20 sm:px-8 lg:pb-28">
      <h2 id="products-title" className="mb-8 text-center text-3xl font-medium text-neutral-800 md:mb-12 md:text-5xl">Products</h2>
      <div className="flex items-center gap-2 sm:gap-4">
        <button type="button" aria-label="Previous product" className="grid size-8 shrink-0 place-items-center rounded-full border border-neutral-200 bg-white hover:bg-neutral-100 md:hidden" onClick={() => move(-1)}>
          <Image src="/landing/arrowleft.svg" alt="" width={16} height={16} />
        </button>
        <ul ref={track} className="flex min-w-0 flex-1 snap-x snap-mandatory gap-4 overflow-x-auto [scrollbar-width:none] md:grid md:grid-cols-3">
          {products.map((product) => (
            <li key={product} className="grid min-h-34 w-full shrink-0 snap-start place-items-center rounded-2xl border border-neutral-200 bg-white px-4 text-center font-semibold md:min-h-39 md:text-lg">
              {product}
            </li>
          ))}
        </ul>
        <button type="button" aria-label="Next product" className="grid size-8 shrink-0 place-items-center rounded-full border border-neutral-200 bg-white hover:bg-neutral-100 md:hidden" onClick={() => move(1)}>
          <Image src="/landing/arrowright.svg" alt="" width={16} height={16} />
        </button>
      </div>
    </section>
  );
}
