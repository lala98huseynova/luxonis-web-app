"use client";
import ProductCard from "./product-card";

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

type ProductListProps = {
  data: Product[];
  title?: string;
  limit?: number;
};

const ProductList = ({ data, title, limit }: ProductListProps) => {
  const limitedData = limit ? data.slice(0, limit) : data;

  return (
    <div className="my-10">
      {title && <h2 className="h2-bold mb-4 text-center">{title}</h2>}
      {limitedData.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {limitedData.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div>
          <p>No products available.</p>
        </div>
      )}
    </div>
  );
};

export default ProductList;
