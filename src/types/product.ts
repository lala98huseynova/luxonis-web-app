type ProductTab =
  | {
      title: "Description";
      contentHeader?: string;
      content: string[];
    }
  | {
      title: "Technical Specifications";
      content: {
        sensorTable: {
          caption: string;
          headers: string[];
          rows: { property: string; values: string[] }[];
        };
        stereoDepth: { label: string; value: string }[];
        connectivity: { label: string; value: string }[];
        environmental: { label: string; value: string }[];
      };
    }
  | {
      title: "Package Includes";
      content: string[];
    }
  | {
      title: "Files";
      content: { label: string; description: string; file: string }[];
    };

export type PairsWithProduct = {
  name: string;
  slug: string;
  price: number;
  vatPrice: number;
  image: string[];
};

export type Product = {
  name: string;
  slug: string;
  description: string;
  images: string[];
  price: number;
  vatPrice: number;
  features?: string[];
  tabs: ProductTab[];
  new?: boolean;
  inStock?: boolean;
  specifications: {
    [key: string]: string;
  };
  pairsWith?: PairsWithProduct;
};
