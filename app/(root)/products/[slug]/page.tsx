import ProductDetailsClient from "components/shared/product/product-details-client";
import { getProductBySlug } from "lib/actions/product.actions";
import { notFound } from "next/navigation";

interface Params {
  slug: string;
}

const ProductDetailsPage = async ({ params }: { params: Promise<Params> }) => {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  return <ProductDetailsClient product={product} />;
};

export default ProductDetailsPage;
