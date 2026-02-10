"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

type Brand = {
  name: string;
  image: string;
};

export default function MarqueeRow({
  brands,
  reverse = false,
}: {
  brands: Brand[];
  reverse?: boolean;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const pos = useRef(0);
  const raf = useRef<number | null>(null);
  const isPaused = useRef(false);

  useEffect(() => {
    const speed = reverse ? 0.4 : -0.4;

    const animate = () => {
      if (!trackRef.current) return;

      if (!isPaused.current) {
        pos.current += speed;
        const width = trackRef.current.scrollWidth / 2;

        if (!reverse && pos.current <= -width) pos.current = 0;
        if (reverse && pos.current >= 0) pos.current = -width;

        trackRef.current.style.transform = `translateX(${pos.current}px)`;
      }

      raf.current = requestAnimationFrame(animate);
    };

    raf.current = requestAnimationFrame(animate);

    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, [reverse]);

  return (
    <div className="relative overflow-hidden">
      {/* Gradient */}
      <div className="absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-white to-transparent z-10" />
      <div className="absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-white to-transparent z-10" />

      <div ref={trackRef} className="flex w-fit">
        {[...brands, ...brands].map((brand, i) => (
          <div
            key={i}
            className="mx-10 flex items-center justify-center w-[200px] h-[100px] group"
            onMouseEnter={() => (isPaused.current = true)}
            onMouseLeave={() => (isPaused.current = false)}
          >
            <Image
              src={brand.image}
              alt={brand.name}
              width={200}
              height={100}
              className="object-contain h-full w-auto grayscale opacity-70 transition-all duration-300
              group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105"
            />
          </div>
        ))}
      </div>
    </div>
  );
}