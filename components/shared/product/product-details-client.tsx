"use client";

import { useRef, useState } from "react";
import ProductImageCarousel from "./product-carousel";
import Link from "next/link";
import ProductPurchase from "./product-purchase";
import PairsWith from "./pairs-with";
import { Product } from "@/types/product";
import CameraOptions from "./camera-option";
import ProductList from "./product-list";
import sampleData from "db/sample-data";

interface Props {
  product: Product;
}

const ProductDetailsClient = ({ product }: Props) => {
  const descriptionRef = useRef<HTMLDivElement>(null);
  console.log("..." + sampleData.products);
  const scrollToTabs = () => {
    descriptionRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const [activeTab, setActiveTab] = useState(product.tabs[0].title);

  const activeTabData = product.tabs.find((tab) => tab.title === activeTab);

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-500 mb-8">
        <Link href="/" className="hover:underline">
          Home
        </Link>{" "}
        &gt; <span className="text-gray-700 font-medium">{product.name}</span>
      </nav>

      {/* Top section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <ProductImageCarousel images={product.images} />

        <div className="space-y-4">
          <h1 className="text-3xl font-bold">{product.name}</h1>
          <p className="text-lg font-bold">${product.price}</p>
          <p className="text-sm text-gray-600">${product.vatPrice} VAT incl.</p>

          {product.new && (
            <span className="inline-block bg-green-100 text-green-800 px-2 py-1 text-xs font-semibold rounded">
              New
            </span>
          )}
          {!product.inStock && (
            <span className="inline-block bg-red-100 text-red-800 px-2 py-1 text-xs font-semibold rounded">
              Out of Stock
            </span>
          )}

          <p>{product.description}</p>

          {product.features && (
            <ul className="list-disc list-inside space-y-1">
              {product.features.map((f, i) => (
                <li key={i}>{f}</li>
              ))}
            </ul>
          )}

          <button
            onClick={scrollToTabs}
            className="text-[#5724e8] hover:underline font-semibold"
          >
            Read more
          </button>

          {/*Camera Options */}
          <CameraOptions specifications={product.specifications} />

          {/* Add to cart */}
          <ProductPurchase product={product} />

          {/* Pairs with */}
          {product.pairsWith && <PairsWith pair={product.pairsWith} />}
        </div>
      </div>

      {/* Tabs */}
      <div ref={descriptionRef} className="mt-14 scroll-mt-24">
        <div className="grid grid-cols-2 md:grid-cols-4 border-b mb-6">
          {product.tabs.map((tab) => (
            <button
              key={tab.title}
              onClick={() => setActiveTab(tab.title)}
              className={`py-3 font-bold text-sm ${
                activeTab === tab.title
                  ? "border-b-2 border-[#5724e8] text-[#5724e8]"
                  : "text-gray-500"
              }`}
            >
              {tab.title}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="space-y-4 text-gray-700">
          {/* Description */}
          {activeTabData?.title === "Description" && (
            <>
              {activeTabData.contentHeader && (
                <p className="font-semibold">
                  <span className="mr-1 font-bold">{product.name}</span>
                  {activeTabData.contentHeader}
                </p>
              )}
              <ul className="list-disc ml-5 space-y-1">
                {activeTabData.content.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </>
          )}

          {/* Technical Specifications */}
          {activeTabData?.title === "Technical Specifications" &&
            activeTabData.content.sensorTable && (
              <>
                {/* Sensor Table */}
                <div className="overflow-x-auto mt-4">
                  <table className="min-w-full border border-gray-200 text-sm">
                    <caption className="text-left font-semibold mb-3">
                      {activeTabData.content.sensorTable.caption}
                    </caption>
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="px-4 py-3 text-left font-semibold border-r">
                          Property
                        </th>
                        {activeTabData.content.sensorTable.headers.map(
                          (header, idx) => (
                            <th
                              key={idx}
                              className="px-4 py-3 text-center font-semibold border-r last:border-r-0"
                            >
                              {header}
                            </th>
                          )
                        )}
                      </tr>
                    </thead>
                    <tbody>
                      {activeTabData.content.sensorTable.rows.map(
                        (row, idx) => (
                          <tr key={idx} className="border-t odd:bg-gray-50">
                            <td className="px-4 py-3 font-medium text-gray-700 border-r whitespace-nowrap">
                              {row.property}
                            </td>
                            {row.values.map((value, i) => (
                              <td
                                key={i}
                                className="px-4 py-3 text-center text-gray-600 border-r last:border-r-0"
                              >
                                {value}
                              </td>
                            ))}
                          </tr>
                        )
                      )}
                    </tbody>
                  </table>
                </div>

                {/* Stereo Depth */}
                {activeTabData.content.stereoDepth && (
                  <div className="mt-6">
                    <h3 className="text-lg font-semibold mb-2">Stereo Depth</h3>
                    <div className="space-y-2">
                      {activeTabData.content.stereoDepth.map((item, idx) => (
                        <div
                          key={idx}
                          className="flex flex-col sm:flex-row sm:justify-between border-b pb-2 text-sm"
                        >
                          <span className="font-medium text-gray-700">
                            {item.label}
                          </span>
                          <span className="text-gray-600">{item.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Connectivity */}
                {activeTabData.content.connectivity && (
                  <div className="mt-6">
                    <h3 className="text-lg font-semibold mb-2">Connectivity</h3>
                    <div className="space-y-2">
                      {activeTabData.content.connectivity.map((item, idx) => (
                        <div
                          key={idx}
                          className="flex flex-col sm:flex-row sm:justify-between border-b pb-2 text-sm"
                        >
                          <span className="font-medium text-gray-700">
                            {item.label}
                          </span>
                          <span className="text-gray-600">{item.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Environmental */}
                {activeTabData.content.environmental && (
                  <div className="mt-6">
                    <h3 className="text-lg font-semibold mb-2">
                      Environmental
                    </h3>
                    <div className="space-y-2">
                      {activeTabData.content.environmental.map((item, idx) => (
                        <div
                          key={idx}
                          className="flex flex-col sm:flex-row sm:justify-between border-b pb-2 text-sm"
                        >
                          <span className="font-medium text-gray-700">
                            {item.label}
                          </span>
                          <span className="text-gray-600">{item.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}

          {/* Package Includes */}
          {activeTabData?.title === "Package Includes" && (
            <ul className="list-disc ml-5">
              {activeTabData.content.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          )}

          {/* Files */}
          {activeTabData?.title === "Files" && product.tabs && (
            <ul className="list-disc ml-5 text-gray-700 space-y-2">
              {product.tabs
                .find((tab) => tab.title === "Files")
                ?.content.map((fileItem: any, idx: number) => (
                  <li key={idx}>
                    <a
                      href={fileItem.file}
                      target="_blank"
                      rel="noopener noreferrer"
                      download
                      className="text-black-600 hover:underline"
                    >
                      {fileItem.label} ({fileItem.description})
                    </a>
                  </li>
                ))}
            </ul>
          )}
        </div>
      </div>

      {/*Products you may also like  */}

      <ProductList
        data={sampleData.products}
        title="You may also like"
        limit={4}
      />
    </div>
  );
};

export default ProductDetailsClient;
