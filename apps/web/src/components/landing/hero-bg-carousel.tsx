"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";

const HERO_BACKGROUNDS = [
  {
    src: "/images/landing-nairobi-skyline.jpg",
    alt: "Nairobi city skyline",
  },
  {
    src: "/images/landing-skyline.jpg",
    alt: "Nairobi commercial district skyline",
  },
  {
    src: "/images/landing-market-produce.jpg",
    alt: "Local East African market commerce",
  },
  {
    src: "/images/landing-savannah-aerial.jpg",
    alt: "Kenyan regional landscape",
  },
];

export function HeroBgCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_BACKGROUNDS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {HERO_BACKGROUNDS.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={slide.src}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isActive ? "opacity-30" : "opacity-0"
              }`}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                priority={idx === 0}
                className={`object-cover object-center transition-transform duration-[7000ms] ease-out ${
                  isActive ? "scale-105" : "scale-100"
                }`}
                sizes="100vw"
              />
            </div>
          );
        })}
        <div className="absolute inset-0 bg-gradient-to-r from-[#061E34] via-[#061E34]/92 to-[#061E34]/72" />
      </div>

      {/* Subtle bottom-right slide indicators */}
      <div
        aria-label="Background image slides"
        className="absolute bottom-4 right-5 z-20 hidden sm:flex items-center gap-1.5"
      >
        {HERO_BACKGROUNDS.map((slide, idx) => (
          <button
            key={slide.src}
            type="button"
            onClick={() => setActiveIndex(idx)}
            aria-label={`Show background ${idx + 1}: ${slide.alt}`}
            className={`h-1 transition-all duration-300 cursor-pointer ${
              idx === activeIndex
                ? "w-7 bg-[#22C55E]"
                : "w-3 bg-white/30 hover:bg-white/55"
            }`}
          />
        ))}
      </div>
    </>
  );
}
