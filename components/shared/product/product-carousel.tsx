"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

type ProductImageCarouselProps = {
  images: string[];
};

const ProductImageCarousel = ({ images }: ProductImageCarouselProps) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [fade, setFade] = useState(false);

  const lightboxRef = useRef<HTMLDivElement>(null);

  const prevImage = () => {
    setFade(true);
    setTimeout(() => {
      setActiveIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
      setFade(false);
    }, 150);
  };

  const nextImage = () => {
    setFade(true);
    setTimeout(() => {
      setActiveIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
      setFade(false);
    }, 150);
  };

  // Swipe support mobile
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.changedTouches[0].screenX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    touchEndX.current = e.changedTouches[0].screenX;
    if (touchEndX.current < touchStartX.current - 50) nextImage();
    if (touchEndX.current > touchStartX.current + 50) prevImage();
  };
  return (
    <div className="flex flex-col gap-4">
      <div className="relative w-full flex items-center justify-center">
        <button
          onClick={prevImage}
          className="absolute left-0 z-10 p-2 rounded-full bg-black/40 text-white hover:bg-black/60 transition"
        >
          <ChevronLeft size={24} />
        </button>

        <div
          onClick={() => setIsLightboxOpen(true)}
          className="cursor-zoom-in w-full max-w-[600px] mx-auto"
        >
          <Image
            src={images[activeIndex]}
            alt={`Product image ${activeIndex + 1}`}
            width={300}
            height={300}
            className={`rounded-lg object-contain w-full transition-opacity duration-150 ${
              fade ? "opacity-30" : "opacity-100"
            }`}
          />
        </div>

        <button
          onClick={nextImage}
          className="absolute right-0 z-10 p-2 rounded-full bg-black/40 text-white hover:bg-black/60 transition"
        >
          <ChevronRight size={24} />
        </button>
      </div>

      {/* Thumbnails */}
      <div className="flex gap-2 overflow-x-auto justify-start max-w-[600px] mx-auto">
        {images.map((img, idx) => (
          <button
            key={idx}
            onClick={() => setActiveIndex(idx)}
            className={`border rounded-lg overflow-hidden transition-all duration-200 ${
              activeIndex === idx
                ? "opacity-100 border-[#5724e8]"
                : "opacity-50 border-transparent hover:opacity-80"
            }`}
          >
            <Image
              src={img}
              alt={`Thumbnail ${idx + 1}`}
              width={100}
              height={100}
              className="object-cover"
            />
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {isLightboxOpen && (
        <div
          ref={lightboxRef}
          className="fixed inset-0 bg-black/90 z-50 flex flex-col items-center justify-center p-4"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Close button */}
          <button
            onClick={() => setIsLightboxOpen(false)}
            className="absolute top-4 right-4 text-white p-2 hover:text-gray-300 z-50"
          >
            <X size={28} />
          </button>

          {/* Main Lightbox Image */}
          <div className="relative w-full max-w-[90vw] flex items-center justify-center">
            <button
              onClick={prevImage}
              className="absolute left-2 z-10 p-2 rounded-full bg-black/40 text-white hover:bg-black/60 transition"
            >
              <ChevronLeft size={36} />
            </button>

            <Image
              src={images[activeIndex]}
              alt={`Full image ${activeIndex + 1}`}
              width={1000}
              height={1000}
              className={`object-contain max-h-[80vh] rounded-lg transition-opacity duration-150 ${
                fade ? "opacity-30" : "opacity-100"
              }`}
            />

            <button
              onClick={nextImage}
              className="absolute right-2 z-10 p-2 rounded-full bg-black/40 text-white hover:bg-black/60 transition"
            >
              <ChevronRight size={36} />
            </button>
          </div>

          {/* Lightbox Thumbnails */}
          <div className="flex gap-2 mt-4 overflow-x-auto max-w-[90vw]">
            {images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIndex(idx)}
                className={`border rounded-lg overflow-hidden transition-all duration-200 ${
                  activeIndex === idx
                    ? "opacity-100 border-[#5724e8]"
                    : "opacity-50 border-transparent hover:opacity-80"
                }`}
              >
                <Image
                  src={img}
                  alt={`Thumbnail ${idx + 1}`}
                  width={80}
                  height={80}
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductImageCarousel;
