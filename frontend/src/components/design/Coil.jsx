"use client";
import React, { useState, useEffect } from 'react';

const shapes = {
  hero: {
    src: 'https://cdn.magicpatterns.com/patterns/generated-images/679fe8df-046b-4bfd-9b14-506aaab77fcc.jpg',
    width: 1024,
    height: 1024,
  },
  about: {
    src: 'https://cdn.magicpatterns.com/patterns/generated-images/7bf315cf-8fa1-4110-8999-72dcdf1fc154.jpg',
    width: 1200,
    height: 896,
  },
};

export function Coil({ shape = 'hero', className = '' }) {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const image = shapes[shape] || shapes.hero;
  const rotation = Math.min(24, (scrollY / 2400) * 24);

  return (
    <img
      src={image.src}
      width={image.width}
      height={image.height}
      alt=""
      decoding="async"
      style={{ transform: `rotate(${rotation}deg)` }}
      className={`pointer-events-none absolute mix-blend-screen h-auto max-w-none select-none brightness-[0.86] saturate-[1.25] will-change-transform transition-transform duration-100 ease-out ${className}`}
    />
  );
}
