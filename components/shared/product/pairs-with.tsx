"use client";

import Image from "next/image";
import Link from "next/link";
import { PairsWithProduct } from "../../../src/types/product";

type Props = {
  pair: PairsWithProduct;
};

export default function PairsWith({ pair }: Props) {
  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    console.log("ADD TO CART:", pair.slug);
  };

  return (
    <section className="mt-12">
      <h3 className="text-xl font-semibold mb-4">Pairs well with</h3>

      <Link
        href={`/products/${pair.slug}`}
        className="flex items-center gap-4 border rounded-xl p-4 hover:shadow-md transition bg-white"
      >
        {/* Image */}
        <div className="relative w-20 h-20 shrink-0">
          <Image
            src={pair.image[0]}
            alt={pair.name}
            fill
            className="object-contain"
          />
        </div>

        {/* Info */}
        <div className="flex-1">
          <p className="font-medium">{pair.name}</p>
          <p className="text-sm text-gray-400 font-bold">
            ${pair.price} · ${pair.vatPrice} VAT incl.
          </p>
        </div>

        {/* Add to cart */}
        <button
          onClick={handleAddToCart}
          className="shrink-0 rounded-full border px-4 py-2 text-sm font-medium
                     hover:bg-[#5724e8]transition hover:text-white"
        >
          Add to cart
        </button>
      </Link>
    </section>
  );
}
