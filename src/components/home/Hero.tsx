"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

const HERO_IMAGES = [
  "/images/nnadi1.jpeg",
  "/images/nnadi2.jpeg",
  "/images/nnadi4.jpg",
  "/images/nnadi5.jpg",
  
];

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full h-[75vh] min-h-[500px] overflow-hidden">
      {HERO_IMAGES.map((image, index) => (
        <div
          key={image}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === activeIndex ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={image}
            alt="Nnadi Luxe Hair wig"
            fill
            className="object-cover"
            priority={index === 0}
          />
        </div>
      ))}

      {/* Dark overlay for text legibility */}
      <div className="absolute inset-0 bg-espresso/50" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
        <h1 className="font-heading text-4xl sm:text-6xl text-cream mb-4">
          Crown Your Confidence
        </h1>
        <p className="text-cream/90 text-lg max-w-xl mb-8">
          Premium 100% human hair wigs, beginner-friendly and glueless-ready.
          Soft, full, and true to length — delivered from Awka to you,
          nationwide.
        </p>
        <Link
          href="/shop"
          className="bg-gold hover:bg-gold-light text-espresso font-medium px-8 py-4 rounded-md transition-colors"
        >
          Shop Now
        </Link>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-2 z-10">
        {HERO_IMAGES.map((_, index) => (
          <button
            key={index}
            onClick={() => setActiveIndex(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`w-2 h-2 rounded-full transition-colors ${
              index === activeIndex ? "bg-gold" : "bg-cream/40"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
