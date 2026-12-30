"use client";
import React, { useState, useEffect } from 'react';

const shapes = {
  hero: {
    src: '/design/coil-hero.webp',
    width: 1024,
    height: 1024,
  },
  about: {
    src: '/design/coil-about.webp',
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
    <div className={`pointer-events-none absolute mix-blend-screen max-w-none select-none will-change-transform animate-coil-float ${className}`}>
      <img
        src={image.src}
        width={image.width}
        height={image.height}
        alt=""
        decoding="async"
        style={{ transform: `rotate(${rotation}deg)` }}
        className="h-auto w-full select-none brightness-[0.88] saturate-[1.25] transition-transform duration-100 ease-out"
      />
    </div>
  );
}
