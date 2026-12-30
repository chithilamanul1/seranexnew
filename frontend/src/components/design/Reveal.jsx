"use client";
import React, { useEffect, useRef, useState } from 'react';

export function Reveal({ as: Tag = 'div', index = 0, className = '', children, ...props }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const delayMs = Math.min(index, 6) * 60;

  return (
    <Tag
      ref={ref}
      style={{
        transitionDelay: `${delayMs}ms`,
      }}
      className={`reveal-fade-up ${visible ? 'revealed' : ''} ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
}
