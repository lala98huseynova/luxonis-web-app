"use client";
import Link from "next/link";
import Image from "next/image";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

type Product = {
  id: number;
  name: string;
  slug: string;
  images: string[];
  price: number;
  vatPrice: number;
  new?: boolean;
  inStock?: boolean;
};

type ProductCardProps = {
  product: Product;
};
const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <div>
      <Card className="w-full max-w-sm ">
        <CardHeader>
          <Link href={`/products/${product.slug}`}>
            <Image
              src={product.images[0]}
              alt={product.name}
              width={300}
              height={300}
              priority={true}
            />
          </Link>
        </CardHeader>
      </Card>
      <CardContent className="p-4 grid gap-3">
        <Link href={`/products/${product.slug}`}>
          <h2 className="font-md">{product.name}</h2>
        </Link>
        <div className="flex flex-col gap-2">
          <span className=" text-lg">${product.price}</span>
          <span className="text-sm">${product.vatPrice} VAT incl. </span>
          <div className="flex gap-2">
            {product.new && (
              <span className="ml-2 text-white font-semibold bg-[#8e66ff] text-sm px-2 py-1">
                NEW
              </span>
            )}

            {product.inStock ? (
              <span className="text-white text-sm font-semibold bg-[#39cc64] px-2 py-1">
                IN STOCK
              </span>
            ) : (
              <span className="text-white bg-red-700 text-sm font-semibold px-2 py-1">
                OUT OF STOCK
              </span>
            )}
          </div>
        </div>
      </CardContent>
    </div>
  );
};

export default ProductCard;
