import sampleData from "../../db/sample-data";

export type ProductTab = {
  title: string;
  content: any;
  contentHeader?: string;
};

export const getProductBySlug = async (slug: string) => {
  const product = sampleData.products.find((product) => product.slug === slug);
  console.log(product);
  return product || null;
};

export const getProductTabsBySlug = async (
  slug: string
): Promise<ProductTab[]> => {
  const product = sampleData.products.find((p) => p.slug === slug);
  return product?.tabs ?? [];
};
