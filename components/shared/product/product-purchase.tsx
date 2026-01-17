"use client";

import Link from "next/link";
import { useState } from "react";

type Product = {
  name: string;
  slug: string;
  price: number;
  vatPrice: number;
  inStock?: boolean;
  quantity?: string;
  sku?: string;
};

interface Props {
  product: Product;
}

const ProductPurchase = ({ product }: Props) => {
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    if (!product.inStock) return;
    console.log(`Added ${quantity} of ${product.name} to cart`);
  };

  const increment = () => setQuantity((q) => q + 1);
  const decrement = () => setQuantity((q) => (q > 1 ? q - 1 : 1));

  return (
    <div className="space-y-4">
      {/* Product name & SKU */}
      <div>
        {product.sku && (
          <p className="text-sm text-gray-500">SKU: {product.sku}</p>
        )}
      </div>

      <div className="flex items-center gap-2 py-3">
        <div className="flex items-center border rounded overflow-hidden">
          <button
            onClick={decrement}
            className="px-3 py-1 bg-gray-200 hover:bg-gray-300 text-lg"
          >
            -
          </button>
          <span className="px-4 py-1 text-sm">{quantity}</span>
          <button
            onClick={increment}
            className="px-3 py-1 bg-gray-200 hover:bg-gray-300 text-lg"
          >
            +
          </button>
        </div>
        <div>
          <button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className={` py-2 px-4 rounded text-white font-semibold transition ${
              product.inStock
                ? "bg-[#5724e8] hover:bg-[#461acb]"
                : "bg-gray-300 cursor-not-allowed"
            }`}
          >
            {product.inStock ? "Add to Cart" : "Out of Stock"}
          </button>
        </div>
      </div>

      {/* Add to cart button */}

      {/* Guarantee */}
      <Link
        href="/privacy-policy"
        className="text-sm text-gray-500 hover:underline"
      >
        60-day money-back guarantee
      </Link>
    </div>
  );
};

export default ProductPurchase;
